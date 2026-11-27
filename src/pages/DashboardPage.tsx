import React from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Lock,
  MessageSquareHeart,
  Play,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { MISSIONS, TEACHER_DEVELOPER_PROFILE } from '../data/curriculum';
import type { PageId, StudentProgress } from '../types/mpi';
import { computeEarnedBadges, computeUnlockedMissions } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion } from '../components/MagoCompanion';
import { PWAInstallButton } from '../components/PWAControls';

interface DashboardPageProps {
  progress: StudentProgress;
  onNavigate: (page: PageId) => void;
  onOpenInfo: (tab?: 'profil' | 'petunjuk') => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  onNavigate,
  onOpenInfo,
}) => {
  const { playSfx } = useNarrator();
  const unlockedMissions = computeUnlockedMissions(
    progress.completedMissions,
    progress.freeExploreMode
  );
  const earnedBadges = computeEarnedBadges(progress);
  const completedCount = progress.completedMissions.length;
  const percent = Math.round((completedCount / MISSIONS.length) * 100);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 pb-28 sm:px-6 space-y-7">
      {/* Top Adventure Summary Banner */}
      <section className="rounded-3xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-sky-700">
              Peta Petualangan · {TEACHER_DEVELOPER_PROFILE.topik}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Halo, {progress.studentName || 'Ilmuwan Cilik'}!
            </h1>
            <p className="text-sm text-slate-600">
              Selesaikan enam misi penyelidikan magnet untuk meraih gelar Ilmuwan Cilik Hebat.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="min-w-[200px] rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3">
              <div className="flex items-center justify-between text-xs font-semibold text-sky-900">
                <span>Progres Misi</span>
                <span className="font-mono tabular-nums">{completedCount}/6 ({percent}%)</span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-sky-200">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            <PWAInstallButton />
          </div>
        </div>

        <div className="mt-5">
          <MagoCompanion
            compact
            mood={completedCount === 6 ? 'celebrate' : 'happy'}
            message={
              completedCount === 6
                ? 'Hebat! Semua enam misi sudah selesai! Sekarang kamu bisa menguji kemampuan di Kuis Evaluasi atau melihat Sertifikat Penghargaanmu.'
                : `Saat ini kamu sudah menyelesaikan ${completedCount} dari 6 misi. Klik kartu misi yang terbuka untuk bereksperimen!`
            }
          />
        </div>
      </section>

      {/* 6 Mission Adventure Cards */}
      <section aria-labelledby="heading-misi">
        <div className="flex items-center justify-between mb-4">
          <h2 id="heading-misi" className="font-display text-xl font-bold text-slate-900">
            Enam Misi Penyelidikan Magnet
          </h2>
          {!progress.freeExploreMode && completedCount < 6 && (
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                onOpenInfo('petunjuk');
              }}
              className="text-xs font-semibold text-sky-700 hover:underline cursor-pointer"
            >
              Ingin buka semua misi (Mode Guru)?
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((mission) => {
            const isCompleted = progress.completedMissions.includes(mission.id);
            const isUnlocked = unlockedMissions.includes(mission.id);
            const cardTintMap: Record<number, { strip: string; tint: string }> = {
              1: { strip: 'from-sky-500 to-blue-600', tint: 'bg-gradient-to-br from-white via-sky-50/60 to-blue-50/70' },
              2: { strip: 'from-rose-500 to-blue-600', tint: 'bg-gradient-to-br from-rose-50/50 via-white to-blue-50/60' },
              3: { strip: 'from-teal-500 to-amber-500', tint: 'bg-gradient-to-br from-teal-50/50 via-white to-amber-50/60' },
              4: { strip: 'from-indigo-500 to-cyan-500', tint: 'bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/60' },
              5: { strip: 'from-emerald-500 to-sky-500', tint: 'bg-gradient-to-br from-emerald-50/50 via-white to-sky-50/60' },
              6: { strip: 'from-amber-500 to-teal-600', tint: 'bg-gradient-to-br from-amber-50/60 via-white to-teal-50/60' },
            };
            const theme = cardTintMap[mission.id] || cardTintMap[1];

            return (
              <div
                key={mission.id}
                className={`relative overflow-hidden flex flex-col justify-between rounded-2xl border p-5 pt-6 transition-all ${
                  isCompleted
                    ? 'border-teal-300 bg-gradient-to-br from-teal-50/80 via-white to-emerald-50/70 shadow-sm'
                    : isUnlocked
                      ? `border-sky-300 ${theme.tint} shadow-sm hover:border-sky-500`
                      : 'border-slate-200 bg-white/80 opacity-85'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${theme.strip}`}
                />
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-sky-800">
                      Misi {mission.id} · {mission.stage}
                    </span>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 text-teal-700 font-bold">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Selesai</span>
                      </span>
                    ) : !isUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Terkunci</span>
                      </span>
                    ) : (
                      <span className="text-amber-700 font-bold">Siap Dimainkan</span>
                    )}
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 mt-2">
                    {mission.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{mission.goal}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    Lencana: {mission.badgeName}
                  </span>

                  <button
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => {
                      playSfx('navigate');
                      onNavigate(mission.pageId);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                      isUnlocked
                        ? isCompleted
                          ? 'bg-teal-600 text-white hover:bg-teal-700 cursor-pointer'
                          : 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isCompleted ? 'Ulangi' : isUnlocked ? 'Mulai' : 'Terkunci'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Secondary Learning Stations */}
      <section aria-labelledby="heading-aktivitas">
        <h2 id="heading-aktivitas" className="font-display text-xl font-bold text-slate-900 mb-4">
          Rangkuman, Evaluasi, Refleksi & Penghargaan
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => {
              playSfx('navigate');
              onNavigate('summary');
            }}
            className="text-left rounded-2xl border border-slate-200 bg-white p-5 hover:border-sky-400 transition-colors cursor-pointer"
          >
            <BookOpen className="h-6 w-6 text-sky-600" aria-hidden="true" />
            <div className="font-display text-base font-bold text-slate-900 mt-3">Rangkuman Materi</div>
            <p className="mt-1 text-xs text-slate-600">Infografis ringkas semua konsep magnet.</p>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('navigate');
              onNavigate('quiz');
            }}
            className="text-left rounded-2xl border border-amber-200 bg-amber-50/70 p-5 hover:border-amber-400 transition-colors cursor-pointer"
          >
            <ClipboardCheck className="h-6 w-6 text-amber-600" aria-hidden="true" />
            <div className="font-display text-base font-bold text-slate-900 mt-3">Kuis Evaluasi (12 Soal)</div>
            <p className="mt-1 text-xs text-slate-600">
              {progress.quizBestResult
                ? `Skor terbaikmu: ${progress.quizBestResult.percentage}%`
                : 'Uji pemahamanmu dan raih skor tertinggi!'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('navigate');
              onNavigate('reflection');
            }}
            className="text-left rounded-2xl border border-teal-200 bg-teal-50/60 p-5 hover:border-teal-400 transition-colors cursor-pointer"
          >
            <MessageSquareHeart className="h-6 w-6 text-teal-600" aria-hidden="true" />
            <div className="font-display text-base font-bold text-slate-900 mt-3">Refleksi Belajar</div>
            <p className="mt-1 text-xs text-slate-600">Ceritakan pengalaman dan perasaan belajarmu.</p>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('navigate');
              onNavigate('awards');
            }}
            className="text-left rounded-2xl border border-orange-200 bg-orange-50/70 p-5 hover:border-orange-400 transition-colors cursor-pointer"
          >
            <Award className="h-6 w-6 text-orange-600" aria-hidden="true" />
            <div className="font-display text-base font-bold text-slate-900 mt-3">
              Lencana & Sertifikat ({earnedBadges.length}/6)
            </div>
            <p className="mt-1 text-xs text-slate-600">Lihat koleksi lencana dan sertifikat ilmuwan cilik.</p>
          </button>
        </div>
      </section>

      {/* Subtle footer developer credit card */}
      <footer className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-xs text-slate-600">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
          <span>
            Pengembang MPI: <strong>{TEACHER_DEVELOPER_PROFILE.nama}</strong> · {TEACHER_DEVELOPER_PROFILE.instansi}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onNavigate('apersepsi');
            }}
            className="font-semibold text-sky-700 hover:underline cursor-pointer"
          >
            Ulangi Apersepsi
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onOpenInfo('profil');
            }}
            className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:underline cursor-pointer"
          >
            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Lihat Profil Lengkap</span>
          </button>
        </div>
      </footer>
    </main>
  );
};
