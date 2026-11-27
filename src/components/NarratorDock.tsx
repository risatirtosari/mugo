import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useNarrator } from '../audio/NarratorContext';

interface NarratorDockProps {
  onOpenAudioSettings: () => void;
}

export const NarratorDock: React.FC<NarratorDockProps> = ({ onOpenAudioSettings }) => {
  const {
    currentText,
    isSpeaking,
    isPaused,
    progressRatio,
    settings,
    pauseNarrator,
    resumeNarrator,
    replayNarrator,
    toggleNarratorMuted,
    playSfx,
  } = useNarrator();

  const [collapsed, setCollapsed] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  if (!currentText) return null;

  const isNarratorSilenced = settings.allMuted || settings.narratorMuted;

  return (
    <aside
      aria-label="Narator Guru dan Teks Penjelasan"
      className="fixed bottom-3 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-sky-200 bg-white/95 shadow-lg transition-all"
    >
      {/* Subtle progress bar */}
      <div className="h-1 w-full overflow-hidden rounded-t-2xl bg-sky-100">
        <div
          className="h-full bg-sky-600 transition-all duration-150"
          style={{ width: `${Math.round(progressRatio * 100)}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-2.5 px-3 py-1.5 sm:px-4 sm:py-2">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-full border-2 border-teal-500 bg-teal-50">
            {!avatarError ? (
              <img
                src="/src/assets/images/teacher_narrator_avatar_1795708710978.jpg"
                alt="Ibu Guru Narator"
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-xs font-bold text-teal-800">
                GURU
              </div>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-teal-800 whitespace-nowrap">
              <span>Bu Guru Risa</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500 font-medium truncate">
                {isSpeaking && !isPaused
                  ? 'Menjelaskan'
                  : isPaused
                    ? 'Dijeda'
                    : isNarratorSilenced
                      ? 'Mode baca'
                      : 'Siap putar'}
              </span>
              {isSpeaking && !isPaused && !isNarratorSilenced && (
                <span className="inline-flex items-end gap-0.5 h-3 shrink-0" aria-hidden="true">
                  <span className="w-0.5 h-2 bg-teal-600 animate-bounce" />
                  <span className="w-0.5 h-3 bg-sky-600 animate-bounce" style={{ animationDelay: '120ms' }} />
                  <span className="w-0.5 h-2 bg-amber-500 animate-bounce" style={{ animationDelay: '240ms' }} />
                </span>
              )}
            </div>
            {!collapsed && (
              <p className="mt-0.5 line-clamp-1 sm:line-clamp-2 text-xs sm:text-sm text-slate-800 leading-snug">
                {currentText}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {isSpeaking && !isPaused ? (
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                pauseNarrator();
              }}
              aria-label="Jeda narasi guru"
              title="Jeda narasi"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-sky-700 cursor-pointer"
            >
              <Pause className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : isPaused ? (
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                resumeNarrator();
              }}
              aria-label="Lanjutkan narasi guru"
              title="Lanjutkan narasi"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white hover:bg-teal-700 cursor-pointer"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              replayNarrator();
            }}
            aria-label="Putar ulang narasi guru"
            title="Putar ulang narasi"
            className="flex h-9 items-center gap-1.5 rounded-xl bg-sky-600 px-2.5 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Putar Ulang</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              toggleNarratorMuted();
            }}
            aria-label={isNarratorSilenced ? 'Aktifkan suara narator' : 'Bisukan suara narator'}
            title={isNarratorSilenced ? 'Aktifkan Narator' : 'Bisukan Narator'}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer ${
              isNarratorSilenced
                ? 'border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {isNarratorSilenced ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onOpenAudioSettings();
            }}
            aria-label="Buka pengaturan audio"
            title="Pengaturan Audio"
            className="hidden sm:flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Tampilkan teks narasi' : 'Sembunyikan teks narasi'}
            aria-expanded={!collapsed}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            {collapsed ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
