// Web Audio API Generative Sound Engine for Ambient Music & Physics Chimes

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private chimeTimer: number | null = null;
  private currentScale: number[] = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25]; // C major pentatonic / serene

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtxClass();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.droneGain.connect(this.masterGain);
    } catch (e) {
      console.warn("Web Audio API not supported", e);
    }
  }

  public toggleMute(): boolean {
    if (!this.ctx) {
      this.init();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    this.isMuted = !this.isMuted;

    if (!this.isMuted) {
      this.startDrone();
      this.startProceduralChimes();
    } else {
      this.stopDrone();
      this.stopProceduralChimes();
    }

    return !this.isMuted;
  }

  public isAudioActive(): boolean {
    return !this.isMuted;
  }

  public setPalette(paletteName: string) {
    if (paletteName === "matcha") {
      this.currentScale = [220.0, 246.94, 277.18, 329.63, 369.99, 440.0]; // E ethereal
    } else if (paletteName === "indigo") {
      this.currentScale = [196.0, 220.0, 261.63, 293.66, 349.23, 392.0]; // G minor pentatonic
    } else if (paletteName === "saffron") {
      this.currentScale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25]; // Warm C major
    } else {
      this.currentScale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33]; // D Lydian
    }
  }

  private startDrone() {
    if (!this.ctx || !this.droneGain) return;

    this.stopDrone();

    const rootFreq = 130.81; // C3
    const freqs = [rootFreq, rootFreq * 1.5, rootFreq * 2, rootFreq * 2.5];

    freqs.forEach((f, i) => {
      if (!this.ctx || !this.droneGain) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = i % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f + (Math.random() * 0.8 - 0.4), this.ctx.currentTime);

      oscGain.gain.setValueAtTime(0.04 / (i + 1), this.ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(this.droneGain);

      osc.start();
      this.droneOscs.push(osc);
    });

    // Gentle LFO filter
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(450, this.ctx.currentTime);

    this.droneGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.droneGain.gain.linearRampToValueAtTime(0.2, this.ctx.currentTime + 3);
  }

  private stopDrone() {
    if (this.droneGain && this.ctx) {
      this.droneGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.droneGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1);
    }
    setTimeout(() => {
      this.droneOscs.forEach(osc => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore
        }
      });
      this.droneOscs = [];
    }, 1000);
  }

  private startProceduralChimes() {
    this.stopProceduralChimes();
    const scheduleNext = () => {
      if (this.isMuted) return;
      this.playChime();
      const nextDelay = 3000 + Math.random() * 4500;
      this.chimeTimer = window.setTimeout(scheduleNext, nextDelay);
    };
    this.chimeTimer = window.setTimeout(scheduleNext, 1500);
  }

  private stopProceduralChimes() {
    if (this.chimeTimer !== null) {
      clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
  }

  public playChime(noteIndex?: number, volumeMultiplier: number = 1) {
    if (this.isMuted || !this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      const freq = noteIndex !== undefined
        ? this.currentScale[noteIndex % this.currentScale.length]
        : this.currentScale[Math.floor(Math.random() * this.currentScale.length)];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Soft chime tone (sine + gentle bell overtone)
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * (Math.random() > 0.6 ? 2 : 1), now);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.08 * volumeMultiplier, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 2.3);
    } catch {
      // ignore
    }
  }

  public playCollisionTone(velocity: number) {
    if (this.isMuted || !this.ctx || !this.masterGain) return;
    const intensity = Math.min(Math.max(velocity / 10, 0.2), 1);
    this.playChime(undefined, intensity * 0.7);
  }
}

export const audioManager = new SoundEngine();
