import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Magnet,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion, type MagoMood } from '../components/MagoCompanion';
import { LabObjectSvg, MagnetShapeSvg } from '../components/MagnetSvgArt';
import { evaluatePoleInteraction } from '../utils/gameLogic';
import type { PoleType } from '../types/mpi';

interface Mission6PageProps {
  isCompleted: boolean;
  onCompleteMission: () => void;
  onBackToDashboard: () => void;
  onFinishToSummary: () => void;
}

const SAND_CLIPS = [
  { id: 1, x: 14, y: 76 },
  { id: 2, x: 32, y: 66 },
  { id: 3, x: 50, y: 78 },
  { id: 4, x: 68, y: 65 },
  { id: 5, x: 86, y: 75 },
];

const CRANE_ITEMS = [
  { id: 'c1', name: 'Paku Besi', magnetic: true, iconKey: 'paku' as const, emoji: '🔩' },
  { id: 'c2', name: 'Botol Plastik', magnetic: false, iconKey: 'botol' as const, emoji: '🧴' },
  { id: 'c3', name: 'Kunci Baja', magnetic: true, iconKey: null, emoji: '🔑' },
  { id: 'c4', name: 'Balok Kayu', magnetic: false, iconKey: null, emoji: '🪵' },
  { id: 'c5', name: 'Gembok Besi', magnetic: true, iconKey: null, emoji: '🔒' },
];

const INITIAL_WAGON_POLES: PoleType[] = ['U', 'U', 'S', 'U', 'S', 'U'];

