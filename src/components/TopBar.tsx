import React, { useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import type { PageId } from '../types/mpi';
import { useNarrator } from '../audio/NarratorContext';

interface TopBarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAudio: () => void;
  onOpenInfo: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentPage,
  onNavigate,
  onOpenAudio,
  onOpenInfo,
}) => {
  const { settings, playSfx } = useNarrator();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; page?: PageId; action?: () => void; active: boolean }> = [
    {
      label: 'Peta Misi',
      page: 'dashboard',
      active: currentPage === 'dashboard' || currentPage.startsWith('mission-'),
    },
    { label: 'Rangkuman', page: 'summary', active: currentPage === 'summary' },
    { label: 'Kuis', page: 'quiz', active: currentPage === 'quiz' },
    { label: 'Refleksi', page: 'reflection', active: currentPage === 'reflection' },
    { label: 'Info & Guru', action: onOpenInfo, active: false },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    playSfx('click');
    setMobileMenuOpen(false);
    if (item.page) {
      onNavigate(item.page);
    } else if (item.action) {
      item.action();
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sky-200 bg-white/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            playSfx('click');
            onNavigate('dashboard');
          }}
          className="font-display text-lg font-extrabold tracking-tight text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Petualangan Magnet
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className={`text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 ${
                item.active
                  ? 'text-sky-700 border-b-2 border-sky-600'
                  : 'text-slate-600 hover:text-sky-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onOpenAudio();
            }}
            aria-label="Pengaturan audio"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {settings.allMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Audio</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu seluler"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden flex flex-wrap gap-2"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                item.active
                  ? 'bg-sky-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};
