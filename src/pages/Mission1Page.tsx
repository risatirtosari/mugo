import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Magnet, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { MAGNETIC_TEST_OBJECTS, type LabTestObject } from '../data/curriculum';
import { calculateMagneticPull } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion, type MagoMood } from '../components/MagoCompanion';
import { LabObjectSvg, MagnetShapeSvg } from '../components/MagnetSvgArt';

interface Mission1PageProps {
  isCompleted: boolean;
  onCompleteMission: () => void;
  onBackToDashboard: () => void;
  onNextMission: () => void;
}

export const Mission1Page: React.FC<Mission1PageProps> = ({
  isCompleted,
  onCompleteMission,
  onBackToDashboard,
  onNextMission,
}) => {
  const { playSfx, speak } = useNarrator();
  const [selectedObj, setSelectedObj] = useState<LabTestObject>(MAGNETIC_TEST_OBJECTS[0]);
  const [distancePx, setDistancePx] = useState<number>(170);
  const [testedIds, setTestedIds] = useState<string[]>([]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [magoState, setMagoState] = useState<{ mood: MagoMood; msg: string }>({
    mood: 'explaining',
    msg: 'Pilih satu benda di bawah, lalu geser pengukur jarak atau klik "Dekatkan ke Magnet!" untuk melihat benda tertarik menempel.',
  });

  const pullResult = calculateMagneticPull(selectedObj.isMagnetic, distancePx, 180);

  const registerTested = (obj: LabTestObject, pulled: boolean, nextDistance: number, announce = true) => {
    setTestedIds((prev) => (prev.includes(obj.id) ? prev : [...prev, obj.id]));
    if (pulled) {
      playSfx('attract');
      setMagoState({ mood: 'celebrate', msg: obj.reactionText });
      if (announce) {
        speak(obj.reactionText, { force: true });
      }
    } else if (nextDistance <= 85) {
      playSfx('click');
      setMagoState({ mood: 'thinking', msg: obj.reactionText });
      if (announce) {
        speak(obj.reactionText, { force: true });
      }
    }
  };

  const handleTestObjectClick = (obj: LabTestObject) => {
    playSfx('click');
    setSelectedObj(obj);
    setDistancePx(170);
    setMagoState({
      mood: 'explaining',
      msg: `Sekarang kita pegang ${obj.name} (${obj.material}). Coba dekatkan ke magnet untuk melihat reaksinya!`,
    });
  };

  const handleBringCloser = () => {
    setDistancePx(25);
    const pulled = selectedObj.isMagnetic;
    registerTested(selectedObj, pulled, 25, true);
  };

  const handleDistanceChange = (val: number) => {
    const prevPull = calculateMagneticPull(selectedObj.isMagnetic, distancePx, 180);
    const nextPull = calculateMagneticPull(selectedObj.isMagnetic, val, 180);
    setDistancePx(val);

    const crossedIntoAttract = !prevPull.attracted && nextPull.attracted;
    const crossedNonMagneticClose = !selectedObj.isMagnetic && distancePx > 85 && val <= 85;
    const firstTimeTested =
      !testedIds.includes(selectedObj.id) && (nextPull.attracted || (!selectedObj.isMagnetic && val <= 85));

    if (crossedIntoAttract || crossedNonMagneticClose || firstTimeTested) {
      registerTested(selectedObj, nextPull.attracted, val, firstTimeTested);
    }
  };

  const handleAnswerConclusion = (idx: number) => {
    setQuizAnswer(idx);
    if (idx === 1) {
      playSfx('missionComplete');
      setMagoState({
        mood: 'celebrate',
        msg: 'Tepat sekali! Gaya magnet hanya menarik benda-benda tertentu seperti besi dan baja. Lencana Penjelajah Magnet berhasil kamu raih!',
      });
      speak(
        'Wah, tepat sekali! Kalian hebat! Gaya magnet adalah tarikan atau dorongan dari magnet yang menarik benda berbahan tertentu seperti besi dan baja.',
        { force: true }
      );
      onCompleteMission();
    } else {
      playSfx('wrong');
      setMagoState({
        mood: 'encourage',
        msg: 'Hampir benar! Ingat percobaan tadi: apakah penghapus karet dan pensil kayu ikut tertarik magnet?',
      });
      speak('Hampir benar! Tidak apa-apa, coba ingat kembali benda mana saja yang diam saat didekatkan ke magnet!', {
        force: true,
      });
    }
  };

  // Rail normalized progress: 0 = close to magnet, 1 = far right (180 mm)
  const clampedDistance = Math.max(25, Math.min(180, distancePx));
  const railRatio = (clampedDistance - 25) / (180 - 25);

  // Magnetic objects snap flush onto the magnet pole; non-magnetic objects stay separated
  const isAttractedNow = pullResult.attracted;
  const isApproachingField = selectedObj.isMagnetic && !isAttractedNow && distancePx <= 155;
  const isNonMagneticClose = !selectedObj.isMagnetic && distancePx <= 85;

  const targetLeftCalc = isAttractedNow
    ? '-8px'
    : selectedObj.isMagnetic
      ? `calc(24px + ${railRatio} * (100% - 116px))`
      : `calc(34px + ${railRatio} * (100% - 126px))`;

  const magneticObjects = MAGNETIC_TEST_OBJECTS.filter((o) => o.isMagnetic);
  const nonMagneticObjects = MAGNETIC_TEST_OBJECTS.filter((o) => !o.isMagnetic);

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
            Misi 1: Mengenal Gaya Magnet
          </h1>
        </div>
        <div className="text-xs font-semibold text-slate-600">
          Objek Diuji: <span className="font-mono tabular-nums text-sky-700 font-bold">{testedIds.length}/6</span>
        </div>
      </div>

      {/* Concept Brief + Live Visual of Attracted Objects */}
      <section className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-7 space-y-2.5">
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <Magnet className="h-5 w-5 text-red-600" aria-hidden="true" />
            <span>Apa itu Gaya Magnet?</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            <strong>Magnet</strong> adalah benda yang mampu menarik benda-benda tertentu di sekitarnya.{' '}
            <strong>Gaya magnet</strong> adalah gaya tarik atau dorong yang ditimbulkan oleh magnet.
          </p>
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-3.5 py-2.5 text-xs sm:text-sm text-teal-950">
            <span className="font-bold">Contoh benda yang dapat ditarik magnet:</span>{' '}
            <span>paku besi, klip kertas baja, sendok besi/baja, jarum, dan peniti.</span>
          </div>
        </div>

        {/* Animated Showcase: Magnet attracting steel/iron items */}
        <div
          aria-label="Ilustrasi benda yang dapat ditarik magnet"
          className="md:col-span-5 relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-50 to-teal-50/60 border border-sky-200 p-4"
        >
          <div className="text-[11px] font-bold text-sky-800 mb-2 text-center">
            Tarikan Magnet pada Benda Besi &amp; Baja
          </div>
          <div className="relative h-28 flex items-center justify-center">
            {/* Horseshoe magnet on left */}
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 shrink-0 -rotate-90"
            >
              <MagnetShapeSvg shape="ladam" className="w-24 h-20" />
            </motion.div>

            {/* Animated magnetic field waves */}
            <svg
              viewBox="0 0 60 80"
              className="w-10 h-20 -ml-2 text-amber-500 shrink-0"
              aria-hidden="true"
            >
              <motion.path
                d="M 8 20 Q 26 20 34 40 Q 26 60 8 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                animate={{ opacity: [0.3, 1, 0.3], strokeDashoffset: [16, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
              />
              <motion.path
                d="M 14 28 Q 36 28 46 40 Q 36 52 14 52"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2"
                strokeDasharray="4 4"
                animate={{ opacity: [0.25, 0.9, 0.25], strokeDashoffset: [16, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear', delay: 0.25 }}
              />
            </svg>

            {/* Attracted objects pulled cleanly toward magnet poles */}
            <div className="flex flex-col gap-1.5 items-start">
              <motion.div
                animate={{ x: [14, -8, -8, 14], rotate: [0, -8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, times: [0, 0.35, 0.78, 1], ease: 'easeInOut' }}
                className="flex items-center gap-1.5 rounded-lg bg-white/95 border border-amber-300 px-2 py-0.5 shadow-2xs"
              >
                <LabObjectSvg iconKey="paku" className="w-5 h-5" />
                <span className="text-[11px] font-bold text-slate-800">Paku Besi</span>
              </motion.div>
              <motion.div
                animate={{ x: [18, -10, -10, 18], rotate: [0, -6, -6, 0] }}
                transition={{ duration: 3, delay: 0.2, repeat: Infinity, times: [0, 0.35, 0.78, 1], ease: 'easeInOut' }}
                className="flex items-center gap-1.5 rounded-lg bg-white/95 border border-amber-300 px-2 py-0.5 shadow-2xs"
              >
                <LabObjectSvg iconKey="klip" className="w-5 h-5" />
                <span className="text-[11px] font-bold text-slate-800">Klip Baja</span>
              </motion.div>
              <motion.div
                animate={{ x: [12, -8, -8, 12], rotate: [0, -5, -5, 0] }}
                transition={{ duration: 3, delay: 0.4, repeat: Infinity, times: [0, 0.35, 0.78, 1], ease: 'easeInOut' }}
                className="flex items-center gap-1.5 rounded-lg bg-white/95 border border-amber-300 px-2 py-0.5 shadow-2xs"
              >
                <LabObjectSvg iconKey="sendok_baja" className="w-5 h-5" />
                <span className="text-[11px] font-bold text-slate-800">Sendok Baja</span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Two-zone Interactive Simulation Lab */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Stage */}
        <section
          aria-label="Meja eksperimen gaya magnet"
          className="lg:col-span-7 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-sm font-bold text-slate-900">Laboratorium Tarik Magnet</span>
              <span
                className={`font-mono text-xs tabular-nums font-bold px-2.5 py-0.5 rounded-lg ${
                  isAttractedNow
                    ? 'bg-teal-100 text-teal-800'
                    : isNonMagneticClose
                      ? 'bg-slate-100 text-slate-700'
                      : 'bg-sky-50 text-sky-700'
                }`}
              >
                {isAttractedNow ? 'Menempel (0 mm)' : `Jarak: ${distancePx} mm`}
              </span>
            </div>

            {/* Experiment Arena with True Coordinate Rail */}
            <div className="relative h-64 overflow-hidden rounded-2xl border border-sky-200 lab-grid-bg bg-gradient-to-r from-sky-50/90 via-white to-slate-50/70">
              {/* Magnetic Field Zone Tint on Left Half */}
              <div
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-[68%] transition-colors duration-300 pointer-events-none ${
                  isAttractedNow
                    ? 'bg-gradient-to-r from-amber-200/30 via-sky-200/20 to-transparent'
                    : 'bg-gradient-to-r from-sky-200/25 via-sky-100/10 to-transparent'
                }`}
              />
              <div className="absolute top-2.5 left-3 text-[10px] font-bold uppercase tracking-wider text-sky-700/80 pointer-events-none">
                Zona Gaya Magnet
              </div>

              {/* Anchored Bar Magnet on Left */}
              <motion.div
                animate={isAttractedNow ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center w-24 sm:w-28"
              >
                <div className="relative">
                  <MagnetShapeSvg shape="batang" className="w-24 sm:w-28 h-18 sm:h-20 drop-shadow-xs" />
                  {/* Field Arcs Radiating from Right Pole (S) */}
                  <svg
                    viewBox="0 0 60 80"
                    className="pointer-events-none absolute -right-7 top-1/2 -translate-y-1/2 w-9 h-20"
                    aria-hidden="true"
                  >
                    <motion.path
                      d="M 4 22 C 26 22, 34 58, 4 58"
                      fill="none"
                      stroke={isAttractedNow ? '#F59E0B' : '#0284C7'}
                      strokeWidth={isAttractedNow ? 2.5 : 1.75}
                      strokeDasharray="4 4"
                      animate={{
                        opacity: isAttractedNow ? [0.6, 1, 0.6] : [0.2, 0.55, 0.2],
                        strokeDashoffset: [16, 0],
                      }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                    <motion.path
                      d="M 4 12 C 42 12, 50 68, 4 68"
                      fill="none"
                      stroke={isAttractedNow ? '#0D9488' : '#38BDF8'}
                      strokeWidth={isAttractedNow ? 2.25 : 1.5}
                      strokeDasharray="5 5"
                      animate={{
                        opacity: isAttractedNow ? [0.5, 0.95, 0.5] : [0.15, 0.45, 0.15],
                        strokeDashoffset: [20, 0],
                      }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                    />
                  </svg>
                </div>
                <span className="text-[11px] font-bold text-slate-700 mt-0.5">Magnet Uji</span>
              </motion.div>

              {/* Dynamic Object Rail starting right at Magnet's S Pole edge */}
              <div className="absolute inset-y-0 left-[106px] sm:left-[128px] right-3 sm:right-5 z-10">
                {/* Magnetic Contact Sparks when object snaps to pole */}
                {isAttractedNow && (
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: [0.9, 1.15, 1], opacity: 1 }}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-30 pointer-events-none"
                    aria-hidden="true"
                  >
                    <Sparkles className="w-6 h-6 text-amber-500 drop-shadow-xs" />
                  </motion.div>
                )}

                {/* Animated Test Object */}
                <motion.div
                  key={selectedObj.id}
                  initial={false}
                  animate={{
                    left: targetLeftCalc,
                    rotate: isAttractedNow ? -10 : isApproachingField ? -4 : 0,
                    scale: isAttractedNow ? 1.06 : 1,
                    x: isNonMagneticClose ? [0, -3, 3, -2, 0] : 0,
                  }}
                  transition={
                    isAttractedNow
                      ? { type: 'spring', stiffness: 320, damping: 18, mass: 0.8 }
                      : isNonMagneticClose
                        ? { left: { duration: 0.25 }, x: { duration: 0.35 } }
                        : { type: 'spring', stiffness: 220, damping: 24 }
                  }
                  style={{ position: 'absolute', top: '50%', y: '-50%' }}
                  className="w-[92px] flex flex-col items-center"
                >
                  <div
                    className={`flex items-center justify-center rounded-2xl p-2 transition-colors ${
                      isAttractedNow
                        ? 'bg-amber-100/90 border-2 border-amber-400 shadow-md ring-4 ring-amber-200/70'
                        : isNonMagneticClose
                          ? 'bg-white/95 border border-slate-300 shadow-xs'
                          : 'bg-white/90 border border-sky-200 shadow-xs'
                    }`}
                  >
                    <LabObjectSvg iconKey={selectedObj.iconKey} className="w-12 h-12 sm:w-14 sm:h-14" />
                  </div>
                  <span className="mt-1.5 text-xs font-bold text-slate-900 whitespace-nowrap bg-white/85 px-1.5 rounded">
                    {selectedObj.name}
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] font-bold whitespace-nowrap px-2 py-0.5 rounded-md ${
                      isAttractedNow
                        ? 'bg-teal-600 text-white'
                        : isNonMagneticClose
                          ? 'bg-slate-200 text-slate-700'
                          : isApproachingField
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {isAttractedNow
                      ? 'Tertarik Menempel!'
                      : isNonMagneticClose
                        ? 'Tidak Tertarik'
                        : isApproachingField
                          ? 'Mulai Terasa Tarikan'
                          : 'Masih Jauh'}
                  </span>
                </motion.div>
              </div>

              {/* Distance Scale Footer */}
              <div className="absolute bottom-2 left-[106px] sm:left-[128px] right-4 flex items-center justify-between text-[10px] font-mono text-slate-500 border-t border-dashed border-sky-300/80 pt-1 pointer-events-none">
                <span>0 mm (Menempel)</span>
                <span className="hidden sm:inline text-sky-700 font-semibold">Batas Tarik (~135 mm)</span>
                <span>180 mm</span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-4 space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <label htmlFor="m1-distance">Geser Jarak Benda ke Magnet</label>
                <span className="font-mono tabular-nums">{isAttractedNow ? 'Menempel (0 mm)' : `${distancePx} mm`}</span>
              </div>
              <input
                id="m1-distance"
                type="range"
                min={25}
                max={180}
                value={distancePx}
                onChange={(e) => handleDistanceChange(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleBringCloser}
                className="flex-1 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-sky-700 cursor-pointer"
              >
                Dekatkan ke Magnet!
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setDistancePx(170);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Jauhkan</span>
              </button>
            </div>
          </div>
        </section>

        {/* Object Picker & MAGO Feedback */}
        <section className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 mb-3">Pilih Benda untuk Diuji:</h2>
            <div className="grid grid-cols-2 gap-2.5">
              {MAGNETIC_TEST_OBJECTS.map((obj) => {
                const active = selectedObj.id === obj.id;
                const done = testedIds.includes(obj.id);
                return (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => handleTestObjectClick(obj)}
                    className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-sky-500 bg-sky-50 ring-2 ring-sky-200'
                        : done && obj.isMagnetic
                          ? 'border-teal-300 bg-teal-50/50 hover:border-teal-400'
                          : 'border-slate-200 bg-white hover:border-sky-300'
                    }`}
                  >
                    <LabObjectSvg iconKey={obj.iconKey} className="w-9 h-9 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-slate-900 truncate">{obj.name}</div>
                      <div
                        className={`text-[11px] font-semibold ${
                          done
                            ? obj.isMagnetic
                              ? 'text-teal-700'
                              : 'text-slate-600'
                            : 'text-slate-500 font-normal'
                        }`}
                      >
                        {done ? (obj.isMagnetic ? '✓ Ditarik Magnet' : '✗ Tidak Ditarik') : obj.material}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <MagoCompanion mood={magoState.mood} message={magoState.msg} />
        </section>
      </div>

      {/* Live Observation Board: Showing Attracted vs Non-Attracted Objects */}
      <section
        aria-label="Papan hasil pengamatan benda magnetik"
        className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Papan Hasil Pengamatan Benda
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Setiap benda yang sudah kamu dekatkan ke magnet akan tercatat otomatis di kelompok yang sesuai.
            </p>
          </div>
          <span className="font-mono text-xs font-bold text-sky-700 tabular-nums">
            Tercatat: {testedIds.length}/6 benda
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Attracted Objects Column */}
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-teal-900">
              <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" aria-hidden="true" />
              <span>Benda yang Dapat Ditarik Magnet ({magneticObjects.filter((o) => testedIds.includes(o.id)).length}/3)</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {magneticObjects.map((obj) => {
                const discovered = testedIds.includes(obj.id);
                return (
                  <motion.div
                    key={obj.id}
                    animate={discovered ? { scale: [0.9, 1.04, 1] } : {}}
                    transition={{ duration: 0.35 }}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-center min-h-[86px] ${
                      discovered
                        ? 'border-teal-400 bg-white shadow-2xs'
                        : 'border-dashed border-teal-300 bg-white/50 text-slate-400'
                    }`}
                  >
                    {discovered ? (
                      <>
                        <LabObjectSvg iconKey={obj.iconKey} className="w-9 h-9" />
                        <span className="mt-1 text-[11px] font-bold text-slate-900 leading-tight">{obj.name}</span>
                        <span className="text-[10px] font-semibold text-teal-700">{obj.material}</span>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleTestObjectClick(obj)}
                        className="flex flex-col items-center text-[11px] font-semibold text-teal-700/80 hover:text-teal-900 cursor-pointer"
                      >
                        <span className="text-lg font-display font-bold">?</span>
                        <span>Uji {obj.name.split(' ')[0]}</span>
                      </button>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Non-Attracted Objects Column */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <XCircle className="h-4 w-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span>Benda yang Tidak Dapat Ditarik ({nonMagneticObjects.filter((o) => testedIds.includes(o.id)).length}/3)</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {nonMagneticObjects.map((obj) => {
                const discovered = testedIds.includes(obj.id);
                return (
                  <div
                    key={obj.id}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-center min-h-[86px] ${
                      discovered
                        ? 'border-slate-300 bg-white shadow-2xs'
                        : 'border-dashed border-slate-300 bg-white/50 text-slate-400'
                    }`}
                  >
                    {discovered ? (
                      <>
                        <LabObjectSvg iconKey={obj.iconKey} className="w-9 h-9" />
                        <span className="mt-1 text-[11px] font-bold text-slate-900 leading-tight">{obj.name}</span>
                        <span className="text-[10px] text-slate-500">{obj.material}</span>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleTestObjectClick(obj)}
                        className="flex flex-col items-center text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                      >
                        <span className="text-lg font-display font-bold">?</span>
                        <span>Uji {obj.name.split(' ')[0]}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Conclusion Check */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Kesimpulan Percobaan Misi 1
          </h2>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Misi 1 Selesai · Lencana Penjelajah Magnet Diraih!</span>
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-700">
          {testedIds.length < 3
            ? `Uji minimal 3 benda dulu di atas (${testedIds.length}/3), lalu jawab kesimpulan ini!`
            : 'Dari percobaanmu barusan, kesimpulan manakah yang paling tepat tentang gaya magnet?'}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            'Magnet dapat menarik semua benda padat termasuk kayu dan plastik.',
            'Gaya magnet menarik benda tertentu seperti besi dan baja, tetapi tidak menarik kayu, karet, atau plastik.',
          ].map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={testedIds.length < 3}
              onClick={() => handleAnswerConclusion(idx)}
              className={`rounded-xl border p-4 text-left text-sm font-semibold transition-all ${
                testedIds.length < 3
                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                  : quizAnswer === idx
                    ? idx === 1
                      ? 'border-teal-500 bg-teal-600 text-white cursor-pointer'
                      : 'border-orange-400 bg-orange-100 text-orange-900 cursor-pointer'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-sky-400 cursor-pointer'
              }`}
            >
              {opt}
            </button>
          ))}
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
              <span>Lanjut ke Misi 2</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
