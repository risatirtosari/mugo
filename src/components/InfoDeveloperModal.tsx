import React, { useEffect, useState } from 'react';
import { BookOpen, Compass, GraduationCap, HelpCircle, Library, UserCheck, X } from 'lucide-react';
import { TEACHER_DEVELOPER_PROFILE } from '../data/curriculum';
import { useNarrator } from '../audio/NarratorContext';
import { PWAInstallButton } from './PWAControls';

interface InfoDeveloperModalProps {
  open: boolean;
  initialTab?: 'profil' | 'petunjuk' | 'tujuan' | 'referensi';
  freeExploreMode: boolean;
  onToggleFreeExplore: () => void;
  onClose: () => void;
}

export const InfoDeveloperModal: React.FC<InfoDeveloperModalProps> = ({
  open,
  initialTab = 'profil',
  freeExploreMode,
  onToggleFreeExplore,
  onClose,
}) => {
  const [tab, setTab] = useState<'profil' | 'petunjuk' | 'tujuan' | 'referensi'>(initialTab);
  const [imgErr, setImgErr] = useState(false);
  const { playSfx } = useNarrator();

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="info-modal-title" className="text-xl font-bold text-slate-900">
              Informasi Media & Profil Pengembang
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {TEACHER_DEVELOPER_PROFILE.mataPelajaran} · {TEACHER_DEVELOPER_PROFILE.kelasFase}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onClose();
            }}
            aria-label="Tutup informasi media"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Interactive Tab Selector */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-200 bg-slate-50 px-6 py-2.5">
          {[
            { id: 'profil', label: 'Profil Guru Pengembang', icon: UserCheck },
            { id: 'tujuan', label: 'Topik & Tujuan', icon: Compass },
            { id: 'petunjuk', label: 'Petunjuk Media', icon: HelpCircle },
            { id: 'referensi', label: 'Referensi', icon: Library },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playSfx('click');
                  setTab(item.id as typeof tab);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-sky-50'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === 'profil' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-sm">
                  {!imgErr ? (
                    <img
                      src="/src/assets/images/teacher_narrator_avatar_1795708710978.jpg"
                      alt="Foto profil pengembang MPI Risa Tikdia Setyowati"
                      referrerPolicy="no-referrer"
                      onError={() => setImgErr(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-teal-100 text-teal-800 font-bold">
                      RTS
                    </div>
                  )}
                </div>
                <div>
                  <div className="text-xs font-semibold text-teal-700">Pengembang Media Pembelajaran & Guru Kelas</div>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                    {TEACHER_DEVELOPER_PROFILE.nama}
                  </h3>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">
                    {TEACHER_DEVELOPER_PROFILE.instansi}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{TEACHER_DEVELOPER_PROFILE.email}</p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900 mb-2.5">
                  <GraduationCap className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Riwayat Pendidikan Pengembang</span>
                </h4>
                <ol className="space-y-2 rounded-xl border border-slate-200 bg-white p-4">
                  {TEACHER_DEVELOPER_PROFILE.riwayatPendidikan.map((edu, idx) => (
                    <li key={edu} className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-sky-100 font-mono text-xs font-bold text-sky-800">
                        {idx + 1}
                      </span>
                      <span>{edu}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          {tab === 'tujuan' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 p-4">
                <div className="text-xs font-semibold text-sky-700">Topik & Sasaran</div>
                <h3 className="text-base font-bold text-slate-900 mt-1">
                  {TEACHER_DEVELOPER_PROFILE.topik}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Sasaran media pembelajaran interaktif ini adalah peserta didik SD Kelas IV (Fase B).
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-sm font-bold text-slate-900 mb-2">Tujuan Pembelajaran</h4>
                <ul className="space-y-2">
                  {TEACHER_DEVELOPER_PROFILE.tujuanPembelajaran.map((t, i) => (
                    <li key={t} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-teal-100 font-mono text-xs font-bold text-teal-800">
                        {i + 1}
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <h4 className="text-sm font-bold text-slate-900 mb-2">Cakupan Materi</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700">
                  {TEACHER_DEVELOPER_PROFILE.uraianMateri.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'petunjuk' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Cara Belajar Bersama MAGO & Bu Guru</span>
                </h3>
                <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                  <li>Klik atau ketuk tombol menu dan kartu misi untuk memulai aktivitas.</li>
                  <li>Ikuti petualangan secara berurutan mulai dari Apersepsi hingga Misi 1 sampai Misi 6.</li>
                  <li>Gunakan bilah narator di bagian bawah untuk menjeda, memutar ulang, atau membaca teks penjelasan Bu Guru.</li>
                  <li>Setelah menyelesaikan seluruh misi, baca Rangkuman, kerjakan Kuis Evaluasi, dan isi Refleksi untuk mendapatkan Sertifikat Ilmuwan Cilik.</li>
                </ul>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 p-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">Mode Guru (Buka Semua Misi)</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Aktifkan jika guru atau pendamping ingin langsung membuka Misi 1 sampai 6 tanpa berurutan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    onToggleFreeExplore();
                  }}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                    freeExploreMode
                      ? 'bg-teal-600 text-white hover:bg-teal-700'
                      : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {freeExploreMode ? 'Aktif (Semua Terbuka)' : 'Aktifkan Mode Guru'}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                  <div className="text-sm font-bold text-slate-900">Mode Aplikasi Offline (PWA)</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Pasang aplikasi ini di perangkat untuk belajar lancar meski koneksi internet terputus.
                  </p>
                </div>
                <PWAInstallButton />
              </div>
            </div>
          )}

          {tab === 'referensi' && (
            <div className="space-y-3">
              {TEACHER_DEVELOPER_PROFILE.referensi.map((ref) => (
                <div key={ref.kategori} className="rounded-xl border border-slate-200 p-4">
                  <div className="text-xs font-semibold text-sky-700">{ref.kategori}</div>
                  <div className="text-sm font-medium text-slate-800 mt-1">{ref.sumber}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-slate-200 px-6 py-3.5 bg-slate-50">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              onClose();
            }}
            className="rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
