import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookHeart,
  CheckCircle2,
  Compass,
  Music,
  PauseCircle,
  PlayCircle,
  Refrigerator,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  DOA_BELAJAR,
  LAGU_TANAH_AIRKU,
  NARRATOR_SCRIPTS,
  TEACHER_DEVELOPER_PROFILE,
} from '../data/curriculum';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion } from '../components/MagoCompanion';

interface ApersepsiPageProps {
  onCompleteApersepsi: () => void;
}

type IntroStep = 'pendahuluan' | 'apersepsi' | 'lagu';

const EVERYDAY_MYSTERIES = [
  {
    id: 'peniti',
    title: 'Peniti Menempel di Magnet',
    clue: 'Saat kotak peniti terjatuh di lantai, cukup dekatkan magnet dan seluruh peniti langsung melompat menempel!',
    icon: Sparkles,
  },
  {
    id: 'kulkas',
    title: 'Pintu Kulkas Menutup Rapat',
    clue: 'Pernahkah kamu merasakan tarikan lembut saat menutup pintu kulkas? Di dalam karet pintunya ada magnet lho!',
    icon: Refrigerator,
  },
  {
    id: 'kompas',
    title: 'Jarum Kompas Menunjuk Arah',
    clue: 'Pendaki gunung tidak tersesat karena jarum magnet di dalam kompas selalu menunjuk arah Utara dan Selatan.',
    icon: Compass,
  },
];

