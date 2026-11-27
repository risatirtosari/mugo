import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { MAGNET_SHAPES } from '../data/curriculum';
import type { MagnetShapeId } from '../types/mpi';
import { shuffleItems } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion, type MagoMood } from '../components/MagoCompanion';
import { LabObjectSvg, MagnetShapeSvg } from '../components/MagnetSvgArt';

interface Mission4PageProps {
  isCompleted: boolean;
  onCompleteMission: () => void;
  onBackToDashboard: () => void;
  onNextMission: () => void;
}

const ORDERED_NAME_CHOICES: Array<{ id: MagnetShapeId; label: string }> = [
  { id: 'cincin', label: 'Magnet Cincin' },
  { id: 'batang', label: 'Magnet Batang' },
  { id: 'jarum', label: 'Magnet Jarum' },
  { id: 'ladam', label: 'Magnet Ladam (Tapal Kuda)' },
  { id: 'cakram', label: 'Magnet Cakram (Keping)' },
  { id: 'silinder', label: 'Magnet Silinder' },
];

export const Mission4Page: React.FC<Mission4PageProps> = ({
  isCompleted,
  onCompleteMission,
  onBackToDashboard,
  onNextMission,
}) => {
  const { playSfx, speak } = useNarrator();
  const [mode, setMode] = useState<'explore' | 'match'>('explore');
  const [activeShape, setActiveShape] = useState<MagnetShapeId>('batang');
  const [exploredIds, setExploredIds] = useState<MagnetShapeId[]>(['batang']);
  const [pullBurstSeq, setPullBurstSeq] = useState(0);
  const [pullTesting, setPullTesting] = useState(false);
  const pullTimerRef = React.useRef<number | null>(null);

  // Matching game state
  const [nameChoices, setNameChoices] = useState(() => shuffleItems(ORDERED_NAME_CHOICES));
  const [selectedShapeCard, setSelectedShapeCard] = useState<MagnetShapeId | null>('batang');
  const [matchedIds, setMatchedIds] = useState<MagnetShapeId[]>([]);
  const [wrongCardId, setWrongCardId] = useState<MagnetShapeId | null>(null);
  const [magoState, setMagoState] = useState<{ mood: MagoMood; msg: string }>({
    mood: 'explaining',
    msg: 'Klik semua 6 bentuk magnet untuk melihat animasi dan kegunaannya, lalu coba permainan mencocokkan!',
  });

  const activeInfo = useMemo(
    () => MAGNET_SHAPES.find((s) => s.id === activeShape) || MAGNET_SHAPES[0],
    [activeShape]
  );

  React.useEffect(() => {
    return () => {
      if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
    };
  }, []);

  const triggerPullTest = () => {
    playSfx('attract');
    setPullBurstSeq((c) => c + 1);
    setPullTesting(true);
    if (pullTimerRef.current) window.clearTimeout(pullTimerRef.current);
    pullTimerRef.current = window.setTimeout(() => {
      setPullTesting(false);
    }, 1800);
  };

  const handleSelectShape = (id: MagnetShapeId) => {
    playSfx('click');
    setActiveShape(id);
    setPullTesting(false);
    if (!exploredIds.includes(id)) {
      setExploredIds((prev) => [...prev, id]);
    }
    const info = MAGNET_SHAPES.find((s) => s.id === id);
    if (info) {
      setMagoState({ mood: 'explaining', msg: `${info.name}: ${info.dailyExample}` });
    }
  };

  const handleAttemptMatch = (nameId: MagnetShapeId) => {
    if (!selectedShapeCard || matchedIds.includes(nameId)) return;

    if (selectedShapeCard === nameId) {
      playSfx('correct');
      setWrongCardId(null);
      const next = [...matchedIds, nameId];
      setMatchedIds(next);
      const nextUnmatched = MAGNET_SHAPES.find((s) => !next.includes(s.id));
      setSelectedShapeCard(nextUnmatched ? nextUnmatched.id : null);

      const matchedInfo = MAGNET_SHAPES.find((s) => s.id === nameId);
      setMagoState({
        mood: 'celebrate',
        msg: `Tepat! Itu adalah ${matchedInfo?.name}.`,
      });

      if (next.length === MAGNET_SHAPES.length) {
        playSfx('missionComplete');
        onCompleteMission();
        speak(
          'Hebat sekali! Keenam bentuk magnet berhasil kamu cocokkan dengan sempurna. Kamu meraih lencana Kolektor Bentuk Magnet!',
          { force: true }
        );
      }
    } else {
      playSfx('wrong');
      setWrongCardId(nameId);
      setMagoState({
        mood: 'encourage',
        msg: 'Hampir benar! Amati lagi bentuk gambar yang dipilih dan coba pasangan nama lainnya.',
      });
    }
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
            Misi 4: Mengenal Bentuk-Bentuk Magnet
          </h1>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-sky-100 p-1">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setMode('explore');
            }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              mode === 'explore' ? 'bg-white text-sky-800 shadow-xs' : 'text-slate-600'
            }`}
          >
            1. Jelajah Bentuk ({exploredIds.length}/6)
          </button>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setMode('match');
            }}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold cursor-pointer ${
              mode === 'match' ? 'bg-white text-sky-800 shadow-xs' : 'text-slate-600'
            }`}
          >
            2. Cocokkan Nama ({matchedIds.length}/6)
          </button>
        </div>
      </div>

      <MagoCompanion mood={magoState.mood} message={magoState.msg} compact />

      {mode === 'explore' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 6 Shape Selector Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {MAGNET_SHAPES.map((shape, index) => {
              const selected = activeShape === shape.id;
              const visited = exploredIds.includes(shape.id);
              return (
                <motion.button
                  key={shape.id}
                  type="button"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleSelectShape(shape.id)}
                  className={`flex flex-col items-center justify-center rounded-2xl border p-4 text-center transition-colors cursor-pointer ${
                    selected
                      ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-200 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-sky-300'
                  }`}
                >
                  <motion.div
                    animate={
                      selected
                        ? { y: [0, -5, 0], rotate: shape.id === 'jarum' ? [-8, 8, -8] : [0, 2, -2, 0] }
                        : { y: [0, -2, 0] }
                    }
                    transition={{
                      duration: selected ? 2.2 : 3.2,
                      delay: index * 0.25,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <MagnetShapeSvg shape={shape.id} className="w-24 h-20" />
                  </motion.div>
                  <div className="mt-2 text-xs sm:text-sm font-bold text-slate-900">{shape.name}</div>
                  <div className="text-[11px] text-teal-700 font-medium mt-0.5">
                    {visited ? 'Sudah dipelajari ✓' : 'Klik untuk amati'}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Animated Detail Inspector */}
          <section className="lg:col-span-5 rounded-2xl border border-sky-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="relative overflow-hidden flex flex-col items-center justify-center rounded-2xl border border-sky-200 lab-grid-bg bg-gradient-to-br from-sky-50 via-white to-amber-50/40 p-6 min-h-[220px]">
                {/* Pulsing Magnetic Field Rings (intensify during Uji Tarikan) */}
                <svg
                  viewBox="0 0 220 150"
                  className="pointer-events-none absolute inset-0 m-auto h-full w-full opacity-80"
                  aria-hidden="true"
                >
                  <motion.ellipse
                    cx="110"
                    cy="75"
                    rx="78"
                    ry="48"
                    fill="none"
                    stroke={pullTesting ? '#F59E0B' : '#0284C7'}
                    strokeWidth={pullTesting ? '2.5' : '1.75'}
                    strokeDasharray="6 5"
                    animate={
                      pullTesting
                        ? { scale: [1.15, 0.72, 0.9], opacity: [0.4, 1, 0.7] }
                        : { strokeDashoffset: [22, 0], opacity: [0.3, 0.8, 0.3], scale: 1 }
                    }
                    style={{ transformOrigin: '110px 75px' }}
                    transition={
                      pullTesting
                        ? { duration: 0.65, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 2.2, repeat: Infinity, ease: 'linear' }
                    }
                  />
                  <motion.ellipse
                    cx="110"
                    cy="75"
                    rx="96"
                    ry="62"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="1.5"
                    strokeDasharray="4 6"
                    animate={{ strokeDashoffset: [0, 20], opacity: [0.2, 0.65, 0.2] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>

                {/* Animated Magnet Hero */}
                <motion.div
                  key={`${activeInfo.id}-${pullBurstSeq}`}
                  animate={
                    pullTesting
                      ? { scale: [1, 1.12, 1.03], rotate: [0, -3, 3, 0] }
                      : activeInfo.id === 'jarum'
                        ? { scale: 1, rotate: [-14, 10, -6, 3, 0] }
                        : { scale: 1, y: [0, -6, 0] }
                  }
                  transition={
                    pullTesting
                      ? { duration: 0.45, ease: 'easeOut' }
                      : activeInfo.id === 'jarum'
                        ? { rotate: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' } }
                        : { y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' } }
                  }
                  className="relative z-10"
                >
                  <MagnetShapeSvg shape={activeInfo.id} className="w-44 h-36 drop-shadow-sm" />
                </motion.div>

                {/* Top-right Steel Paperclip (flies onto magnet during Uji Tarikan!) */}
                <motion.div
                  animate={
                    pullTesting
                      ? { x: -72, y: 36, scale: 1.15, rotate: -18 }
                      : { x: [10, -4, 10], y: [2, -2, 2], scale: 1, rotate: 0 }
                  }
                  transition={
                    pullTesting
                      ? { type: 'spring', stiffness: 260, damping: 16 }
                      : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className={`absolute right-4 top-5 z-20 flex items-center gap-1 rounded-lg px-2 py-1 shadow-xs border ${
                    pullTesting
                      ? 'bg-teal-50 border-teal-500 ring-2 ring-amber-300'
                      : 'bg-white/90 border-amber-300'
                  }`}
                  aria-hidden="true"
                >
                  <LabObjectSvg iconKey="klip" className="w-5 h-5" />
                  <Sparkles className={`w-3.5 h-3.5 ${pullTesting ? 'text-teal-600' : 'text-amber-500'}`} />
                </motion.div>

                {/* Bottom-left Iron Nail (flies onto magnet during Uji Tarikan!) */}
                <motion.div
                  animate={
                    pullTesting
                      ? { x: 74, y: -38, scale: 1.15, rotate: 18 }
                      : { x: [-8, 4, -8], y: [-2, 2, -2], scale: 1, rotate: 0 }
                  }
                  transition={
                    pullTesting
                      ? { type: 'spring', stiffness: 260, damping: 16 }
                      : { duration: 2.6, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className={`absolute left-4 bottom-4 z-20 flex items-center gap-1 rounded-lg px-2 py-1 shadow-xs border ${
                    pullTesting
                      ? 'bg-teal-50 border-teal-500 ring-2 ring-amber-300'
                      : 'bg-white/90 border-amber-300'
                  }`}
                  aria-hidden="true"
                >
                  <LabObjectSvg iconKey="paku" className="w-5 h-5" />
                  {pullTesting && <Sparkles className="w-3.5 h-3.5 text-amber-500" />}
                </motion.div>

                {/* Pull Burst Feedback Pill */}
                {pullTesting && (
                  <motion.div
                    initial={{ scale: 0.75, y: 6 }}
                    animate={{ scale: 1, y: 0 }}
                    className="absolute bottom-2.5 right-3 z-30 rounded-lg bg-teal-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm"
                  >
                    Tertarik Kuat! ⚡
                  </motion.div>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 mt-4">
                <h2 className="font-display text-xl font-extrabold text-slate-900">
                  {activeInfo.name}
                </h2>
                <button
                  type="button"
                  onClick={triggerPullTest}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    pullTesting
                      ? 'border-teal-500 bg-teal-600 text-white'
                      : 'border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100'
                  }`}
                >
                  <Sparkles className={`h-3.5 w-3.5 ${pullTesting ? 'text-amber-300' : 'text-amber-500'}`} aria-hidden="true" />
                  <span>{pullTesting ? 'Sedang Menarik!' : 'Uji Tarikan'}</span>
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-700 leading-relaxed">{activeInfo.description}</p>
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                <div className="text-xs font-bold text-amber-900">Contoh Penggunaan:</div>
                <p className="mt-1 text-xs sm:text-sm text-slate-800">{activeInfo.dailyExample}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                setMode('match');
              }}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-sm font-bold text-white hover:bg-sky-700 cursor-pointer"
            >
              <span>Mainkan Aktivitas Mencocokkan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </section>
        </div>
      ) : (
        <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Cocokkan Gambar Magnet dengan Namanya
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Langkah 1: Pilih gambar magnet di sebelah kiri. Langkah 2: Klik nama yang sesuai di sebelah kanan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setMatchedIds([]);
                setWrongCardId(null);
                setNameChoices(shuffleItems(ORDERED_NAME_CHOICES));
                setSelectedShapeCard('batang');
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left: Visual Cards */}
            <div className="grid grid-cols-2 gap-3">
              {MAGNET_SHAPES.map((shape) => {
                const isMatched = matchedIds.includes(shape.id);
                const isSelected = selectedShapeCard === shape.id;
                return (
                  <motion.button
                    key={shape.id}
                    type="button"
                    disabled={isMatched}
                    whileHover={isMatched ? undefined : { y: -3, scale: 1.02 }}
                    animate={
                      isMatched
                        ? { scale: [1.05, 1] }
                        : isSelected
                          ? { scale: 1.02 }
                          : { scale: 1 }
                    }
                    onClick={() => {
                      playSfx('click');
                      setSelectedShapeCard(shape.id);
                    }}
                    className={`flex flex-col items-center justify-center rounded-2xl border p-3 transition-colors ${
                      isMatched
                        ? 'border-teal-300 bg-teal-50 opacity-85 cursor-default'
                        : isSelected
                          ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-200 cursor-pointer'
                          : 'border-slate-200 bg-white hover:border-sky-300 cursor-pointer'
                    }`}
                  >
                    <motion.div
                      animate={isSelected && !isMatched ? { y: [0, -4, 0] } : { y: 0 }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <MagnetShapeSvg shape={shape.id} className="w-24 h-20" />
                    </motion.div>
                    <span className="mt-1 text-xs font-bold text-slate-700">
                      {isMatched ? `✓ ${shape.name}` : 'Pilih Gambar'}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Right: Name Buttons */}
            <div className="space-y-2.5 flex flex-col justify-center">
              {nameChoices.map((choice) => {
                const isMatched = matchedIds.includes(choice.id);
                const isWrong = wrongCardId === choice.id;
                return (
                  <motion.button
                    key={choice.id}
                    type="button"
                    disabled={isMatched || !selectedShapeCard}
                    animate={
                      isWrong
                        ? { x: [0, -7, 7, -4, 4, 0] }
                        : isMatched
                          ? { scale: [0.96, 1.03, 1] }
                          : { x: 0, scale: 1 }
                    }
                    transition={{ duration: 0.35 }}
                    onClick={() => handleAttemptMatch(choice.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-bold transition-colors ${
                      isMatched
                        ? 'border-teal-300 bg-teal-600 text-white cursor-default'
                        : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-500 hover:bg-sky-50 cursor-pointer'
                    }`}
                  >
                    <span>{choice.label}</span>
                    {isMatched && <CheckCircle2 className="h-4 w-4" aria-hidden="true" />}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-600">
            <span>Cocokkan seluruh 6 bentuk magnet untuk menyelesaikan Misi 4.</span>
            <span className="font-mono font-bold text-sky-700">
              Terhubung: {matchedIds.length}/{MAGNET_SHAPES.length}
            </span>
          </div>
        </section>
      )}

      {(isCompleted || matchedIds.length === MAGNET_SHAPES.length) && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-300 bg-teal-50 p-5">
          <div className="text-sm font-bold text-teal-900">
            Misi 4 Selesai! Lencana Kolektor Bentuk Magnet berhasil kamu raih!
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                onBackToDashboard();
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-white px-4 py-2.5 text-sm font-bold text-teal-900 hover:bg-teal-100 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Peta Misi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                onNextMission();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              <span>Lanjut ke Misi 5</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
