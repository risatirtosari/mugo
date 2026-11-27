import React from 'react';
import { Music, Sparkles, Volume2, VolumeX, X } from 'lucide-react';
import { useNarrator } from '../audio/NarratorContext';

interface AudioSettingsModalProps {
  open: boolean;
  onClose: () => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({ open, onClose }) => {
  const {
    settings,
    updateSettings,
    unlockAudio,
    playSfx,
    speak,
    hasNativeIndonesianVoice,
    ttsQuotaExhausted,
  } = useNarrator();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-sky-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4">
          <div>
            <h2 id="audio-modal-title" className="text-xl font-bold text-slate-900">
              Pengaturan Audio Terpusat
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Atur suara Bu Guru, musik latar, dan efek suara petualangan
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onClose();
            }}
            aria-label="Tutup pengaturan audio"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {/* Master Mute */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div>
              <div className="text-sm font-semibold text-slate-900">Semua Suara Aplikasi</div>
              <div className="text-xs text-slate-600">Matikan atau nyalakan seluruh audio sekaligus</div>
            </div>
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                updateSettings({ allMuted: !settings.allMuted });
              }}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                settings.allMuted
                  ? 'bg-orange-600 text-white hover:bg-orange-700'
                  : 'bg-sky-600 text-white hover:bg-sky-700'
              }`}
            >
              {settings.allMuted ? 'Sedang Dibisukan' : 'Aktif'}
            </button>
          </div>

          {/* Narrator */}
          <div className="space-y-2 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <label htmlFor="vol-narrator" className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Volume2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>Narator Bu Guru Risa</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tabular-nums text-slate-600">
                  {Math.round(settings.narratorVolume * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    updateSettings({ narratorMuted: !settings.narratorMuted });
                  }}
                  aria-label={settings.narratorMuted ? 'Nyalakan narator' : 'Bisukan narator'}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    settings.narratorMuted
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-teal-100 text-teal-800'
                  }`}
                >
                  {settings.narratorMuted ? 'Bisu' : 'Aktif'}
                </button>
              </div>
            </div>
            <input
              id="vol-narrator"
              type="range"
              min={0}
              max={100}
              value={Math.round(settings.narratorVolume * 100)}
              onChange={(e) => {
                unlockAudio();
                updateSettings({ narratorVolume: Number(e.target.value) / 100 });
              }}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoNarrate}
                  onChange={(e) => updateSettings({ autoNarrate: e.target.checked })}
                  className="h-4 w-4 rounded accent-teal-600"
                />
                <span>Putar narasi otomatis saat membuka materi</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  updateSettings({ allMuted: false, narratorMuted: false });
                  speak(
                    'Halo anak-anak! Semangat sekali belajar gaya magnet hari ini! Menarik, bukan? Ayo kita bereksperimen bersama Bu Guru Risa dan MAGO!',
                    { force: true }
                  );
                }}
                className="rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800 hover:bg-teal-100 cursor-pointer"
              >
                Tes Suara Guru
              </button>
            </div>
            {ttsQuotaExhausted && (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900">
                Kuota harian suara AI (Free Tier) sedang penuh, sehingga aplikasi otomatis memakai suara perangkat dan teks pendamping. Anda dapat memilih API key berbayar di panel <strong>Settings &gt; Secrets</strong> untuk suara AI penuh di seluruh misi.
              </p>
            )}
            {!hasNativeIndonesianVoice && (
              <p className="text-[11px] text-slate-500">
                Catatan: Saat luring tanpa paket suara Bahasa Indonesia bawaan, teks pendamping otomatis tampil sebagai pengganti suara.
              </p>
            )}
          </div>

          {/* BGM */}
          <div className="space-y-2 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <label htmlFor="vol-bgm" className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Music className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>Musik Latar Petualangan</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tabular-nums text-slate-600">
                  {Math.round(settings.bgmVolume * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    updateSettings({ bgmMuted: !settings.bgmMuted });
                  }}
                  aria-label={settings.bgmMuted ? 'Nyalakan musik latar' : 'Bisukan musik latar'}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    settings.bgmMuted ? 'bg-orange-100 text-orange-800' : 'bg-sky-100 text-sky-800'
                  }`}
                >
                  {settings.bgmMuted ? 'Bisu' : 'Aktif'}
                </button>
              </div>
            </div>
            <input
              id="vol-bgm"
              type="range"
              min={0}
              max={100}
              value={Math.round(settings.bgmVolume * 100)}
              onChange={(e) => {
                unlockAudio();
                updateSettings({ bgmVolume: Number(e.target.value) / 100 });
              }}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          {/* SFX */}
          <div className="space-y-2 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <label htmlFor="vol-sfx" className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Sparkles className="h-4 w-4 text-amber-600" aria-hidden="true" />
                <span>Efek Suara Interaksi</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tabular-nums text-slate-600">
                  {Math.round(settings.sfxVolume * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => {
                    unlockAudio();
                    updateSettings({ sfxMuted: !settings.sfxMuted });
                  }}
                  aria-label={settings.sfxMuted ? 'Nyalakan efek suara' : 'Bisukan efek suara'}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                    settings.sfxMuted ? 'bg-orange-100 text-orange-800' : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {settings.sfxMuted ? 'Bisu' : 'Aktif'}
                </button>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="vol-sfx"
                type="range"
                min={0}
                max={100}
                value={Math.round(settings.sfxVolume * 100)}
                onChange={(e) => {
                  unlockAudio();
                  updateSettings({ sfxVolume: Number(e.target.value) / 100 });
                }}
                className="flex-1 accent-amber-500 cursor-pointer"
              />
              <button
                type="button"
                onClick={() => {
                  unlockAudio();
                  playSfx('correct');
                }}
                className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100 cursor-pointer whitespace-nowrap"
              >
                Tes Efek
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          {settings.allMuted && (
            <button
              type="button"
              onClick={() => {
                unlockAudio();
                updateSettings({ allMuted: false, bgmMuted: false, sfxMuted: false, narratorMuted: false });
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-sky-800 hover:bg-sky-100 cursor-pointer"
            >
              <VolumeX className="h-4 w-4" aria-hidden="true" />
              <span>Pulihkan Semua Suara</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onClose();
            }}
            className="rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
};
