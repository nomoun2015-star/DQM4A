/* ==========================================================================
   battleFx.js — 60fps Canvas Visual Effects for Monster-Specific Battle Actions
   Claw Scratches, Fang Bites, Sword Slashes, Heavy Smashes, Fire/Ice/Lightning
   ========================================================================== */
(function () {
  'use strict';

  class BattleFX {
    constructor() {
      this.canvas = null;
      this.ctx = null;
      this.effects = [];
      this.running = false;
    }

    init(canvasEl) {
      this.canvas = canvasEl;
      this.ctx = canvasEl.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
      if (!this.running) {
        this.running = true;
        this._loop();
      }
    }

    resize() {
      if (!this.canvas || !this.canvas.parentElement) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        this.canvas.width = Math.round(rect.width);
        this.canvas.height = Math.round(rect.height);
      }
    }

    getCenter(domId) {
      if (!this.canvas) return { x: 200, y: 150 };
      const el = document.getElementById(domId);
      const cRect = this.canvas.getBoundingClientRect();
      if (!el || cRect.width === 0) {
        return { x: this.canvas.width / 2, y: this.canvas.height / 2 };
      }
      const r = el.getBoundingClientRect();
      return {
        x: r.left - cRect.left + r.width / 2,
        y: r.top - cRect.top + r.height / 2
      };
    }

    play(type, fromId, targetIds) {
      if (!this.canvas) return;
      this.resize();
      const from = this.getCenter(fromId);
      const targets = (Array.isArray(targetIds) ? targetIds : [targetIds]).map(id => this.getCenter(id));

      for (const to of targets) {
        const particles = [];
        const pCount = (type === 'smash' || type === 'fire' || type === 'dark' || type === 'bolt') ? 22 : 14;
        for (let i = 0; i < pCount; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 60 + Math.random() * 190;
          particles.push({
            x: to.x,
            y: to.y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            r: 2 + Math.random() * 4.5
          });
        }
        this.effects.push({
          type,
          from,
          to,
          t: 0,
          dur: type === 'bolt' || type === 'bite' ? 0.56 : 0.62,
          particles
        });
      }
    }

    _loop() {
      requestAnimationFrame(() => this._loop());
      if (!this.ctx || !this.canvas) return;
      const ctx = this.ctx;
      const dt = 1 / 60;

      if (this.effects.length === 0) {
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        return;
      }

      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      for (let i = this.effects.length - 1; i >= 0; i--) {
        const fx = this.effects[i];
        fx.t += dt;
        const p = Math.min(1, fx.t / fx.dur);
        this._drawEffect(ctx, fx, p, dt);
        if (p >= 1) {
          this.effects.splice(i, 1);
        }
      }
    }

    _drawEffect(ctx, fx, p, dt) {
      const { type, from, to, particles } = fx;
      const alpha = p < 0.7 ? 1 : (1 - (p - 0.7) / 0.3);

      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);

      if (type === 'claw') {
        // 3 blazing diagonal curved claw-scratch tears across target!
        const sweep = Math.min(1, p * 2.3);
        const offsets = [-22, 0, 22];
        offsets.forEach((off, idx) => {
          const sx = to.x - 44 + off * 0.65;
          const sy = to.y - 42 - off * 0.4;
          const ex = sx + 88 * sweep;
          const ey = sy + 82 * sweep;
          ctx.lineCap = 'round';
          // Outer crimson glow
          ctx.strokeStyle = '#ff2e55';
          ctx.lineWidth = 10 * (1 - p * 0.55);
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo(sx + 48 * sweep, sy + 28 * sweep + idx * 4, ex, ey);
          ctx.stroke();
          // Razor white-gold core
          ctx.strokeStyle = '#fff5d1';
          ctx.lineWidth = 4 * (1 - p * 0.5);
          ctx.stroke();
        });
        this._drawSparks(ctx, particles, dt, '#ff8040');

      } else if (type === 'bite') {
        // Upper & lower glowing predator fangs snapping shut!
        const snap = p < 0.35 ? (p / 0.35) : 1;
        const gap = (1 - snap) * 44;
        ctx.save();
        ctx.translate(to.x, to.y);

        // Impact flash right on chomp
        if (p >= 0.3 && p < 0.65) {
          const r = 18 + (p - 0.3) * 140;
          ctx.strokeStyle = '#ff4d6d';
          ctx.lineWidth = 5 * (1 - (p - 0.3) / 0.35);
          ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        }

        // Upper Jaw Fangs
        ctx.fillStyle = '#fffdf5';
        ctx.strokeStyle = '#d92648';
        ctx.lineWidth = 2.6;
        [-30, -10, 10, 30].forEach((x, idx) => {
          const len = (idx === 0 || idx === 3) ? 30 : 20;
          ctx.beginPath();
          ctx.moveTo(x - 8, -36 - gap);
          ctx.lineTo(x + 8, -36 - gap);
          ctx.lineTo(x, -36 - gap + len);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        });

        // Lower Jaw Fangs
        [-28, -9, 9, 28].forEach((x, idx) => {
          const len = (idx === 0 || idx === 3) ? 28 : 19;
          ctx.beginPath();
          ctx.moveTo(x - 8, 36 + gap);
          ctx.lineTo(x + 8, 36 + gap);
          ctx.lineTo(x, 36 + gap - len);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        });
        ctx.restore();
        if (p > 0.3) this._drawSparks(ctx, particles, dt, '#ff5978');

      } else if (type === 'slash') {
        // Blazing Cross Sword / Laser Slash!
        const s1 = Math.min(1, p * 2.8);
        const s2 = clamp01((p - 0.16) * 2.8);
        const drawBlade = (x1, y1, x2, y2, prog, col) => {
          if (prog <= 0) return;
          const cx = x1 + (x2 - x1) * prog;
          const cy = y1 + (y2 - y1) * prog;
          ctx.lineCap = 'round';
          ctx.strokeStyle = col;
          ctx.lineWidth = 11 * (1 - p * 0.5);
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(cx, cy); ctx.stroke();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4 * (1 - p * 0.5);
          ctx.stroke();
        };
        drawBlade(to.x - 52, to.y - 46, to.x + 52, to.y + 46, s1, '#4ce8ff');
        drawBlade(to.x + 52, to.y - 46, to.x - 52, to.y + 46, s2, '#ffe052');
        this._drawSparks(ctx, particles, dt, '#8ef6ff');

      } else if (type === 'smash') {
        // Heavy Golem Fist / Club Ground-Crushing Impact!
        const r = 14 + p * 74;
        ctx.strokeStyle = '#ffae2b';
        ctx.lineWidth = 9 * (1 - p);
        ctx.beginPath(); ctx.arc(to.x, to.y, r, 0, Math.PI * 2); ctx.stroke();

        // Starburst impact spikes
        ctx.fillStyle = '#fff3b0';
        ctx.beginPath();
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          const rad = (i % 2 === 0 ? 52 : 20) * (1 - p * 0.65);
          const x = to.x + Math.cos(ang) * rad;
          const y = to.y + Math.sin(ang) * rad;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.fill();
        this._drawSparks(ctx, particles, dt, '#ffd147');

      } else if (type === 'slam') {
        // Elastic Slime Body Slam / King Press Shockwave Rings!
        const r1 = 12 + p * 68;
        const r2 = 6 + p * 44;
        ctx.strokeStyle = '#5ceeff';
        ctx.lineWidth = 7 * (1 - p);
        ctx.beginPath(); ctx.ellipse(to.x, to.y + 10, r1, r1 * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4 * (1 - p);
        ctx.beginPath(); ctx.ellipse(to.x, to.y + 10, r2, r2 * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
        this._drawSparks(ctx, particles, dt, '#7be0ff');

      } else if (type === 'fire' || type === 'breath_fire') {
        // Blazing Fireball Projectile -> Flame Burst!
        const travel = Math.min(1, p * 2.2);
        const cx = from.x + (to.x - from.x) * travel;
        const cy = from.y + (to.y - from.y) * travel;
        const rad = p < 0.45 ? 18 : 22 + (p - 0.45) * 90;
        const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
        g.addColorStop(0, '#fff7b8');
        g.addColorStop(0.45, '#ff7b1c');
        g.addColorStop(1, 'rgba(255, 30, 10, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        if (p > 0.4) this._drawSparks(ctx, particles, dt, '#ff9138');

      } else if (type === 'ice' || type === 'breath_ice') {
        // Crystalline Frost Shards & Ice Burst!
        const travel = Math.min(1, p * 2.2);
        const cx = from.x + (to.x - from.x) * travel;
        const cy = from.y + (to.y - from.y) * travel;
        ctx.fillStyle = '#9cf5ff';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2 + p * 2;
          const dist = p < 0.45 ? 10 : (p - 0.45) * 95;
          const ix = cx + Math.cos(ang) * dist;
          const iy = cy + Math.sin(ang) * dist;
          ctx.beginPath();
          ctx.moveTo(ix, iy - 12); ctx.lineTo(ix + 7, iy); ctx.lineTo(ix, iy + 12); ctx.lineTo(ix - 7, iy);
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        if (p > 0.4) this._drawSparks(ctx, particles, dt, '#b8f7ff');

      } else if (type === 'bolt' || type === 'holy') {
        // Sky-Splitting Golden Lightning Bolt!
        ctx.strokeStyle = type === 'holy' ? '#7df9ff' : '#ffe64d';
        ctx.lineWidth = 10 * (1 - p * 0.7);
        ctx.beginPath();
        ctx.moveTo(to.x + 12, 0);
        ctx.lineTo(to.x - 16, to.y * 0.35);
        ctx.lineTo(to.x + 18, to.y * 0.65);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4 * (1 - p * 0.7);
        ctx.stroke();

        const r = 16 + p * 68;
        ctx.strokeStyle = '#fff5a6';
        ctx.lineWidth = 4 * (1 - p);
        ctx.beginPath(); ctx.arc(to.x, to.y, r, 0, Math.PI * 2); ctx.stroke();
        this._drawSparks(ctx, particles, dt, '#ffe66b');

      } else if (type === 'wind' || type === 'dive') {
        // Swirling Emerald Tornado Ribbons!
        for (let k = 0; k < 3; k++) {
          ctx.strokeStyle = k === 0 ? '#52ff9b' : '#b8ffda';
          ctx.lineWidth = 5 * (1 - p * 0.6);
          ctx.beginPath();
          const ang = p * 9 + k * 2.1;
          ctx.arc(to.x, to.y, 18 + k * 14, ang, ang + Math.PI * 1.15);
          ctx.stroke();
        }
        this._drawSparks(ctx, particles, dt, '#6ef5a8');

      } else if (type === 'dark') {
        // Dark Vortex & Purple Tendrils!
        const rad = 20 + p * 66;
        const g = ctx.createRadialGradient(to.x, to.y, 4, to.x, to.y, rad);
        g.addColorStop(0, '#140524');
        g.addColorStop(0.55, 'rgba(138, 43, 226, 0.85)');
        g.addColorStop(1, 'rgba(255, 45, 110, 0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(to.x, to.y, rad, 0, Math.PI * 2); ctx.fill();
        this._drawSparks(ctx, particles, dt, '#c77dff');

      } else if (type === 'heal' || type === 'buff') {
        // Rising Luminous Emerald/Gold Halo Rings!
        const col = type === 'heal' ? '#52ff9b' : '#ffd94a';
        const ringY = to.y + 24 - p * 56;
        ctx.strokeStyle = col;
        ctx.lineWidth = 4.5 * (1 - p * 0.5);
        ctx.beginPath(); ctx.ellipse(to.x, ringY, 38, 14, 0, 0, Math.PI * 2); ctx.stroke();
        particles.forEach(pt => {
          pt.y -= 95 * dt;
          ctx.fillStyle = col;
          ctx.beginPath(); ctx.arc(pt.x + Math.sin(p * 8 + pt.r) * 14, pt.y, pt.r, 0, Math.PI * 2); ctx.fill();
        });

      } else if (type === 'debuff') {
        const ringY = to.y - 30 + p * 56;
        ctx.strokeStyle = '#c77dff';
        ctx.lineWidth = 4.5 * (1 - p * 0.5);
        ctx.beginPath(); ctx.ellipse(to.x, ringY, 38, 14, 0, 0, Math.PI * 2); ctx.stroke();

      } else if (type === 'scout') {
        // Golden Scout Heart-Star Energy Beam!
        const travel = Math.min(1, p * 1.8);
        const cx = from.x + (to.x - from.x) * travel;
        const cy = from.y + (to.y - from.y) * travel;
        ctx.strokeStyle = '#ffe066';
        ctx.lineWidth = 6 * (1 - p * 0.4);
        ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.fillStyle = '#ff6b9d';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
        this._drawSparks(ctx, particles, dt, '#ffe680');
      }

      ctx.restore();
    }

    _drawSparks(ctx, particles, dt, color) {
      ctx.fillStyle = color;
      particles.forEach(pt => {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= 0.94;
        pt.vy *= 0.94;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  window.BattleFX = new BattleFX();
})();
