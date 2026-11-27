import React from 'react';
import type { PageId } from '../types/mpi';

interface PageBackdropProps {
  currentPage: PageId;
}

const THEME_CONFIG: Record<
  Exclude<PageId, 'opening'>,
  {
    gradient: string;
    orbA: string;
    orbB: string;
    orbC: string;
    gridColor: string;
    accentStroke: string;
    secondaryStroke: string;
    waveFill: string;
  }
> = {
  apersepsi: {
    gradient: 'from-amber-200/75 via-sky-100/80 to-teal-200/75',
    orbA: 'bg-amber-400/35',
    orbB: 'bg-teal-400/30',
    orbC: 'bg-rose-300/25',
    gridColor: 'rgba(14, 116, 144, 0.09)',
    accentStroke: '#D97706',
    secondaryStroke: '#0D9488',
    waveFill: '#BAE6FD',
  },
  dashboard: {
    gradient: 'from-sky-200/85 via-cyan-100/75 to-teal-200/85',
    orbA: 'bg-sky-400/35',
    orbB: 'bg-teal-400/35',
    orbC: 'bg-amber-300/30',
    gridColor: 'rgba(2, 132, 199, 0.1)',
    accentStroke: '#0284C7',
    secondaryStroke: '#0D9488',
    waveFill: '#A5F3FC',
  },
  'mission-1': {
    gradient: 'from-blue-200/80 via-sky-100/80 to-indigo-200/80',
    orbA: 'bg-blue-400/35',
    orbB: 'bg-sky-400/35',
    orbC: 'bg-red-300/25',
    gridColor: 'rgba(37, 99, 235, 0.09)',
    accentStroke: '#2563EB',
    secondaryStroke: '#DC2626',
    waveFill: '#BFDBFE',
  },
  'mission-2': {
    gradient: 'from-rose-200/75 via-sky-100/80 to-blue-200/85',
    orbA: 'bg-red-400/35',
    orbB: 'bg-blue-400/35',
    orbC: 'bg-amber-300/25',
    gridColor: 'rgba(30, 64, 175, 0.08)',
    accentStroke: '#DC2626',
    secondaryStroke: '#2563EB',
    waveFill: '#FECDD3',
  },
  'mission-3': {
    gradient: 'from-teal-200/80 via-amber-100/75 to-sky-200/80',
    orbA: 'bg-amber-400/35',
    orbB: 'bg-teal-400/35',
    orbC: 'bg-sky-400/25',
    gridColor: 'rgba(13, 148, 136, 0.09)',
    accentStroke: '#0D9488',
    secondaryStroke: '#D97706',
    waveFill: '#99F6E4',
  },
  'mission-4': {
    gradient: 'from-indigo-200/80 via-sky-100/75 to-cyan-200/85',
    orbA: 'bg-indigo-400/35',
    orbB: 'bg-cyan-400/35',
    orbC: 'bg-amber-300/25',
    gridColor: 'rgba(79, 70, 229, 0.09)',
    accentStroke: '#4F46E5',
    secondaryStroke: '#0284C7',
    waveFill: '#C7D2FE',
  },
  'mission-5': {
    gradient: 'from-emerald-200/80 via-sky-100/75 to-amber-200/80',
    orbA: 'bg-emerald-400/35',
    orbB: 'bg-amber-400/35',
    orbC: 'bg-sky-400/25',
    gridColor: 'rgba(5, 150, 105, 0.09)',
    accentStroke: '#059669',
    secondaryStroke: '#D97706',
    waveFill: '#A7F3D0',
  },
  'mission-6': {
    gradient: 'from-amber-200/85 via-sky-100/75 to-teal-200/85',
    orbA: 'bg-amber-400/40',
    orbB: 'bg-sky-400/35',
    orbC: 'bg-emerald-400/25',
    gridColor: 'rgba(217, 119, 6, 0.09)',
    accentStroke: '#0284C7',
    secondaryStroke: '#D97706',
    waveFill: '#FDE68A',
  },
  summary: {
    gradient: 'from-sky-200/85 via-cyan-50/90 to-indigo-200/80',
    orbA: 'bg-sky-400/35',
    orbB: 'bg-indigo-400/30',
    orbC: 'bg-teal-300/30',
    gridColor: 'rgba(2, 132, 199, 0.09)',
    accentStroke: '#0369A1',
    secondaryStroke: '#4F46E5',
    waveFill: '#BAE6FD',
  },
  quiz: {
    gradient: 'from-amber-200/85 via-sky-100/70 to-orange-200/80',
    orbA: 'bg-amber-400/40',
    orbB: 'bg-orange-400/35',
    orbC: 'bg-sky-300/30',
    gridColor: 'rgba(217, 119, 6, 0.08)',
    accentStroke: '#EA580C',
    secondaryStroke: '#0284C7',
    waveFill: '#FED7AA',
  },
  reflection: {
    gradient: 'from-rose-200/75 via-amber-100/75 to-teal-200/80',
    orbA: 'bg-rose-400/30',
    orbB: 'bg-amber-400/35',
    orbC: 'bg-teal-300/30',
    gridColor: 'rgba(225, 29, 72, 0.07)',
    accentStroke: '#E11D48',
    secondaryStroke: '#0D9488',
    waveFill: '#FECDD3',
  },
  awards: {
    gradient: 'from-amber-200/90 via-yellow-100/85 to-teal-200/80',
    orbA: 'bg-yellow-400/45',
    orbB: 'bg-teal-400/35',
    orbC: 'bg-orange-300/30',
    gridColor: 'rgba(202, 138, 4, 0.09)',
    accentStroke: '#CA8A04',
    secondaryStroke: '#0D9488',
    waveFill: '#FEF08A',
  },
};

