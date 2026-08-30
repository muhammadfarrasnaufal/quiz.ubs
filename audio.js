/**
 * Web Audio API Sound Synthesizer Engine
 * Menghasilkan efek suara interaktif bergaya arcade/game tanpa aset audio eksternal.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
        this.initialized = true;
      }
    } catch (e) {
      console.warn("Web Audio API not supported or blocked", e);
    }
  }

  ensureContext() {
    if (!this.initialized) this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  playTone(freq, type = "sine", duration = 0.15, gainVal = 0.1, startTime = 0) {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime + startTime);

    gain.gain.setValueAtTime(gainVal, this.ctx.currentTime + startTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + startTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(this.ctx.currentTime + startTime);
    osc.stop(this.ctx.currentTime + startTime + duration);
  }

  playClick() {
    if (this.isMuted) return;
    this.playTone(600, "triangle", 0.05, 0.08);
  }

  playCorrect() {
    if (this.isMuted) return;
    this.playTone(523.25, "sine", 0.1, 0.12, 0);       // C5
    this.playTone(659.25, "sine", 0.1, 0.12, 0.08);    // E5
    this.playTone(783.99, "sine", 0.12, 0.12, 0.16);   // G5
    this.playTone(1046.50, "sine", 0.25, 0.15, 0.24);  // C6
  }

  playFunSelect() {
    if (this.isMuted) return;
    this.playTone(440, "sine", 0.08, 0.09, 0);
    this.playTone(660, "triangle", 0.12, 0.1, 0.06);
    this.playTone(880, "sine", 0.18, 0.1, 0.12);
  }

  playWrong() {
    if (this.isMuted) return;
    this.playTone(280, "sawtooth", 0.15, 0.08, 0);
    this.playTone(220, "sawtooth", 0.25, 0.08, 0.12);
  }

  playTick() {
    if (this.isMuted) return;
    this.playTone(900, "square", 0.03, 0.04);
  }

  playSpeedWarning() {
    if (this.isMuted) return;
    this.playTone(1200, "square", 0.05, 0.08, 0);
    this.playTone(1400, "square", 0.06, 0.08, 0.08);
  }

  playLevelUp() {
    if (this.isMuted) return;
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((f, i) => {
      this.playTone(f, "triangle", 0.2, 0.12, i * 0.07);
    });
  }

  playVictory() {
    if (this.isMuted) return;
    const fanfare = [
      { f: 523.25, t: 0, d: 0.15 },
      { f: 523.25, t: 0.15, d: 0.15 },
      { f: 523.25, t: 0.3, d: 0.15 },
      { f: 659.25, t: 0.45, d: 0.25 },
      { f: 783.99, t: 0.7, d: 0.2 },
      { f: 1046.50, t: 0.9, d: 0.5 }
    ];
    fanfare.forEach(item => {
      this.playTone(item.f, "sine", item.d, 0.15, item.t);
    });
  }
}

window.soundEngine = new SoundEngine();
