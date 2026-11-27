import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Shuffle } from 'lucide-react';
import { motion } from 'motion/react';
import { MATERIAL_CLASSIFICATION_ITEMS, type ClassificationItem } from '../data/curriculum';
import type { MaterialCategory } from '../types/mpi';
import { shuffleItems } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion, type MagoMood } from '../components/MagoCompanion';
import { ClassificationObjectSvg } from '../components/MagnetSvgArt';

interface Mission3PageProps {
  isCompleted: boolean;
  onCompleteMission: () => void;
  onBackToDashboard: () => void;
  onNextMission: () => void;
}

const BINS: Array<{
  id: MaterialCategory;
  title: string;
  subtitle: string;
  exampleHint: string;
  style: string;
}> = [
  {
    id: 'feromagnetik',
    title: 'Feromagnetik',
    subtitle: 'Ditarik sangat kuat oleh magnet',
    exampleHint: 'Contoh: besi, baja, nikel, kobalt',
    style: 'border-sky-400 bg-sky-50/80 hover:bg-sky-100/70',
  },
  {
    id: 'paramagnetik',
    title: 'Paramagnetik',
    subtitle: 'Ditarik sangat lemah oleh magnet kuat',
    exampleHint: 'Contoh: aluminium, platina, magnesium',
    style: 'border-amber-400 bg-amber-50/80 hover:bg-amber-100/70',
  },
  {
    id: 'diamagnetik',
    title: 'Diamagnetik',
    subtitle: 'Tidak ditarik magnet',
    exampleHint: 'Contoh: kayu, kaca, plastik, tembaga',
    style: 'border-teal-400 bg-teal-50/80 hover:bg-teal-100/70',
  },
];

