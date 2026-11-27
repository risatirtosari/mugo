import type {
  AudioSettings,
  PoleType,
  QuizQuestion,
  QuizResultRecord,
  StudentProgress,
} from '../types/mpi';

export const TOTAL_MISSIONS = 6;

export interface PoleInteractionResult {
  interaction: 'attract' | 'repel';
  forceStrength: number; // 0 to 1
  label: string;
  description: string;
}

/**
 * Evaluates physics interaction between two magnetic poles.
 * Opposite poles (U & S) attract; identical poles (U & U or S & S) repel.
 */
export function evaluatePoleInteraction(
  poleA: PoleType,
  poleB: PoleType,
  distancePx: number,
  maxRangePx = 220
): PoleInteractionResult {
  const isOpposite = poleA !== poleB;
  const clampedDist = Math.max(0, Math.min(distancePx, maxRangePx));
  const normalizedProximity = 1 - clampedDist / maxRangePx;
  const forceStrength = Number(Math.pow(normalizedProximity, 1.35).toFixed(3));

  if (isOpposite) {
    return {
      interaction: 'attract',
      forceStrength,
      label: 'Tarik-Menarik!',
      description: `Kutub ${poleA === 'U' ? 'Utara' : 'Selatan'} bertemu kutub ${
        poleB === 'U' ? 'Utara' : 'Selatan'
      } (tidak senama), sehingga kedua magnet saling tarik-menarik.`,
    };
  }

  return {
    interaction: 'repel',
    forceStrength,
    label: 'Tolak-Menolak!',
    description: `Kutub ${poleA === 'U' ? 'Utara' : 'Selatan'} bertemu kutub ${
      poleB === 'U' ? 'Utara' : 'Selatan'
    } (senama), sehingga kedua magnet saling tolak-menolak.`,
  };
}

/**
 * Calculates magnetic pull strength for Mission 1 proximity experiment.
 */
export function calculateMagneticPull(
  isMagnetic: boolean,
  distancePx: number,
  maxRangePx = 180
): { attracted: boolean; pullFactor: number } {
  if (!isMagnetic) {
    return { attracted: false, pullFactor: 0 };
  }
  if (distancePx > maxRangePx) {
    return { attracted: false, pullFactor: 0 };
  }
  const factor = Number(Math.max(0, Math.min(1, 1 - distancePx / maxRangePx)).toFixed(3));
  return {
    attracted: factor > 0.25,
    pullFactor: factor,
  };
}

/**
 * Computes which missions (1..6) are currently unlocked.
 */
export function computeUnlockedMissions(
  completedMissions: number[],
  freeExploreMode = false
): number[] {
  if (freeExploreMode) {
    return [1, 2, 3, 4, 5, 6];
  }
  const unlocked = new Set<number>([1]);
  for (let m = 1; m < TOTAL_MISSIONS; m++) {
    if (completedMissions.includes(m)) {
      unlocked.add(m + 1);
    }
  }
  return Array.from(unlocked).sort((a, b) => a - b);
}

/**
 * Computes earned badge IDs based on mission & quiz progress.
 */
export function computeEarnedBadges(progress: StudentProgress): string[] {
  const badges: string[] = [];
  if (progress.completedMissions.includes(1)) badges.push('badge-1');
  if (progress.completedMissions.includes(2)) badges.push('badge-2');
  if (progress.completedMissions.includes(3)) badges.push('badge-3');
  if (progress.completedMissions.includes(4)) badges.push('badge-4');
  if (progress.completedMissions.includes(5)) badges.push('badge-5');
  if (progress.completedMissions.includes(6)) badges.push('badge-6');
  return badges;
}

export type QuizAnswerMap = Record<string, number | Record<string, string>>;

/**
 * Grades a full quiz submission deterministically.
 */
export function scoreQuiz(
  questions: QuizQuestion[],
  answers: QuizAnswerMap,
  nowIso = new Date().toISOString()
): QuizResultRecord {
  let correctCount = 0;
  const totalQuestions = questions.length;

  for (const q of questions) {
    const given = answers[q.id];
    if (q.type === 'matching' && q.matchPairs) {
      if (given && typeof given === 'object') {
        const allCorrect = q.matchPairs.every((pair) => given[pair.id] === pair.right);
        if (allCorrect) correctCount += 1;
      }
    } else if (typeof q.correctAnswerIndex === 'number') {
      if (given === q.correctAnswerIndex) {
        correctCount += 1;
      }
    }
  }

  const maxScore = totalQuestions * 10;
  const score = correctCount * 10;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  return {
    score,
    maxScore,
    percentage,
    correctCount,
    totalQuestions,
    completedAt: nowIso,
  };
}

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  bgmVolume: 0.35,
  sfxVolume: 0.75,
  narratorVolume: 0.95,
  bgmMuted: false,
  sfxMuted: false,
  narratorMuted: false,
  allMuted: false,
  autoNarrate: true,
};

export function sanitizeAudioSettings(raw: Partial<AudioSettings> | null | undefined): AudioSettings {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_AUDIO_SETTINGS };
  }
  const clamp = (n: unknown, fallback: number) =>
    typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;

  return {
    bgmVolume: clamp(raw.bgmVolume, DEFAULT_AUDIO_SETTINGS.bgmVolume),
    sfxVolume: clamp(raw.sfxVolume, DEFAULT_AUDIO_SETTINGS.sfxVolume),
    narratorVolume: clamp(raw.narratorVolume, DEFAULT_AUDIO_SETTINGS.narratorVolume),
    bgmMuted: typeof raw.bgmMuted === 'boolean' ? raw.bgmMuted : false,
    sfxMuted: typeof raw.sfxMuted === 'boolean' ? raw.sfxMuted : false,
    narratorMuted: typeof raw.narratorMuted === 'boolean' ? raw.narratorMuted : false,
    allMuted: typeof raw.allMuted === 'boolean' ? raw.allMuted : false,
    autoNarrate: typeof raw.autoNarrate === 'boolean' ? raw.autoNarrate : true,
  };
}

/**
 * Returns a newly shuffled copy of items using Fisher-Yates.
 */
export function shuffleItems<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
