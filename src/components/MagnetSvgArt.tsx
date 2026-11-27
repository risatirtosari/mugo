import React from 'react';
import type { MagnetShapeId } from '../types/mpi';

export const MagnetShapeSvg: React.FC<{ shape: MagnetShapeId; className?: string }> = ({
  shape,
  className = 'w-28 h-24',
}) => {
  switch (shape) {
    case 'batang':
      return (
        <svg viewBox="0 0 180 110" className={className} aria-label="Magnet Batang">
          <defs>
            <linearGradient id="batangShadow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect x="20" y="32" width="70" height="44" rx="6" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <rect x="90" y="32" width="70" height="44" rx="6" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2.5" />
          <rect x="85" y="32" width="10" height="44" fill="#CBD5E1" />
          <rect x="20" y="32" width="140" height="44" rx="6" fill="url(#batangShadow)" pointerEvents="none" />
          <text x="53" y="61" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="20">U</text>
          <text x="127" y="61" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="20">S</text>
        </svg>
      );

    case 'ladam':
      return (
        <svg viewBox="0 0 160 130" className={className} aria-label="Magnet Ladam">
          <path
            d="M42 20 v52 c0 26 18 42 38 42 v-26 c-9 0-14-7-14-16 V20 H42 z"
            fill="#EF4444"
            stroke="#991B1B"
            strokeWidth="2.5"
          />
          <path
            d="M118 20 v52 c0 26-18 42-38 42 v-26 c9 0 14-7 14-16 V20 H118 z"
            fill="#2563EB"
            stroke="#1E3A8A"
            strokeWidth="2.5"
          />
          <rect x="42" y="16" width="24" height="16" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          <rect x="94" y="16" width="24" height="16" rx="3" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
          <text x="54" y="60" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="14">U</text>
          <text x="106" y="60" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="14">S</text>
        </svg>
      );

    case 'jarum':
      return (
        <svg viewBox="0 0 180 110" className={className} aria-label="Magnet Jarum">
          <polygon points="18,55 90,34 90,76" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <polygon points="162,55 90,34 90,76" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          <circle cx="90" cy="55" r="8" fill="#F8FAFC" stroke="#475569" strokeWidth="2.5" />
          <circle cx="90" cy="55" r="3" fill="#0F172A" />
          <text x="64" y="60" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="14">U</text>
          <text x="116" y="60" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="14">S</text>
        </svg>
      );

    case 'silinder':
      return (
        <svg viewBox="0 0 180 110" className={className} aria-label="Magnet Silinder">
          <rect x="24" y="34" width="66" height="42" fill="#EF4444" stroke="#991B1B" strokeWidth="2" />
          <rect x="90" y="34" width="66" height="42" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
          <ellipse cx="24" cy="55" rx="10" ry="21" fill="#FCA5A5" stroke="#991B1B" strokeWidth="2" />
          <ellipse cx="156" cy="55" rx="10" ry="21" fill="#1D4ED8" stroke="#1E3A8A" strokeWidth="2" />
          <text x="58" y="61" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="17">U</text>
          <text x="122" y="61" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="17">S</text>
        </svg>
      );

    case 'cakram':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-label="Magnet Cakram">
          <ellipse cx="80" cy="68" rx="48" ry="24" fill="#1E40AF" stroke="#1E3A8A" strokeWidth="2.5" />
          <ellipse cx="80" cy="52" rx="48" ry="24" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <ellipse cx="80" cy="52" rx="34" ry="15" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="2" />
          <text x="80" y="57" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="15">U</text>
        </svg>
      );

    case 'cincin':
      return (
        <svg viewBox="0 0 160 120" className={className} aria-label="Magnet Cincin">
          <path
            d="M32 64 a48 25 0 1 0 96 0 v12 a48 25 0 1 1 -96 0 z"
            fill="#1D4ED8"
            stroke="#1E3A8A"
            strokeWidth="2"
          />
          <ellipse cx="80" cy="56" rx="48" ry="25" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <ellipse cx="80" cy="56" rx="19" ry="10" fill="#F4F9FF" stroke="#991B1B" strokeWidth="2.5" />
          <path d="M61 56 a19 10 0 0 0 38 0" fill="none" stroke="#1E3A8A" strokeWidth="2" />
        </svg>
      );
  }
};

