import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { audioEngine } from './AudioEngine';
import type { AudioSettings, MusicMood, SfxKind } from '../types/mpi';

interface NarratorContextValue {
  settings: AudioSettings;
  updateSettings: (patch: Partial<AudioSettings>) => void;
  unlockAudio: () => void;
  setMood: (mood: MusicMood) => void;
  playSfx: (kind: SfxKind) => void;
  playTanahAirku: (onEnd?: () => void) => () => void;
  setExternalMediaActive: (active: boolean) => void;

  // Narrator controls
  currentText: string;
  isSpeaking: boolean;
  isPaused: boolean;
  hasNativeIndonesianVoice: boolean;
  ttsQuotaExhausted: boolean;
  progressRatio: number;
  speak: (text: string, options?: { force?: boolean; interrupt?: boolean }) => void;
  pauseNarrator: () => void;
  resumeNarrator: () => void;
  replayNarrator: () => void;
  stopNarrator: () => void;
  toggleNarratorMuted: () => void;
}

const TTS_COOLDOWN_KEY = 'petualangan_magnet_tts_cooldown_v1';

function readPersistedTtsCooldown(): number {
  try {
    const raw = window.localStorage.getItem(TTS_COOLDOWN_KEY);
    if (!raw) return 0;
    const until = Number(raw);
    return Number.isFinite(until) && until > Date.now() ? until : 0;
  } catch {
    return 0;
  }
}

