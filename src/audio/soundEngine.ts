/**
 * Subtle Cinematic Sound Design Engine
 * - Never autoplays before explicit user activation.
 * - Uses procedural Web Audio API synthesis so no external audio files can 404 or break playback.
 * - Supports optional custom audio stems via AUDIO_STEMS if you later place licensed tracks in /public/audio/.
 */

export type SoundSceneId =
  | 'opening'
  | 'curiosity'
  | 'technology'
  | 'builder'
  | 'founder'
  | 'experiences'
  | 'reflection'
  | 'future';

export interface SceneSoundProfile {
  baseFreq: number;
  harmonicRatio: number;
  fifthRatio: number;
  filterCutoff: number;
  warmthGain: number;
  noiseLevel: number;
}

/** Optional external audio paths (leave undefined to use the built-in procedural score). */
export const AUDIO_STEMS: Partial<Record<SoundSceneId, string>> = {};

const SCENE_PROFILES: Record<SoundSceneId, SceneSoundProfile> = {
  opening: {
    baseFreq: 110, // A2 warm atmospheric bed
    harmonicRatio: 1.5,
    fifthRatio: 2.0,
    filterCutoff: 340,
    warmthGain: 0.055,
    noiseLevel: 0.012,
  },
  curiosity: {
    baseFreq: 130.81, // C3 gentle morning warmth
    harmonicRatio: 1.5,
    fifthRatio: 2.25,
    filterCutoff: 460,
    warmthGain: 0.05,
    noiseLevel: 0.008,
  },
  technology: {
    baseFreq: 146.83, // D3 crisp focused tone
    harmonicRatio: 1.498,
    fifthRatio: 2.0,
    filterCutoff: 620,
    warmthGain: 0.042,
    noiseLevel: 0.005,
  },
  builder: {
    baseFreq: 164.81, // E3 open kinetic fifth
    harmonicRatio: 1.5,
    fifthRatio: 2.0,
    filterCutoff: 700,
    warmthGain: 0.052,
    noiseLevel: 0.007,
  },
  founder: {
    baseFreq: 146.83, // D3 grounded studio warmth
    harmonicRatio: 1.25,
    fifthRatio: 1.5,
    filterCutoff: 520,
    warmthGain: 0.05,
    noiseLevel: 0.008,
  },
  experiences: {
    baseFreq: 130.81, // C3 human documentary warmth
    harmonicRatio: 1.25,
    fifthRatio: 1.5,
    filterCutoff: 480,
    warmthGain: 0.045,
    noiseLevel: 0.009,
  },
  reflection: {
    baseFreq: 98.0, // G2 quiet midnight rain-like bed
    harmonicRatio: 1.5,
    fifthRatio: 1.875,
    filterCutoff: 280,
    warmthGain: 0.048,
    noiseLevel: 0.022,
  },
  future: {
    baseFreq: 174.61, // F3 uplifting horizon resolution
    harmonicRatio: 1.5,
    fifthRatio: 2.25,
    filterCutoff: 780,
    warmthGain: 0.06,
    noiseLevel: 0.01,
  },
};

class CinematicSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private oscPrimary: OscillatorNode | null = null;
  private oscHarmonic: OscillatorNode | null = null;
  private oscFifth: OscillatorNode | null = null;
  private padGain: GainNode | null = null;
  private noiseGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private enabled = false;
  private currentScene: SoundSceneId = 'opening';
  private customAudio: HTMLAudioElement | null = null;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public async toggle(): Promise<boolean> {
    if (this.enabled) {
      this.disable();
      return false;
    }
    await this.enable();
    return true;
  }

  public async enable(): Promise<void> {
    if (typeof window === 'undefined') return;
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    this.enabled = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.9, now + 0.9);
    this.applySceneProfile(this.currentScene, false);
  }

  public disable(): void {
    this.enabled = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0, now + 0.14);
  }

  public setScene(scene: SoundSceneId): void {
    if (scene === this.currentScene) return;
    this.currentScene = scene;
    if (this.enabled) {
      this.applySceneProfile(scene, true);
    }
  }

  /** Plays a whisper-quiet tactile harmonic pulse on deliberate chapter transitions when sound is enabled. */
  public playTransitionCue(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const profile = SCENE_PROFILES[this.currentScene];

    osc.type = 'sine';
    osc.frequency.setValueAtTime(profile.baseFreq * 2, now);
    osc.frequency.exponentialRampToValueAtTime(profile.baseFreq * 3, now + 0.55);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.8);
  }

  private ensureContext(): void {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 340;
    padFilter.Q.value = 0.7;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.05;
    padFilter.connect(padGain);
    padGain.connect(masterGain);

    const oscPrimary = ctx.createOscillator();
    oscPrimary.type = 'sine';
    oscPrimary.frequency.value = 110;

    const oscHarmonic = ctx.createOscillator();
    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.value = 165;

    const harmonicAttenuator = ctx.createGain();
    harmonicAttenuator.gain.value = 0.28;

    const oscFifth = ctx.createOscillator();
    oscFifth.type = 'sine';
    oscFifth.frequency.value = 220;

    const fifthAttenuator = ctx.createGain();
    fifthAttenuator.gain.value = 0.22;

    oscPrimary.connect(padFilter);
    oscHarmonic.connect(harmonicAttenuator);
    harmonicAttenuator.connect(padFilter);
    oscFifth.connect(fifthAttenuator);
    fifthAttenuator.connect(padFilter);

    oscPrimary.start();
    oscHarmonic.start();
    oscFifth.start();

    // Soft filtered air/rain noise bed
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 0.6;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = 420;
    noiseFilter.Q.value = 0.5;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.01;

    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseSource.start();

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.padFilter = padFilter;
    this.padGain = padGain;
    this.oscPrimary = oscPrimary;
    this.oscHarmonic = oscHarmonic;
    this.oscFifth = oscFifth;
    this.noiseSource = noiseSource;
    this.noiseGain = noiseGain;
  }

  private applySceneProfile(scene: SoundSceneId, withCue: boolean): void {
    const customStem = AUDIO_STEMS[scene];
    if (customStem) {
      try {
        if (!this.customAudio) {
          this.customAudio = new Audio(customStem);
          this.customAudio.loop = true;
          this.customAudio.volume = 0.22;
        } else if (this.customAudio.src !== new URL(customStem, window.location.origin).href) {
          this.customAudio.src = customStem;
        }
        void this.customAudio.play().catch(() => {
          // Silently fall back to procedural synthesis if stem fails
        });
      } catch {
        // Ignore invalid optional stems
      }
    } else if (this.customAudio) {
      this.customAudio.pause();
    }

    if (!this.ctx || !this.oscPrimary || !this.oscHarmonic || !this.oscFifth || !this.padFilter || !this.padGain || !this.noiseGain) {
      return;
    }

    const profile = SCENE_PROFILES[scene];
    const now = this.ctx.currentTime;
    const ramp = 1.6;

    this.oscPrimary.frequency.setTargetAtTime(profile.baseFreq, now, 0.7);
    this.oscHarmonic.frequency.setTargetAtTime(profile.baseFreq * profile.harmonicRatio, now, 0.7);
    this.oscFifth.frequency.setTargetAtTime(profile.baseFreq * profile.fifthRatio, now, 0.7);
    this.padFilter.frequency.setTargetAtTime(profile.filterCutoff, now, 0.8);
    this.padGain.gain.linearRampToValueAtTime(profile.warmthGain, now + ramp);
    this.noiseGain.gain.linearRampToValueAtTime(profile.noiseLevel, now + ramp);

    if (withCue) {
      this.playTransitionCue();
    }
  }

  public dispose(): void {
    if (this.noiseSource) {
      try {
        this.noiseSource.stop();
      } catch {
        // Ignore if already stopped
      }
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const soundEngine = new CinematicSoundEngine();
