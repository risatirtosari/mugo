import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMagneticPull,
  computeEarnedBadges,
  computeUnlockedMissions,
  evaluatePoleInteraction,
  sanitizeAudioSettings,
  scoreQuiz,
  shuffleItems,
} from './gameLogic';
import type { QuizQuestion, StudentProgress } from '../types/mpi';

test('evaluatePoleInteraction detects attraction for opposite poles', () => {
  const res = evaluatePoleInteraction('U', 'S', 60, 200);
  assert.equal(res.interaction, 'attract');
  assert.equal(res.label, 'Tarik-Menarik!');
  assert.ok(res.forceStrength > 0.5);
});

test('evaluatePoleInteraction detects repulsion for identical poles', () => {
  const resUU = evaluatePoleInteraction('U', 'U', 40, 200);
  assert.equal(resUU.interaction, 'repel');
  assert.equal(resUU.label, 'Tolak-Menolak!');

  const resSS = evaluatePoleInteraction('S', 'S', 100, 200);
  assert.equal(resSS.interaction, 'repel');
  assert.ok(resSS.forceStrength > 0);
});

test('calculateMagneticPull ignores non-magnetic items even at zero distance', () => {
  const plastic = calculateMagneticPull(false, 0, 180);
  assert.equal(plastic.attracted, false);
  assert.equal(plastic.pullFactor, 0);

  const iron = calculateMagneticPull(true, 30, 180);
  assert.equal(iron.attracted, true);
  assert.ok(iron.pullFactor > 0.7);
});

test('computeUnlockedMissions unlocks sequentially unless freeExploreMode is on', () => {
  assert.deepEqual(computeUnlockedMissions([]), [1]);
  assert.deepEqual(computeUnlockedMissions([1, 2]), [1, 2, 3]);
  assert.deepEqual(computeUnlockedMissions([1], true), [1, 2, 3, 4, 5, 6]);
});

test('computeEarnedBadges maps completed missions to badges', () => {
  const progress: StudentProgress = {
    studentName: 'Budi',
    completedMissions: [1, 3, 6],
    apersepsiDone: true,
    freeExploreMode: false,
    quizBestResult: null,
    lastQuizResult: null,
    reflection: null,
  };
  assert.deepEqual(computeEarnedBadges(progress), ['badge-1', 'badge-3', 'badge-6']);
});

test('scoreQuiz handles multiple-choice and matching questions accurately', () => {
  const questions: QuizQuestion[] = [
    {
      id: 'q1',
      type: 'multiple-choice',
      difficulty: 'mudah',
      prompt: 'Test 1',
      options: ['A', 'B'],
      correctAnswerIndex: 1,
      explanationCorrect: 'ok',
      explanationWrong: 'no',
    },
    {
      id: 'q2',
      type: 'matching',
      difficulty: 'sedang',
      prompt: 'Match',
      matchPairs: [
        { id: 'p1', left: 'Batang', right: 'Balok' },
        { id: 'p2', left: 'Ladam', right: 'Huruf U' },
      ],
      explanationCorrect: 'ok',
      explanationWrong: 'no',
    },
  ];

  const perfect = scoreQuiz(
    questions,
    {
      q1: 1,
      q2: { p1: 'Balok', p2: 'Huruf U' },
    },
    '2026-11-26T00:00:00.000Z'
  );
  assert.equal(perfect.correctCount, 2);
  assert.equal(perfect.score, 20);
  assert.equal(perfect.percentage, 100);

  const partial = scoreQuiz(questions, {
    q1: 1,
    q2: { p1: 'Balok', p2: 'Balok' },
  });
  assert.equal(partial.correctCount, 1);
  assert.equal(partial.score, 10);
  assert.equal(partial.percentage, 50);
});

test('sanitizeAudioSettings clamps invalid bounds cleanly', () => {
  const clean = sanitizeAudioSettings({
    bgmVolume: 4.5,
    sfxVolume: -1,
    narratorVolume: 0.8,
    bgmMuted: true,
  });
  assert.equal(clean.bgmVolume, 1);
  assert.equal(clean.sfxVolume, 0);
  assert.equal(clean.narratorVolume, 0.8);
  assert.equal(clean.bgmMuted, true);
  assert.equal(clean.autoNarrate, true);
});

test('shuffleItems returns a permuted copy without mutating the source array', () => {
  const source = [1, 2, 3, 4, 5, 6];
  let seed = 0.25;
  const deterministicRng = () => {
    seed = (seed + 0.37) % 1;
    return seed;
  };
  const shuffled = shuffleItems(source, deterministicRng);
  assert.deepEqual(source, [1, 2, 3, 4, 5, 6]);
  assert.equal(shuffled.length, source.length);
  assert.deepEqual([...shuffled].sort((a, b) => a - b), source);
  assert.notDeepEqual(shuffled, source);
});
