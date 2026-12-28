/* Web Audio API procedural SFX synthesizer (no external assets) */
const AudioFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ type = 'sine', freq = 440, endFreq = null, duration = 0.12, gain = 0.12, delay = 0 }) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoise({ duration = 0.15, gain = 0.12, freq = 600, q = 1.2, delay = 0 }) {
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(q, now);

    const g = c.createGain();
    g.gain.setValueAtTime(gain, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(g);
    g.connect(c.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  return {
    unlock() {
      ensureContext();
    },
    isMuted() {
      return muted;
    },
    setMuted(val) {
      muted = Boolean(val);
      return muted;
    },
    toggleMute() {
      muted = !muted;
      if (!muted) {
        ensureContext();
        this.click();
      }
      return muted;
    },
    click() {
      playTone({ type: 'triangle', freq: 520, endFreq: 380, duration: 0.055, gain: 0.07 });
    },
    cardSelect() {
      playTone({ type: 'sine', freq: 440, endFreq: 660, duration: 0.08, gain: 0.08 });
    },
    cardCancel() {
      playTone({ type: 'sine', freq: 420, endFreq: 280, duration: 0.07, gain: 0.06 });
    },
    step() {
      playTone({ type: 'triangle', freq: 210, endFreq: 130, duration: 0.09, gain: 0.1 });
      playNoise({ duration: 0.05, gain: 0.04, freq: 900, q: 2 });
    },
    dash() {
      playTone({ type: 'sawtooth', freq: 260, endFreq: 620, duration: 0.14, gain: 0.06 });
      playNoise({ duration: 0.14, gain: 0.08, freq: 1400, q: 1.5 });
    },
    push() {
      playTone({ type: 'square', freq: 180, endFreq: 75, duration: 0.13, gain: 0.1 });
      playNoise({ duration: 0.09, gain: 0.1, freq: 420, q: 0.9 });
    },
    rail() {
      playTone({ type: 'sawtooth', freq: 920, endFreq: 140, duration: 0.2, gain: 0.1 });
      playNoise({ duration: 0.12, gain: 0.09, freq: 1800, q: 2.2 });
    },
    pull() {
      playTone({ type: 'sine', freq: 260, endFreq: 560, duration: 0.16, gain: 0.09 });
      playTone({ type: 'triangle', freq: 180, endFreq: 360, duration: 0.14, gain: 0.07, delay: 0.04 });
    },
    slam() {
      playTone({ type: 'triangle', freq: 140, endFreq: 48, duration: 0.18, gain: 0.18 });
      playNoise({ duration: 0.14, gain: 0.16, freq: 300, q: 0.7 });
    },
    pitFall() {
      playTone({ type: 'sine', freq: 520, endFreq: 85, duration: 0.42, gain: 0.12 });
      playTone({ type: 'triangle', freq: 260, endFreq: 55, duration: 0.38, gain: 0.09, delay: 0.04 });
    },
    swap() {
      playTone({ type: 'sine', freq: 360, endFreq: 740, duration: 0.11, gain: 0.09 });
      playTone({ type: 'sine', freq: 740, endFreq: 480, duration: 0.14, gain: 0.09, delay: 0.09 });
    },
    shield() {
      playTone({ type: 'sine', freq: 440, endFreq: 660, duration: 0.18, gain: 0.08 });
      playTone({ type: 'triangle', freq: 660, endFreq: 990, duration: 0.22, gain: 0.08, delay: 0.06 });
    },
    blocked() {
      playTone({ type: 'triangle', freq: 620, endFreq: 420, duration: 0.1, gain: 0.1 });
      playTone({ type: 'sine', freq: 920, endFreq: 700, duration: 0.1, gain: 0.06, delay: 0.02 });
    },
    explosion() {
      playTone({ type: 'sawtooth', freq: 110, endFreq: 32, duration: 0.32, gain: 0.16 });
      playNoise({ duration: 0.3, gain: 0.2, freq: 240, q: 0.6 });
    },
    laser() {
      playTone({ type: 'sawtooth', freq: 780, endFreq: 180, duration: 0.18, gain: 0.1 });
      playNoise({ duration: 0.08, gain: 0.07, freq: 2200, q: 2.5 });
    },
    enemyHit() {
      playTone({ type: 'square', freq: 155, endFreq: 62, duration: 0.14, gain: 0.11 });
    },
    undo() {
      playTone({ type: 'sine', freq: 520, endFreq: 330, duration: 0.08, gain: 0.07 });
      playTone({ type: 'sine', freq: 390, endFreq: 260, duration: 0.09, gain: 0.05, delay: 0.04 });
    },
    endTurn() {
      playTone({ type: 'triangle', freq: 320, endFreq: 240, duration: 0.1, gain: 0.09 });
      playTone({ type: 'triangle', freq: 240, endFreq: 190, duration: 0.14, gain: 0.08, delay: 0.07 });
    },
    playerTurn() {
      playTone({ type: 'sine', freq: 392, endFreq: 523, duration: 0.1, gain: 0.07 });
    },
    heal() {
      playTone({ type: 'sine', freq: 440, endFreq: 587, duration: 0.14, gain: 0.09 });
      playTone({ type: 'triangle', freq: 587, endFreq: 880, duration: 0.2, gain: 0.08, delay: 0.08 });
    },
    counter() {
      playTone({ type: 'sawtooth', freq: 640, endFreq: 1180, duration: 0.12, gain: 0.09 });
      playTone({ type: 'square', freq: 420, endFreq: 160, duration: 0.14, gain: 0.08, delay: 0.05 });
    },
    charge() {
      playTone({ type: 'sawtooth', freq: 180, endFreq: 420, duration: 0.14, gain: 0.09 });
      playTone({ type: 'triangle', freq: 150, endFreq: 55, duration: 0.18, gain: 0.16, delay: 0.1 });
      playNoise({ duration: 0.12, gain: 0.12, freq: 380, q: 0.9, delay: 0.08 });
    },
    victory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, i) => {
        playTone({ type: 'triangle', freq: f, duration: 0.28, gain: 0.1, delay: i * 0.1 });
      });
    },
    defeat() {
      const notes = [330, 277, 220, 165];
      notes.forEach((f, i) => {
        playTone({ type: 'sawtooth', freq: f, duration: 0.26, gain: 0.07, delay: i * 0.11 });
      });
    },
    relay() {
      playTone({ type: 'sine', freq: 587.33, endFreq: 880, duration: 0.16, gain: 0.09 });
      playTone({ type: 'triangle', freq: 880, endFreq: 1174.66, duration: 0.22, gain: 0.075, delay: 0.06 });
    },
    combo() {
      playTone({ type: 'triangle', freq: 523.25, duration: 0.11, gain: 0.09 });
      playTone({ type: 'triangle', freq: 659.25, duration: 0.12, gain: 0.095, delay: 0.065 });
      playTone({ type: 'sine', freq: 987.77, duration: 0.2, gain: 0.09, delay: 0.13 });
    },
  };
})();
