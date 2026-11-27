import type { AudioSettings, MusicMood, SfxKind } from '../types/mpi';
import { DEFAULT_AUDIO_SETTINGS, sanitizeAudioSettings } from '../utils/gameLogic';

const STORAGE_KEY = 'petualangan_magnet_audio_v1';
const BGM_TRACK_URL = '/assets/aistudio/The_Laboratory_Garden_b9203698.mp3';

const NOTE_FREQ: Record<string, number> = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, Bb5: 932.33, C6: 1046.5,
};

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private bgmAudio: HTMLAudioElement | null = null;
  private fadeTimerId: number | null = null;
  private currentMood: MusicMood = 'opening';

  private isUnlocked = false;
  private isDucked = false;
  private isSuspendedForSong = false;
  private settings: AudioSettings = this.loadSettings();

  private loadSettings(): AudioSettings {
    if (typeof window === 'undefined') return { ...DEFAULT_AUDIO_SETTINGS };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_AUDIO_SETTINGS };
      return sanitizeAudioSettings(JSON.parse(raw));
    } catch {
      return { ...DEFAULT_AUDIO_SETTINGS };
    }
  }

  private saveSettings(): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.settings));
    } catch {
      // Ignore storage quota errors
    }
  }

  public getSettings(): AudioSettings {
    return { ...this.settings };
  }

  public updateSettings(patch: Partial<AudioSettings>): AudioSettings {
    this.settings = sanitizeAudioSettings({ ...this.settings, ...patch });
    this.saveSettings();
    this.applyGains();
    this.syncBgmPlayback();
    return this.getSettings();
  }

  private ensureBgmElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.bgmAudio) {
      const el = new Audio(BGM_TRACK_URL);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.bgmAudio = el;
    }
    return this.bgmAudio;
  }

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.applyGains();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return true;
  }

  public unlock(): void {
    this.isUnlocked = true;
    this.ensureContext();
    this.ensureBgmElement();
    this.applyGains();
    this.syncBgmPlayback();
  }

  public setDucking(ducked: boolean): void {
    this.isDucked = ducked;
    this.applyGains();
  }

  public setExternalMediaActive(active: boolean): void {
    this.isSuspendedForSong = active;
    this.applyGains();
    this.syncBgmPlayback();
  }

  private getTargetBgmVolume(): number {
    if (this.settings.allMuted || this.settings.bgmMuted || this.isSuspendedForSong) {
      return 0;
    }
    const duckFactor = this.isDucked ? 0.25 : 1;
    // Scale comfortable max BGM level so narrator & SFX stay clear
    return Math.max(0, Math.min(1, this.settings.bgmVolume * 0.75 * duckFactor));
  }

  private syncBgmPlayback(): void {
    const el = this.bgmAudio;
    if (!el || !this.isUnlocked) return;

    const shouldSilence =
      this.settings.allMuted || this.settings.bgmMuted || this.isSuspendedForSong;

    if (shouldSilence) {
      if (!el.paused) {
        el.pause();
      }
      return;
    }

    if (el.paused) {
      void el.play().catch(() => {
        // Browser may block autoplay if unlock wasn't from a direct user gesture
      });
    }
  }

  private rampBgmVolume(target: number): void {
    const el = this.bgmAudio;
    if (!el) return;

    if (this.fadeTimerId !== null) {
      window.clearInterval(this.fadeTimerId);
      this.fadeTimerId = null;
    }

    const startVol = el.volume;
    const diff = target - startVol;
    if (Math.abs(diff) < 0.01) {
      el.volume = target;
      return;
    }

    const steps = 8;
    let step = 0;
    this.fadeTimerId = window.setInterval(() => {
      step += 1;
      const t = step / steps;
      el.volume = Math.max(0, Math.min(1, startVol + diff * t));
      if (step >= steps) {
        if (this.fadeTimerId !== null) {
          window.clearInterval(this.fadeTimerId);
          this.fadeTimerId = null;
        }
      }
    }, 30);
  }

  private applyGains(): void {
    if (this.ctx && this.masterGain && this.sfxGain) {
      const now = this.ctx.currentTime;
      const masterVal = this.settings.allMuted ? 0 : 1;
      const sfxVal = this.settings.sfxMuted ? 0 : this.settings.sfxVolume * 0.5;
      this.masterGain.gain.setTargetAtTime(masterVal, now, 0.04);
      this.sfxGain.gain.setTargetAtTime(sfxVal, now, 0.03);
    }

    if (this.bgmAudio) {
      this.rampBgmVolume(this.getTargetBgmVolume());
    }
  }

  public setMood(mood: MusicMood): void {
    this.currentMood = mood;
    if (this.isUnlocked) {
      this.syncBgmPlayback();
    }
  }

  public getCurrentMood(): MusicMood {
    return this.currentMood;
  }

  public getBgmTrackUrl(): string {
    return BGM_TRACK_URL;
  }

  /**
   * Plays a gentle instrumental snippet of "Tanah Airku" in Pendahuluan.
   */
  public playTanahAirkuSnippet(onEnd?: () => void): () => void {
    this.unlock();
    if (!this.ctx || !this.sfxGain) {
      onEnd?.();
      return () => {};
    }
    this.isSuspendedForSong = true;
    this.applyGains();
    this.syncBgmPlayback();

    const melody: Array<{ note: string; dur: number }> = [
      { note: 'E4', dur: 0.45 },
      { note: 'G4', dur: 0.35 },
      { note: 'C5', dur: 0.55 },
      { note: 'B4', dur: 0.35 },
      { note: 'A4', dur: 0.4 },
      { note: 'G4', dur: 0.75 },
      { note: 'E4', dur: 0.4 },
      { note: 'F4', dur: 0.4 },
      { note: 'G4', dur: 0.55 },
      { note: 'A4', dur: 0.35 },
      { note: 'G4', dur: 0.35 },
      { note: 'F4', dur: 0.4 },
      { note: 'E4', dur: 0.9 },
    ];

    let offset = 0.05;
    const now = this.ctx.currentTime;
    const oscs: OscillatorNode[] = [];

    for (const item of melody) {
      const freq = NOTE_FREQ[item.note];
      if (freq) {
        const osc = this.ctx.createOscillator();
        const env = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + offset);
        env.gain.setValueAtTime(0.0001, now + offset);
        env.gain.linearRampToValueAtTime(0.32, now + offset + 0.03);
        env.gain.exponentialRampToValueAtTime(0.0001, now + offset + item.dur * 0.95);
        osc.connect(env);
        env.connect(this.sfxGain);
        osc.start(now + offset);
        osc.stop(now + offset + item.dur);
        oscs.push(osc);
      }
      offset += item.dur;
    }

    const doneTimer = window.setTimeout(() => {
      this.isSuspendedForSong = false;
      this.applyGains();
      this.syncBgmPlayback();
      onEnd?.();
    }, Math.round(offset * 1000) + 120);

    return () => {
      window.clearTimeout(doneTimer);
      for (const o of oscs) {
        try {
          o.stop();
        } catch {
          // ignore
        }
      }
      this.isSuspendedForSong = false;
      this.applyGains();
      this.syncBgmPlayback();
    };
  }

  public playSfx(kind: SfxKind): void {
    if (!this.isUnlocked) this.unlock();
    if (!this.ctx || !this.sfxGain) return;
    if (this.settings.allMuted || this.settings.sfxMuted) return;

    const now = this.ctx.currentTime;

    const tone = (
      freqStart: number,
      freqEnd: number,
      start: number,
      dur: number,
      type: OscillatorType = 'triangle',
      gainVal = 0.3
    ) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, start);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + dur);
      }
      env.gain.setValueAtTime(0.0001, start);
      env.gain.linearRampToValueAtTime(gainVal, start + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + dur + 0.03);
    };

    switch (kind) {
      case 'click':
        tone(560, 720, now, 0.07, 'sine', 0.22);
        break;
      case 'navigate':
        tone(380, 580, now, 0.14, 'triangle', 0.2);
        tone(580, 760, now + 0.06, 0.12, 'sine', 0.14);
        break;
      case 'correct':
        tone(523.25, 523.25, now, 0.12, 'triangle', 0.28);
        tone(659.25, 659.25, now + 0.09, 0.12, 'triangle', 0.28);
        tone(783.99, 783.99, now + 0.18, 0.22, 'sine', 0.32);
        break;
      case 'wrong':
        tone(340, 260, now, 0.16, 'triangle', 0.24);
        tone(250, 195, now + 0.13, 0.22, 'triangle', 0.22);
        break;
      case 'attract':
        tone(290, 880, now, 0.16, 'sine', 0.26);
        tone(1180, 960, now + 0.14, 0.09, 'triangle', 0.34);
        break;
      case 'pull':
        tone(330, 660, now, 0.22, 'sine', 0.24);
        tone(660, 880, now + 0.12, 0.16, 'triangle', 0.25);
        break;
      case 'repel':
        tone(520, 220, now, 0.18, 'sawtooth', 0.12);
        tone(300, 170, now + 0.08, 0.16, 'triangle', 0.22);
        break;
      case 'missionComplete':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
          tone(f, f, now + i * 0.1, 0.28, 'triangle', 0.3);
        });
        break;
      case 'badge':
        [659.25, 783.99, 987.77, 1318.5].forEach((f, i) => {
          tone(f, f, now + i * 0.08, 0.25, 'sine', 0.26);
        });
        break;
      case 'quizComplete':
      case 'victory':
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          tone(f, f, now + i * 0.11, 0.38, 'triangle', 0.32);
        });
        break;
    }
  }
}

export const audioEngine = new SoundEngine();
