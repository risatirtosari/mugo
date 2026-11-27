import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/curriculum';
import type { MagnetShapeId, QuizResultRecord } from '../types/mpi';
import { scoreQuiz, type QuizAnswerMap } from '../utils/gameLogic';
import { useNarrator } from '../audio/NarratorContext';
import { MagoCompanion } from '../components/MagoCompanion';
import { MagnetShapeSvg } from '../components/MagnetSvgArt';

interface QuizPageProps {
  bestResult: QuizResultRecord | null;
  onFinishQuiz: (result: QuizResultRecord) => void;
  onBackToDashboard: () => void;
  onGoToReflection: () => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  bestResult,
  onFinishQuiz,
  onBackToDashboard,
  onGoToReflection,
}) => {
  const { playSfx, speak } = useNarrator();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswerMap>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [finishedResult, setFinishedResult] = useState<QuizResultRecord | null>(null);

  const q = QUIZ_QUESTIONS[currentIndex];
  const isChecked = !!checkedQuestions[q.id];

  const currentAnswer = answers[q.id];

  const isQuestionCorrect = (): boolean => {
    if (q.type === 'matching' && q.matchPairs) {
      if (!currentAnswer || typeof currentAnswer !== 'object') return false;
      return q.matchPairs.every((p) => currentAnswer[p.id] === p.right);
    }
    return currentAnswer === q.correctAnswerIndex;
  };

  const canCheckCurrent = (): boolean => {
    if (q.type === 'matching' && q.matchPairs) {
      if (!currentAnswer || typeof currentAnswer !== 'object') return false;
      return q.matchPairs.every((p) => Boolean(currentAnswer[p.id]));
    }
    return typeof currentAnswer === 'number';
  };

  const handleSelectOption = (idx: number) => {
    if (isChecked) return;
    playSfx('click');
    setAnswers((prev) => ({ ...prev, [q.id]: idx }));
  };

  const handleSelectMatch = (pairId: string, rightVal: string) => {
    if (isChecked) return;
    playSfx('click');
    setAnswers((prev) => {
      const existing =
        prev[q.id] && typeof prev[q.id] === 'object' ? (prev[q.id] as Record<string, string>) : {};
      return {
        ...prev,
        [q.id]: { ...existing, [pairId]: rightVal },
      };
    });
  };

  const handleCheckAnswer = () => {
    if (!canCheckCurrent() || isChecked) return;
    setCheckedQuestions((prev) => ({ ...prev, [q.id]: true }));
    const ok = isQuestionCorrect();
    if (ok) {
      playSfx('correct');
      speak(q.explanationCorrect, { force: true });
    } else {
      playSfx('wrong');
      speak(q.explanationWrong, { force: true });
    }
  };

  const handleNextOrFinish = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      playSfx('navigate');
      setCurrentIndex((i) => i + 1);
    } else {
      const result = scoreQuiz(QUIZ_QUESTIONS, answers);
      setFinishedResult(result);
      onFinishQuiz(result);
      playSfx('quizComplete');
      speak(
        `Selamat! Kuis selesai dengan skor ${result.percentage} persen! Kamu menjawab benar ${result.correctCount} dari ${result.totalQuestions} soal.`,
        { force: true }
      );
    }
  };

  const handleRetry = () => {
    playSfx('click');
    setAnswers({});
    setCheckedQuestions({});
    setCurrentIndex(0);
    setFinishedResult(null);
  };

  if (finishedResult) {
    const passed = finishedResult.percentage >= 70;
    return (
      <main className="mx-auto max-w-4xl px-4 py-6 pb-28 sm:px-6 space-y-6">
        <section className="rounded-3xl border border-sky-200 bg-white p-6 sm:p-8 shadow-sm text-center space-y-5">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
            <Award className="h-9 w-9" aria-hidden="true" />
          </div>

          <div>
            <div className="text-xs font-bold text-teal-700">Hasil Evaluasi Ilmuwan Cilik</div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
              Skor Akhir: <span className="font-mono tabular-nums text-sky-700">{finishedResult.percentage}</span> / 100
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Kamu menjawab benar <strong>{finishedResult.correctCount}</strong> dari{' '}
              <strong>{finishedResult.totalQuestions}</strong> soal.
            </p>
          </div>

          <MagoCompanion
            mood={passed ? 'celebrate' : 'encourage'}
            message={
              passed
                ? 'Hebat sekali! Pemahamanmu tentang gaya magnet sudah sangat kuat. Ayo lanjut ke Refleksi Pembelajaran!'
                : 'Bagus sudah berani mencoba! Kamu bisa membaca Rangkuman Materi lagi lalu mengulang kuis agar skormu semakin tinggi.'
            }
          />

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Ulangi Kuis</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('navigate');
                onGoToReflection();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              <span>Lanjut ke Refleksi Belajar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>
    );
  }

  const typeLabel: Record<string, string> = {
    'multiple-choice': 'Pilihan Ganda',
    'true-false': 'Benar atau Salah',
    'image-id': 'Identifikasi Gambar',
    matching: 'Mencocokkan Pasangan',
    'case-study': 'Studi Kasus',
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-6 pb-28 sm:px-6 space-y-5">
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
            Kuis Evaluasi Gaya Magnet
          </h1>
        </div>

        <div className="text-right">
          <div className="font-mono text-xs tabular-nums font-bold text-sky-700">
            Soal {currentIndex + 1} / {QUIZ_QUESTIONS.length}
          </div>
          {bestResult && (
            <div className="text-[11px] text-slate-500">
              Skor Terbaik: <span className="font-mono tabular-nums">{bestResult.percentage}%</span>
            </div>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-sky-100">
        <div
          className="h-full rounded-full bg-sky-600 transition-all duration-300"
          style={{ width: `${Math.round(((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100)}%` }}
        />
      </div>

      {/* Question Card */}
      <section className="rounded-3xl border border-sky-200 bg-white p-5 sm:p-7 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
          <span>
            {typeLabel[q.type]} · Tingkat {q.difficulty}
          </span>
          <span className="font-mono tabular-nums">10 Poin</span>
        </div>

        {q.contextStory && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-800 leading-relaxed">
            <strong>Cerita Kasus:</strong> {q.contextStory}
          </div>
        )}

        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          {q.prompt}
        </h2>

        {/* Visual Stimulus */}
        {q.visualType === 'magnet-shape' && q.visualValue && (
          <div className="flex justify-center rounded-2xl border border-sky-100 bg-sky-50/60 p-4">
            <MagnetShapeSvg shape={q.visualValue as MagnetShapeId} className="w-40 h-32" />
          </div>
        )}

        {q.visualType === 'poles' && (
          <div className="flex items-center justify-center gap-4 rounded-2xl border border-sky-100 bg-sky-50/60 p-5">
            <div className="flex h-12 w-28 overflow-hidden rounded-lg border-2 border-slate-800 font-bold text-white">
              <div className="flex-1 bg-blue-600 flex items-center justify-center">S</div>
              <div className="flex-1 bg-red-500 flex items-center justify-center">U</div>
            </div>
            <span className="text-sm font-bold text-slate-700">↔</span>
            <div className="flex h-12 w-28 overflow-hidden rounded-lg border-2 border-slate-800 font-bold text-white">
              <div className="flex-1 bg-red-500 flex items-center justify-center">U</div>
              <div className="flex-1 bg-blue-600 flex items-center justify-center">S</div>
            </div>
          </div>
        )}

        {q.visualType === 'everyday' && (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/60 p-4 text-sky-800">
            <Compass className="h-10 w-10" aria-hidden="true" />
            <span className="text-sm font-semibold">Petunjuk: Alat ini membantu pendaki menentukan arah Utara & Selatan</span>
          </div>
        )}

        {/* Answer Inputs */}
        {q.type === 'matching' && q.matchPairs ? (
          <div className="space-y-3">
            {q.matchPairs.map((pair) => {
              const selectedVal =
                currentAnswer && typeof currentAnswer === 'object'
                  ? (currentAnswer as Record<string, string>)[pair.id] || ''
                  : '';
              const pairOk = isChecked && selectedVal === pair.right;
              return (
                <div
                  key={pair.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 ${
                    isChecked
                      ? pairOk
                        ? 'border-teal-400 bg-teal-50'
                        : 'border-orange-300 bg-orange-50'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <span className="text-sm font-bold text-slate-900">{pair.left}</span>
                  <select
                    aria-label={`Pilih fungsi magnet untuk ${pair.left}`}
                    disabled={isChecked}
                    value={selectedVal}
                    onChange={(e) => handleSelectMatch(pair.id, e.target.value)}
                    className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-800"
                  >
                    <option value="">-- Pilih manfaat yang tepat --</option>
                    {q.matchPairs?.map((opt) => (
                      <option key={opt.id} value={opt.right}>
                        {opt.right}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2.5">
            {q.options?.map((opt, idx) => {
              const selected = currentAnswer === idx;
              const isCorrectOption = idx === q.correctAnswerIndex;
              let styleClass = 'border-slate-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50/50';
              if (isChecked) {
                if (isCorrectOption) {
                  styleClass = 'border-teal-500 bg-teal-50 text-teal-950 font-bold';
                } else if (selected && !isCorrectOption) {
                  styleClass = 'border-orange-400 bg-orange-50 text-orange-950';
                } else {
                  styleClass = 'border-slate-200 bg-slate-50 text-slate-400';
                }
              } else if (selected) {
                styleClass = 'border-sky-600 bg-sky-50 ring-2 ring-sky-200 text-sky-950 font-bold';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isChecked}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm sm:text-base transition-all ${
                    isChecked ? 'cursor-default' : 'cursor-pointer'
                  } ${styleClass}`}
                >
                  <span>{opt}</span>
                  {isChecked && isCorrectOption && (
                    <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0" aria-hidden="true" />
                  )}
                  {isChecked && selected && !isCorrectOption && (
                    <XCircle className="h-5 w-5 text-orange-600 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Feedback Box after Check */}
        {isChecked && (
          <div
            className={`rounded-2xl border p-4 text-sm leading-relaxed ${
              isQuestionCorrect()
                ? 'border-teal-300 bg-teal-50 text-teal-950'
                : 'border-orange-300 bg-orange-50 text-orange-950'
            }`}
          >
            <strong>{isQuestionCorrect() ? 'Jawaban Tepat! ' : 'Yuk Pelajari Penjelasannya: '}</strong>
            {isQuestionCorrect() ? q.explanationCorrect : q.explanationWrong}
          </div>
        )}

        {/* Action Row */}
        <div className="flex justify-end gap-3 pt-2">
          {!isChecked ? (
            <button
              type="button"
              disabled={!canCheckCurrent()}
              onClick={handleCheckAnswer}
              className="rounded-xl bg-sky-600 px-6 py-3 text-sm font-bold text-white hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextOrFinish}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700 cursor-pointer"
            >
              <span>
                {currentIndex < QUIZ_QUESTIONS.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </section>
    </main>
  );
};
