/**
 * Centralized Tactile Sound Engine
 * --------------------------------
 * - Preloads local WAV sound effects from `/assets/sounds/`
 * - Respects browser autoplay restrictions (unlocks on first user gesture)
 * - Prevents chaotic overlap with per-sound cooldown throttling
 * - Immediately stops playback when muted
 * - Persists user preference in localStorage
 */

export type SoundEffectName =
  | 'mechanical'
  | 'soft'
  | 'pop'
  | 'flick'
  | 'shutter'
  | 'type1'
  | 'type2'
  | 'type3'
  | 'typeReturn';

const SOUND_FILES: Record<SoundEffectName, string> = {
  mechanical: '/assets/sounds/click-mechanical.wav',
  soft: '/assets/sounds/click-soft.wav',
  pop: '/assets/sounds/sticker-pop.wav',
  flick: '/assets/sounds/paper-flick.wav',
  shutter: '/assets/sounds/shutter-click.wav',
  type1: '/assets/sounds/type-key-1.wav',
  type2: '/assets/sounds/type-key-2.wav',
  type3: '/assets/sounds/type-key-3.wav',
  typeReturn: '/assets/sounds/type-return.wav',
};

const SOUND_VOLUMES: Record<SoundEffectName, number> = {
  mechanical: 0.24,
  soft: 0.2,
  pop: 0.28,
  flick: 0.24,
  shutter: 0.22,
  type1: 0.16,
  type2: 0.15,
  type3: 0.16,
  typeReturn: 0.2,
};

const MIN_INTERVAL_MS: Partial<Record<SoundEffectName, number>> = {
  mechanical: 55,
  soft: 55,
  pop: 70,
  flick: 90,
  shutter: 120,
  type1: 42,
  type2: 42,
  type3: 42,
  typeReturn: 250,
};

const STORAGE_KEY = 'drishti_archive_sound_enabled';

type Listener = (state: { enabled: boolean; unlocked: boolean }) => void;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SoundEffectName, AudioBuffer>();
  private loadingPromise: Promise<void> | null = null;
  private activeSources = new Set<AudioBufferSourceNode>();
  private activeTypeSources = new Set<AudioBufferSourceNode>();
  private lastPlayed = new Map<SoundEffectName, number>();
  private lastTypeKeyAt = 0;
  private typeCycle = 0;
  private enabled = true;
  private unlocked = false;
  private listeners = new Set<Listener>();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === 'false') this.enabled = false;
      } catch {
        // Ignore storage errors in private contexts
      }
    }
  }

  private emit() {
    const snapshot = { enabled: this.enabled, unlocked: this.unlocked };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener({ enabled: this.enabled, unlocked: this.unlocked });
    return () => {
      this.listeners.delete(listener);
    };
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  isUnlocked(): boolean {
    return this.unlocked;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  preload(): Promise<void> {
    if (this.loadingPromise) return this.loadingPromise;
    const ctx = this.ensureContext();
    if (!ctx) return Promise.resolve();

    this.loadingPromise = Promise.all(
      (Object.keys(SOUND_FILES) as SoundEffectName[]).map(async (name) => {
        try {
          const res = await fetch(SOUND_FILES[name]);
          if (!res.ok) return;
          const arrayBuf = await res.arrayBuffer();
          const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
          this.buffers.set(name, decoded);
        } catch {
          // Gracefully skip if decoding fails
        }
      })
    ).then(() => undefined);

    return this.loadingPromise;
  }

  unlock(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => undefined);
    }
    if (!this.unlocked) {
      this.unlocked = true;
      this.emit();
    }
    void this.preload();
  }

  setEnabled(next: boolean, playFeedback = false): void {
    this.enabled = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Ignore storage errors
    }
    if (!next) {
      this.stopAll();
    } else if (playFeedback) {
      this.unlock();
      this.play('soft', true);
    }
    this.emit();
  }

  toggle(): boolean {
    const next = !this.enabled;
    this.setEnabled(next, next);
    return next;
  }

  stopAll(): void {
    this.activeSources.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Already stopped
      }
    });
    this.activeSources.clear();
    this.activeTypeSources.clear();
    this.lastTypeKeyAt = 0;
  }

  stopTypewriter(): void {
    this.activeTypeSources.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Already stopped
      }
      this.activeSources.delete(src);
    });
    this.activeTypeSources.clear();
    this.lastTypeKeyAt = 0;
  }

  play(name: SoundEffectName, bypassUnlockCheck = false): void {
    if (!this.enabled) return;
    if (!bypassUnlockCheck && !this.unlocked) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const nowMs = performance.now();
    const minGap = MIN_INTERVAL_MS[name] ?? 50;
    const prevMs = this.lastPlayed.get(name) ?? 0;
    if (nowMs - prevMs < minGap) return;

    const buffer = this.buffers.get(name);
    if (!buffer) {
      void this.preload();
      return;
    }

    this.lastPlayed.set(name, nowMs);

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const isTypeSound =
      name === 'type1' || name === 'type2' || name === 'type3' || name === 'typeReturn';

    // Subtle organic pitch jitter on typewriter strikes so it feels alive
    if (name === 'type1' || name === 'type2' || name === 'type3') {
      source.playbackRate.value = 0.94 + Math.random() * 0.14;
    } else if (name === 'pop') {
      source.playbackRate.value = 0.95 + Math.random() * 0.12;
    }

    const gain = ctx.createGain();
    gain.gain.value = SOUND_VOLUMES[name] ?? 0.2;

    source.connect(gain);
    gain.connect(ctx.destination);

    this.activeSources.add(source);
    if (isTypeSound) {
      this.activeTypeSources.add(source);
    }
    source.onended = () => {
      this.activeSources.delete(source);
      if (isTypeSound) {
        this.activeTypeSources.delete(source);
      }
      source.disconnect();
      gain.disconnect();
    };

    try {
      source.start(0);
    } catch {
      this.activeSources.delete(source);
      if (isTypeSound) {
        this.activeTypeSources.delete(source);
      }
    }
  }

  playTypeKey(): void {
    if (!this.enabled || !this.unlocked) return;
    const now = performance.now();
    // Throttle typewriter strikes to at most ~15/sec so rapid bursts never clip
    if (now - this.lastTypeKeyAt < 58) return;
    this.lastTypeKeyAt = now;

    const keys: SoundEffectName[] = ['type1', 'type2', 'type3'];
    const name = keys[this.typeCycle % keys.length];
    this.typeCycle += 1;
    this.play(name);
  }
}

export const soundEngine = new SoundEngine();