export const Mission6Page: React.FC<Mission6PageProps> = ({
  isCompleted,
  onCompleteMission,
  onBackToDashboard,
  onFinishToSummary,
}) => {
  const { playSfx, speak } = useNarrator();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [doneSteps, setDoneSteps] = useState<number[]>([]);
  const [magoState, setMagoState] = useState<{ mood: MagoMood; msg: string }>({
    mood: 'thinking',
    msg: 'Tantangan 1: Geser atau seret magnet ke atas pasir untuk menarik seluruh 5 klip kertas baja!',
  });

  // Challenge 1: Movable magnet over sand
  const sandArenaRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const [magnetPos, setMagnetPos] = useState<{ x: number; y: number }>({ x: 50, y: 24 });
  const [collectedClips, setCollectedClips] = useState<number[]>([]);

  // Challenge 2: Movable & approachable magnetic crane
  const [craneIndex, setCraneIndex] = useState<number>(0);
  const [craneLowered, setCraneLowered] = useState<boolean>(false);
  const [selectedCraneIds, setSelectedCraneIds] = useState<string[]>([]);
  const [wrongCraneId, setWrongCraneId] = useState<string | null>(null);
  const craneTimerRef = useRef<number | null>(null);

  // Challenge 3: Multi-car train (Lokomotif + 6 Gerbong)
  const [wagonPoles, setWagonPoles] = useState<PoleType[]>(INITIAL_WAGON_POLES);
  const [trainAction, setTrainAction] = useState<'idle' | 'coupled' | 'repelled'>('idle');

  // Challenge 4: Everyday dynamo bicycle problem-solving + animated video/illustration
  const [step4Choice, setStep4Choice] = useState<number | null>(null);
  const [bikePlaying, setBikePlaying] = useState<boolean>(true);

  React.useEffect(() => {
    return () => {
      if (craneTimerRef.current) window.clearTimeout(craneTimerRef.current);
    };
  }, []);

  const markStepDone = (s: number) => {
    const next = doneSteps.includes(s) ? doneSteps : [...doneSteps, s];
    setDoneSteps(next);
    if (next.length === 4) {
      onCompleteMission();
    }
  };

  // Challenge 1: Move magnet & check proximity pickup
  const collectedRef = useRef<number[]>([]);
  const moveMagnetTo = (rawX: number, rawY: number) => {
    const nextX = Math.max(8, Math.min(92, rawX));
    const nextY = Math.max(16, Math.min(82, rawY));
    setMagnetPos({ x: nextX, y: nextY });

    const newlyPicked: number[] = [];
    for (const clip of SAND_CLIPS) {
      if (!collectedRef.current.includes(clip.id)) {
        const dist = Math.hypot(nextX - clip.x, nextY - clip.y);
        if (dist <= 18) {
          newlyPicked.push(clip.id);
        }
      }
    }

    if (newlyPicked.length > 0) {
      playSfx('attract');
      const updated = [...collectedRef.current, ...newlyPicked];
      collectedRef.current = updated;
      setCollectedClips(updated);
      if (updated.length === SAND_CLIPS.length) {
        playSfx('correct');
        markStepDone(1);
        setMagoState({
          mood: 'celebrate',
          msg: 'Berhasil! Magnet yang kamu gerakkan mengangkat kelima klip baja, sementara pasir diamagnetik tertinggal!',
        });
        speak('Hebat! Klip kertas dari baja tertarik magnet, sedangkan pasir tidak ikut terangkat!', {
          force: true,
        });
      }
    }
  };

  const handleArenaPointer = (clientX: number, clientY: number) => {
    const el = sandArenaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = ((clientX - rect.left) / rect.width) * 100;
    const yPct = ((clientY - rect.top) / rect.height) * 100;
    moveMagnetTo(xPct, yPct);
  };

  const resetChallenge1 = () => {
    playSfx('click');
    collectedRef.current = [];
    setMagnetPos({ x: 50, y: 24 });
    setCollectedClips([]);
  };

  // Challenge 2: Move crane & lower magnet close to item
  const handleSelectCraneBay = (idx: number) => {
    playSfx('click');
    setCraneIndex(idx);
    setCraneLowered(false);
    setWrongCraneId(null);
  };

  const handleApproachCraneMagnet = (targetIdx = craneIndex) => {
    setCraneIndex(targetIdx);
    const item = CRANE_ITEMS[targetIdx];
    if (!item) return;

    if (craneTimerRef.current) window.clearTimeout(craneTimerRef.current);
    setCraneLowered(true);
    setWrongCraneId(null);

    craneTimerRef.current = window.setTimeout(() => {
      if (item.magnetic) {
        if (!selectedCraneIds.includes(item.id)) {
          playSfx('attract');
          const next = [...selectedCraneIds, item.id];
          setSelectedCraneIds(next);
          if (next.length === 3) {
            playSfx('correct');
            markStepDone(2);
            setMagoState({
              mood: 'celebrate',
              msg: 'Mantap! Ketiga benda feromagnetik (Paku Besi, Kunci Baja, Gembok Besi) berhasil didekati dan diangkat derek magnet!',
            });
            speak('Tepat sekali! Ketiga benda besi dan baja berhasil diangkat oleh derek magnet!', {
              force: true,
            });
          } else {
            setMagoState({
              mood: 'celebrate',
              msg: `Berhasil! ${item.name} bersifat feromagnetik sehingga langsung menempel saat magnet didekatkan!`,
            });
          }
        }
      } else {
        playSfx('wrong');
        setWrongCraneId(item.id);
        setMagoState({
          mood: 'encourage',
          msg: `Magnet sudah didekatkan ke ${item.name}, tetapi tidak terangkat karena bukan benda feromagnetik!`,
        });
        speak(`${item.name} tidak bisa ditarik magnet. Arahkan derek ke benda dari besi atau baja!`, {
          force: true,
        });
      }
      setCraneLowered(false);
    }, 520);
  };

  // Challenge 3: Evaluate all 6 couplings (Lokomotif -> G1 -> G2 -> G3 -> G4 -> G5 -> G6)
  const couplingEvaluations = wagonPoles.map((leftPole, idx) => {
    const prevRightPole: PoleType =
      idx === 0 ? 'U' : wagonPoles[idx - 1] === 'U' ? 'S' : 'U';
    return evaluatePoleInteraction(prevRightPole, leftPole, 50, 200);
  });
  const attractCount = couplingEvaluations.filter((ev) => ev.interaction === 'attract').length;
  const allCouplingsAttract = attractCount === wagonPoles.length;

  const handleToggleWagonPole = (idx: number) => {
    playSfx('click');
    setTrainAction('idle');
    setWagonPoles((prev) => prev.map((pole, i) => (i === idx ? (pole === 'U' ? 'S' : 'U') : pole)));
  };

  const handleTestMultiWagon = () => {
    if (allCouplingsAttract) {
      playSfx('pull');
      setTrainAction('coupled');
      markStepDone(3);
      setMagoState({
        mood: 'celebrate',
        msg: 'Luar biasa! Keenam gerbong dan lokomotif saling tarik-menarik membentuk rangkaian kereta magnet yang panjang!',
      });
      speak(
        'Benar sekali! Semua kutub berlawanan saling tarik-menarik sehingga keenam gerbong kereta tersambung sempurna!',
        { force: true }
      );
    } else {
      playSfx('repel');
      setTrainAction('repelled');
      setMagoState({
        mood: 'encourage',
        msg: `Baru ${attractCount} dari ${wagonPoles.length} sambungan yang tarik-menarik. Klik "Balik Kutub" pada gerbong bertanda Tolak!`,
      });
      speak('Masih ada kutub yang sama sehingga tolak-menolak. Balik kutub gerbong yang bertanda tolak!', {
        force: true,
      });
    }
  };

  // Challenge 4 Handler
  const handleStep4Answer = (idx: number) => {
    setStep4Choice(idx);
    setBikePlaying(true);
    if (idx === 2) {
      playSfx('missionComplete');
      markStepDone(4);
      setMagoState({
        mood: 'celebrate',
        msg: 'Selamat, Ilmuwan Cilik Hebat! Dinamo sepeda memutar magnet dekat kumparan sehingga lampu sepeda menyala terang!',
      });
      speak(
        'Luar biasa! Kalian berhasil menuntaskan seluruh enam misi Petualangan Magnet! Sekarang mari lihat rangkuman dan kuis evaluasi!',
        { force: true }
      );
    } else {
      playSfx('wrong');
      setMagoState({
        mood: 'encourage',
        msg: 'Periksa ilustrasi sepedanya: Bima membutuhkan alat di roda belakang yang menghasilkan listrik dari putaran roda tanpa baterai.',
      });
    }
  };

  const bikeLit = step4Choice === 2;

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
            Misi 6: Tantangan Ilmuwan Cilik
          </h1>
        </div>
        <div className="font-mono text-xs tabular-nums font-bold text-teal-700">
          Tantangan Selesai: {doneSteps.length}/4
        </div>
      </div>

      {/* Challenge Tabs */}
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4].map((num) => {
          const isDone = doneSteps.includes(num);
          const active = step === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => {
                playSfx('click');
                setStep(num as 1 | 2 | 3 | 4);
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-sky-600 text-white'
                  : isDone
                    ? 'border border-teal-300 bg-teal-50 text-teal-800'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-sky-50'
              }`}
            >
              {isDone && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>Tantangan {num}</span>
            </button>
          );
        })}
      </div>

      <MagoCompanion mood={magoState.mood} message={magoState.msg} compact />

      {/* Challenge 1: Movable Magnet Sweeper over Sand */}
      {step === 1 && (
        <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Tantangan 1: Gerakkan Magnet untuk Mengambil Klip Kertas!
              </h2>
              <p className="text-sm text-slate-600">
                Seret magnet langsung di dalam kotak pasir atau gunakan tombol/slider penggerak untuk mendekati semua 5 klip baja!
              </p>
            </div>
            <button
              type="button"
              onClick={resetChallenge1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ulangi Posisi</span>
            </button>
          </div>

          {/* Interactive Sand & Movable Magnet Arena */}
          <div
            ref={sandArenaRef}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              handleArenaPointer(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDraggingRef.current) return;
              handleArenaPointer(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDraggingRef.current = false;
            }}
            onPointerLeave={() => {
              isDraggingRef.current = false;
            }}
            className="relative select-none touch-none overflow-hidden rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-sky-50 via-amber-50/70 to-amber-200 h-72 sm:h-80 cursor-grab active:cursor-grabbing"
          >
            {/* Status Counter */}
            <div className="absolute top-3 right-3 z-20 rounded-xl border border-teal-200 bg-white/95 px-3 py-1.5 text-xs font-bold text-teal-800 shadow-xs">
              Klip Terangkat: {collectedClips.length}/5
            </div>

            <div className="absolute top-3 left-3 z-20 rounded-xl bg-white/90 border border-sky-200 px-3 py-1 text-[11px] font-semibold text-sky-800">
              Seret atau klik di area pasir untuk menggerakkan magnet
            </div>

            {/* Sand mound visual */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-amber-300/90 via-amber-200/80 to-transparent"
              aria-hidden="true"
            />

            {/* Uncollected Paperclips resting in the sand */}
            {SAND_CLIPS.map((clip) => {
              const collected = collectedClips.includes(clip.id);
              if (collected) return null;
              return (
                <div
                  key={clip.id}
                  style={{ left: `${clip.x}%`, top: `${clip.y}%`, transform: 'translate(-50%, -50%)' }}
                  className="pointer-events-none absolute z-10 flex flex-col items-center"
                >
                  <div className="rounded-xl border border-amber-400 bg-white/95 px-2.5 py-1.5 shadow-sm flex flex-col items-center">
                    <LabObjectSvg iconKey="klip" className="w-7 h-7" />
                    <span className="text-[10px] font-bold text-slate-700">Klip #{clip.id}</span>
                  </div>
                </div>
              );
            })}

            {/* Movable U-Magnet carrying collected paperclips */}
            <div
              style={{
                left: `${magnetPos.x}%`,
                top: `${magnetPos.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute z-30 flex flex-col items-center transition-[left,top] duration-75"
            >
              <div className="rounded-2xl border-2 border-sky-400 bg-white/85 px-2.5 py-1.5 shadow-md">
                <MagnetShapeSvg shape="ladam" className="w-20 h-16" />
              </div>
              {collectedClips.length > 0 && (
                <div className="mt-1 flex items-center gap-0.5 rounded-xl border border-teal-400 bg-teal-50/95 px-2 py-0.5 shadow-sm">
                  {collectedClips.map((cid) => (
                    <LabObjectSvg key={cid} iconKey="klip" className="w-4 h-4" />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Easy Directional & Slider Controls for Moving the Magnet */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="w-full sm:w-1/2 space-y-1">
              <label htmlFor="magnet-x-slider" className="block text-xs font-bold text-slate-700">
                Geser Magnet Kiri ↔ Kanan ({Math.round(magnetPos.x)}%)
              </label>
              <input
                id="magnet-x-slider"
                type="range"
                min={8}
                max={92}
                value={Math.round(magnetPos.x)}
                onChange={(e) => moveMagnetTo(Number(e.target.value), Math.max(magnetPos.y, 68))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => moveMagnetTo(magnetPos.x - 14, magnetPos.y)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-sky-50 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kiri</span>
              </button>
              <button
                type="button"
                onClick={() => moveMagnetTo(magnetPos.x, magnetPos.y + 18)}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dekatkan ke Pasir</span>
              </button>
              <button
                type="button"
                onClick={() => moveMagnetTo(magnetPos.x, magnetPos.y - 18)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-sky-50 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Angkat</span>
              </button>
              <button
                type="button"
                onClick={() => moveMagnetTo(magnetPos.x + 14, magnetPos.y)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 hover:bg-sky-50 cursor-pointer"
              >
                <span>Kanan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {doneSteps.includes(1) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playSfx('navigate');
                  setStep(2);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
              >
                <span>Ke Tantangan 2</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Challenge 2: Movable & Approachable Magnetic Crane */}
      {step === 2 && (
        <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Tantangan 2: Arahkan &amp; Dekatkan Magnet Derek ke Benda! ({selectedCraneIds.length}/3)
              </h2>
              <p className="text-sm text-slate-600">
                Geser derek magnet ke atas salah satu benda, lalu tekan <strong>Dekatkan Magnet ke Benda!</strong> untuk menguji benda mana yang dapat terangkat.
              </p>
            </div>
          </div>

          {/* Interactive Crane Track + 5 Object Bays */}
          <div className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50 to-slate-100 p-4 sm:p-5">
            {/* Crane Rail */}
            <div className="relative h-28 sm:h-32 mb-2">
              <div className="absolute top-2 inset-x-2 h-2 rounded-full bg-slate-700" aria-hidden="true" />

              {/* Moving Crane Trolley */}
              <div
                style={{
                  left: `${craneIndex * 20 + 10}%`,
                  transform: 'translateX(-50%)',
                }}
                className="absolute top-1 z-20 flex flex-col items-center transition-all duration-300"
              >
                <div className="rounded-lg bg-amber-400 border-2 border-slate-800 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-900 shadow-xs">
                  Derek Magnet
                </div>
                <motion.div
                  animate={{ height: craneLowered ? 66 : 24 }}
                  transition={{ duration: 0.3 }}
                  className="w-1 bg-slate-600"
                />
                <div
                  className={`flex flex-col items-center rounded-xl border-2 px-2.5 py-1.5 shadow-md ${
                    craneLowered ? 'border-amber-400 bg-amber-50 ring-2 ring-amber-300' : 'border-slate-700 bg-white'
                  }`}
                >
                  <Magnet className="h-6 w-6 text-red-600" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* 5 Workshop Bays */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {CRANE_ITEMS.map((item, idx) => {
                const picked = selectedCraneIds.includes(item.id);
                const isSelectedBay = craneIndex === idx;
                const isWrong = wrongCraneId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    animate={
                      picked
                        ? { y: -16, scale: 1.03 }
                        : isWrong
                          ? { x: [0, -6, 6, -4, 4, 0] }
                          : { y: 0, x: 0, scale: 1 }
                    }
                    transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                    className={`flex flex-col items-center justify-between rounded-2xl border p-3 transition-colors ${
                      picked
                        ? 'border-teal-500 bg-teal-50 ring-2 ring-teal-200 shadow-md'
                        : isSelectedBay
                          ? 'border-sky-600 bg-white ring-2 ring-sky-300 shadow-sm'
                          : 'border-slate-200 bg-white/90 hover:border-sky-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectCraneBay(idx)}
                      className="flex flex-col items-center w-full cursor-pointer"
                    >
                      <div className="h-10 flex items-center justify-center">
                        {item.iconKey ? (
                          <LabObjectSvg iconKey={item.iconKey} className="w-9 h-9" />
                        ) : (
                          <span className="text-3xl" aria-hidden="true">{item.emoji}</span>
                        )}
                      </div>
                      <span className="mt-1.5 text-xs font-bold text-slate-900">{item.name}</span>
                      <span className="mt-0.5 text-[11px] font-semibold text-teal-700">
                        {picked ? 'Terangkat ↑' : isSelectedBay ? 'Posisi Derek di sini' : 'Pilih Posisi'}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Crane Movement & Approach Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={craneIndex === 0}
                onClick={() => handleSelectCraneBay(Math.max(0, craneIndex - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-sky-50 disabled:opacity-45 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Geser Kiri</span>
              </button>
              <button
                type="button"
                disabled={craneIndex === CRANE_ITEMS.length - 1}
                onClick={() => handleSelectCraneBay(Math.min(CRANE_ITEMS.length - 1, craneIndex + 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-sky-50 disabled:opacity-45 cursor-pointer"
              >
                <span>Geser Kanan</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleApproachCraneMagnet(craneIndex)}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-sky-700 cursor-pointer"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              <span>Dekatkan Magnet ke {CRANE_ITEMS[craneIndex]?.name}!</span>
            </button>
          </div>

          {doneSteps.includes(2) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playSfx('navigate');
                  setStep(3);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
              >
                <span>Ke Tantangan 3</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Challenge 3: Multi-Car Train Pole Coupling (Lokomotif + 6 Gerbong) */}
      {step === 3 && (
        <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Tantangan 3: Sambungkan 6 Gerbong Kereta Magnet!
              </h2>
              <p className="text-sm text-slate-600">
                Setiap gerbong memiliki kutub <strong>Utara (U)</strong> dan <strong>Selatan (S)</strong> di kedua ujungnya. Balik kutub gerbong agar semua sambungan saling tarik-menarik ({attractCount}/{wagonPoles.length} siap).
              </p>
            </div>
            <span className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 font-mono text-xs font-bold text-sky-800">
              Sambungan Tarik: {attractCount}/{wagonPoles.length}
            </span>
          </div>

          {/* Multi-Car Railway Track */}
          <div className="relative overflow-hidden rounded-2xl border border-sky-200 lab-grid-bg bg-gradient-to-b from-sky-50/90 to-slate-100/90 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* Locomotive Card */}
              <div className="flex items-center justify-between rounded-xl border-2 border-slate-800 bg-white p-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="text-2xl" aria-hidden="true">🚂</span>
                  <div>
                    <div className="font-display text-sm font-extrabold text-slate-900">Lokomotif</div>
                    <div className="text-[11px] text-slate-500">Ujung depan tetap</div>
                  </div>
                </div>
                <span className="rounded-lg bg-red-500 px-3 py-1.5 text-xs font-extrabold text-white">
                  Kanan: U
                </span>
              </div>

              {/* 6 Interactive Wagons */}
              {wagonPoles.map((leftPole, idx) => {
                const rightPole: PoleType = leftPole === 'U' ? 'S' : 'U';
                const ev = couplingEvaluations[idx];
                const isAttract = ev.interaction === 'attract';
                const prevName = idx === 0 ? 'Lokomotif' : `G${idx}`;
                return (
                  <motion.div
                    key={idx}
                    animate={
                      trainAction === 'coupled'
                        ? { scale: [1, 1.02, 1] }
                        : !isAttract && trainAction === 'repelled'
                          ? { x: [0, 5, -5, 0] }
                          : { x: 0, scale: 1 }
                    }
                    transition={{ duration: 0.4 }}
                    className={`flex flex-col justify-between rounded-xl border-2 bg-white p-3 shadow-sm ${
                      trainAction === 'coupled' && isAttract
                        ? 'border-teal-500 ring-2 ring-teal-200'
                        : isAttract
                          ? 'border-slate-700'
                          : 'border-orange-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold text-slate-600">
                        {prevName} → G{idx + 1}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold text-white ${
                          isAttract ? 'bg-teal-600' : 'bg-orange-600'
                        }`}
                      >
                        {isAttract ? '→← Tarik' : '←→ Tolak'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-extrabold text-white ${
                          leftPole === 'U' ? 'bg-red-500' : 'bg-blue-600'
                        }`}
                      >
                        {leftPole}
                      </span>
                      <span className="text-xs font-bold text-slate-900">🚃 Gerbong {idx + 1}</span>
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-extrabold text-white ${
                          rightPole === 'U' ? 'bg-red-500' : 'bg-blue-600'
                        }`}
                      >
                        {rightPole}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleWagonPole(idx)}
                      className="mt-2.5 w-full rounded-lg border border-slate-300 bg-slate-50 py-1.5 text-xs font-bold text-slate-800 hover:bg-sky-50 hover:border-sky-400 cursor-pointer"
                    >
                      Balik Kutub G{idx + 1}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Steel Track Bar */}
            <div className="h-2 w-full rounded-full bg-slate-400/90 border-b-2 border-slate-600" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setWagonPoles(INITIAL_WAGON_POLES);
                setTrainAction('idle');
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Posisi Kutub</span>
            </button>

            <button
              type="button"
              onClick={handleTestMultiWagon}
              className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-sky-700 cursor-pointer"
            >
              Sambungkan Semua Gerbong!
            </button>
          </div>

          {doneSteps.includes(3) && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playSfx('navigate');
                  setStep(4);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
              >
                <span>Ke Tantangan 4</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Challenge 4: Everyday Problem Solving + Animated Electric/Dynamo Bicycle Illustration */}
      {step === 4 && (
        <section className="rounded-2xl border border-sky-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Tantangan 4: Solusi Ilmuwan Cilik di Dunia Nyata
            </h2>
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setBikePlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800 hover:bg-sky-100 cursor-pointer"
            >
              {bikePlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{bikePlaying ? 'Jeda Ilustrasi Sepeda' : 'Putar Ilustrasi Sepeda'}</span>
            </button>
          </div>

          {/* Rich Animated Video-Style SVG Illustration of Dynamo / Electric Bicycle */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
              <span className="text-xs font-bold text-sky-200">
                Ilustrasi Animasi: Sepeda Listrik Dinamo Magnet di Malam Hari
              </span>
              <span
                className={`rounded-lg px-2.5 py-0.5 text-[11px] font-bold ${
                  bikeLit ? 'bg-amber-300 text-slate-950' : 'bg-slate-700 text-slate-200'
                }`}
              >
                {bikeLit ? '💡 Lampu Menyala Terang!' : '💡 Lampu Masih Padam'}
              </span>
            </div>

            <svg
              viewBox="0 0 460 190"
              className="w-full h-44 sm:h-52 rounded-xl bg-slate-950/60"
              role="img"
              aria-label="Ilustrasi animasi sepeda dengan dinamo magnet di roda belakang yang menyalakan lampu depan saat malam hari"
            >
              <defs>
                <linearGradient id="headlightCone" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FDE047" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FEF08A" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Night sky stars & moon */}
              <circle cx="48" cy="30" r="14" fill="#FEF08A" />
              <circle cx="54" cy="26" r="12" fill="#0F172A" />
              <circle cx="110" cy="24" r="2" fill="#E2E8F0" />
              <circle cx="190" cy="36" r="1.8" fill="#BAE6FD" />
              <circle cx="275" cy="22" r="2.2" fill="#FEF08A" />
              <circle cx="360" cy="34" r="1.8" fill="#E2E8F0" />
              <circle cx="420" cy="25" r="2" fill="#BAE6FD" />

              {/* Night Road */}
              <rect x="0" y="146" width="460" height="44" fill="#1E293B" />
              <line x1="0" y1="146" x2="460" y2="146" stroke="#475569" strokeWidth="2" />
              <motion.line
                x1="0"
                y1="168"
                x2="460"
                y2="168"
                stroke="#94A3B8"
                strokeWidth="3"
                strokeDasharray="24 18"
                animate={bikePlaying ? { strokeDashoffset: [0, 42] } : { strokeDashoffset: 0 }}
                transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
              />

              {/* Headlight Beam Cone when dynamo selected */}
              {bikeLit && (
                <motion.polygon
                  points="296,74 458,48 458,144 296,86"
                  fill="url(#headlightCone)"
                  animate={{ opacity: [0.75, 1, 0.75] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                />
              )}

              {/* Rear Wheel */}
              <motion.g
                animate={bikePlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '132px 118px' }}
              >
                <circle cx="132" cy="118" r="28" fill="none" stroke="#38BDF8" strokeWidth="5" />
                <circle cx="132" cy="118" r="24" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="104" y1="118" x2="160" y2="118" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="132" y1="90" x2="132" y2="146" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="112" y1="98" x2="152" y2="138" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="152" y1="98" x2="112" y2="138" stroke="#CBD5E1" strokeWidth="1.5" />
                <circle cx="132" cy="118" r="5" fill="#F8FAFC" />
              </motion.g>

              {/* Front Wheel */}
              <motion.g
                animate={bikePlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '272px 118px' }}
              >
                <circle cx="272" cy="118" r="28" fill="none" stroke="#38BDF8" strokeWidth="5" />
                <circle cx="272" cy="118" r="24" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
                <line x1="244" y1="118" x2="300" y2="118" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="272" y1="90" x2="272" y2="146" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="252" y1="98" x2="292" y2="138" stroke="#CBD5E1" strokeWidth="1.5" />
                <line x1="292" y1="98" x2="252" y2="138" stroke="#CBD5E1" strokeWidth="1.5" />
                <circle cx="272" cy="118" r="5" fill="#F8FAFC" />
              </motion.g>

              {/* Bicycle Frame */}
              <polygon
                points="132,118 194,118 242,74 176,74"
                fill="none"
                stroke="#0EA5E9"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <line x1="176" y1="62" x2="194" y2="118" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />
              <line x1="242" y1="58" x2="272" y2="118" stroke="#0EA5E9" strokeWidth="5" strokeLinecap="round" />

              {/* Saddle & Handlebar */}
              <rect x="160" y="56" width="30" height="7" rx="3" fill="#F59E0B" />
              <path d="M242 58 L258 54 L264 62" fill="none" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />

              {/* Pedal Crank */}
              <motion.g
                animate={bikePlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '194px 118px' }}
              >
                <circle cx="194" cy="118" r="8" fill="#64748B" stroke="#E2E8F0" strokeWidth="2" />
                <line x1="194" y1="118" x2="194" y2="132" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
                <rect x="188" y="130" width="12" height="4" rx="2" fill="#F59E0B" />
              </motion.g>

              {/* Dynamo Unit Pressed Against Rear Tire */}
              <g>
                <rect
                  x="96"
                  y="76"
                  width="26"
                  height="16"
                  rx="4"
                  fill={bikeLit ? '#F59E0B' : '#64748B'}
                  stroke="#F8FAFC"
                  strokeWidth="2"
                />
                <rect x="122" y="81" width="10" height="7" rx="2" fill="#EF4444" />
                <text x="109" y="68" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">
                  Dinamo
                </text>
              </g>

              {/* Copper Wire from Dynamo to Front Headlight */}
              <path
                d="M110 76 L176 74 L242 74 L282 78"
                fill="none"
                stroke={bikeLit ? '#FACC15' : '#64748B'}
                strokeWidth="2.5"
                strokeDasharray={bikeLit ? '5 4' : undefined}
              />

              {/* Front Headlight Lamp */}
              <rect x="276" y="70" width="20" height="16" rx="5" fill="#475569" stroke="#E2E8F0" strokeWidth="2" />
              <circle cx="295" cy="78" r="7" fill={bikeLit ? '#FDE047' : '#334155'} />
            </svg>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Bima ingin lampu sepedanya menyala terang saat bersepeda malam hari tanpa harus membeli baterai terus-menerus. Alat bermagnet manakah yang harus dipasang pada roda sepedanya?
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              'Kompas jarum di setang sepeda',
              'Bel listrik di keranjang depan',
              'Dinamo sepeda yang memutar magnet dekat kumparan',
            ].map((opt, idx) => (
              <motion.button
                key={opt}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleStep4Answer(idx)}
                className={`rounded-xl border p-4 text-left text-sm font-semibold transition-all cursor-pointer ${
                  step4Choice === idx
                    ? idx === 2
                      ? 'border-teal-500 bg-teal-600 text-white'
                      : 'border-orange-400 bg-orange-100 text-orange-900'
                    : 'border-slate-300 bg-white text-slate-800 hover:border-sky-400'
                }`}
              >
                {opt}
              </motion.button>
            ))}
          </div>
        </section>
      )}

      {(isCompleted || doneSteps.length === 4) && (
        <section className="rounded-2xl border border-teal-300 bg-teal-50 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-amber-500 shrink-0" aria-hidden="true" />
            <div>
              <div className="font-display text-base font-extrabold text-teal-950">
                Selamat! Semua 6 Misi Petualangan Magnet Selesai!
              </div>
              <p className="text-xs sm:text-sm text-teal-800">
                Kamu bisa kembali ke Peta Misi atau langsung melanjutkan ke Rangkuman Materi &amp; Kuis Evaluasi!
              </p>
            </div>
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
                onFinishToSummary();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              <span>Lanjut ke Rangkuman Materi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
