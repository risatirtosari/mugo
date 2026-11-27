export type PageId =
  | 'opening'
  | 'apersepsi'
  | 'dashboard'
  | 'mission-1'
  | 'mission-2'
  | 'mission-3'
  | 'mission-4'
  | 'mission-5'
  | 'mission-6'
  | 'summary'
  | 'quiz'
  | 'reflection'
  | 'awards';

export type MusicMood =
  | 'opening'
  | 'dashboard'
  | 'materi'
  | 'eksperimen'
  | 'permainan'
  | 'kuis'
  | 'keberhasilan'
  | 'refleksi';

export type SfxKind =
  | 'click'
  | 'navigate'
  | 'correct'
  | 'wrong'
  | 'attract'
  | 'pull'
  | 'repel'
  | 'missionComplete'
  | 'badge'
  | 'quizComplete'
  | 'victory';

export type PoleType = 'U' | 'S';

export type MaterialCategory = 'feromagnetik' | 'paramagnetik' | 'diamagnetik';

export type MagnetShapeId =
  | 'batang'
  | 'ladam'
  | 'jarum'
  | 'silinder'
  | 'cakram'
  | 'cincin';

export interface AudioSettings {
  bgmVolume: number;
  sfxVolume: number;
  narratorVolume: number;
  bgmMuted: boolean;
  sfxMuted: boolean;
  narratorMuted: boolean;
  allMuted: boolean;
  autoNarrate: boolean;
}

export interface QuizResultRecord {
  score: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  totalQuestions: number;
  completedAt: string;
}

export interface ReflectionRecord {
  mood: 'sangat_senang' | 'senang' | 'penasaran' | 'bingung' | '';
  learnedText: string;
  favoritePart: string;
  dailyUseExample: string;
  curiousNext: string;
  savedAt: string;
}

export interface StudentProgress {
  studentName: string;
  completedMissions: number[];
  apersepsiDone: boolean;
  freeExploreMode: boolean;
  quizBestResult: QuizResultRecord | null;
  lastQuizResult: QuizResultRecord | null;
  reflection: ReflectionRecord | null;
}

export type QuizQuestionType =
  | 'multiple-choice'
  | 'true-false'
  | 'image-id'
  | 'matching'
  | 'case-study';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  difficulty: 'mudah' | 'sedang' | 'tantangan';
  prompt: string;
  contextStory?: string;
  visualType?: 'magnet-shape' | 'poles' | 'everyday' | 'classification';
  visualValue?: string;
  options?: string[];
  correctAnswerIndex?: number;
  // For matching type
  matchPairs?: Array<{ id: string; left: string; right: string }>;
  explanationCorrect: string;
  explanationWrong: string;
}
