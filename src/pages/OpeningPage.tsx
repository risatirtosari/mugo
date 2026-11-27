import React, { useState } from 'react';
import { HelpCircle, Play, Sparkles, UserCheck, Volume2 } from 'lucide-react';
import { useNarrator } from '../audio/NarratorContext';
import { TEACHER_DEVELOPER_PROFILE } from '../data/curriculum';
import { WalkingMagoRobot } from '../components/WalkingMagoRobot';

interface OpeningPageProps {
  studentName: string;
  onChangeName: (name: string) => void;
  onStartAdventure: () => void;
  onOpenInfo: (tab: 'profil' | 'petunjuk') => void;
  onOpenAudio: () => void;
}

export const OpeningPage: React.FC<OpeningPageProps> = ({
  studentName,
  onChangeName,
  onStartAdventure,
  onOpenInfo,
  onOpenAudio,
}) => {
  const { unlockAudio, playSfx } = useNarrator();
  const [heroImgError, setHeroImgError] = useState(false);

  const hasStudentName = studentName.trim().length > 0;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-sky-500 via-sky-600 to-teal-600 flex items-center">
      {/* Background illustration with controlled left scrim */}
      {!heroImgError && (
        <img
          src="/src/assets/images/hero_sd_hijab_1795775348296.jpg"
          alt="Ilustrasi murid SD berseragam merah putih dan berhijab di laboratorium sains Petualangan Magnet"
          referrerPolicy="no-referrer"
          onError={() => setHeroImgError(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-sky-950/85 via-sky-900/70 to-sky-900/20"
      />

      {/* Top-right utility buttons: Petunjuk, Profil Guru, Audio */}
      <header className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            unlockAudio();
            playSfx('click');
            onOpenInfo('petunjuk');
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/35 bg-sky-950/80 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-sky-900/80 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
        >
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>Petunjuk</span>
        </button>

        <button
          type="button"
          onClick={() => {
            unlockAudio();
            playSfx('click');
            onOpenInfo('profil');
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/35 bg-sky-950/80 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-sky-900/80 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
        >
          <UserCheck className="h-4 w-4" aria-hidden="true" />
          <span>Profil Guru</span>
        </button>

        <button
          type="button"
          onClick={() => {
            unlockAudio();
            playSfx('click');
            onOpenAudio();
          }}
          aria-label="Pengaturan Audio"
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/35 bg-sky-950/80 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-sky-900/80 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
        >
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          <span>Audio</span>
        </button>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-20 pb-8 sm:px-8 sm:pt-24 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left column: Title, story hook, student name & single primary CTA */}
          <div className="lg:col-span-7 text-white space-y-5">
            <div className="text-xs sm:text-sm font-semibold tracking-wide text-amber-300">
              {TEACHER_DEVELOPER_PROFILE.mataPelajaran} · {TEACHER_DEVELOPER_PROFILE.kelasFase} · Topik 2
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-balance">
              PETUALANGAN MAGNET
            </h1>

            <p className="font-display text-xl sm:text-2xl font-semibold text-sky-100">
              Misi Menjadi Ilmuwan Cilik
            </p>

            <p className="max-w-xl text-sm sm:text-base text-sky-50/95 leading-relaxed">
              Bergabunglah bersama robot <strong>MAGO</strong> dan <strong>Bu Guru Risa</strong> untuk menyelidiki rahasia gaya magnet, sifat kutub, bentuk-bentuk magnet, serta manfaatnya dalam kehidupan sehari-hari!
            </p>

            {/* Student Name input (required before starting) */}
            <div className="max-w-sm">
              <label htmlFor="student-name-input" className="block text-xs font-semibold text-sky-100 mb-1.5">
                Nama Ilmuwan Cilik <span className="text-amber-300">*</span> (wajib diisi untuk memulai &amp; sertifikat)
              </label>
              <input
                id="student-name-input"
                type="text"
                required
                value={studentName}
                onChange={(e) => onChangeName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && hasStudentName) {
                    unlockAudio();
                    playSfx('missionComplete');
                    onStartAdventure();
                  }
                }}
                placeholder="Tulis namamu di sini dulu..."
                maxLength={40}
                className="w-full rounded-xl border border-white/30 bg-white/95 px-4 py-2.5 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              {!hasStudentName && (
                <p className="mt-1.5 text-xs font-semibold text-amber-200">
                  Isi namamu terlebih dahulu agar tombol Mulai Petualangan aktif!
                </p>
              )}
            </div>

            {/* Single Primary CTA */}
            <div className="pt-1">
              <button
                type="button"
                data-start="true"
                disabled={!hasStudentName}
                onClick={() => {
                  if (!hasStudentName) return;
                  unlockAudio();
                  playSfx('missionComplete');
                  onStartAdventure();
                }}
                className={`inline-flex items-center gap-2.5 rounded-2xl px-7 py-4 text-base font-extrabold transition-all whitespace-nowrap ${
                  hasStudentName
                    ? 'bg-amber-400 text-slate-950 shadow-lg hover:bg-amber-300 active:scale-[0.98] cursor-pointer'
                    : 'border border-white/25 bg-amber-300/40 text-white/75 cursor-not-allowed'
                }`}
              >
                <Play
                  className={`h-5 w-5 ${hasStudentName ? 'fill-slate-950' : 'fill-white/60'}`}
                  aria-hidden="true"
                />
                <span>MULAI PETUALANGAN</span>
              </button>
            </div>

            <div className="pt-2 text-xs text-sky-100/90">
              Dikembangkan oleh {TEACHER_DEVELOPER_PROFILE.nama} · {TEACHER_DEVELOPER_PROFILE.instansi}
            </div>
          </div>

          {/* Right column: Open Walking MAGO Mascot without rigid white background */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end lg:self-end">
            <div className="w-full max-w-xs text-center">
              <WalkingMagoRobot mode="patrol" mood="happy" />

              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-sky-950/60 border border-white/20 px-3 py-1 text-xs font-bold text-amber-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                <span>6 Misi Seru · Simulasi &amp; Kuis</span>
              </div>
              <p className="mt-2 rounded-2xl bg-sky-950/65 border border-white/20 px-4 py-2.5 text-xs sm:text-sm text-sky-50 leading-relaxed shadow-md">
                “Hai teman-teman! Aku <strong>MAGO</strong>. Yuk selesaikan enam misi laboratorium magnet bersama Bu Guru!”
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
