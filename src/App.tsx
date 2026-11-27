import React, { useCallback, useEffect, useState } from 'react';
import { NarratorProvider, useNarrator } from './audio/NarratorContext';
import { NARRATOR_SCRIPTS } from './data/curriculum';
import type { MusicMood, PageId, QuizResultRecord, ReflectionRecord, StudentProgress } from './types/mpi';
import { TopBar } from './components/TopBar';
import { NarratorDock } from './components/NarratorDock';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import { InfoDeveloperModal } from './components/InfoDeveloperModal';
import { OfflineIndicator } from './components/PWAControls';
import { PageBackdrop } from './components/PageBackdrop';
import { OpeningPage } from './pages/OpeningPage';
import { ApersepsiPage } from './pages/ApersepsiPage';
import { DashboardPage } from './pages/DashboardPage';
import { Mission1Page } from './pages/Mission1Page';
import { Mission2Page } from './pages/Mission2Page';
import { Mission3Page } from './pages/Mission3Page';
import { Mission4Page } from './pages/Mission4Page';
import { Mission5Page } from './pages/Mission5Page';
import { Mission6Page } from './pages/Mission6Page';
import { SummaryPage } from './pages/SummaryPage';
import { QuizPage } from './pages/QuizPage';
import { ReflectionPage } from './pages/ReflectionPage';
import { AwardsPage } from './pages/AwardsPage';

const PROGRESS_STORAGE_KEY = 'petualangan_magnet_progress_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: '',
  completedMissions: [],
  apersepsiDone: false,
  freeExploreMode: false,
  quizBestResult: null,
  lastQuizResult: null,
  reflection: null,
};

function clearStoredProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

const PAGE_AUDIO_META: Record<PageId, { mood: MusicMood; script: string }> = {
  opening: { mood: 'opening', script: NARRATOR_SCRIPTS.opening },
  apersepsi: { mood: 'materi', script: NARRATOR_SCRIPTS.apersepsi },
  dashboard: { mood: 'dashboard', script: NARRATOR_SCRIPTS.dashboard },
  'mission-1': { mood: 'eksperimen', script: NARRATOR_SCRIPTS.mission1 },
  'mission-2': { mood: 'eksperimen', script: NARRATOR_SCRIPTS.mission2 },
  'mission-3': { mood: 'permainan', script: NARRATOR_SCRIPTS.mission3 },
  'mission-4': { mood: 'permainan', script: NARRATOR_SCRIPTS.mission4 },
  'mission-5': { mood: 'materi', script: NARRATOR_SCRIPTS.mission5 },
  'mission-6': { mood: 'permainan', script: NARRATOR_SCRIPTS.mission6 },
  summary: { mood: 'materi', script: NARRATOR_SCRIPTS.summary },
  quiz: { mood: 'kuis', script: NARRATOR_SCRIPTS.quiz },
  reflection: { mood: 'refleksi', script: NARRATOR_SCRIPTS.reflection },
  awards: { mood: 'keberhasilan', script: NARRATOR_SCRIPTS.awards },
};

