import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RefreshCw, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { PoleType } from '../types/mpi';
import { evaluatePoleInteraction } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion, type MagoMood } from '../components/MagoCompanion';

interface Mission2PageProps {
  isCompleted: boolean;
  onCompleteMission: () => void;
  onBackToDashboard: () => void;
  onNextMission: () => void;
}

export const Mission2Page: React.FC<Mission2PageProps> = ({
  isCompleted,
  onCompleteMission,
  onBackToDashboard,
  onNextMission,
}) => {
  const { playSfx, speak } = useNarrator();
  // Magnet A has left pole & right pole (facing pole is right)
  const [leftMagnetFlipped, setLeftMagnetFlipped] = useState(false); // false: U - S (facing S)
  // Magnet B has left pole (facing pole) & right pole
  const [rightMagnetFlipped, setRightMagnetFlipped] = useState(false); // false: U - S (facing U)
  const [leftFlipSeq, setLeftFlipSeq] = useState(0);
  const [rightFlipSeq, setRightFlipSeq] = useState(0);
  const [paperBarrier, setPaperBarrier] = useState(false);
  const [distance, setDistance] = useState(110);
  const [testedAttract, setTestedAttract] = useState(false);
  const [testedRepel, setTestedRepel] = useState(false);
  const [interactionPulse, setInteractionPulse] = useState(0);
  const [answerIdx, setAnswerIdx] = useState<number | null>(null);
  const [magoState, setMagoState] = useState<{ mood: MagoMood; msg: string }>({
    mood: 'explaining',
    msg: 'Ubah posisi kutub Magnet A dan Magnet B, lalu klik "Uji Interaksi Magnet!" untuk melihat gaya tarik atau tolaknya.',
  });

  const facingPoleA: PoleType = leftMagnetFlipped ? 'U' : 'S';
  const facingPoleB: PoleType = rightMagnetFlipped ? 'S' : 'U';
  const result = evaluatePoleInteraction(facingPoleA, facingPoleB, distance, 200);

  const handleTestInteraction = () => {
    setInteractionPulse((c) => c + 1);
    if (result.interaction === 'attract') {
      setDistance(24);
      playSfx('pull');
      setTestedAttract(true);
      const barrierNote = paperBarrier
        ? ' Meski terhalang kertas tipis, gaya magnet tetap menembus dan saling tarik-menarik!'
        : '';
      setMagoState({ mood: 'celebrate', msg: result.description + barrierNote });
      speak(result.description + barrierNote, { force: true });
    } else {
      playSfx('repel');
      setTestedRepel(true);
      setDistance(178);
      setMagoState({ mood: 'thinking', msg: result.description });
      speak(result.description, { force: true });
    }
  };

  const handleConclusion = (idx: number) => {
    setAnswerIdx(idx);
    if (idx === 0) {
      playSfx('missionComplete');
      setMagoState({
        mood: 'celebrate',
        msg: 'Sempurna! Kutub senama tolak-menolak, kutub tidak senama tarik-menarik. Kamu meraih lencana Ahli Kutub Magnet!',
      });
      speak('Hebat sekali! Kalian sudah menguasai sifat kutub magnet dengan tepat!', { force: true });
      onCompleteMission();
    } else {
      playSfx('wrong');
      setMagoState({
        mood: 'encourage',
        msg: 'Coba uji lagi kedua kutub di simulasi! Perhatikan saat U bertemu U atau S bertemu U.',
      });
      speak('Belum tepat, yuk perhatikan lagi hasil simulasi ketika kutub sama dan kutub berbeda bertemu!', {
        force: true,
      });
    }
  };

  const isAttract = result.interaction === 'attract';
  const isSnapClose = isAttract && distance <= 52;
  const isCloseRepel = !isAttract && distance <= 90;

  // Bounded responsive displacement so magnets stay fully visible inside the arena on all screen sizes
  const shiftFromCenterPx = isSnapClose
    ? paperBarrier
      ? 6
      : 2
    : Math.max(8, Math.round(((distance - 20) / 170) * 44));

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
            Misi 2: Mengenal Sifat-Sifat Magnet
          </h1>
        </div>
        <div className="text-xs font-semibold text-slate-600">
          Percobaan: {testedAttract ? 'Tarik ✓' : 'Tarik ·'} | {testedRepel ? 'Tolak ✓' : 'Tolak ·'}
        </div>
      </div>

      {/* 4 Key Properties */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: '1. Memiliki Dua Kutub',
            desc: 'Setiap magnet selalu mempunyai Kutub Utara (U) dan Kutub Selatan (S).',
          },
          {
            title: '2. Senama Tolak-Menolak',
            desc: 'Jika U bertemu U atau S bertemu S, kedua magnet saling mendorong menjauh.',
          },
          {
            title: '3. Tidak Senama Tarik-Menarik',
            desc: 'Jika U bertemu S, kedua magnet saling menarik hingga menempel.',
          },
          {
            title: '4. Menembus Penghalang Tipis',
            desc: 'Gaya magnet bekerja tanpa bersentuhan dan menembus kertas atau kaca tipis.',
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl border border-sky-200 bg-white p-4 shadow-xs">
            <h2 className="font-display text-sm font-bold text-sky-800">{card.title}</h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </section>

      {/* Two-Magnet Interactive Simulator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="lg:col-span-8 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              Simulasi Interaktif Dua Kutub Magnet
            </h2>
            <span
              className={`rounded-lg px-3 py-1 text-xs font-bold ${
                isAttract
                  ? 'bg-teal-100 text-teal-800'
                  : 'bg-orange-100 text-orange-800'
              }`}
            >
              {result.label} ({facingPoleA} ↔ {facingPoleB})
            </span>
          </div>

          {/* Animated Physics Arena */}
          <div className="relative h-60 overflow-hidden rounded-2xl border border-sky-200 lab-grid-bg bg-gradient-to-b from-sky-50/80 to-white flex items-center justify-center px-2 sm:px-6">
            {/* Animated Field Waves Backdrop */}
            <svg
              viewBox="0 0 260 120"
              className="pointer-events-none absolute inset-0 m-auto h-36 w-72 opacity-80"
              aria-hidden="true"
            >
              {isAttract ? (
                <>
                  <motion.path
                    d="M 85 40 Q 130 22 175 40"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    animate={{ strokeDashoffset: [18, 0], opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 85 60 L 175 60"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    animate={{ strokeDashoffset: [20, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 85 80 Q 130 98 175 80"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    animate={{ strokeDashoffset: [18, 0], opacity: [0.35, 1, 0.35] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                  />
                </>
              ) : (
                <>
                  <motion.path
                    d="M 105 26 Q 124 60 105 94"
                    fill="none"
                    stroke="#EA580C"
                    strokeWidth="3"
                    strokeDasharray="5 4"
                    animate={{ x: [-4, 2, -4], opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <motion.path
                    d="M 155 26 Q 136 60 155 94"
                    fill="none"
                    stroke="#EA580C"
                    strokeWidth="3"
                    strokeDasharray="5 4"
                    animate={{ x: [4, -2, 4], opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </>
              )}
            </svg>

            {/* Magnet A (fixed shrink-0 size — never shrinks on repeated tests or flips) */}
            <motion.div
              animate={{
                x: isCloseRepel
                  ? [-shiftFromCenterPx, -shiftFromCenterPx - 4, -shiftFromCenterPx]
                  : -shiftFromCenterPx,
                y: leftFlipSeq > 0 ? [0, -8, 0] : 0,
              }}
              transition={{
                x: { type: 'spring', stiffness: 260, damping: 18 },
                y: { duration: 0.28, ease: 'easeOut' },
              }}
              className="relative z-10 shrink-0 flex flex-col items-center"
            >
              <div
                className={`flex h-16 w-24 sm:w-36 shrink-0 overflow-hidden rounded-xl border-2 border-slate-800 shadow-md font-display font-extrabold text-white text-base sm:text-lg transition-shadow ${
                  isSnapClose ? 'ring-4 ring-teal-300/60' : ''
                }`}
              >
                <div
                  className={`flex-1 flex items-center justify-center transition-colors duration-200 ${
                    leftMagnetFlipped ? 'bg-blue-600' : 'bg-red-500'
                  }`}
                >
                  {leftMagnetFlipped ? 'S' : 'U'}
                </div>
                <div
                  className={`flex-1 flex items-center justify-center transition-colors duration-200 ${
                    leftMagnetFlipped ? 'bg-red-500' : 'bg-blue-600'
                  }`}
                >
                  {leftMagnetFlipped ? 'U' : 'S'}
                </div>
              </div>
              <span className="mt-1.5 text-[11px] font-bold text-slate-600">Magnet A</span>
            </motion.div>

            {/* Center interaction indicator / paper barrier */}
            <div className="relative z-20 shrink-0 flex flex-col items-center justify-center px-1">
              {paperBarrier && (
                <motion.div
                  initial={false}
                  animate={{ scaleY: 1, opacity: 1 }}
                  title="Lembaran Kertas Tipis"
                  className="h-32 w-3.5 rounded-sm border border-amber-500 bg-gradient-to-b from-amber-100 via-amber-50 to-amber-200 shadow-xs"
                />
              )}
              {isSnapClose && (
                <motion.div
                  key={`spark-${interactionPulse}`}
                  initial={{ scale: 0.7, opacity: 0.4 }}
                  animate={{ scale: [0.9, 1.25, 1], opacity: 1 }}
                  className="absolute -top-6 text-amber-500"
                  aria-hidden="true"
                >
                  <Sparkles className="w-6 h-6" />
                </motion.div>
              )}
              <motion.div
                animate={
                  isAttract
                    ? { scale: [1, 1.08, 1] }
                    : { x: [-2, 2, -2] }
                }
                transition={{ duration: 1.1, repeat: Infinity }}
                className={`mt-1 rounded-md px-1.5 py-0.5 text-[11px] font-extrabold whitespace-nowrap ${
                  isAttract ? 'bg-teal-600 text-white' : 'bg-orange-600 text-white'
                }`}
              >
                {isAttract ? '→ ← Tarik' : '← → Tolak'}
              </motion.div>
            </div>

            {/* Magnet B (fixed shrink-0 size — never shrinks on repeated tests or flips) */}
            <motion.div
              animate={{
                x: isCloseRepel
                  ? [shiftFromCenterPx, shiftFromCenterPx + 4, shiftFromCenterPx]
                  : shiftFromCenterPx,
                y: rightFlipSeq > 0 ? [0, -8, 0] : 0,
              }}
              transition={{
                x: { type: 'spring', stiffness: 260, damping: 18 },
                y: { duration: 0.28, ease: 'easeOut' },
              }}
              className="relative z-10 shrink-0 flex flex-col items-center"
            >
              <div
                className={`flex h-16 w-24 sm:w-36 shrink-0 overflow-hidden rounded-xl border-2 border-slate-800 shadow-md font-display font-extrabold text-white text-base sm:text-lg transition-shadow ${
                  isSnapClose ? 'ring-4 ring-teal-300/60' : ''
                }`}
              >
                <div
                  className={`flex-1 flex items-center justify-center transition-colors duration-200 ${
                    rightMagnetFlipped ? 'bg-blue-600' : 'bg-red-500'
                  }`}
                >
                  {rightMagnetFlipped ? 'S' : 'U'}
                </div>
                <div
                  className={`flex-1 flex items-center justify-center transition-colors duration-200 ${
                    rightMagnetFlipped ? 'bg-red-500' : 'bg-blue-600'
                  }`}
                >
                  {rightMagnetFlipped ? 'U' : 'S'}
                </div>
              </div>
              <span className="mt-1.5 text-[11px] font-bold text-slate-600">Magnet B</span>
            </motion.div>

            {/* Bottom status hint */}
            <div className="absolute bottom-2 inset-x-0 text-center text-[11px] font-semibold text-slate-600 pointer-events-none">
              {isSnapClose
                ? paperBarrier
                  ? 'Gaya magnet menembus kertas tipis — kedua kutub saling menempel!'
                  : 'Kutub berbeda saling tarik-menarik dan menempel kuat!'
                : !isAttract
                  ? 'Kutub senama saling tolak-menolak menjauh!'
                  : 'Geser mendekat atau tekan Uji Interaksi Magnet'}
            </div>
          </div>

          {/* Controls */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setLeftMagnetFlipped((v) => !v);
                setLeftFlipSeq((c) => c + 1);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-sky-50 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4 text-sky-600" aria-hidden="true" />
              <span>Balik Kutub Magnet A</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setRightMagnetFlipped((v) => !v);
                setRightFlipSeq((c) => c + 1);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-800 hover:bg-sky-50 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4 text-teal-600" aria-hidden="true" />
              <span>Balik Kutub Magnet B</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setPaperBarrier((v) => !v);
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold cursor-pointer ${
                paperBarrier
                  ? 'border-amber-400 bg-amber-100 text-amber-950'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-amber-50'
              }`}
            >
              <ShieldCheck className="h-4 w-4 text-amber-700" aria-hidden="true" />
              <span>{paperBarrier ? 'Penghalang Kertas: Ada' : 'Pasang Kertas Tipis'}</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
            <div className="flex-1">
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <label htmlFor="m2-dist">Jarak Kedua Magnet</label>
                <span className="font-mono tabular-nums">{distance} mm</span>
              </div>
              <input
                id="m2-dist"
                type="range"
                min={20}
                max={190}
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>
            <button
              type="button"
              onClick={handleTestInteraction}
              className="rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white hover:bg-sky-700 cursor-pointer whitespace-nowrap"
            >
              Uji Interaksi Magnet!
            </button>
          </div>
        </section>

        <div className="lg:col-span-4 space-y-4">
          <MagoCompanion mood={magoState.mood} message={magoState.msg} />

          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600 space-y-1.5">
            <div className="font-bold text-slate-800">Petunjuk Penyelidikan:</div>
            <p>1. Coba pertemukan kutub berbeda (U dengan S) lalu klik Uji Interaksi.</p>
            <p>2. Balik salah satu magnet agar kutub sama bertemu (U dengan U atau S dengan S), lalu uji lagi!</p>
          </div>
        </div>
      </div>

      {/* Verification Question */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">Bukti Penguasaan Misi 2</h2>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Misi 2 Selesai · Lencana Ahli Kutub Magnet!</span>
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-700">
          {!testedAttract || !testedRepel
            ? 'Cobalah uji kondisi tarik-menarik dan tolak-menolak pada simulator di atas terlebih dahulu.'
            : 'Pernyataan manakah yang benar tentang sifat dua kutub magnet?'}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            'Kutub magnet yang tidak senama saling tarik-menarik, sedangkan kutub senama saling tolak-menolak.',
            'Kutub magnet yang senama saling tarik-menarik, sedangkan kutub tidak senama saling tolak-menolak.',
          ].map((opt, idx) => {
            const locked = !testedAttract || !testedRepel;
            return (
              <button
                key={opt}
                type="button"
                disabled={locked}
                onClick={() => handleConclusion(idx)}
                className={`rounded-xl border p-4 text-left text-sm font-semibold transition-all ${
                  locked
                    ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                    : answerIdx === idx
                      ? idx === 0
                        ? 'border-teal-500 bg-teal-600 text-white cursor-pointer'
                        : 'border-orange-400 bg-orange-100 text-orange-900 cursor-pointer'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-sky-400 cursor-pointer'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {isCompleted && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                onNextMission();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              <span>Lanjut ke Misi 3</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