export const Mission3Page: React.FC<Mission3PageProps> = ({
  isCompleted,
  onCompleteMission,
  onBackToDashboard,
  onNextMission,
}) => {
  const { playSfx, speak } = useNarrator();
  const [shuffledItems, setShuffledItems] = useState<ClassificationItem[]>(() =>
    shuffleItems(MATERIAL_CLASSIFICATION_ITEMS)
  );
  const [sortedIds, setSortedIds] = useState<Record<string, MaterialCategory>>({});
  const [selectedItemId, setSelectedItemId] = useState<string>(() => shuffledItems[0]?.id ?? '');
  const [wrongPulse, setWrongPulse] = useState<{ itemId: string; seq: number } | null>(null);
  const [magoState, setMagoState] = useState<{ mood: MagoMood; msg: string }>({
    mood: 'explaining',
    msg: 'Urutan benda diacak setiap kali dibuka! Pilih satu benda, lalu klik (atau seret ke) kotak Feromagnetik, Paramagnetik, atau Diamagnetik yang tepat!',
  });

  const remainingItems = shuffledItems.filter((item) => !sortedIds[item.id]);
  const sortedCount = Object.keys(sortedIds).length;
  const totalCount = shuffledItems.length;

  const selectedItem =
    remainingItems.find((i) => i.id === selectedItemId) || remainingItems[0] || null;

  const handleAssignToBin = (item: ClassificationItem, binId: MaterialCategory) => {
    if (sortedIds[item.id]) return;

    if (item.category === binId) {
      playSfx('correct');
      const nextSorted = { ...sortedIds, [item.id]: binId };
      setSortedIds(nextSorted);
      setWrongPulse(null);
      setMagoState({ mood: 'celebrate', msg: item.feedback });
      speak(item.feedback, { force: true });

      const nextRemaining = shuffledItems.filter((i) => !nextSorted[i.id]);
      if (nextRemaining.length > 0) {
        setSelectedItemId(nextRemaining[0].id);
      } else {
        playSfx('missionComplete');
        onCompleteMission();
        speak(
          'Hebat sekali! Seluruh benda sudah kamu kelompokkan dengan tepat! Kamu resmi meraih lencana Detektif Benda Magnetik!',
          { force: true }
        );
      }
    } else {
      playSfx('wrong');
      setWrongPulse((prev) => ({ itemId: item.id, seq: (prev?.seq ?? 0) + 1 }));
      const hintMsg = `Belum tepat untuk ${item.name} (${item.materialNote}). Yuk perhatikan ciri bahannya dan coba kotak lain!`;
      setMagoState({ mood: 'encourage', msg: hintMsg });
      speak('Hampir benar! Tidak apa-apa, coba amati kembali bahan pembuat benda ini lalu pilih kategori yang sesuai!', {
        force: true,
      });
    }
  };

  const handleResetAndShuffle = () => {
    playSfx('click');
    const nextDeck = shuffleItems(MATERIAL_CLASSIFICATION_ITEMS);
    setShuffledItems(nextDeck);
    setSortedIds({});
    setWrongPulse(null);
    setSelectedItemId(nextDeck[0]?.id ?? '');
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
            Misi 3: Sifat Kemagnetan Benda
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs tabular-nums font-bold text-sky-700">
            Tersortir: {sortedCount}/{totalCount}
          </span>
          <button
            type="button"
            onClick={handleResetAndShuffle}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {sortedCount > 0 ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ulangi &amp; Acak</span>
              </>
            ) : (
              <>
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Acak Posisi</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scientific Fact Highlight */}
      <section className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs space-y-2">
        <h2 className="font-display text-base font-bold text-slate-900">
          Fakta Penting Ilmuwan: Tidak Semua Logam Ditarik Kuat Magnet!
        </h2>
        <p className="text-sm text-slate-700 leading-relaxed">
          Berdasarkan responsnya terhadap magnet, benda dibagi menjadi tiga jenis:{' '}
          <strong>Feromagnetik</strong> (ditarik kuat, seperti besi dan baja),{' '}
          <strong>Paramagnetik</strong> (ditarik sangat lemah oleh magnet kuat, seperti aluminium dan platina), serta{' '}
          <strong>Diamagnetik</strong> (tidak ditarik magnet, seperti kayu, kaca, plastik, dan tembaga).
        </p>
      </section>

      <MagoCompanion mood={magoState.mood} message={magoState.msg} compact />

      {/* Active Item Queue */}
      <section className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h2 className="font-display text-base font-bold text-slate-900">
            {remainingItems.length > 0
              ? '1. Pilih Benda (posisi teracak — klik atau seret langsung ke kotak di bawah):'
              : 'Semua Benda Berhasil Dikelompokkan!'}
          </h2>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Misi 3 Selesai · Lencana Detektif Benda Magnetik!</span>
            </span>
          )}
        </div>

        {remainingItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {remainingItems.map((item) => {
              const isSelected = selectedItem?.id === item.id;
              const isShaking = wrongPulse?.itemId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={
                    isShaking
                      ? { x: [0, -7, 7, -5, 5, 0] }
                      : { x: 0, scale: isSelected ? 1.02 : 1 }
                  }
                  whileHover={{ y: -2 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                >
                  <button
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', item.id);
                      setSelectedItemId(item.id);
                    }}
                    onClick={() => {
                      playSfx('click');
                      setSelectedItemId(item.id);
                    }}
                    className={`w-full h-full flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-200 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-sky-300'
                    }`}
                  >
                    <span className="shrink-0 rounded-lg bg-sky-50 p-1 border border-sky-100" aria-hidden="true">
                      <ClassificationObjectSvg itemId={item.id} className="w-8 h-8" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{item.name}</div>
                      <div className="text-[11px] text-slate-500">{item.materialNote}</div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-teal-200 bg-teal-50 p-4">
            <p className="text-sm font-semibold text-teal-900">
              Luar biasa! Kamu sudah membuktikan mana benda feromagnetik, paramagnetik, dan diamagnetik.
            </p>
            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                onNextMission();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              <span>Lanjut ke Misi 4</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>

      {/* 3 Target Category Bins */}
      <section aria-label="Kategori sifat kemagnetan" className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {BINS.map((bin) => {
          const itemsInBin = shuffledItems.filter((i) => sortedIds[i.id] === bin.id);
          return (
            <div
              key={bin.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const draggedId = e.dataTransfer.getData('text/plain');
                const found = shuffledItems.find((i) => i.id === draggedId);
                if (found) handleAssignToBin(found, bin.id);
              }}
              className={`flex flex-col justify-between rounded-2xl border-2 p-5 transition-colors ${bin.style}`}
            >
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-900">{bin.title}</h3>
                <p className="text-xs font-semibold text-slate-700 mt-0.5">{bin.subtitle}</p>
                <p className="text-[11px] text-slate-600 mt-1">{bin.exampleHint}</p>

                {/* Placed items */}
                <div className="mt-4 min-h-[72px] flex flex-wrap gap-2 items-start">
                  {itemsInBin.map((placed) => (
                    <motion.div
                      key={placed.id}
                      initial={false}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs"
                    >
                      <ClassificationObjectSvg itemId={placed.id} className="w-6 h-6 shrink-0" />
                      <span>{placed.name}</span>
                    </motion.div>
                  ))}
                  {itemsInBin.length === 0 && (
                    <span className="text-xs italic text-slate-500">Belum ada benda di sini</span>
                  )}
                </div>
              </div>

              {selectedItem && (
                <button
                  type="button"
                  onClick={() => handleAssignToBin(selectedItem, bin.id)}
                  className="mt-4 w-full rounded-xl bg-white border border-slate-300 py-2.5 px-3 text-xs font-bold text-slate-900 hover:bg-sky-600 hover:text-white hover:border-sky-600 transition-colors cursor-pointer"
                >
                  Masukkan “{selectedItem.name}” ke {bin.title}
                </button>
              )}
            </div>
          );
        })}
      </section>

      {(isCompleted || remainingItems.length === 0) && (
        <section className="rounded-2xl border border-teal-300 bg-teal-50 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="text-sm font-bold text-teal-900">
            Misi 3 Selesai! Semua benda Feromagnetik, Paramagnetik, dan Diamagnetik berhasil kamu kelompokkan.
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
              <span>Lanjut ke Misi 4</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
