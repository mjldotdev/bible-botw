/**
 * Sparse BOTW-inspired Web Audio harmonic chimes (pentatonic piano + Sheikah resonance).
 * Runs purely client-side without external audio assets; safe when AudioContext is unavailable.
 */

class SoundscapeEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(freq: number, startOffset: number, duration: number, peakGain: number, type: OscillatorType = 'sine') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  /** Soft crystalline arpeggio on Regional Tower synchronization */
  playTowerSync() {
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77]; // G major pentatonic lift
    notes.forEach((n, idx) => this.playTone(n, idx * 0.09, 0.85, 0.055, 'triangle'));
  }

  /** Warm illumination chord when solving a Scroll Trial */
  playIllumination() {
    this.playTone(523.25, 0, 0.65, 0.05, 'sine');
    this.playTone(659.25, 0.07, 0.72, 0.045, 'triangle');
    this.playTone(783.99, 0.14, 0.9, 0.045, 'sine');
  }

  /** Gentle piano-like single ping when stepping Hero's Path or inspecting a lexeme */
  playStep(isTrial = false) {
    if (isTrial) {
      this.playTone(293.66, 0, 0.45, 0.045, 'triangle');
      this.playTone(311.13, 0.08, 0.4, 0.035, 'sine');
    } else {
      const pentatonic = [440, 493.88, 587.33, 659.25, 783.99];
      const note = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      this.playTone(note, 0, 0.42, 0.04, 'sine');
    }
  }

  /** Soft Sheikah Sensor radar ping */
  playSensorPing(intensity: number) {
    const freq = 880 + intensity * 420;
    this.playTone(freq, 0, 0.16, 0.025 + intensity * 0.025, 'sine');
  }
}

export const soundscape = new SoundscapeEngine();
