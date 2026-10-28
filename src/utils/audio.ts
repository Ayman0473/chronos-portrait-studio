// Pure Web Audio API procedural sound synthesizer and ambient Time Rift engine
// 100% self-contained: No external MP3/WAV network dependencies required

import {
  isSoundFxEnabled,
  setSoundFxEnabled,
  isAmbientRiftEnabled,
  setAmbientRiftEnabled,
  getAmbientVolume,
  setAmbientVolume
} from './storage.ts';

export interface EraRiftProfile {
  baseFreq: number;
  harmonicFreq: number;
  subFreq?: number;
  filterCutoff: number;
  riftDescription: string;
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled: boolean = false;
  public ambientEnabled: boolean = false;
  public ambientVolume: number = 0.35;

  // Active ambient synthesis nodes
  private subOsc: OscillatorNode | null = null;
  private harmonicOsc1: OscillatorNode | null = null;
  private harmonicOsc2: OscillatorNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientGain: GainNode | null = null;
  private lfoGain: GainNode | null = null;
  private isAmbientRunning: boolean = false;
  private currentEraId: string = 'renaissance-florence';
  private currentEraYear: number = 1505;
  private currentEraName: string = 'Renaissance Florence';

  // State change event listeners
  private listeners: Set<() => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.enabled = isSoundFxEnabled();
        this.ambientEnabled = isAmbientRiftEnabled();
        this.ambientVolume = getAmbientVolume();
      } catch {
        this.enabled = true;
        this.ambientEnabled = false;
        this.ambientVolume = 0.35;
      }
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((fn) => {
      try {
        fn();
      } catch {
        // Safe listener ignore
      }
    });
  }

  private init(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return !!this.ctx;
    } catch {
      return false;
    }
  }

  public get isPlayingAmbient(): boolean {
    return this.isAmbientRunning && this.ambientEnabled;
  }

  public getActiveResonanceInfo(): {
    eraName: string;
    displayYear: string;
    frequencyHz: number;
    description: string;
  } {
    const profile = this.getEraRiftProfile(this.currentEraId, this.currentEraYear);
    return {
      eraName: this.currentEraName,
      displayYear: this.currentEraYear < 0 ? `${Math.abs(this.currentEraYear)} BCE` : `${this.currentEraYear} CE`,
      frequencyHz: Math.round(profile.baseFreq),
      description: profile.riftDescription
    };
  }

  public getEraRiftProfile(eraId: string, year: number): EraRiftProfile {
    switch (eraId) {
      case 'ancient-egypt':
        return {
          baseFreq: 108.0, // Mystical Golden Ratio Pythagorean harmonic
          harmonicFreq: 162.0, // Sacred Fifth
          subFreq: 54.0,
          filterCutoff: 380,
          riftDescription: 'Nilotic Solar Chamber • 108 Hz Sacred Drone'
        };
      case 'ancient-rome':
        return {
          baseFreq: 130.8, // C3 Forum Romanum marble bell tone
          harmonicFreq: 196.0, // G3 open imperial fifth
          filterCutoff: 450,
          riftDescription: 'Capitoline Forum Colonnade • 130 Hz Marble Resonance'
        };
      case 'viking-age':
        return {
          baseFreq: 98.0, // G2 deep North Sea timber resonance
          harmonicFreq: 147.0, // D3
          subFreq: 49.0, // Deep sub bass
          filterCutoff: 320,
          riftDescription: 'Fjord Hearth & Mist • 98 Hz Low Iron Resonance'
        };
      case 'renaissance-florence':
        return {
          baseFreq: 220.0, // A3 Golden proportion
          harmonicFreq: 330.0, // E4 harmonic fifth
          subFreq: 110.0,
          filterCutoff: 580,
          riftDescription: 'Arno Studio Chiaroscuro • 220 Hz Pure Harmonic Fifth'
        };
      case 'feudal-japan':
      case 'edo-japan':
        return {
          baseFreq: 146.8, // D3 Shakuhachi bamboo fundamental
          harmonicFreq: 220.0, // A3
          subFreq: 73.4,
          filterCutoff: 480,
          riftDescription: 'Kyoto Bamboo & Moss • 146 Hz Zen Acoustic Flow'
        };
      case 'victorian-london':
        return {
          baseFreq: 110.0, // A2 Gaslit steam engine hum
          harmonicFreq: 165.0, // E3
          subFreq: 55.0,
          filterCutoff: 410,
          riftDescription: 'Thames Fog & Iron • 110 Hz Industrial Continuum'
        };
      case 'roaring-twenties':
        return {
          baseFreq: 174.6, // F3 Art Deco brass harmonic
          harmonicFreq: 261.6, // C4 Middle C warm phonograph
          filterCutoff: 650,
          riftDescription: 'Speakeasy Velvet Brass • 174 Hz Warm Incandescent Glow'
        };
      case 'apollo-space-race':
      case 'space-age-apollo':
        return {
          baseFreq: 293.6, // D4 Telemetry carrier
          harmonicFreq: 440.0, // A4 cosmic radio pulse
          subFreq: 146.8,
          filterCutoff: 880,
          riftDescription: 'Apollo Lunar Telemetry • 293 Hz Cosmic Carrier Wave'
        };
      default: {
        // Dynamic formula for arbitrary historical years
        // Older eras get deeper sub frequencies; recent eras get brighter harmonics
        const delta = Math.abs(2026 - year);
        const dynamicBase = Math.max(75, Math.min(260, 240 - (delta / 3500) * 150));
        return {
          baseFreq: Math.round(dynamicBase * 10) / 10,
          harmonicFreq: Math.round(dynamicBase * 1.5 * 10) / 10,
          subFreq: Math.round(dynamicBase * 0.5 * 10) / 10,
          filterCutoff: Math.max(300, Math.min(800, 700 - (delta / 3500) * 350)),
          riftDescription: `Temporal Vector Displacement • ${Math.round(dynamicBase)} Hz Resonance`
        };
      }
    }
  }

  // --- Sound FX: UI Interactions ---
  public playTick() {
    if (!this.enabled) return;
    if (!this.init() || !this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch {
      // Audio fallback silent
    }
  }

  public playWarp() {
    if (!this.enabled) return;
    if (!this.init() || !this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';

      const now = this.ctx.currentTime;
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.9);

      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.95);
    } catch {
      // Audio fallback silent
    }
  }

  public playSuccess() {
    if (!this.enabled) return;
    if (!this.init() || !this.ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        const start = this.ctx!.currentTime + idx * 0.08;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(start);
        osc.stop(start + 0.4);
      });
    } catch {
      // Audio fallback silent
    }
  }

  // --- Ambient "Time Rift" Soundscape Engine ---

  /**
   * Starts or resumes the ambient time rift soundscape
   */
  public startAmbientRift(era?: { id: string; year: number; name?: string }) {
    if (!this.ambientEnabled) return;
    if (!this.init() || !this.ctx) return;

    if (era) {
      this.currentEraId = era.id;
      this.currentEraYear = era.year;
      if (era.name) this.currentEraName = era.name;
    }

    if (this.isAmbientRunning) {
      this.updateEraRift(era || { id: this.currentEraId, year: this.currentEraYear, name: this.currentEraName });
      return;
    }

    try {
      const now = this.ctx.currentTime;
      const profile = this.getEraRiftProfile(this.currentEraId, this.currentEraYear);

      // Master ambient gain node
      this.ambientGain = this.ctx.createGain();
      const targetGain = Math.max(0.001, Math.min(0.8, this.ambientVolume * 0.3));
      this.ambientGain.gain.setValueAtTime(0.0001, now);
      this.ambientGain.gain.linearRampToValueAtTime(targetGain, now + 1.2);

      // Lowpass resonant filter for warmth
      this.ambientFilter = this.ctx.createBiquadFilter();
      this.ambientFilter.type = 'lowpass';
      this.ambientFilter.frequency.setValueAtTime(profile.filterCutoff, now);
      this.ambientFilter.Q.setValueAtTime(1.8, now);

      // Sub-bass carrier (grounding temporal continuum)
      this.subOsc = this.ctx.createOscillator();
      this.subOsc.type = 'sine';
      this.subOsc.frequency.setValueAtTime(profile.subFreq || profile.baseFreq * 0.5, now);

      // Harmonic 1 (main era chord fundamental)
      this.harmonicOsc1 = this.ctx.createOscillator();
      this.harmonicOsc1.type = 'triangle';
      this.harmonicOsc1.frequency.setValueAtTime(profile.baseFreq, now);

      // Harmonic 2 (detuned binaural overtone for ethereal flux)
      this.harmonicOsc2 = this.ctx.createOscillator();
      this.harmonicOsc2.type = 'sine';
      this.harmonicOsc2.frequency.setValueAtTime(profile.harmonicFreq, now);

      // LFO flux modulator (slow cosmic undulation)
      this.lfoOsc = this.ctx.createOscillator();
      this.lfoGain = this.ctx.createGain();
      this.lfoOsc.type = 'sine';
      this.lfoOsc.frequency.setValueAtTime(0.18, now); // ~5.5s gentle cycle
      this.lfoGain.gain.setValueAtTime(45, now); // Modulate filter cutoff +/- 45 Hz

      this.lfoOsc.connect(this.ambientFilter.frequency);

      // Connect nodes
      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(0.35, now);
      this.subOsc.connect(subGain);
      subGain.connect(this.ambientFilter);

      const h1Gain = this.ctx.createGain();
      h1Gain.gain.setValueAtTime(0.25, now);
      this.harmonicOsc1.connect(h1Gain);
      h1Gain.connect(this.ambientFilter);

      const h2Gain = this.ctx.createGain();
      h2Gain.gain.setValueAtTime(0.2, now);
      this.harmonicOsc2.connect(h2Gain);
      h2Gain.connect(this.ambientFilter);

      this.ambientFilter.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);

      this.subOsc.start(now);
      this.harmonicOsc1.start(now);
      this.harmonicOsc2.start(now);
      this.lfoOsc.start(now);

      this.isAmbientRunning = true;
      this.notify();
    } catch {
      this.isAmbientRunning = false;
    }
  }

  /**
   * Smoothly stops the ambient soundscape
   */
  public stopAmbientRift() {
    if (!this.isAmbientRunning) return;
    if (!this.ctx) {
      this.isAmbientRunning = false;
      this.notify();
      return;
    }

    try {
      const now = this.ctx.currentTime;
      if (this.ambientGain) {
        this.ambientGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
      }

      setTimeout(() => {
        try {
          this.subOsc?.stop();
          this.harmonicOsc1?.stop();
          this.harmonicOsc2?.stop();
          this.lfoOsc?.stop();

          this.subOsc?.disconnect();
          this.harmonicOsc1?.disconnect();
          this.harmonicOsc2?.disconnect();
          this.lfoOsc?.disconnect();
          this.ambientFilter?.disconnect();
          this.ambientGain?.disconnect();
        } catch {
          // Safe disconnect
        }

        this.subOsc = null;
        this.harmonicOsc1 = null;
        this.harmonicOsc2 = null;
        this.lfoOsc = null;
        this.ambientFilter = null;
        this.ambientGain = null;
        this.isAmbientRunning = false;
        this.notify();
      }, 650);
    } catch {
      this.isAmbientRunning = false;
      this.notify();
    }
  }

  /**
   * Dynamically shifts the time rift soundscape while the user is browsing different eras.
   * Smoothly glides frequencies so the transition feels like moving through temporal dimensional folds.
   */
  public updateEraRift(
    era: { id: string; year: number; name?: string },
    options: { previewOnly?: boolean } = {}
  ) {
    if (!era) return;

    this.currentEraId = era.id;
    this.currentEraYear = era.year;
    if (era.name) this.currentEraName = era.name;

    // If ambient is disabled and this was an interaction, optionally play a subtle rift resonance pulse
    if (!this.ambientEnabled) {
      if (options.previewOnly && this.enabled) {
        this.playRiftPulse(era);
      }
      this.notify();
      return;
    }

    // If ambient is enabled but not yet running (e.g. user just started browsing), spin it up
    if (!this.isAmbientRunning) {
      this.startAmbientRift(era);
      return;
    }

    // Ambient is actively running: smoothly morph the oscillators to the target era frequencies!
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const profile = this.getEraRiftProfile(era.id, era.year);
      const glideTime = 0.65; // Smooth cinematic glide duration

      if (this.subOsc) {
        const targetSub = profile.subFreq || profile.baseFreq * 0.5;
        this.subOsc.frequency.cancelScheduledValues(now);
        this.subOsc.frequency.setValueAtTime(this.subOsc.frequency.value, now);
        this.subOsc.frequency.exponentialRampToValueAtTime(Math.max(20, targetSub), now + glideTime);
      }

      if (this.harmonicOsc1) {
        this.harmonicOsc1.frequency.cancelScheduledValues(now);
        this.harmonicOsc1.frequency.setValueAtTime(this.harmonicOsc1.frequency.value, now);
        this.harmonicOsc1.frequency.exponentialRampToValueAtTime(Math.max(30, profile.baseFreq), now + glideTime);
      }

      if (this.harmonicOsc2) {
        this.harmonicOsc2.frequency.cancelScheduledValues(now);
        this.harmonicOsc2.frequency.setValueAtTime(this.harmonicOsc2.frequency.value, now);
        this.harmonicOsc2.frequency.exponentialRampToValueAtTime(Math.max(40, profile.harmonicFreq), now + glideTime);
      }

      if (this.ambientFilter) {
        this.ambientFilter.frequency.cancelScheduledValues(now);
        this.ambientFilter.frequency.setValueAtTime(this.ambientFilter.frequency.value, now);
        this.ambientFilter.frequency.exponentialRampToValueAtTime(profile.filterCutoff, now + glideTime);
      }

      this.notify();
    } catch {
      // Safe fallback
    }
  }

  /**
   * Plays a delicate ambient rift chime / harmonic pulse for an era (useful during browsing/hovering)
   */
  public playRiftPulse(era?: { id: string; year: number; name?: string }) {
    if (!this.enabled) return;
    if (!this.init() || !this.ctx) return;

    try {
      const targetEra = era || { id: this.currentEraId, year: this.currentEraYear, name: this.currentEraName };
      const profile = this.getEraRiftProfile(targetEra.id, targetEra.year);
      const now = this.ctx.currentTime;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(profile.filterCutoff * 1.2, now);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(profile.baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(profile.harmonicFreq, now + 0.35);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.07 * Math.max(0.2, this.ambientVolume), now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.48);
    } catch {
      // Audio fallback silent
    }
  }

  // --- Configuration Mutators ---

  public setSoundEnabled(enabled: boolean) {
    this.enabled = enabled;
    setSoundFxEnabled(enabled);
    if (enabled) {
      this.playTick();
    }
    this.notify();
  }

  public setAmbientEnabled(enabled: boolean, currentEra?: { id: string; year: number; name?: string }) {
    this.ambientEnabled = enabled;
    setAmbientRiftEnabled(enabled);

    if (enabled) {
      this.startAmbientRift(currentEra || { id: this.currentEraId, year: this.currentEraYear, name: this.currentEraName });
    } else {
      this.stopAmbientRift();
    }
    this.notify();
  }

  public setAmbientVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    this.ambientVolume = clamped;
    setAmbientVolume(clamped);

    if (this.ctx && this.ambientGain && this.isAmbientRunning) {
      try {
        const now = this.ctx.currentTime;
        const targetGain = Math.max(0.001, Math.min(0.8, clamped * 0.3));
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.linearRampToValueAtTime(targetGain, now + 0.1);
      } catch {
        // Safe gain update
      }
    }
    this.notify();
  }

  /**
   * Preview/audition time rift soundscape right in Settings modal
   */
  public previewRiftSoundscape(durationMs: number = 2500) {
    if (!this.init() || !this.ctx) return;

    if (this.isAmbientRunning) {
      this.playRiftPulse();
      return;
    }

    // Temporary ambient burst
    try {
      const now = this.ctx.currentTime;
      const profile = this.getEraRiftProfile(this.currentEraId, this.currentEraYear);

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(profile.filterCutoff, now);

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(profile.baseFreq, now);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(profile.harmonicFreq, now);

      const vol = Math.max(0.04, this.ambientVolume * 0.15);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.4);
      gain.gain.setValueAtTime(vol, now + (durationMs / 1000) - 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (durationMs / 1000));

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + (durationMs / 1000));
      osc2.stop(now + (durationMs / 1000));
    } catch {
      // Audio fallback silent
    }
  }
}

export const sound = new SoundEngine();
