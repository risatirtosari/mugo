import React from 'react';
import { WalkingMagoRobot } from './WalkingMagoRobot';

export type MagoMood = 'happy' | 'explaining' | 'celebrate' | 'encourage' | 'thinking';

interface MagoCompanionProps {
  mood?: MagoMood;
  message: string;
  title?: string;
  compact?: boolean;
}

const MOOD_TAG: Record<MagoMood, { badge: string; border: string; bg: string }> = {
  happy: {
    badge: 'MAGO · Pemandu Sains',
    border: 'border-sky-200',
    bg: 'bg-sky-50/90',
  },
  explaining: {
    badge: 'MAGO · Penjelajah',
    border: 'border-teal-200',
    bg: 'bg-teal-50/90',
  },
  celebrate: {
    badge: 'MAGO · Hebat Sekali!',
    border: 'border-amber-300',
    bg: 'bg-amber-50/95',
  },
  encourage: {
    badge: 'MAGO · Ayo Coba Lagi!',
    border: 'border-orange-200',
    bg: 'bg-orange-50/90',
  },
  thinking: {
    badge: 'MAGO · Pertanyaan Seru',
    border: 'border-indigo-200',
    bg: 'bg-indigo-50/90',
  },
};

export const MagoCompanion: React.FC<MagoCompanionProps> = ({
  mood = 'happy',
  message,
  title,
  compact = false,
}) => {
  const style = MOOD_TAG[mood];

  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl border ${style.border} ${style.bg} ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      } shadow-xs transition-colors duration-200`}
    >
      <div
        aria-label="Robot MAGO pemandu sains"
        className={`relative shrink-0 overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-b from-sky-50 to-white ${
          compact ? 'h-16 w-16' : 'h-20 w-20 sm:h-24 sm:w-24'
        }`}
      >
        <WalkingMagoRobot mode="stepping" mood={mood} className="h-full w-full" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="text-xs font-semibold tracking-wide text-sky-800">{title || style.badge}</div>
        <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-slate-800">{message}</p>
      </div>
    </div>
  );
};