function writePersistedTtsCooldown(untilMs: number) {
  try {
    if (untilMs > Date.now()) {
      window.localStorage.setItem(TTS_COOLDOWN_KEY, String(untilMs));
    } else {
      window.localStorage.removeItem(TTS_COOLDOWN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

const NarratorContext = createContext<NarratorContextValue | null>(null);

function pickIndonesianFemaleVoice(voices: SpeechSynthesisVoice[]): {
  voice: SpeechSynthesisVoice | null;
  hasIndonesian: boolean;
} {
  if (!voices.length) return { voice: null, hasIndonesian: false };

  const idVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('id'));
  if (!idVoices.length) {
    return { voice: null, hasIndonesian: false };
  }

  const scored = idVoices.map((v) => {
    const name = v.name.toLowerCase();
    let score = 0;
    if (
      name.includes('gadis') ||
      name.includes('damayanti') ||
      name.includes('female') ||
      name.includes('perempuan') ||
      name.includes('sari')
    ) {
      score += 50;
    }
    if (name.includes('google bahasa indonesia')) {
      score += 40;
    }
    if (name.includes('natural') || name.includes('online')) {
      score += 20;
    }
    if (name.includes('ardi') || name.includes('male')) {
      score -= 40;
    }
    return { v, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return { voice: scored[0].v, hasIndonesian: true };
}

function splitIntoExpressiveSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export const NarratorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AudioSettings>(() => audioEngine.getSettings());
  const [currentText, setCurrentText] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progressRatio, setProgressRatio] = useState(0);
  const [hasNativeIndonesianVoice, setHasNativeIndonesianVoice] = useState(true);
  const [ttsQuotaExhausted, setTtsQuotaExhausted] = useState<boolean>(
    () => readPersistedTtsCooldown() > Date.now()
  );

  const selectedVoiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const sessionIdRef = useRef(0);
  const fallbackTimerRef = useRef<number | null>(null);
  const lastSpokenTextRef = useRef<string>('');
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  // Neural TTS audio element + caches
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeModeRef = useRef<'none' | 'neural' | 'speech' | 'subtitle'>('none');
  const ttsAbortRef = useRef<AbortController | null>(null);
  const ttsDelayTimerRef = useRef<number | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());
  const ttsUnavailableRef = useRef(false);
  const ttsCooldownUntilRef = useRef(readPersistedTtsCooldown());
  const ttsStatusPromiseRef = useRef<Promise<boolean> | null>(null);

  const checkTtsStatus = useCallback((): Promise<boolean> => {
    if (ttsStatusPromiseRef.current) {
      return ttsStatusPromiseRef.current;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return Promise.resolve(false);
    }
    const promise = fetch('/api/tts/status')
      .then(async (res) => {
        if (!res.ok) return true;
        const data = (await res.json()) as {
          available?: boolean;
          hasApiKey?: boolean;
          quotaExhausted?: boolean;
          retryAfterMs?: number;
        };
        if (data.quotaExhausted) {
          const until = Date.now() + (data.retryAfterMs && data.retryAfterMs > 0 ? data.retryAfterMs : 60 * 60 * 1000);
          ttsCooldownUntilRef.current = until;
          writePersistedTtsCooldown(until);
          setTtsQuotaExhausted(true);
          return false;
        }
        if (data.hasApiKey === false) {
          ttsUnavailableRef.current = true;
          return false;
        }
        if (data.available) {
          ttsUnavailableRef.current = false;
          ttsCooldownUntilRef.current = 0;
          writePersistedTtsCooldown(0);
          setTtsQuotaExhausted(false);
          return true;
        }
        return false;
      })
      .catch(() => true);

    ttsStatusPromiseRef.current = promise;
    return promise;
  }, []);

  useEffect(() => {
    void checkTtsStatus();
  }, [checkTtsStatus]);

  const refreshVoices = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    const { voice } = pickIndonesianFemaleVoice(voices);
    selectedVoiceRef.current = voice;
  }, []);

  useEffect(() => {
    refreshVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', refreshVoices);
      };
    }
  }, [refreshVoices]);

  // Keep live volume synced on active neural audio element
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = Math.max(0, Math.min(1, settings.narratorVolume));
    }
  }, [settings.narratorVolume]);

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const stopNeuralAudio = () => {
    if (ttsDelayTimerRef.current !== null) {
      window.clearTimeout(ttsDelayTimerRef.current);
      ttsDelayTimerRef.current = null;
    }
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort();
      ttsAbortRef.current = null;
    }
    if (audioElRef.current) {
      try {
        audioElRef.current.pause();
        audioElRef.current.onended = null;
        audioElRef.current.ontimeupdate = null;
        audioElRef.current.onerror = null;
        audioElRef.current.src = '';
      } catch {
        // ignore
      }
      audioElRef.current = null;
    }
  };

  const stopNarrator = useCallback(() => {
    sessionIdRef.current += 1;
    activeModeRef.current = 'none';
    clearFallbackTimer();
    stopNeuralAudio();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    audioEngine.setDucking(false);
    setIsSpeaking(false);
    setIsPaused(false);
    setProgressRatio(0);
  }, []);

  useEffect(() => {
    const cache = ttsCacheRef.current;
    return () => {
      stopNarrator();
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
    };
  }, [stopNarrator]);

  const updateSettings = useCallback((patch: Partial<AudioSettings>) => {
    const next = audioEngine.updateSettings(patch);
    setSettings(next);
    if (next.allMuted || next.narratorMuted) {
      stopNarrator();
    }
  }, [stopNarrator]);

  const runVisualSubtitlePlayback = useCallback((text: string, mySession: number) => {
    clearFallbackTimer();
    activeModeRef.current = 'subtitle';
    const estimatedMs = Math.max(2600, Math.min(18000, text.length * 52));
    const startedAt = Date.now();
    setIsSpeaking(true);
    setIsPaused(false);
    setProgressRatio(0.05);
    audioEngine.setDucking(true);

    fallbackTimerRef.current = window.setInterval(() => {
      if (sessionIdRef.current !== mySession) {
        clearFallbackTimer();
        return;
      }
      const elapsed = Date.now() - startedAt;
      const ratio = Math.min(1, elapsed / estimatedMs);
      setProgressRatio(ratio);
      if (ratio >= 1) {
        clearFallbackTimer();
        activeModeRef.current = 'none';
        audioEngine.setDucking(false);
        setIsSpeaking(false);
        setIsPaused(false);
      }
    }, 120);
  }, []);

  const speakWithWebSpeechFallback = useCallback(
    (clean: string, mySession: number) => {
      if (sessionIdRef.current !== mySession) return;

      if (
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        selectedVoiceRef.current === null
      ) {
        const voices = window.speechSynthesis.getVoices();
        const { voice, hasIndonesian } = pickIndonesianFemaleVoice(voices);
        if (voice) {
          selectedVoiceRef.current = voice;
        }
        if (ttsUnavailableRef.current) {
          setHasNativeIndonesianVoice(hasIndonesian);
        }
      }

      const canUseSpeech =
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        typeof SpeechSynthesisUtterance !== 'undefined' &&
        selectedVoiceRef.current !== null;

      if (!canUseSpeech) {
        runVisualSubtitlePlayback(clean, mySession);
        return;
      }

      activeModeRef.current = 'speech';
      const sentences = splitIntoExpressiveSentences(clean);
      let index = 0;
      setIsSpeaking(true);
      setIsPaused(false);
      setProgressRatio(0.04);
      audioEngine.setDucking(true);

      const speakNext = () => {
        if (sessionIdRef.current !== mySession) return;
        if (index >= sentences.length) {
          activeModeRef.current = 'none';
          audioEngine.setDucking(false);
          setIsSpeaking(false);
          setIsPaused(false);
          setProgressRatio(1);
          return;
        }

        const phrase = sentences[index];
        const utter = new SpeechSynthesisUtterance(phrase);
        utter.lang = 'id-ID';
        if (selectedVoiceRef.current) {
          utter.voice = selectedVoiceRef.current;
        }
        const isQuestion = phrase.endsWith('?');
        const isExclaim = phrase.endsWith('!');
        utter.pitch = isQuestion ? 1.32 : isExclaim ? 1.28 : 1.22;
        utter.rate = isExclaim ? 1.15 : isQuestion ? 1.09 : 1.12;
        utter.volume = Math.max(0, Math.min(1, settingsRef.current.narratorVolume));

        let finished = false;
        const safetyMs = Math.max(2200, phrase.length * 80 + 1200);
        const safetyTimeout = window.setTimeout(() => {
          if (!finished && sessionIdRef.current === mySession) {
            finished = true;
            index += 1;
            setProgressRatio(index / sentences.length);
            speakNext();
          }
        }, safetyMs);

        utter.onend = () => {
          if (finished) return;
          finished = true;
          window.clearTimeout(safetyTimeout);
          if (sessionIdRef.current !== mySession) return;
          index += 1;
          setProgressRatio(index / sentences.length);
          window.setTimeout(speakNext, isQuestion ? 110 : isExclaim ? 75 : 90);
        };

        utter.onerror = () => {
          if (finished) return;
          finished = true;
          window.clearTimeout(safetyTimeout);
          if (sessionIdRef.current !== mySession) return;
          runVisualSubtitlePlayback(clean, mySession);
        };

        try {
          window.speechSynthesis.speak(utter);
        } catch {
          window.clearTimeout(safetyTimeout);
          runVisualSubtitlePlayback(clean, mySession);
        }
      };

      speakNext();
    },
    [runVisualSubtitlePlayback]
  );

  const playNeuralBlobUrl = useCallback(
    (blobUrl: string, clean: string, mySession: number) => {
      if (sessionIdRef.current !== mySession) return;

      stopNeuralAudio();
      const audio = new Audio(blobUrl);
      audio.volume = Math.max(0, Math.min(1, settingsRef.current.narratorVolume));
      audioElRef.current = audio;
      activeModeRef.current = 'neural';
      setHasNativeIndonesianVoice(true);
      setIsSpeaking(true);
      setIsPaused(false);
      setProgressRatio(0.06);
      audioEngine.setDucking(true);

      audio.ontimeupdate = () => {
        if (sessionIdRef.current !== mySession) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          setProgressRatio(Math.min(1, audio.currentTime / audio.duration));
        }
      };

      audio.onended = () => {
        if (sessionIdRef.current !== mySession) return;
        activeModeRef.current = 'none';
        audioElRef.current = null;
        audioEngine.setDucking(false);
        setIsSpeaking(false);
        setIsPaused(false);
        setProgressRatio(1);
      };

      audio.onerror = () => {
        if (sessionIdRef.current !== mySession) return;
        audioElRef.current = null;
        speakWithWebSpeechFallback(clean, mySession);
      };

      audio.play().catch(() => {
        if (sessionIdRef.current !== mySession) return;
        audioElRef.current = null;
        speakWithWebSpeechFallback(clean, mySession);
      });
    },
    [speakWithWebSpeechFallback]
  );

  const speak = useCallback(
    (text: string, options?: { force?: boolean; interrupt?: boolean }) => {
      const clean = text.trim();
      if (!clean) return;

      lastSpokenTextRef.current = clean;
      setCurrentText(clean);

      const cur = settingsRef.current;
      if (!options?.force && (!cur.autoNarrate || cur.allMuted || cur.narratorMuted)) {
        stopNarrator();
        setCurrentText(clean);
        return;
      }

      if (cur.allMuted || cur.narratorMuted) {
        stopNarrator();
        setCurrentText(clean);
        return;
      }

      if (options?.interrupt !== false) {
        stopNarrator();
      }

      const mySession = ++sessionIdRef.current;

      // 1. Instant replay from client cache if available
      const cachedBlobUrl = ttsCacheRef.current.get(clean);
      if (cachedBlobUrl) {
        playNeuralBlobUrl(cachedBlobUrl, clean, mySession);
        return;
      }

      // 2. Skip server TTS if offline, unavailable, or temporarily rate-limited
      if (
        (typeof navigator !== 'undefined' && navigator.onLine === false) ||
        ttsUnavailableRef.current ||
        Date.now() < ttsCooldownUntilRef.current
      ) {
        speakWithWebSpeechFallback(clean, mySession);
        return;
      }

      // 3. Verify server TTS availability first, then request Gemini Neural TTS
      const abortController = new AbortController();
      ttsAbortRef.current = abortController;
      activeModeRef.current = 'neural';
      setIsSpeaking(true);
      setIsPaused(false);
      setProgressRatio(0.04);
      audioEngine.setDucking(true);

      ttsDelayTimerRef.current = window.setTimeout(() => {
        ttsDelayTimerRef.current = null;
        if (sessionIdRef.current !== mySession) return;

        checkTtsStatus()
          .then((canUseServerTts) => {
            if (sessionIdRef.current !== mySession) return null;
            if (!canUseServerTts || ttsUnavailableRef.current || Date.now() < ttsCooldownUntilRef.current) {
              speakWithWebSpeechFallback(clean, mySession);
              return null;
            }
            return fetch('/api/tts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text: clean }),
              signal: abortController.signal,
            });
          })
          .then(async (res) => {
            if (!res) return null;
            if (!res.ok) {
              if (res.status === 503) {
                ttsUnavailableRef.current = true;
              } else if (res.status === 429) {
                const until = Date.now() + 60 * 60 * 1000;
                ttsCooldownUntilRef.current = until;
                writePersistedTtsCooldown(until);
                setTtsQuotaExhausted(true);
              }
              throw new Error(`TTS HTTP ${res.status}`);
            }
            return (await res.json()) as { audioBase64?: string; mimeType?: string };
          })
          .then((payload) => {
            if (!payload || sessionIdRef.current !== mySession) return;
            if (!payload.audioBase64) {
              throw new Error('Missing audioBase64');
            }
            ttsUnavailableRef.current = false;
            setTtsQuotaExhausted(false);
            const url = base64ToBlobUrl(payload.audioBase64, payload.mimeType || 'audio/wav');
            if (ttsCacheRef.current.size >= 40) {
              const oldestEntry = ttsCacheRef.current.entries().next().value as [string, string] | undefined;
              if (oldestEntry) {
                URL.revokeObjectURL(oldestEntry[1]);
                ttsCacheRef.current.delete(oldestEntry[0]);
              }
            }
            ttsCacheRef.current.set(clean, url);
            playNeuralBlobUrl(url, clean, mySession);
          })
          .catch((err: unknown) => {
            if (err instanceof DOMException && err.name === 'AbortError') return;
            if (sessionIdRef.current !== mySession) return;
            speakWithWebSpeechFallback(clean, mySession);
          });
      }, 220);
    },
    [checkTtsStatus, playNeuralBlobUrl, speakWithWebSpeechFallback, stopNarrator]
  );

  const pauseNarrator = useCallback(() => {
    if (!isSpeaking || isPaused) return;
    setIsPaused(true);
    audioEngine.setDucking(false);
    clearFallbackTimer();
    if (activeModeRef.current === 'neural' && audioElRef.current) {
      try {
        audioElRef.current.pause();
      } catch {
        // ignore
      }
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
      } catch {
        // ignore
      }
    }
  }, [isPaused, isSpeaking]);

  const resumeNarrator = useCallback(() => {
    if (!isSpeaking || !isPaused) return;
    setIsPaused(false);
    audioEngine.setDucking(true);
    if (activeModeRef.current === 'neural' && audioElRef.current) {
      audioElRef.current.play().catch(() => {
        if (lastSpokenTextRef.current) {
          const mySession = ++sessionIdRef.current;
          runVisualSubtitlePlayback(lastSpokenTextRef.current, mySession);
        }
      });
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && selectedVoiceRef.current) {
      try {
        window.speechSynthesis.resume();
      } catch {
        // ignore
      }
    } else if (lastSpokenTextRef.current) {
      const mySession = ++sessionIdRef.current;
      runVisualSubtitlePlayback(lastSpokenTextRef.current, mySession);
    }
  }, [isPaused, isSpeaking, runVisualSubtitlePlayback]);

  const replayNarrator = useCallback(() => {
    const text = lastSpokenTextRef.current || currentText;
    if (!text) return;
    audioEngine.unlock();
    if (settingsRef.current.narratorMuted || settingsRef.current.allMuted) {
      updateSettings({ narratorMuted: false, allMuted: false });
    }
    window.setTimeout(() => {
      speak(text, { force: true, interrupt: true });
    }, 30);
  }, [currentText, speak, updateSettings]);

  const toggleNarratorMuted = useCallback(() => {
    audioEngine.unlock();
    const nextMuted = !settingsRef.current.narratorMuted;
    updateSettings({ narratorMuted: nextMuted });
    if (nextMuted) {
      stopNarrator();
    } else if (lastSpokenTextRef.current || currentText) {
      const text = lastSpokenTextRef.current || currentText;
      window.setTimeout(() => speak(text, { force: true, interrupt: true }), 40);
    }
  }, [currentText, speak, stopNarrator, updateSettings]);

  const unlockAudio = useCallback(() => {
    audioEngine.unlock();
  }, []);

  const setMood = useCallback((mood: MusicMood) => {
    audioEngine.setMood(mood);
  }, []);

  const playSfx = useCallback((kind: SfxKind) => {
    audioEngine.playSfx(kind);
  }, []);

  const playTanahAirku = useCallback((onEnd?: () => void) => {
    return audioEngine.playTanahAirkuSnippet(onEnd);
  }, []);

  const setExternalMediaActive = useCallback((active: boolean) => {
    audioEngine.setExternalMediaActive(active);
  }, []);

  return (
    <NarratorContext.Provider
      value={{
        settings,
        updateSettings,
        unlockAudio,
        setMood,
        playSfx,
        playTanahAirku,
        setExternalMediaActive,
        currentText,
        isSpeaking,
        isPaused,
        hasNativeIndonesianVoice,
        ttsQuotaExhausted,
        progressRatio,
        speak,
        pauseNarrator,
        resumeNarrator,
        replayNarrator,
        stopNarrator,
        toggleNarratorMuted,
      }}
    >
      {children}
    </NarratorContext.Provider>
  );
};

export function useNarrator(): NarratorContextValue {
  const ctx = useContext(NarratorContext);
  if (!ctx) {
    throw new Error('useNarrator must be used within a NarratorProvider');
  }
  return ctx;
}