const AppShell: React.FC = () => {
  const { setMood, speak, stopNarrator, unlockAudio } = useNarrator();
  const [progress, setProgress] = useState<StudentProgress>(() => ({ ...DEFAULT_PROGRESS }));
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'dashboard';
      }
    }
    return 'opening';
  });

  const [audioModalOpen, setAudioModalOpen] = useState(false);
  const [infoModalState, setInfoModalState] = useState<{
    open: boolean;
    tab: 'profil' | 'petunjuk' | 'tujuan' | 'referensi';
  }>({ open: false, tab: 'profil' });

  // Clear previous saved progress on fresh launch so each session begins anew
  useEffect(() => {
    clearStoredProgress();
  }, []);

  // Sync page state attribute and audio mood / narration on page changes
  useEffect(() => {
    document.body.dataset.state = currentPage;
    const meta = PAGE_AUDIO_META[currentPage];
    setMood(meta.mood);

    if (currentPage !== 'opening') {
      speak(meta.script, { interrupt: true });
    } else {
      stopNarrator();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, setMood, speak, stopNarrator]);

  const handleNavigate = useCallback(
    (page: PageId) => {
      unlockAudio();
      setCurrentPage(page);
    },
    [unlockAudio]
  );

  const handleCompleteMission = useCallback((missionNum: number) => {
    setProgress((prev) => {
      if (prev.completedMissions.includes(missionNum)) return prev;
      return {
        ...prev,
        completedMissions: [...prev.completedMissions, missionNum].sort((a, b) => a - b),
      };
    });
  }, []);

  const handleFinishQuiz = useCallback((result: QuizResultRecord) => {
    setProgress((prev) => {
      const best =
        !prev.quizBestResult || result.percentage >= prev.quizBestResult.percentage
          ? result
          : prev.quizBestResult;
      return {
        ...prev,
        lastQuizResult: result,
        quizBestResult: best,
      };
    });
  }, []);

  const handleSaveReflection = useCallback((reflection: ReflectionRecord) => {
    setProgress((prev) => ({
      ...prev,
      reflection,
    }));
  }, []);

  const handleStartFromOpening = () => {
    if (!progress.studentName.trim()) return;
    unlockAudio();
    clearStoredProgress();
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      studentName: prev.studentName.trim(),
    }));
    setCurrentPage('apersepsi');
  };

  return (
    <div className="relative min-h-screen text-slate-900">
      <PageBackdrop currentPage={currentPage} />
      <div className="relative z-10">
        <OfflineIndicator />

      {currentPage !== 'opening' && (
        <TopBar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenAudio={() => setAudioModalOpen(true)}
          onOpenInfo={() => setInfoModalState({ open: true, tab: 'profil' })}
        />
      )}

      {currentPage === 'opening' && (
        <OpeningPage
          studentName={progress.studentName}
          onChangeName={(name) => setProgress((p) => ({ ...p, studentName: name }))}
          onStartAdventure={handleStartFromOpening}
          onOpenInfo={(tab) => setInfoModalState({ open: true, tab })}
          onOpenAudio={() => setAudioModalOpen(true)}
        />
      )}

      {currentPage === 'apersepsi' && (
        <ApersepsiPage
          onCompleteApersepsi={() => {
            setProgress((p) => ({ ...p, apersepsiDone: true }));
            handleNavigate('dashboard');
          }}
        />
      )}

      {currentPage === 'dashboard' && (
        <DashboardPage
          progress={progress}
          onNavigate={handleNavigate}
          onOpenInfo={(tab = 'profil') => setInfoModalState({ open: true, tab })}
        />
      )}

      {currentPage === 'mission-1' && (
        <Mission1Page
          isCompleted={progress.completedMissions.includes(1)}
          onCompleteMission={() => handleCompleteMission(1)}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onNextMission={() => handleNavigate('mission-2')}
        />
      )}

      {currentPage === 'mission-2' && (
        <Mission2Page
          isCompleted={progress.completedMissions.includes(2)}
          onCompleteMission={() => handleCompleteMission(2)}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onNextMission={() => handleNavigate('mission-3')}
        />
      )}

      {currentPage === 'mission-3' && (
        <Mission3Page
          isCompleted={progress.completedMissions.includes(3)}
          onCompleteMission={() => handleCompleteMission(3)}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onNextMission={() => handleNavigate('mission-4')}
        />
      )}

      {currentPage === 'mission-4' && (
        <Mission4Page
          isCompleted={progress.completedMissions.includes(4)}
          onCompleteMission={() => handleCompleteMission(4)}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onNextMission={() => handleNavigate('mission-5')}
        />
      )}

      {currentPage === 'mission-5' && (
        <Mission5Page
          isCompleted={progress.completedMissions.includes(5)}
          onCompleteMission={() => handleCompleteMission(5)}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onNextMission={() => handleNavigate('mission-6')}
        />
      )}

      {currentPage === 'mission-6' && (
        <Mission6Page
          isCompleted={progress.completedMissions.includes(6)}
          onCompleteMission={() => handleCompleteMission(6)}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onFinishToSummary={() => handleNavigate('summary')}
        />
      )}

      {currentPage === 'summary' && (
        <SummaryPage
          onBackToDashboard={() => handleNavigate('dashboard')}
          onGoToQuiz={() => handleNavigate('quiz')}
        />
      )}

      {currentPage === 'quiz' && (
        <QuizPage
          bestResult={progress.quizBestResult}
          onFinishQuiz={handleFinishQuiz}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onGoToReflection={() => handleNavigate('reflection')}
        />
      )}

      {currentPage === 'reflection' && (
        <ReflectionPage
          existingReflection={progress.reflection}
          onSaveReflection={handleSaveReflection}
          onBackToDashboard={() => handleNavigate('dashboard')}
          onGoToAwards={() => handleNavigate('awards')}
        />
      )}

      {currentPage === 'awards' && (
        <AwardsPage
          progress={progress}
          onBackToDashboard={() => handleNavigate('dashboard')}
        />
      )}

      {currentPage !== 'opening' && (
        <NarratorDock onOpenAudioSettings={() => setAudioModalOpen(true)} />
      )}

      <AudioSettingsModal open={audioModalOpen} onClose={() => setAudioModalOpen(false)} />

      <InfoDeveloperModal
        open={infoModalState.open}
        initialTab={infoModalState.tab}
        freeExploreMode={progress.freeExploreMode}
        onToggleFreeExplore={() =>
          setProgress((p) => ({ ...p, freeExploreMode: !p.freeExploreMode }))
        }
        onClose={() => setInfoModalState((s) => ({ ...s, open: false }))}
      />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <NarratorProvider>
      <AppShell />
    </NarratorProvider>
  );
}