export const LabObjectSvg: React.FC<{
  iconKey: 'paku' | 'klip' | 'sendok_baja' | 'penghapus' | 'pensil' | 'botol';
  className?: string;
}> = ({ iconKey, className = 'w-14 h-14' }) => {
  switch (iconKey) {
    case 'paku':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="14" y="28" width="32" height="8" rx="2" fill="#94A3B8" stroke="#334155" strokeWidth="2" />
          <rect x="10" y="22" width="7" height="20" rx="2" fill="#64748B" stroke="#334155" strokeWidth="2" />
          <polygon points="46,28 56,32 46,36" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />
        </svg>
      );
    case 'klip':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M20 42 V22 a10 10 0 0 1 20 0 v22 a6 6 0 0 1 -12 0 V24"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'sendok_baja':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="22" cy="32" rx="12" ry="8" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <rect x="33" y="29" width="22" height="6" rx="3" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
        </svg>
      );
    case 'penghapus':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="14" y="22" width="22" height="20" rx="3" fill="#FB7185" stroke="#9F1239" strokeWidth="2" />
          <rect x="36" y="22" width="14" height="20" rx="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        </svg>
      );
    case 'pensil':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="12" y="27" width="32" height="10" rx="2" fill="#FACC15" stroke="#854D0E" strokeWidth="2" />
          <polygon points="44,27 55,32 44,37" fill="#FDE68A" stroke="#854D0E" strokeWidth="2" />
          <polygon points="51,30 56,32 51,34" fill="#1E293B" />
        </svg>
      );
    case 'botol':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="26" y="10" width="12" height="7" rx="2" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2" />
          <rect x="20" y="17" width="24" height="35" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <rect x="20" y="30" width="24" height="10" fill="#38BDF8" fillOpacity="0.6" />
        </svg>
      );
  }
};

export const ClassificationObjectSvg: React.FC<{
  itemId: string;
  className?: string;
}> = ({ itemId, className = 'w-8 h-8' }) => {
  switch (itemId) {
    case 'cls-paku':
      return <LabObjectSvg iconKey="paku" className={className} />;
    case 'cls-klip':
      return <LabObjectSvg iconKey="klip" className={className} />;
    case 'cls-gunting':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="18" cy="20" r="8" fill="none" stroke="#EF4444" strokeWidth="3.5" />
          <circle cx="18" cy="44" r="8" fill="none" stroke="#EF4444" strokeWidth="3.5" />
          <line x1="25" y1="23" x2="54" y2="39" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="25" y1="41" x2="54" y2="25" stroke="#64748B" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="37" cy="32" r="2.5" fill="#1E293B" />
        </svg>
      );
    case 'cls-jarum':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <line x1="12" y1="50" x2="52" y2="12" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="48" cy="16" rx="2" ry="4" transform="rotate(45 48 16)" fill="#F8FAFC" stroke="#334155" strokeWidth="1.5" />
          <path d="M46 18 C54 24, 54 38, 42 44" fill="none" stroke="#EC4899" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'cls-kaleng':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="20" y="14" width="24" height="36" rx="4" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="24" width="24" height="16" fill="#0EA5E9" />
          <ellipse cx="32" cy="14" rx="12" ry="3.5" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
        </svg>
      );
    case 'cls-foil':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="14" y="20" width="34" height="24" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="2" />
          <ellipse cx="48" cy="32" rx="5" ry="12" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <line x1="20" y1="26" x2="38" y2="26" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="34" x2="34" y2="34" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cls-platina':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="36" r="14" fill="none" stroke="#94A3B8" strokeWidth="5.5" />
          <circle cx="32" cy="36" r="14" fill="none" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 18" />
          <polygon points="32,12 38,20 32,26 26,20" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
        </svg>
      );
    case 'cls-tembaga':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="16" fill="none" stroke="#B45309" strokeWidth="4.5" />
          <circle cx="32" cy="32" r="11" fill="none" stroke="#D97706" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="6" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="44" y1="42" x2="54" y2="52" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'cls-kayu':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="10" y="23" width="44" height="18" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2" />
          <line x1="18" y1="23" x2="18" y2="30" stroke="#FEF3C7" strokeWidth="2" />
          <line x1="25" y1="23" x2="25" y2="28" stroke="#FEF3C7" strokeWidth="2" />
          <line x1="32" y1="23" x2="32" y2="31" stroke="#FEF3C7" strokeWidth="2" />
          <line x1="39" y1="23" x2="39" y2="28" stroke="#FEF3C7" strokeWidth="2" />
          <line x1="46" y1="23" x2="46" y2="30" stroke="#FEF3C7" strokeWidth="2" />
        </svg>
      );
    case 'cls-kaca':
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <polygon points="18,14 46,14 42,50 22,50" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="20,28 44,28 41,48 23,48" fill="#7DD3FC" fillOpacity="0.65" />
          <line x1="24" y1="19" x2="26" y2="42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
};

