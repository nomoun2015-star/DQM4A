/* ==========================================================================
   audio.js — Procedural JRPG Web Audio Engine (DQM-Inspired BGM & SFX)
   ========================================================================== */
(function () {
  'use strict';

  class MonstersAudio {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.bgmBus = null;
      this.sfxBus = null;
      this.muted = false;
      this.bgmVol = 0.4;
      this.sfxVol = 0.72;
      this.track = null;
      this.timer = null;
      this.step = 0;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.bgmBus = this.ctx.createGain();
      this.sfxBus = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 1;
      this.bgmBus.gain.value = this.bgmVol;
      this.sfxBus.gain.value = this.sfxVol;
      this.bgmBus.connect(this.master);
      this.sfxBus.connect(this.master);
      this.master.connect(this.ctx.destination);
    }

    setMuted(m) {
      this.muted = !!m;
      if (this.master && this.ctx) {
        this.master.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.03);
      }
    }

    tone({ freq = 440, freqEnd = null, type = 'triangle', dur = 0.16, gain = 0.22, delay = 0, bus = 'sfx' }) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + dur);
      }
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(gain, now + 0.01);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(env);
      env.connect(bus === 'bgm' ? this.bgmBus : this.sfxBus);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    }

    // ---- Classic JRPG SFX ----
    cursor() { this.init(); this.tone({ freq: 720, type: 'square', dur: 0.05, gain: 0.1 }); }
    confirm() {
      this.init();
      this.tone({ freq: 587, type: 'triangle', dur: 0.07, gain: 0.16 });
      this.tone({ freq: 880, type: 'triangle', dur: 0.11, delay: 0.05, gain: 0.18 });
    }
    cancel() { this.init(); this.tone({ freq: 340, freqEnd: 200, type: 'square', dur: 0.09, gain: 0.12 }); }
    hit() {
      this.init();
      this.tone({ freq: 210, freqEnd: 65, type: 'sawtooth', dur: 0.13, gain: 0.28 });
      this.tone({ freq: 440, freqEnd: 120, type: 'square', dur: 0.09, delay: 0.02, gain: 0.16 });
    }
    claw() {
      this.init();
      [880, 1080, 1280].forEach((f, i) => {
        this.tone({ freq: f, freqEnd: 260, type: 'sawtooth', dur: 0.08, delay: i * 0.055, gain: 0.19 });
      });
    }
    bite() {
      this.init();
      this.tone({ freq: 320, freqEnd: 75, type: 'sawtooth', dur: 0.11, gain: 0.3 });
      this.tone({ freq: 180, freqEnd: 55, type: 'square', dur: 0.12, delay: 0.09, gain: 0.28 });
    }
    slash() {
      this.init();
      this.tone({ freq: 1120, freqEnd: 280, type: 'triangle', dur: 0.11, gain: 0.24 });
      this.tone({ freq: 1420, freqEnd: 340, type: 'triangle', dur: 0.11, delay: 0.08, gain: 0.22 });
    }
    smash() {
      this.init();
      this.tone({ freq: 140, freqEnd: 38, type: 'sawtooth', dur: 0.24, gain: 0.34 });
      this.tone({ freq: 95, freqEnd: 30, type: 'triangle', dur: 0.28, delay: 0.03, gain: 0.32 });
    }
    slam() {
      this.init();
      this.tone({ freq: 260, freqEnd: 520, type: 'sine', dur: 0.09, gain: 0.18 });
      this.tone({ freq: 220, freqEnd: 65, type: 'triangle', dur: 0.16, delay: 0.09, gain: 0.28 });
    }
    crit() {
      this.init();
      [523, 659, 1046].forEach((f, i) => this.tone({ freq: f, type: 'sawtooth', dur: 0.14, delay: i * 0.04, gain: 0.22 }));
    }
    spell() {
      this.init();
      [440, 587, 740, 987, 1174].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.12, delay: i * 0.045, gain: 0.18 }));
    }
    heal() {
      this.init();
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone({ freq: f, type: 'sine', dur: 0.2, delay: i * 0.07, gain: 0.2 }));
    }
    buff() {
      this.init();
      [392, 493.88, 587.33, 783.99].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.15, delay: i * 0.055, gain: 0.2 }));
    }
    scoutCharge() {
      this.init();
      for (let i = 0; i < 6; i++) {
        this.tone({ freq: 340 + i * 95, type: 'triangle', dur: 0.1, delay: i * 0.06, gain: 0.18 });
      }
    }
    scoutSuccess() {
      this.init();
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
      notes.forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: i === notes.length - 1 ? 0.55 : 0.14, delay: i * 0.1, gain: 0.24 }));
    }
    scoutFail() {
      this.init();
      [392, 349, 311, 261].forEach((f, i) => this.tone({ freq: f, type: 'sawtooth', dur: 0.16, delay: i * 0.09, gain: 0.15 }));
    }
    levelUp() {
      this.init();
      const seq = [
        [523.25, 0], [523.25, 0.1], [523.25, 0.2], [523.25, 0.32],
        [466.16, 0.48], [587.33, 0.64], [523.25, 0.8]
      ];
      seq.forEach(([f, d], idx) => this.tone({ freq: f, type: 'triangle', dur: idx === seq.length - 1 ? 0.5 : 0.12, delay: d, gain: 0.26 }));
    }
    synthesis() {
      this.init();
      const notes = [261.63, 329.63, 392, 523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, i) => {
        this.tone({ freq: f, type: 'sine', dur: 0.28, delay: i * 0.09, gain: 0.22 });
        this.tone({ freq: f * 0.5, type: 'triangle', dur: 0.28, delay: i * 0.09, gain: 0.14 });
      });
    }
    victory() {
      this.init();
      const seq = [
        [523.25, 0], [659.25, 0.11], [783.99, 0.22], [1046.5, 0.34],
        [783.99, 0.52], [1046.5, 0.66]
      ];
      seq.forEach(([f, d], i) => this.tone({ freq: f, type: 'triangle', dur: i === seq.length - 1 ? 0.65 : 0.14, delay: d, gain: 0.24 }));
    }

    // ---- BGM Sequencer ----
    playBGM(name) {
      if (this.track === name) return;
      this.stopBGM();
      this.track = name;
      this.step = 0;

      const tracks = {
        town: {
          ms: 330,
          lead: [523, 0, 659, 587, 523, 440, 392, 0, 440, 523, 587, 659, 587, 0, 0, 0, 784, 0, 659, 587, 523, 587, 659, 0, 587, 523, 494, 440, 523, 0, 0, 0],
          bass: [261, 0, 196, 0, 220, 0, 196, 0, 175, 0, 220, 0, 196, 0, 247, 0, 261, 0, 196, 0, 220, 0, 165, 0, 175, 0, 196, 0, 261, 0, 0, 0],
          lt: 'sine', bt: 'triangle', lg: 0.14, bg: 0.1
        },
        field: {
          ms: 250,
          lead: [392, 0, 523, 587, 659, 0, 784, 659, 587, 523, 440, 523, 587, 0, 0, 0, 659, 0, 784, 880, 784, 659, 587, 523, 440, 494, 587, 494, 523, 0, 0, 0],
          bass: [196, 0, 261, 0, 220, 0, 196, 0, 175, 0, 220, 0, 196, 0, 247, 0, 261, 0, 196, 0, 220, 0, 196, 0, 175, 0, 196, 0, 261, 0, 0, 0],
          lt: 'triangle', bt: 'sine', lg: 0.15, bg: 0.11
        },
        battle: {
          ms: 175,
          lead: [440, 440, 523, 440, 587, 523, 494, 440, 392, 392, 494, 392, 523, 494, 440, 392, 659, 0, 587, 523, 587, 0, 523, 494, 440, 494, 523, 587, 659, 0, 440, 0],
          bass: [220, 0, 220, 220, 196, 0, 196, 0, 175, 0, 175, 175, 165, 0, 196, 0, 220, 0, 220, 0, 175, 0, 196, 0, 220, 0, 196, 0, 220, 0, 165, 0],
          lt: 'square', bt: 'triangle', lg: 0.08, bg: 0.13
        },
        boss: {
          ms: 155,
          lead: [294, 311, 294, 349, 440, 415, 392, 349, 330, 349, 330, 392, 466, 440, 392, 330, 587, 0, 554, 523, 466, 0, 440, 392, 349, 392, 440, 466, 587, 0, 294, 0],
          bass: [147, 147, 0, 147, 139, 0, 131, 0, 117, 117, 0, 117, 110, 0, 131, 0, 147, 0, 147, 147, 117, 0, 131, 0, 110, 0, 117, 131, 147, 0, 110, 0],
          lt: 'sawtooth', bt: 'triangle', lg: 0.08, bg: 0.14
        }
      };
      const t = tracks[name];
      if (!t) return;
      this.timer = setInterval(() => {
        if (!this.ctx || this.ctx.state !== 'running' || this.muted) return;
        const i = this.step % t.lead.length;
        if (t.lead[i]) this.tone({ freq: t.lead[i], type: t.lt, dur: (t.ms / 1000) * 1.25, gain: t.lg, bus: 'bgm' });
        if (t.bass[i]) this.tone({ freq: t.bass[i], type: t.bt, dur: (t.ms / 1000) * 1.35, gain: t.bg, bus: 'bgm' });
        this.step++;
      }, t.ms);
    }

    stopBGM() {
      if (this.timer) { clearInterval(this.timer); this.timer = null; }
      this.track = null;
    }
  }

  window.MonstersAudio = new MonstersAudio();
})();
