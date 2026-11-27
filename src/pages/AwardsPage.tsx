import React from 'react';
import { ArrowLeft, Award, Lock, Printer, Sparkles } from 'lucide-react';
import { MISSIONS, TEACHER_DEVELOPER_PROFILE } from '../data/curriculum';
import type { StudentProgress } from '../types/mpi';
import { computeEarnedBadges } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';

interface AwardsPageProps {
  progress: StudentProgress;
  onBackToDashboard: () => void;
}

export const AwardsPage: React.FC<AwardsPageProps> = ({ progress, onBackToDashboard }) => {
  const { playSfx } = useNarrator();
  const earnedBadges = computeEarnedBadges(progress);
  const allEarned = earnedBadges.length === MISSIONS.length;

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 pb-28 sm:px-6 space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onBackToDashboard();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:underline cursor-pointer mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke Peta Misi</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            Penghargaan & Sertifikat Ilmuwan Cilik
          </h1>
        </div>

        <button
          type="button"
          onClick={() => {
            playSfx('click');
            window.print();
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer print:hidden"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Cetak Sertifikat</span>
        </button>
      </div>

      {/* 6 Collectible Badges */}
      <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs">
        <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
          Koleksi Lencana Petualangan ({earnedBadges.length}/6)
        </h2>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((m) => {
            const unlocked = earnedBadges.includes(m.badgeId);
            return (
              <div
                key={m.badgeId}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 ${
                  unlocked
                    ? 'border-amber-300 bg-amber-50/70'
                    : 'border-slate-200 bg-slate-50 opacity-75'
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                    unlocked ? 'bg-amber-400 text-slate-950' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {unlocked ? (
                    <Award className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Lock className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-sky-800">
                    {unlocked ? 'Lencana Diraih' : `Selesaikan Misi ${m.id}`}
                  </div>
                  <h3 className="font-display text-sm font-extrabold text-slate-900">
                    {m.badgeName}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">{m.badgeDesc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Certificate of Achievement */}
      <section className="rounded-3xl border-4 border-amber-300 bg-white p-6 sm:p-10 shadow-md text-center space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-sky-700">
          <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
          <span>Sertifikat Penghargaan · {TEACHER_DEVELOPER_PROFILE.kelasFase}</span>
        </div>

        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          ILMUWAN CILIK PETUALANGAN MAGNET
        </h2>

        <p className="text-sm text-slate-600">Diberikan dengan bangga kepada:</p>

        <div className="mx-auto max-w-md border-b-2 border-sky-300 pb-2 font-display text-2xl sm:text-3xl font-extrabold text-sky-800">
          {progress.studentName || 'Ilmuwan Cilik Hebat'}
        </div>

        <p className="mx-auto max-w-xl text-sm text-slate-700 leading-relaxed">
          {allEarned
            ? 'Telah berhasil menyelesaikan seluruh enam misi penyelidikan gaya magnet dengan penuh semangat, rasa ingin tahu, dan ketelitian!'
            : `Telah menyelesaikan ${earnedBadges.length} dari 6 misi penyelidikan gaya magnet. Selesaikan semua misi untuk melengkapi seluruh lencana!`}
        </p>

        <div className="mx-auto grid max-w-lg grid-cols-2 gap-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-center">
          <div>
            <div className="text-xs text-slate-600">Misi Diselesaikan</div>
            <div className="font-mono text-xl font-extrabold tabular-nums text-sky-800">
              {progress.completedMissions.length} / 6
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-600">Skor Terbaik Kuis</div>
            <div className="font-mono text-xl font-extrabold tabular-nums text-teal-700">
              {progress.quizBestResult ? `${progress.quizBestResult.percentage}%` : 'Belum Kuis'}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div>{TEACHER_DEVELOPER_PROFILE.instansi}</div>
          <div className="font-semibold text-slate-800">
            Guru & Pengembang MPI: {TEACHER_DEVELOPER_PROFILE.nama}
          </div>
        </div>
      </section>
    </main>
  );
};