export const PageBackdrop: React.FC<PageBackdropProps> = ({ currentPage }) => {
  if (currentPage === 'opening') return null;

  const cfg = THEME_CONFIG[currentPage];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br ${cfg.gradient}`}
    >
      {/* Crisp Science Notebook Coordinate Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${cfg.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${cfg.gridColor} 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      {/* Soft Glowing Layered Atmospheric Orbs */}
      <div className={`absolute -top-28 -left-24 h-96 w-96 rounded-full blur-3xl ${cfg.orbA}`} />
      <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full blur-3xl ${cfg.orbC}`} />
      <div className={`absolute -bottom-28 -right-24 h-[420px] w-[420px] rounded-full blur-3xl ${cfg.orbB}`} />

      {/* Vibrant Thematic Educational Illustration Layer */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-75"
      >
        {/* Bottom Rolling Hill / Science Wave */}
        <path
          d="M0 780 Q 360 700, 720 770 T 1440 735 L 1440 900 L 0 900 Z"
          fill={cfg.waveFill}
          fillOpacity="0.48"
        />
        <path
          d="M0 830 Q 420 760, 860 825 T 1440 795 L 1440 900 L 0 900 Z"
          fill="#FFFFFF"
          fillOpacity="0.35"
        />

        {/* Magnetic Flux Orbit Lines */}
        <ellipse
          cx="175"
          cy="710"
          rx="250"
          ry="150"
          fill="none"
          stroke={cfg.accentStroke}
          strokeWidth="2.5"
          strokeDasharray="10 10"
          opacity="0.38"
        />
        <ellipse
          cx="1265"
          cy="195"
          rx="270"
          ry="155"
          fill="none"
          stroke={cfg.secondaryStroke}
          strokeWidth="2.5"
          strokeDasharray="8 12"
          opacity="0.38"
        />

        {/* Twinkling Science Sparkles Around Margins */}
        <g fill="#F59E0B" fillOpacity="0.55">
          <polygon points="88,160 94,174 108,176 97,185 100,199 88,191 76,199 79,185 68,176 82,174" />
          <polygon points="1352,730 1358,744 1372,746 1361,755 1364,769 1352,761 1340,769 1343,755 1332,746 1346,744" />
          <circle cx="1370" cy="440" r="7" fill="#0284C7" fillOpacity="0.4" />
          <circle cx="66" cy="490" r="8" fill="#0D9488" fillOpacity="0.4" />
        </g>

        {/* Decorative Corner Mini Bar Magnet (Top Left Margin) */}
        <g transform="translate(52 245) rotate(-18)" opacity="0.55">
          <rect x="0" y="0" width="38" height="22" rx="4" fill="#EF4444" />
          <rect x="38" y="0" width="38" height="22" rx="4" fill="#2563EB" />
          <text x="19" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">U</text>
          <text x="57" y="15" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">S</text>
        </g>

        {/* Decorative Corner Horseshoe Magnet (Bottom Right Margin) */}
        <g transform="translate(1310 560) rotate(20)" opacity="0.52">
          <path d="M0 0 v42 a34 34 0 0 0 68 0 v-42" fill="none" stroke="#EF4444" strokeWidth="14" strokeLinecap="round" />
          <path d="M34 76 a34 34 0 0 0 34-34 v-42" fill="none" stroke="#2563EB" strokeWidth="14" strokeLinecap="round" />
        </g>

        {/* Topic-Specific Rich Scientific Silhouettes */}
        {currentPage === 'apersepsi' && (
          <g opacity="0.65">
            {/* Compass + Musical Notes + Sunrise Rays */}
            <circle cx="1325" cy="185" r="56" fill="#FFFFFF" fillOpacity="0.65" stroke="#D97706" strokeWidth="3.5" />
            <polygon points="1325,142 1338,185 1325,228 1312,185" fill="#EF4444" fillOpacity="0.65" />
            <polygon points="1325,185 1338,185 1325,228 1312,185" fill="#2563EB" fillOpacity="0.65" />
            <path d="M118 680 v-44 l32-10 v44" fill="none" stroke="#E11D48" strokeWidth="4" strokeLinecap="round" />
            <circle cx="110" cy="682" r="9" fill="#E11D48" fillOpacity="0.65" />
            <circle cx="142" cy="672" r="9" fill="#E11D48" fillOpacity="0.65" />
          </g>
        )}

        {currentPage === 'dashboard' && (
          <g opacity="0.65" fill="none" stroke="#0284C7" strokeWidth="4">
            <path d="M80 710 C 310 540, 560 770, 820 565 S 1220 430, 1375 215" strokeDasharray="14 10" />
            <circle cx="80" cy="710" r="16" fill="#0284C7" fillOpacity="0.35" />
            <circle cx="480" cy="645" r="13" fill="#0D9488" fillOpacity="0.35" />
            <circle cx="820" cy="565" r="15" fill="#6366F1" fillOpacity="0.35" />
            <circle cx="1375" cy="215" r="18" fill="#F59E0B" fillOpacity="0.45" />
          </g>
        )}

        {currentPage === 'mission-1' && (
          <g opacity="0.6" stroke="#2563EB" fill="none" strokeWidth="3.5">
            <path d="M1260 150 v66 a52 52 0 0 0 104 0 v-66" strokeWidth="16" strokeLinecap="round" strokeOpacity="0.45" stroke="#EF4444" />
            <rect x="95" y="645" width="48" height="18" rx="9" transform="rotate(-25 95 645)" fill="#FFFFFF" fillOpacity="0.6" />
            <rect x="175" y="700" width="48" height="18" rx="9" transform="rotate(18 175 700)" fill="#FFFFFF" fillOpacity="0.6" />
          </g>
        )}

        {currentPage === 'mission-2' && (
          <g opacity="0.6">
            <circle cx="140" cy="310" r="95" fill="#EF4444" fillOpacity="0.2" />
            <circle cx="1310" cy="590" r="105" fill="#2563EB" fillOpacity="0.2" />
            <path d="M235 310 C 520 120, 920 120, 1210 555" fill="none" stroke="#DC2626" strokeWidth="3" strokeDasharray="10 8" opacity="0.65" />
            <path d="M225 350 C 520 740, 920 740, 1210 610" fill="none" stroke="#2563EB" strokeWidth="3" strokeDasharray="10 8" opacity="0.65" />
          </g>
        )}

        {currentPage === 'mission-3' && (
          <g opacity="0.62" fill="#FFFFFF" fillOpacity="0.45" strokeWidth="3">
            <polygon points="105,220 148,196 190,220 190,268 148,292 105,268" stroke="#0284C7" />
            <polygon points="1270,645 1313,621 1355,645 1355,693 1313,717 1270,693" stroke="#0D9488" />
            <circle cx="1315" cy="215" r="46" stroke="#D97706" strokeDasharray="7 6" />
          </g>
        )}

        {currentPage === 'mission-4' && (
          <g opacity="0.6" fill="#FFFFFF" fillOpacity="0.4" stroke="#4F46E5" strokeWidth="3">
            <rect x="95" y="610" width="118" height="38" rx="9" transform="rotate(-14 95 610)" />
            <circle cx="1330" cy="240" r="46" />
            <circle cx="1330" cy="240" r="18" fill="#A5F3FC" />
            <polygon points="1310,670 1380,700 1310,730 1240,700" stroke="#0284C7" />
          </g>
        )}

        {currentPage === 'mission-5' && (
          <g opacity="0.6" fill="#FFFFFF" fillOpacity="0.4" stroke="#059669" strokeWidth="3.5">
            <path d="M88 730 L88 655 L142 612 L196 655 L196 730 Z" />
            <circle cx="1320" cy="220" r="36" stroke="#0284C7" />
            <circle cx="1320" cy="220" r="64" fill="none" stroke="#0284C7" strokeDasharray="9 8" />
            <path d="M1280 650 L1315 605 L1298 605 L1334 558" fill="none" stroke="#D97706" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        )}

        {currentPage === 'mission-6' && (
          <g opacity="0.6" fill="none" stroke="#0284C7" strokeWidth="3.5">
            <line x1="65" y1="765" x2="520" y2="765" stroke="#475569" strokeWidth="5" strokeDasharray="18 10" />
            <circle cx="1325" cy="210" r="54" stroke="#D97706" strokeDasharray="10 6" />
            <polygon points="150,620 164,650 196,654 172,676 178,708 150,692 122,708 128,676 104,654 136,650" fill="#F59E0B" fillOpacity="0.45" stroke="#D97706" />
          </g>
        )}

        {(currentPage === 'summary' || currentPage === 'quiz' || currentPage === 'reflection' || currentPage === 'awards') && (
          <g opacity="0.65" fill="#F59E0B" fillOpacity="0.4" stroke={cfg.accentStroke} strokeWidth="3">
            <polygon points="130,620 144,650 176,654 152,676 158,708 130,692 102,708 108,676 84,654 116,650" />
            <polygon points="1310,635 1324,665 1356,669 1332,691 1338,723 1310,707 1282,723 1288,691 1264,669 1296,665" />
            <circle cx="1320" cy="205" r="46" fill="#FFFFFF" fillOpacity="0.45" strokeDasharray="7 6" />
          </g>
        )}
      </svg>
    </div>
  );
};