export const ApersepsiPage: React.FC<ApersepsiPageProps> = ({ onCompleteApersepsi }) => {
  const { playSfx, speak, stopNarrator, setExternalMediaActive } = useNarrator();
  const [step, setStep] = useState<IntroStep>('pendahuluan');
  const [doaChecked, setDoaChecked] = useState(false);
  const [singChecked, setSingChecked] = useState(false);
  const [bgmPausedForVideo, setBgmPausedForVideo] = useState(false);
  const [activeMystery, setActiveMystery] = useState<string>('peniti');
  const [prediction, setPrediction] = useState<'semua' | 'tidak_semua' | null>(null);

  const goToStep = (nextStep: IntroStep) => {
    setStep(nextStep);
    if (nextStep !== 'lagu') {
      setBgmPausedForVideo(false);
    }
    if (nextStep === 'pendahuluan') {
      speak(NARRATOR_SCRIPTS.apersepsi, { interrupt: true });
    } else if (nextStep === 'apersepsi') {
      speak(NARRATOR_SCRIPTS.apersepsiStep2, { interrupt: true });
    } else {
      speak(NARRATOR_SCRIPTS.apersepsiLagu, { interrupt: true });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    setExternalMediaActive(step === 'lagu' && bgmPausedForVideo);
  }, [step, bgmPausedForVideo, setExternalMediaActive]);

  useEffect(() => {
    const handleWindowBlur = () => {
      if (step !== 'lagu') return;
      window.setTimeout(() => {
        if (document.activeElement?.tagName === 'IFRAME') {
          setBgmPausedForVideo(true);
          stopNarrator();
        }
      }, 60);
    };
    window.addEventListener('blur', handleWindowBlur);
    return () => {
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [step, stopNarrator]);

  useEffect(() => {
    return () => {
      setExternalMediaActive(false);
    };
  }, [setExternalMediaActive]);

  const handleToggleBgmForVideo = () => {
    playSfx('click');
    setBgmPausedForVideo((prev) => {
      const next = !prev;
      if (next) {
        stopNarrator();
      }
      return next;
    });
  };

  const handlePrediction = (choice: 'semua' | 'tidak_semua') => {
    setPrediction(choice);
    if (choice === 'tidak_semua') {
      playSfx('correct');
      speak(
        'Wah, tebakanmu cerdas sekali! Memang tidak semua benda bisa ditarik magnet. Ayo lanjut ke lagu nasional lalu buktikan langsung di enam misi laboratorium!',
        { force: true }
      );
    } else {
      playSfx('click');
      speak(
        'Menarik sekali dugaanmu! Apakah benar semua benda dapat ditarik magnet? Ayo kita selidiki dan buktikan bersama di laboratorium MAGO!',
        { force: true }
      );
    }
  };

  const pageHeading =
    step === 'pendahuluan'
      ? 'Salam, Doa, dan Semangat Belajar'
      : step === 'apersepsi'
        ? 'Misteri Magnet di Sekitar Kita'
        : `Menyanyikan Lagu Nasional: ${LAGU_TANAH_AIRKU.judul}`;

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 pb-28 sm:px-6 space-y-6">
      {/* Header & 3-Step Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200/80 bg-white/92 p-4 sm:p-5 shadow-xs">
        <div>
          <div className="text-xs font-semibold text-sky-700">
            Tahap Pembuka · 1. Pendahuluan · 2. Apersepsi · 3. Menyanyikan Lagu Nasional
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
            {pageHeading}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-sky-100/90 p-1">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              goToStep('pendahuluan');
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
              step === 'pendahuluan' ? 'bg-white text-sky-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Pendahuluan
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              goToStep('apersepsi');
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
              step === 'apersepsi' ? 'bg-white text-sky-800 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Apersepsi
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              goToStep('lagu');
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
              step === 'lagu' ? 'bg-white text-rose-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. Menyanyikan Lagu Nasional
          </button>
        </div>
      </div>

      {/* STEP 1: PENDAHULUAN */}
      {step === 'pendahuluan' && (
        <div className="space-y-6">
          <MagoCompanion
            mood="happy"
            message="Assalamualaikum dan salam semangat! Sebelum kita menyelidiki misteri magnet, mari berdoa dulu bersama Bu Guru Risa agar ilmu kita bermanfaat!"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Doa Sebelum Belajar */}
            <section className="rounded-2xl border border-sky-200 bg-white/95 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-teal-700 font-bold text-sm">
                  <BookHeart className="h-5 w-5" aria-hidden="true" />
                  <span>Doa Sebelum Belajar</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Sebelum memulai penyelidikan sains hari ini, mari berdoa dengan khusyuk agar diberi pemahaman yang baik.
                </p>

                <div className="mt-4 rounded-2xl border border-teal-100 bg-teal-50/75 p-4 text-center space-y-2.5">
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-loose" dir="rtl" lang="ar">
                    {DOA_BELAJAR.arabic}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-teal-900 italic">
                    {DOA_BELAJAR.latin}
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">{DOA_BELAJAR.arti}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSfx('correct');
                  setDoaChecked(true);
                }}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors cursor-pointer ${
                  doaChecked
                    ? 'bg-teal-600 text-white'
                    : 'border border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{doaChecked ? 'Aamiin! Saya Sudah Berdoa' : 'Tandai Sudah Berdoa (Aamiin)'}</span>
              </button>
            </section>

            {/* Tujuan Belajar & Langkah Petualangan */}
            <section className="rounded-2xl border border-sky-200 bg-white/95 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sky-700 font-bold text-sm">
                  <Target className="h-5 w-5" aria-hidden="true" />
                  <span>Tujuan Petualangan Hari Ini</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Dalam topik <strong>{TEACHER_DEVELOPER_PROFILE.topik}</strong>, kamu akan melakukan 6 misi seru bersama Bu Guru Risa dan robot MAGO:
                </p>
                <ul className="space-y-2.5">
                  {TEACHER_DEVELOPER_PROFILE.tujuanPembelajaran.map((tujuan) => (
                    <li
                      key={tujuan}
                      className="flex items-start gap-2.5 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-sm text-slate-800"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                      <span>{tujuan}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs sm:text-sm text-amber-950">
                  <strong>Alur Pembukaan:</strong> Setelah berdoa di tahap Pendahuluan ini, kita akan mengamati fenomena magnet di tahap <strong>Apersepsi</strong> lalu bernyanyi bersama di tahap <strong>Menyanyikan Lagu Nasional</strong>!
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSfx('navigate');
                  goToStep('apersepsi');
                }}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-sky-700 cursor-pointer"
              >
                <span>Lanjut ke 2. Apersepsi</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </section>
          </div>
        </div>
      )}

      {/* STEP 2: APERSEPSI */}
      {step === 'apersepsi' && (
        <div className="space-y-6">
          <MagoCompanion
            mood="thinking"
            message="Coba amati benda-benda di bawah ini! Pernahkah kamu melihat pintu kulkas menutup sendiri dengan rapat, atau peniti melompat menempel ke magnet?"
          />

          {/* 3 Everyday Mystery Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {EVERYDAY_MYSTERIES.map((m) => {
              const Icon = m.icon;
              const selected = activeMystery === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setActiveMystery(m.id);
                  }}
                  className={`text-left rounded-2xl border p-5 transition-all cursor-pointer ${
                    selected
                      ? 'border-sky-500 bg-sky-50/95 shadow-sm'
                      : 'border-slate-200 bg-white/95 hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-base font-bold text-slate-900">{m.title}</h2>
                  </div>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed">{m.clue}</p>
                </button>
              );
            })}
          </div>

          {/* Interactive Prediction Question */}
          <section className="rounded-2xl border border-amber-200 bg-amber-50/90 p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Pertanyaan Pemantik Sebelum Bereksperimen:
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-800">
              Menurutmu, apakah <strong>semua benda</strong> di sekitar kita dapat ditarik oleh magnet?
            </p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => handlePrediction('semua')}
                className={`rounded-xl px-5 py-3 text-sm font-bold transition-colors cursor-pointer ${
                  prediction === 'semua'
                    ? 'bg-sky-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-sky-50'
                }`}
              >
                Ya, semua benda bisa ditarik magnet
              </button>
              <button
                type="button"
                onClick={() => handlePrediction('tidak_semua')}
                className={`rounded-xl px-5 py-3 text-sm font-bold transition-colors cursor-pointer ${
                  prediction === 'tidak_semua'
                    ? 'bg-teal-700 text-white'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-teal-50'
                }`}
              >
                Tidak, hanya benda tertentu saja
              </button>
            </div>

            {prediction && (
              <div className="mt-4 rounded-xl border border-sky-200 bg-white p-4 text-sm text-slate-800">
                {prediction === 'tidak_semua'
                  ? 'Tebakanmu tepat! Hanya benda berbahan tertentu (seperti besi dan baja) yang ditarik kuat magnet. Ayo lanjut menyanyikan lagu nasional lalu buktikan di laboratorium!'
                  : 'Dugaan yang bagus untuk diuji! Mari kita nyanyikan lagu nasional dulu lalu lakukan percobaan nyata di Misi 1!'}
              </div>
            )}
          </section>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                goToStep('pendahuluan');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke 1. Pendahuluan</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                goToStep('lagu');
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-sky-700 cursor-pointer"
            >
              <span>Lanjut ke 3. Menyanyikan Lagu Nasional</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: MENYANYIKAN LAGU NASIONAL */}
      {step === 'lagu' && (
        <div className="space-y-6">
          <MagoCompanion
            mood="celebrate"
            message="Hebat! Sebelum memasuki 6 misi petualangan, yuk berdiri tegak atau duduk rapi dan bernyanyi lagu nasional Tanah Airku bersama-sama dengan penuh semangat!"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* YouTube Video Card */}
            <section className="lg:col-span-7 rounded-2xl border border-rose-200 bg-white/95 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-sm">
                    <Music className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Video Lagu Nasional: {LAGU_TANAH_AIRKU.judul}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    Ciptaan {LAGU_TANAH_AIRKU.pencipta}
                  </span>
                </div>

                <div className="mt-3 overflow-hidden rounded-2xl border border-amber-200 bg-slate-900 shadow-xs aspect-video">
                  <iframe
                    src={LAGU_TANAH_AIRKU.youtubeEmbedUrl}
                    title={`Video Lagu Nasional ${LAGU_TANAH_AIRKU.judul} - Ciptaan ${LAGU_TANAH_AIRKU.pencipta}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleToggleBgmForVideo}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    bgmPausedForVideo
                      ? 'border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100'
                      : 'border-amber-300 bg-amber-100 text-amber-950 hover:bg-amber-200'
                  }`}
                >
                  {bgmPausedForVideo ? (
                    <>
                      <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Putar Lagi Musik Latar</span>
                    </>
                  ) : (
                    <>
                      <PauseCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Jeda Musik Latar Saat Bernyanyi</span>
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Lyrics & Singing Confirmation */}
            <section className="lg:col-span-5 rounded-2xl border border-amber-200 bg-white/95 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Lirik Lagu “{LAGU_TANAH_AIRKU.judul}”
                </h2>
                <p className="mt-1 text-xs text-slate-500">Ciptaan {LAGU_TANAH_AIRKU.pencipta}</p>

                <div className="mt-4 rounded-2xl border border-amber-200 bg-gradient-to-br from-rose-50/70 via-amber-50/70 to-white p-5 space-y-2 text-center">
                  {LAGU_TANAH_AIRKU.bait.map((line) => (
                    <p key={line} className="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSfx('correct');
                  setSingChecked(true);
                }}
                className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition-colors cursor-pointer ${
                  singChecked
                    ? 'bg-rose-600 text-white'
                    : 'border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>{singChecked ? 'Hebat! Saya Sudah Bernyanyi Bersama' : 'Tandai Sudah Bernyanyi Bersama'}</span>
              </button>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                goToStep('apersepsi');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke 2. Apersepsi</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                setBgmPausedForVideo(false);
                onCompleteApersepsi();
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-sky-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-sky-700 cursor-pointer"
            >
              <span>Masuk ke Peta 6 Misi</span>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
