import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Heart } from 'lucide-react';
import type { ReflectionRecord } from '../types/mpi';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion } from '../components/MagoCompanion';

interface ReflectionPageProps {
  existingReflection: ReflectionRecord | null;
  onSaveReflection: (record: ReflectionRecord) => void;
  onBackToDashboard: () => void;
  onGoToAwards: () => void;
}

const MOOD_OPTIONS: Array<{
  id: ReflectionRecord['mood'];
  emoji: string;
  label: string;
}> = [
  { id: 'sangat_senang', emoji: '🤩', label: 'Sangat Senang!' },
  { id: 'senang', emoji: '😊', label: 'Senang' },
  { id: 'penasaran', emoji: '🤔', label: 'Masih Penasaran' },
  { id: 'bingung', emoji: '😅', label: 'Butuh Latihan Lagi' },
];

export const ReflectionPage: React.FC<ReflectionPageProps> = ({
  existingReflection,
  onSaveReflection,
  onBackToDashboard,
  onGoToAwards,
}) => {
  const { playSfx, speak } = useNarrator();
  const [mood, setMood] = useState<ReflectionRecord['mood']>(
    existingReflection?.mood || 'sangat_senang'
  );
  const [learnedText, setLearnedText] = useState(existingReflection?.learnedText || '');
  const [favoritePart, setFavoritePart] = useState(existingReflection?.favoritePart || '');
  const [dailyUseExample, setDailyUseExample] = useState(
    existingReflection?.dailyUseExample || ''
  );
  const [curiousNext, setCuriousNext] = useState(existingReflection?.curiousNext || '');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSfx('badge');
    const rec: ReflectionRecord = {
      mood,
      learnedText: learnedText.trim() || 'Magnet memiliki kutub dan menarik besi atau baja.',
      favoritePart: favoritePart.trim() || 'Percobaan tarik-menarik magnet bersama MAGO.',
      dailyUseExample: dailyUseExample.trim() || 'Pintu kulkas dan kompas.',
      curiousNext: curiousNext.trim() || 'Cara kerja kereta cepat maglev.',
      savedAt: new Date().toISOString(),
    };
    onSaveReflection(rec);
    setSaved(true);
    speak(
      'Terima kasih sudah menuliskan refleksi belajarmu hari ini! Sekarang mari lihat lencana dan sertifikat Ilmuwan Cilik milikmu!',
      { force: true }
    );
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 pb-28 sm:px-6 space-y-6">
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
          Refleksi Pembelajaran
        </h1>
      </div>

      <MagoCompanion
        mood="happy"
        message="Bagaimana perasaanmu setelah mengikuti Petualangan Magnet hari ini? Ceritakan hal baru yang paling kamu sukai!"
      />

      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-teal-200 bg-white p-5 sm:p-7 shadow-xs space-y-6"
      >
        {/* Mood Picker */}
        <div>
          <div className="text-sm font-bold text-slate-900 mb-3">
            1. Bagaimana perasaanmu belajar hari ini?
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {MOOD_OPTIONS.map((opt) => {
              const selected = mood === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setMood(opt.id);
                  }}
                  className={`flex flex-col items-center rounded-2xl border p-4 transition-all cursor-pointer ${
                    selected
                      ? 'border-teal-600 bg-teal-50 ring-2 ring-teal-200'
                      : 'border-slate-200 bg-white hover:border-teal-300'
                  }`}
                >
                  <span className="text-3xl" aria-hidden="true">{opt.emoji}</span>
                  <span className="mt-2 text-xs font-bold text-slate-800">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reflection Questions */}
        <div className="space-y-4">
          <div>
            <label htmlFor="ref-learned" className="block text-sm font-bold text-slate-900 mb-1.5">
              2. Apa hal baru yang kamu pelajari hari ini tentang magnet?
            </label>
            <textarea
              id="ref-learned"
              rows={2}
              value={learnedText}
              onChange={(e) => setLearnedText(e.target.value)}
              placeholder="Contoh: Saya jadi tahu bahwa tidak semua logam bisa ditarik kuat oleh magnet..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ref-fav" className="block text-sm font-bold text-slate-900 mb-1.5">
              3. Bagian mana yang paling menarik dari petualangan magnet?
            </label>
            <input
              id="ref-fav"
              type="text"
              value={favoritePart}
              onChange={(e) => setFavoritePart(e.target.value)}
              placeholder="Contoh: Simulasi kutub magnet tolak-menolak..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ref-daily" className="block text-sm font-bold text-slate-900 mb-1.5">
              4. Di mana kamu pernah melihat manfaat magnet di rumah atau sekolah?
            </label>
            <input
              id="ref-daily"
              type="text"
              value={dailyUseExample}
              onChange={(e) => setDailyUseExample(e.target.value)}
              placeholder="Contoh: Pintu kulkas, kotak pensil magnet, speaker..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ref-next" className="block text-sm font-bold text-slate-900 mb-1.5">
              5. Bagian mana yang masih ingin kamu pelajari lebih lanjut?
            </label>
            <input
              id="ref-next"
              type="text"
              value={curiousNext}
              onChange={(e) => setCuriousNext(e.target.value)}
              placeholder="Contoh: Bagaimana cara membuat magnet sendiri..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            <span>Simpan Refleksi</span>
          </button>

          {saved && (
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Refleksi tersimpan!</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  playSfx('navigate');
                  onGoToAwards();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 hover:bg-amber-300 cursor-pointer"
              >
                <span>Buka Penghargaan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </form>
    </main>
  );
};
