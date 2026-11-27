import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Compass,
  Fan,
  Refrigerator,
  Speaker,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import { EVERYDAY_MAGNET_DEVICES, type EverydayDevice } from '../data/curriculum';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion, type MagoMood } from '../components/MagoCompanion';

interface Mission5PageProps {
  isCompleted: boolean;
  onCompleteMission: () => void;
  onBackToDashboard: () => void;
  onNextMission: () => void;
}

const DEVICE_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  kompas: Compass,
  kulkas: Refrigerator,
  speaker: Speaker,
  bel: Bell,
  dinamo: Zap,
  kipas: Fan,
};

const AnimatedRoomCardIcon: React.FC<{ deviceId: string; isSelected: boolean }> = ({
  deviceId,
  isSelected,
}) => {
  const Icon = DEVICE_ICON_MAP[deviceId] || Compass;

  switch (deviceId) {
    case 'kipas':
      return (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: isSelected ? 1.1 : 2.8, repeat: Infinity, ease: 'linear' }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      );
    case 'kompas':
      return (
        <motion.div
          animate={{ rotate: [-15, 12, -8, 4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      );
    case 'speaker':
      return (
        <motion.div
          animate={{ scale: [1, 1.18, 0.96, 1.14, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      );
    case 'bel':
      return (
        <motion.div
          animate={{ rotate: [0, -14, 14, -10, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.7 }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      );
    case 'dinamo':
      return (
        <motion.div
          animate={{ scale: [1, 1.16, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      );
    default:
      return (
        <motion.div
          animate={{ x: [0, 2, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.div>
      );
  }
};

const AnimatedDeviceCutaway: React.FC<{ deviceId: string }> = ({ deviceId }) => {
  switch (deviceId) {
    case 'kompas':
      return (
        <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Animasi jarum kompas menunjuk utara">
          <circle cx="110" cy="60" r="46" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <circle cx="110" cy="60" r="38" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="1.5" />
          <text x="110" y="29" textAnchor="middle" fill="#DC2626" fontWeight="800" fontSize="11">U</text>
          <text x="110" y="98" textAnchor="middle" fill="#1E40AF" fontWeight="800" fontSize="11">S</text>
          <text x="77" y="64" textAnchor="middle" fill="#475569" fontWeight="700" fontSize="10">B</text>
          <text x="143" y="64" textAnchor="middle" fill="#475569" fontWeight="700" fontSize="10">T</text>
          <motion.g
            style={{ originX: '110px', originY: '60px' }}
            animate={{ rotate: [-40, 22, -10, 4, 0, -40] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="110,30 116,60 104,60" fill="#EF4444" />
            <polygon points="110,90 116,60 104,60" fill="#2563EB" />
            <circle cx="110" cy="60" r="4.5" fill="#0F172A" />
          </motion.g>
        </svg>
      );

    case 'kulkas':
      return (
        <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Animasi magnet pintu kulkas menutup rapat">
          {/* Fridge Body */}
          <rect x="66" y="16" width="54" height="88" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <circle cx="88" cy="45" r="5" fill="#38BDF8" />
          <circle cx="98" cy="64" r="4" fill="#7DD3FC" />
          {/* Magnetic Strip */}
          <rect x="117" y="20" width="5" height="80" rx="2" fill="#EF4444" />
          {/* Moving Fridge Door */}
          <motion.g
            animate={{ x: [30, 0, 0, 30] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="122" y="16" width="24" height="88" rx="4" fill="#FFFFFF" stroke="#0369A1" strokeWidth="2.5" />
            <rect x="122" y="20" width="4" height="80" fill="#2563EB" />
            <rect x="139" y="48" width="3" height="22" rx="1.5" fill="#64748B" />
          </motion.g>
          <motion.text
            x="160"
            y="64"
            fill="#0D9488"
            fontSize="11"
            fontWeight="700"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Klik! Rapat
          </motion.text>
        </svg>
      );

    case 'speaker':
      return (
        <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Animasi speaker dan magnet cincin bergetar">
          {/* Ring Magnet at Back */}
          <rect x="44" y="34" width="22" height="52" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <rect x="66" y="34" width="14" height="52" rx="3" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          {/* Pulsing Speaker Cone */}
          <motion.g
            animate={{ x: [0, 5, 0, 4, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <polygon points="80,44 126,20 126,100 80,76" fill="#E2E8F0" stroke="#334155" strokeWidth="2.5" />
          </motion.g>
          {/* Sound Waves */}
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M ${138 + i * 14} 42 Q ${150 + i * 14} 60 ${138 + i * 14} 78`}
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              strokeLinecap="round"
              animate={{ opacity: [0.1, 1, 0.1], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </svg>
      );

    case 'bel':
      return (
        <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Animasi bel listrik sekolah berdering">
          {/* Electromagnet Coil */}
          <rect x="42" y="42" width="38" height="24" rx="4" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <line x1="48" y1="42" x2="48" y2="66" stroke="#78350F" strokeWidth="2" />
          <line x1="56" y1="42" x2="56" y2="66" stroke="#78350F" strokeWidth="2" />
          <line x1="64" y1="42" x2="64" y2="66" stroke="#78350F" strokeWidth="2" />
          <line x1="72" y1="42" x2="72" y2="66" stroke="#78350F" strokeWidth="2" />
          {/* Striker Arm */}
          <motion.g
            style={{ originX: '88px', originY: '84px' }}
            animate={{ rotate: [0, 14, -4, 14, 0] }}
            transition={{ duration: 0.45, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect x="85" y="44" width="6" height="44" rx="3" fill="#475569" />
            <circle cx="88" cy="40" r="7" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          </motion.g>
          {/* Bell Dome */}
          <motion.circle
            cx="132"
            cy="56"
            r="30"
            fill="#FACC15"
            stroke="#A16207"
            strokeWidth="3"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 0.22, repeat: Infinity }}
          />
          <motion.path
            d="M 168 38 Q 180 56 168 74"
            fill="none"
            stroke="#EA580C"
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 0.45, repeat: Infinity }}
          />
        </svg>
      );

    case 'dinamo':
      return (
        <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Animasi dinamo sepeda menyalakan lampu">
          {/* Spinning Bicycle Wheel */}
          <motion.g
            style={{ transformOrigin: '54px 58px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="54" cy="58" r="27" fill="none" stroke="#334155" strokeWidth="4.5" />
            <line x1="54" y1="31" x2="54" y2="85" stroke="#64748B" strokeWidth="2" />
            <line x1="27" y1="58" x2="81" y2="58" stroke="#64748B" strokeWidth="2" />
            <circle cx="54" cy="58" r="4" fill="#0F172A" />
          </motion.g>
          {/* Spinning Magnet Core */}
          <motion.rect
            x="96"
            y="46"
            width="28"
            height="24"
            rx="4"
            fill="#EF4444"
            stroke="#1E3A8A"
            strokeWidth="2"
            style={{ transformOrigin: '110px 58px' }}
            animate={{ scaleY: [1, 0.35, 1] }}
            transition={{ duration: 0.6, repeat: Infinity }}
          />
          {/* Wire to Glowing Lamp */}
          <motion.line
            x1="124"
            y1="60"
            x2="156"
            y2="60"
            stroke="#F59E0B"
            strokeWidth="3"
            strokeDasharray="5 4"
            animate={{ strokeDashoffset: [18, 0] }}
            transition={{ duration: 0.6, repeat: Infinity, ease: 'linear' }}
          />
          <motion.circle
            cx="172"
            cy="60"
            r="16"
            fill="#FDE047"
            stroke="#CA8A04"
            strokeWidth="2.5"
            animate={{ opacity: [0.75, 1, 0.75], scale: [0.96, 1.08, 0.96] }}
            transition={{ duration: 0.9, repeat: Infinity }}
          />
        </svg>
      );

    case 'kipas':
    default:
      return (
        <svg viewBox="0 0 220 120" className="w-full h-32" aria-label="Animasi kipas angin berputar">
          <rect x="64" y="88" width="28" height="12" rx="4" fill="#0284C7" />
          <rect x="74" y="60" width="8" height="30" fill="#0369A1" />
          <motion.g
            style={{ originX: '78px', originY: '54px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse cx="78" cy="30" rx="8" ry="18" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            <ellipse cx="78" cy="78" rx="8" ry="18" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
            <ellipse cx="54" cy="54" rx="18" ry="8" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
            <ellipse cx="102" cy="54" rx="18" ry="8" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
            <circle cx="78" cy="54" r="7" fill="#0F172A" />
          </motion.g>
          {/* Wind Streaks */}
          {[36, 54, 72].map((yPos, idx) => (
            <motion.line
              key={yPos}
              x1="126"
              y1={yPos}
              x2="188"
              y2={yPos}
              stroke="#0EA5E9"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="16 12"
              animate={{ strokeDashoffset: [28, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 0.75, delay: idx * 0.15, repeat: Infinity, ease: 'linear' }}
            />
          ))}
        </svg>
      );
  }
};

export const Mission5Page: React.FC<Mission5PageProps> = ({
  isCompleted,
  onCompleteMission,
  onBackToDashboard,
  onNextMission,
}) => {
  const { playSfx, speak } = useNarrator();
  const [selectedDevice, setSelectedDevice] = useState<EverydayDevice>(EVERYDAY_MAGNET_DEVICES[0]);
  const [inspectedIds, setInspectedIds] = useState<string[]>(['kompas']);
  const [checkAnswer, setCheckAnswer] = useState<number | null>(null);
  const [magoState, setMagoState] = useState<{ mood: MagoMood; msg: string }>({
    mood: 'explaining',
    msg: 'Klik keenam benda di peta Rumah & Lab Pintar untuk melihat animasi cara kerja magnet di dalamnya!',
  });

  const handleInspect = (dev: EverydayDevice) => {
    playSfx('click');
    setSelectedDevice(dev);
    const nextVisited = inspectedIds.includes(dev.id)
      ? inspectedIds
      : [...inspectedIds, dev.id];
    setInspectedIds(nextVisited);

    setMagoState({
      mood: 'explaining',
      msg: `${dev.name} memakai ${dev.magnetShapeUsed}. ${dev.benefit}`,
    });
    speak(`${dev.name}. ${dev.howItWorks}`, { force: true });
  };

  const handleVerifyAnswer = (idx: number) => {
    setCheckAnswer(idx);
    if (idx === 1) {
      playSfx('missionComplete');
      setMagoState({
        mood: 'celebrate',
        msg: 'Tepat sekali! Magnet di karet pintu kulkas membuatnya menutup rapat. Kamu meraih lencana Penemu Manfaat Magnet!',
      });
      speak('Bagus sekali! Kalian sudah memahami manfaat magnet pada berbagai alat sehari-hari!', {
        force: true,
      });
      onCompleteMission();
    } else {
      playSfx('wrong');
      setMagoState({
        mood: 'encourage',
        msg: 'Coba klik lagi gambar Pintu Kulkas di peta ruangan untuk melihat fungsi magnetnya!',
      });
    }
  };

  const ActiveIcon = DEVICE_ICON_MAP[selectedDevice.id] || Compass;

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
            Misi 5: Magnet dalam Kehidupan Sehari-Hari
          </h1>
        </div>
        <div className="font-mono text-xs tabular-nums font-bold text-sky-700">
          Alat Dijelajahi: {inspectedIds.length}/6
        </div>
      </div>

      <MagoCompanion mood={magoState.mood} message={magoState.msg} compact />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Interactive Room Map */}
        <section className="lg:col-span-7 rounded-2xl border border-sky-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              Peta Rumah &amp; Laboratorium Pintar
            </h2>
            <span className="text-xs text-slate-500">Klik benda untuk melihat animasi cara kerjanya</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {EVERYDAY_MAGNET_DEVICES.map((dev) => {
              const isSelected = selectedDevice.id === dev.id;
              const visited = inspectedIds.includes(dev.id);
              return (
                <motion.button
                  key={dev.id}
                  type="button"
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleInspect(dev)}
                  className={`flex flex-col items-start justify-between rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-200 shadow-sm'
                      : 'border-slate-200 bg-slate-50/70 hover:border-sky-300 hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        isSelected ? 'bg-sky-600 text-white' : 'bg-white text-sky-700 border border-sky-200'
                      }`}
                    >
                      <AnimatedRoomCardIcon deviceId={dev.id} isSelected={isSelected} />
                    </div>
                    {visited && <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />}
                  </div>

                  <div className="mt-3">
                    <div className="text-[11px] font-semibold text-slate-500">{dev.roomZone}</div>
                    <div className="font-display text-sm font-bold text-slate-900 mt-0.5">
                      {dev.name}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Animated Cutaway Inspection Card */}
        <section className="lg:col-span-5 rounded-2xl border border-sky-200 bg-white p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-white">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs font-semibold text-teal-700">{selectedDevice.roomZone}</div>
                <h2 className="font-display text-xl font-extrabold text-slate-900">
                  {selectedDevice.name}
                </h2>
              </div>
            </div>

            {/* Live Moving Cutaway Stage */}
            <motion.div
              key={selectedDevice.id}
              initial={{ opacity: 0.4, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="mt-4 rounded-2xl border border-sky-200 lab-grid-bg bg-gradient-to-br from-sky-50 to-white p-3"
            >
              <AnimatedDeviceCutaway deviceId={selectedDevice.id} />
            </motion.div>

            <div className="mt-4 space-y-3">
              <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3.5">
                <div className="text-xs font-bold text-sky-900">Jenis Magnet di Dalamnya</div>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {selectedDevice.magnetShapeUsed}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5">
                <div className="text-xs font-bold text-slate-700">Cara Kerja Magnet</div>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  {selectedDevice.howItWorks}
                </p>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5">
                <div className="text-xs font-bold text-amber-900">Manfaat Bagi Manusia</div>
                <p className="mt-1 text-sm text-slate-800 leading-relaxed">{selectedDevice.benefit}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Verification Check */}
      <section className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Cek Pemahaman Misi 5
          </h2>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Misi 5 Selesai · Lencana Penemu Manfaat Magnet!</span>
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-700">
          {inspectedIds.length < 4
            ? `Jelajahi minimal 4 benda di atas dulu (${inspectedIds.length}/4), lalu jawab pertanyaan berikut.`
            : 'Mengapa di dalam karet pinggiran pintu kulkas dipasang magnet?'}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            'Agar pintu kulkas sulit dibuka oleh siapa pun.',
            'Agar pintu kulkas menutup rapat sehingga udara dingin tidak keluar dan makanan tetap awet.',
          ].map((opt, idx) => {
            const locked = inspectedIds.length < 4;
            return (
              <button
                key={opt}
                type="button"
                disabled={locked}
                onClick={() => handleVerifyAnswer(idx)}
                className={`rounded-xl border p-4 text-left text-sm font-semibold transition-all ${
                  locked
                    ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                    : checkAnswer === idx
                      ? idx === 1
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
              <span>Lanjut ke Misi 6 (Tantangan Terakhir!)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
};
