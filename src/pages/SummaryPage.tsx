import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Layers, Magnet, Pause, Sparkles, Volume2 } from 'lucide-react';
import { MAGNET_SHAPES, NARRATOR_SCRIPTS } from '../data/curriculum';
import { useNarrator } from '../audio/NarratorContext';
import { MagnetShapeSvg } from '../components/MagnetSvgArt';

interface SummaryPageProps {
  onBackToDashboard: () => void;
  onGoToQuiz: () => void;
}

const TEACHER_SUMMARY_MP3 = '/assets/aistudio/Pembelajaran_kelas_4_SD_Mapel_IPAS_materi_Gaya_magnet_046fd014.mp3';

export const SummaryPage: React.FC<SummaryPageProps> = ({
  onBackToDashboard,
  onGoToQuiz,
}) => {
  const { playSfx, speak, stopNarrator, setExternalMediaActive } = useNarrator();
  const [playingMp3, setPlayingMp3] = useState(false);
  const mp3AudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (mp3AudioRef.current) {
        mp3AudioRef.current.pause();
        mp3AudioRef.current.src = '';
        mp3AudioRef.current = null;
      }
      setExternalMediaActive(false);
    };
  }, [setExternalMediaActive]);

  const toggleTeacherMp3 = () => {
    playSfx('click');
    if (playingMp3 && mp3AudioRef.current) {
      mp3AudioRef.current.pause();
      setPlayingMp3(false);
      setExternalMediaActive(false);
      return;
    }

    stopNarrator();
    if (!mp3AudioRef.current) {
      const audio = new Audio(TEACHER_SUMMARY_MP3);
      audio.onended = () => {
        setPlayingMp3(false);
        setExternalMediaActive(false);
      };
      audio.onerror = () => {
        setPlayingMp3(false);
        setExternalMediaActive(false);
        speak(NARRATOR_SCRIPTS.summary, { force: true });
      };
      mp3AudioRef.current = audio;
    }

    setExternalMediaActive(true);
    mp3AudioRef.current
      .play()
      .then(() => {
        setPlayingMp3(true);
      })
      .catch(() => {
        setPlayingMp3(false);
        setExternalMediaActive(false);
        speak(NARRATOR_SCRIPTS.summary, { force: true });
      });
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 pb-28 sm:px-6 space-y-6">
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
            Rangkuman Materi: Menyelidiki Gaya Magnet
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleTeacherMp3}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold cursor-pointer transition-colors ${
              playingMp3
                ? 'border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200'
                : 'border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100'
            }`}
          >
            {playingMp3 ? (
              <Pause className="h-4 w-4 text-amber-800" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
            )}
            <span>{playingMp3 ? 'Jeda Audio Bu Guru (MP3)' : 'Putar Audio Bu Guru (MP3)'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              if (mp3AudioRef.current && playingMp3) {
                mp3AudioRef.current.pause();
                setPlayingMp3(false);
                setExternalMediaActive(false);
              }
              speak(NARRATOR_SCRIPTS.summary, { force: true });
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-teal-50 px-4 py-2 text-xs font-bold text-teal-900 hover:bg-teal-100 cursor-pointer"
          >
            <Volume2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
            <span>Dengarkan Ringkasan Singkat</span>
          </button>
        </div>
      </div>

      {/* Top 3 Core Pillars */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <section className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-sky-700 font-bold text-sm">
            <Magnet className="h-5 w-5" aria-hidden="true" />
            <span>1. Pengertian Gaya Magnet</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            Gaya magnet adalah gaya yang ditimbulkan oleh tarikan dan dorongan magnet. Magnet mampu menarik benda berbahan besi dan baja di sekitarnya tanpa harus bersentuhan langsung.
          </p>
        </section>

        <section className="rounded-2xl border border-teal-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-teal-700 font-bold text-sm">
            <Compass className="h-5 w-5" aria-hidden="true" />
            <span>2. Sifat-Sifat Magnet</span>
          </div>
          <ul className="text-sm text-slate-700 space-y-1 list-disc pl-4">
            <li>Memiliki 2 kutub: <strong>Utara (U)</strong> dan <strong>Selatan (S)</strong>.</li>
            <li>Kutub senama (U-U / S-S) <strong>tolak-menolak</strong>.</li>
            <li>Kutub tidak senama (U-S) <strong>tarik-menarik</strong>.</li>
            <li>Gaya magnet menembus penghalang tipis.</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-white p-5 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
            <Layers className="h-5 w-5" aria-hidden="true" />
            <span>3. Tiga Jenis Sifat Kemagnetan</span>
          </div>
          <ul className="text-sm text-slate-700 space-y-1 list-disc pl-4">
            <li><strong>Feromagnetik:</strong> ditarik kuat (besi, baja, nikel).</li>
            <li><strong>Paramagnetik:</strong> ditarik sangat lemah (aluminium, platina).</li>
            <li><strong>Diamagnetik:</strong> tidak ditarik (kayu, kaca, plastik, tembaga).</li>
          </ul>
        </section>
      </div>

      {/* 6 Magnet Shapes Visual Grid */}
      <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs">
        <h2 className="font-display text-lg font-bold text-slate-900 mb-4">
          4. Enam Bentuk Magnet
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MAGNET_SHAPES.map((s) => (
            <div
              key={s.id}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-sky-50/40 p-3 text-center"
            >
              <MagnetShapeSvg shape={s.id} className="w-20 h-16" />
              <div className="mt-2 text-xs font-bold text-slate-900">{s.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Everyday Benefits */}
      <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs space-y-3">
        <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" aria-hidden="true" />
          <span>5. Manfaat Magnet dalam Kehidupan Sehari-Hari</span>
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 text-sm text-slate-700">
          <div className="rounded-xl border border-slate-200 p-3.5">
            <strong>Kompas:</strong> Memakai magnet jarum sebagai penunjuk arah mata angin.
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <strong>Pintu Kulkas:</strong> Menjaga pintu tertutup rapat agar udara dingin terjaga.
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <strong>Speaker & TV:</strong> Memakai magnet cincin untuk menghasilkan getaran suara.
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <strong>Dinamo Sepeda:</strong> Menghasilkan energi listrik untuk menyalakan lampu sepeda.
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <strong>Kipas Angin:</strong> Memanfaatkan motor listrik bermagnet untuk memutar baling-baling.
          </div>
          <div className="rounded-xl border border-slate-200 p-3.5">
            <strong>Bel Listrik:</strong> Memakai elektromagnet untuk membunyikan lonceng sekolah.
          </div>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            playSfx('navigate');
            onGoToQuiz();
          }}
          className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-6 py-3.5 text-base font-extrabold text-slate-950 shadow-sm hover:bg-amber-300 cursor-pointer"
        >
          <span>Mulai Kuis Evaluasi (12 Soal)</span>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
};
