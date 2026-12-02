/* ==========================================================================
   worldArt.js — Rich HD-2D JRPG Overworld Sprites, Buildings, Tiles & FX
   Handcrafted Canvas Art for Bianca, Flora, NPCs, Town Shrines & Field Monsters
   ========================================================================== */
(function () {
  'use strict';

  // Ensure roundRect compatibility across all browsers
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) {
      this.rect(x, y, w, h);
    };
  }

  const monsterImageCache = {};

  function getMonsterImage(speciesId) {
    if (monsterImageCache[speciesId]) return monsterImageCache[speciesId];
    const svgStr = window.ArtLib.getMonsterSVG(speciesId);
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
    monsterImageCache[speciesId] = img;
    return img;
  }

  // Deterministic pseudo-random per tile coordinate
  function hash(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  // =========================================================================
  // 1. HIGH-DETAIL CHIBI JRPG CHARACTER SPRITES (BIANCA, FLORA & DEBORA)
  // =========================================================================
  function drawHeroChibi(ctx, cx, cy, heroId, facing, walkPhase, isLeader, time) {
    const isBianca = heroId === 'bianca';
    const isDebora = heroId === 'debora';
    const step = Math.sin(walkPhase);
    const bob = Math.abs(Math.cos(walkPhase)) * 2.4;
    const sway = step * 1.4;

    ctx.save();
    ctx.translate(cx, cy);

    // Soft ground shadow + subtle golden leader aura
    if (isLeader) {
      const pulse = 0.25 + Math.sin(time * 4) * 0.1;
      ctx.fillStyle = `rgba(255, 224, 102, ${pulse})`;
      ctx.beginPath();
      ctx.ellipse(0, 17, 18, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    ctx.beginPath();
    ctx.ellipse(0, 17, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -bob);

    // ---- Feet / Boots (animated stride!) ----
    const leftFootY = 12 + step * 3.2;
    const rightFootY = 12 - step * 3.2;
    ctx.fillStyle = isBianca ? '#6b3b1e' : (isDebora ? '#361426' : '#2a4585');
    ctx.strokeStyle = '#1b1620';
    ctx.lineWidth = 1.8;
    // Left boot
    ctx.beginPath();
    ctx.ellipse(-5, leftFootY, 4.2, 3.2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Right boot
    ctx.beginPath();
    ctx.ellipse(5, rightFootY, 4.2, 3.2, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // ---- Back Hair (behind body) ----
    if (isBianca) {
      // Iconic golden blonde side braid!
      ctx.fillStyle = '#f5c747';
      ctx.strokeStyle = '#6e450c';
      ctx.lineWidth = 1.8;
      const braidX = facing === 'right' ? -11 : 11;
      ctx.beginPath();
      ctx.ellipse(braidX, 2 + sway * 0.5, 4.2, 7.5, facing === 'right' ? 0.25 : -0.25, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Green hair ribbon on braid
      ctx.fillStyle = '#2ecc71';
      ctx.beginPath();
      ctx.arc(braidX, 7 + sway * 0.5, 3.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (isDebora) {
      // Debora's glossy jet-black flowing long hair
      ctx.fillStyle = '#241b30';
      ctx.strokeStyle = '#0d0814';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-14, -10, 28, 23, 10);
      ctx.fill(); ctx.stroke();
    } else {
      // Flora's flowing sky-blue long hair
      ctx.fillStyle = '#5ba8f0';
      ctx.strokeStyle = '#1e4278';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-13.5, -10, 27, 22, 10);
      ctx.fill(); ctx.stroke();
    }

    // ---- Outfit / Dress / Tunic ----
    if (isBianca) {
      // Forest green adventurer tunic skirt
      ctx.fillStyle = '#2d8f57';
      ctx.strokeStyle = '#143d25';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-9, -1);
      ctx.lineTo(9, -1);
      ctx.lineTo(12.5, 13);
      ctx.quadraticCurveTo(0, 15.5, -12.5, 13);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Leather belt + gold buckle
      ctx.fillStyle = '#5e3418';
      ctx.fillRect(-9.5, 4, 19, 3.2);
      ctx.fillStyle = '#ffd94a';
      ctx.fillRect(-2.5, 3.6, 5, 4);

      // Crimson adventurer scarf/capelet
      ctx.fillStyle = '#e8523a';
      ctx.strokeStyle = '#7a1f12';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-10.5, -1);
      ctx.quadraticCurveTo(0, 6.5, 10.5, -1);
      ctx.lineTo(9, 4.5);
      ctx.quadraticCurveTo(0, 8.5, -9, 4.5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (isDebora) {
      // Debora's glamorous crimson & black-gold dress
      ctx.fillStyle = '#c41e42';
      ctx.strokeStyle = '#4a0918';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-9.5, -1);
      ctx.lineTo(9.5, -1);
      ctx.lineTo(13.5, 13.5);
      ctx.quadraticCurveTo(0, 16, -13.5, 13.5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Black corset accent & gold trim
      ctx.fillStyle = '#261a33';
      ctx.fillRect(-6, 1, 12, 7.5);
      ctx.strokeStyle = '#ffd94a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-12, 12.2); ctx.quadraticCurveTo(0, 15, 12, 12.2);
      ctx.stroke();
      // Gold necklace jewel
      ctx.fillStyle = '#ffd94a';
      ctx.beginPath(); ctx.arc(0, 2, 2.4, 0, Math.PI * 2); ctx.fill();
    } else {
      // Flora's royal blue pleated dress with white apron/trim
      ctx.fillStyle = '#3664c2';
      ctx.strokeStyle = '#182f66';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-9, -1);
      ctx.lineTo(9, -1);
      ctx.lineTo(13.5, 13.5);
      ctx.quadraticCurveTo(0, 16, -13.5, 13.5);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // White lace hem & royal collar
      ctx.fillStyle = '#f2f7ff';
      ctx.beginPath();
      ctx.moveTo(-12.2, 11.5);
      ctx.quadraticCurveTo(0, 14.5, 12.2, 11.5);
      ctx.lineTo(13, 13.5);
      ctx.quadraticCurveTo(0, 16, -13, 13.5);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-6, -1);
      ctx.lineTo(0, 6);
      ctx.lineTo(6, -1);
      ctx.closePath();
      ctx.fill();
      // Gold brooch
      ctx.fillStyle = '#ffe066';
      ctx.beginPath(); ctx.arc(0, 3.5, 2.3, 0, Math.PI * 2); ctx.fill();
    }

    // ---- Arms & Accessory (Wand/Fan!) ----
    const armSwing = step * 2.5;
    ctx.fillStyle = '#ffe2c4';
    ctx.strokeStyle = '#8f5d3c';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-10.5, 4 + armSwing * 0.4, 3.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(10.5, 4 - armSwing * 0.4, 3.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Flora holds crystal wand; Debora holds crimson-gold folding fan!
    if (!isBianca && !isDebora && facing !== 'up') {
      ctx.strokeStyle = '#d9b04c';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(12, 8); ctx.lineTo(15, -8); ctx.stroke();
      ctx.fillStyle = '#6ef2ff';
      ctx.beginPath(); ctx.arc(15, -9.5, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (isDebora && facing !== 'up') {
      ctx.fillStyle = '#ff385c';
      ctx.strokeStyle = '#ffd94a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(11, 5); ctx.lineTo(19, -3); ctx.arc(11, 5, 9, -0.7, 0.25); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // ---- Chibi Head ----
    ctx.fillStyle = isBianca ? '#ffe2c6' : (isDebora ? '#ffe6d4' : '#ffebd9');
    ctx.strokeStyle = '#754c33';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -10.5, 11.5, 10.5, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // ---- Hair Crown & Bangs ----
    ctx.fillStyle = isBianca ? '#f5c747' : (isDebora ? '#241b30' : '#5ba8f0');
    ctx.strokeStyle = isBianca ? '#784c0e' : (isDebora ? '#0d0814' : '#1e4278');
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, -12.5, 12.2, Math.PI * 0.92, Math.PI * 2.08);
    if (facing === 'up') {
      // Back of head covered with hair
      ctx.arc(0, -10.5, 12.2, 0, Math.PI * 2);
    } else {
      // Styled front bangs
      ctx.lineTo(11, -11);
      ctx.lineTo(7, -14.5);
      ctx.lineTo(3, -10);
      ctx.lineTo(-1, -14.5);
      ctx.lineTo(-6, -10);
      ctx.lineTo(-11, -11.5);
      ctx.closePath();
    }
    ctx.fill(); ctx.stroke();

    // Hair highlight shine
    ctx.strokeStyle = isDebora ? 'rgba(180, 150, 235, 0.45)' : 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -14, 8, Math.PI * 1.15, Math.PI * 1.72);
    ctx.stroke();

    // Accessories on Head
    if (!isBianca && !isDebora) {
      // Flora's white royal headband + sapphire gem
      ctx.strokeStyle = '#f5faff';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, -13, 11.5, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
      ctx.fillStyle = '#3be8ff';
      ctx.strokeStyle = '#144d78';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -25.5); ctx.lineTo(3.5, -22); ctx.lineTo(0, -18.5); ctx.lineTo(-3.5, -22); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (isDebora) {
      // Debora's crimson rose & gold hair ornament on top-right
      ctx.fillStyle = '#ff2e55';
      ctx.strokeStyle = '#5e0a1c';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(9.5, -18.5, 4.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd94a';
      ctx.beginPath(); ctx.arc(13, -16, 1.8, 0, Math.PI * 2); ctx.fill();
    } else {
      // Bianca's cute hair ribbon bow on top-left
      ctx.fillStyle = '#2ecc71';
      ctx.strokeStyle = '#135930';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(-9.5, -19, 4.2, 2.5, -0.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    // ---- Expressive Anime Eyes & Blush (unless facing up) ----
    if (facing !== 'up') {
      const lookX = facing === 'left' ? -2.4 : (facing === 'right' ? 2.4 : 0);
      const eyeCol = isBianca ? '#255c2e' : (isDebora ? '#a81d3d' : '#1b4791');

      [-4.2 + lookX, 4.2 + lookX].forEach(ex => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.ellipse(ex, -8.2, 2.6, 3.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = eyeCol;
        ctx.beginPath(); ctx.ellipse(ex + lookX * 0.2, -8.0, 2.0, 2.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(ex - 0.8, -9.2, 1.0, 0, Math.PI * 2); ctx.fill();
      });

      // Rosy cheeks
      ctx.fillStyle = 'rgba(255, 130, 150, 0.52)';
      ctx.beginPath(); ctx.ellipse(-7 + lookX, -5.2, 2.2, 1.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7 + lookX, -5.2, 2.2, 1.2, 0, 0, Math.PI * 2); ctx.fill();

      // Gentle smile / confident smirk
      ctx.strokeStyle = isDebora ? '#b52b48' : '#9e4e44';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(lookX, -4.6, 2.4, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    ctx.restore();
  }

  // =========================================================================
  // 2. MONSTER GRANDPA NPC SPRITE
  // =========================================================================
  function drawNpcSprite(ctx, cx, cy, name, time) {
    const bob = Math.sin(time * 3) * 1.2;
    ctx.save();
    ctx.translate(cx, cy);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath(); ctx.ellipse(0, 17, 13, 5, 0, 0, Math.PI * 2); ctx.fill();

    ctx.translate(0, bob);
    // Blue sage robe
    ctx.fillStyle = '#2d5ca8';
    ctx.strokeStyle = '#142a52';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, -2); ctx.lineTo(10, -2); ctx.lineTo(13, 15); ctx.lineTo(-13, 15); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Gold trim
    ctx.fillStyle = '#ffd94a';
    ctx.fillRect(-3, -1, 6, 15);

    // Wooden staff
    ctx.strokeStyle = '#855125';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(13, 15); ctx.lineTo(15, -12); ctx.stroke();
    ctx.fillStyle = '#ffd94a';
    ctx.beginPath(); ctx.arc(15, -14, 3.5, 0, Math.PI * 2); ctx.fill();

    // Face & fluffy white beard
    ctx.fillStyle = '#ffdfc4';
    ctx.strokeStyle = '#7a5236';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, -10, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f5f8ff';
    ctx.strokeStyle = '#8ea2bd';
    ctx.beginPath();
    ctx.moveTo(-8, -7); ctx.quadraticCurveTo(0, 7, 8, -7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Friendly squinted eyes
    ctx.strokeStyle = '#332211';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(-3.5, -11, 2.2, Math.PI, 0); ctx.stroke();
    ctx.beginPath(); ctx.arc(3.5, -11, 2.2, Math.PI, 0); ctx.stroke();

    // Pointed Sage Hat
    ctx.fillStyle = '#3b6fd4';
    ctx.strokeStyle = '#142a52';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, -16, 13, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-9, -16); ctx.lineTo(2, -31); ctx.lineTo(9, -16); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Nameplate
    drawPillLabel(ctx, 0, -37, name, '#ffe680');
    ctx.restore();
  }

  // =========================================================================
  // 3. OVERWORLD ROAMING MONSTERS & BOSSES (REAL SVG ILLUSTRATIONS!)
  // =========================================================================
  function drawFieldMonster(ctx, cx, cy, speciesId, isBoss, label, facingLeft, time, rank) {
    const img = getMonsterImage(speciesId);
    const size = isBoss ? 68 : 48;
    const bounce = Math.abs(Math.sin(time * (isBoss ? 3.5 : 5.5) + cx * 0.05)) * (isBoss ? 5 : 4.5);
    const squash = 1 + Math.sin(time * (isBoss ? 3.5 : 5.5) + cx * 0.05) * 0.04;

    ctx.save();
    ctx.translate(cx, cy);

    // Boss menacing aura or Metal sparkle aura
    const sp = window.MonstersData.MONSTERS[speciesId];
    if (isBoss) {
      const r = 30 + Math.sin(time * 5) * 4;
      const g = ctx.createRadialGradient(0, 6, 4, 0, 6, r);
      g.addColorStop(0, 'rgba(255, 64, 96, 0.55)');
      g.addColorStop(0.65, 'rgba(255, 190, 48, 0.28)');
      g.addColorStop(1, 'rgba(255, 45, 85, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 6, r, 0, Math.PI * 2); ctx.fill();
    } else if (sp && sp.isMetal) {
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 26);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
      g.addColorStop(1, 'rgba(140, 220, 255, 0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.fill();
    }

    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, isBoss ? 22 : 16, isBoss ? 24 : 15, isBoss ? 8 : 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Draw the crisp vector monster art!
    ctx.save();
    ctx.translate(0, -bounce);
    ctx.scale(facingLeft ? -squash : squash, 2 - squash);
    if (img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, -size / 2, -size / 2 - (isBoss ? 4 : 2), size, size);
    } else {
      // Fallback during initial ms before SVG decodes
      ctx.fillStyle = window.MonstersData.RANK_COLORS[rank] || '#5ceeff';
      ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Clean Pill Nameplate
    drawPillLabel(ctx, 0, isBoss ? -38 : -27, label, isBoss ? '#ffdf6b' : '#ffffff', isBoss ? 'rgba(90,14,32,0.92)' : 'rgba(10,18,36,0.82)');
    ctx.restore();
  }

  function drawPillLabel(ctx, x, y, text, color = '#fff', bg = 'rgba(10, 18, 36, 0.85)') {
    ctx.font = 'bold 11px "Yu Gothic UI", sans-serif';
    const w = Math.max(48, ctx.measureText(text).width + 14);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - 9, w, 17, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 230, 140, 0.55)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
  }

  // =========================================================================
  // 4. ILLUSTRATED TOWN BUILDINGS, SHRINES & TREASURE CHESTS
  // =========================================================================
  function drawFacility(ctx, f, TILE, time) {
    const x = f.x * TILE;
    const y = f.y * TILE;
    const w = f.w * TILE;
    const h = f.h * TILE;
    const cx = x + w / 2;
    const cy = y + h / 2;

    ctx.save();
    // Base courtyard stone pad
    ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
    ctx.beginPath(); ctx.roundRect(x + 4, y + 10, w - 4, h - 4, 12); ctx.fill();

    if (f.kind === 'heal') {
      // Sparkling Healing Crystal Fountain
      ctx.fillStyle = '#cfdbe8';
      ctx.strokeStyle = '#526880';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, w * 0.44, h * 0.38, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const wg = ctx.createRadialGradient(cx, cy + 2, 4, cx, cy + 2, w * 0.36);
      wg.addColorStop(0, '#aef9ff');
      wg.addColorStop(0.6, '#28b4f0');
      wg.addColorStop(1, '#1264a8');
      ctx.fillStyle = wg;
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, w * 0.35, h * 0.28, 0, 0, Math.PI * 2); ctx.fill();

      // Animated water ripple
      const r = 10 + ((time * 16) % 20);
      ctx.strokeStyle = `rgba(255, 255, 255, ${1 - (r - 10) / 22})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, r, r * 0.65, 0, 0, Math.PI * 2); ctx.stroke();

      // Central floating crystal
      const fy = cy - 10 + Math.sin(time * 4) * 3;
      ctx.fillStyle = '#7df9ff';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, fy - 14); ctx.lineTo(cx + 9, fy); ctx.lineTo(cx, fy + 10); ctx.lineTo(cx - 9, fy); ctx.closePath();
      ctx.fill(); ctx.stroke();

    } else if (f.kind === 'synthesis') {
      // Marble Synthesis Shrine with Floating Purple-Gold Star
      ctx.fillStyle = '#d8d4e8';
      ctx.strokeStyle = '#4c3b73';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x + 8, y + 26, w - 16, h - 32, 6); ctx.fill(); ctx.stroke();

      // Purple mystic dome roof
      const dg = ctx.createLinearGradient(x, y, x, y + 42);
      dg.addColorStop(0, '#b57dff');
      dg.addColorStop(1, '#5824a3');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(cx, y + 32, w * 0.42, Math.PI, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Golden archway door
      ctx.fillStyle = '#241047';
      ctx.beginPath(); ctx.roundRect(cx - 14, y + 48, 28, h - 54, [12, 12, 0, 0]); ctx.fill();
      ctx.strokeStyle = '#ffd94a'; ctx.lineWidth = 2; ctx.stroke();

      // Orbiting synthesis orbs
      const ox1 = cx + Math.cos(time * 3) * 20;
      const ox2 = cx - Math.cos(time * 3) * 20;
      ctx.fillStyle = '#ffe66b';
      ctx.beginPath(); ctx.arc(ox1, y + 18, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6ef2ff';
      ctx.beginPath(); ctx.arc(ox2, y + 18, 4.5, 0, Math.PI * 2); ctx.fill();

    } else if (f.kind === 'arena') {
      // Crimson-and-Gold Monster Colosseum Gate
      ctx.fillStyle = '#e0cfa9';
      ctx.strokeStyle = '#6e4e2a';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x + 6, y + 16, w - 12, h - 22, 8); ctx.fill(); ctx.stroke();

      // Battlements & crimson banner roof
      ctx.fillStyle = '#bf2844';
      ctx.fillRect(x + 4, y + 10, w - 8, 18);
      ctx.strokeRect(x + 4, y + 10, w - 8, 18);
      // Golden trophy crest
      ctx.fillStyle = '#ffd94a';
      ctx.beginPath(); ctx.arc(cx, y + 19, 8, 0, Math.PI * 2); ctx.fill();
      // Grand arched entrance
      ctx.fillStyle = '#291018';
      ctx.beginPath(); ctx.roundRect(cx - 16, y + 42, 32, h - 48, [16, 16, 0, 0]); ctx.fill();
      ctx.strokeStyle = '#ffd94a'; ctx.lineWidth = 2.2; ctx.stroke();

    } else if (f.kind === 'shop') {
      // Cozy Timber Item & Meat Shop with Striped Awning
      ctx.fillStyle = '#c48d52';
      ctx.strokeStyle = '#5c3614';
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.roundRect(x + 8, y + 26, w - 16, h - 32, 5); ctx.fill(); ctx.stroke();

      // Striped red & cream awning
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#d94136' : '#fff5e0';
        ctx.fillRect(x + 5 + i * ((w - 10) / 6), y + 12, (w - 10) / 6, 18);
      }
      ctx.strokeStyle = '#6b2218';
      ctx.strokeRect(x + 5, y + 12, w - 10, 18);
      // Door & warm glowing window
      ctx.fillStyle = '#6e3d1a';
      ctx.fillRect(cx - 18, y + 46, 18, h - 52);
      ctx.fillStyle = '#ffe994';
      ctx.fillRect(cx + 6, y + 44, 18, 16);
      ctx.strokeStyle = '#5c3614'; ctx.strokeRect(cx + 6, y + 44, 18, 16);

    } else if (f.kind === 'ranch') {
      // Warm Monster Ranch Barn + White Fence
      ctx.fillStyle = '#4ba84a';
      ctx.beginPath(); ctx.roundRect(x + 4, y + 4, w - 8, h - 8, 8); ctx.fill();
      // Red barn roof
      ctx.fillStyle = '#b8402e';
      ctx.strokeStyle = '#4d1912';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 36); ctx.lineTo(cx, y + 8); ctx.lineTo(x + w - 8, y + 36); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e8d7b5';
      ctx.fillRect(x + 14, y + 36, w - 28, h - 46);
      ctx.strokeRect(x + 14, y + 36, w - 28, h - 46);
      // Cute white paddock fence in front
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 8, y + h - 10); ctx.lineTo(x + w - 8, y + h - 10);
      ctx.stroke();
    }

    drawPillLabel(ctx, cx, y - 6, `${f.icon} ${f.label}`, '#ffe680', 'rgba(10, 18, 38, 0.92)');
    ctx.restore();
  }

  function drawTreasureChest(ctx, cx, cy, time) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath(); ctx.ellipse(0, 14, 16, 6, 0, 0, Math.PI * 2); ctx.fill();

    // Wooden chest body
    ctx.fillStyle = '#a85f22';
    ctx.strokeStyle = '#3d1f08';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-15, -6, 30, 20, 4); ctx.fill(); ctx.stroke();
    // Curved lid
    ctx.fillStyle = '#c9782e';
    ctx.beginPath(); ctx.roundRect(-16, -13, 32, 10, [6, 6, 2, 2]); ctx.fill(); ctx.stroke();
    // Gold straps & clasp
    ctx.fillStyle = '#ffd94a';
    ctx.fillRect(-11, -13, 4, 27);
    ctx.fillRect(7, -13, 4, 27);
    ctx.fillRect(-4, -5, 8, 8);
    ctx.strokeStyle = '#6e4a0a'; ctx.lineWidth = 1.2; ctx.strokeRect(-4, -5, 8, 8);

    // Twinkling star sparkle
    const sp = 0.5 + Math.sin(time * 6 + cx) * 0.5;
    if (sp > 0.3) {
      ctx.fillStyle = `rgba(255, 250, 190, ${sp})`;
      ctx.beginPath();
      ctx.moveTo(12, -18); ctx.lineTo(14, -14); ctx.lineTo(18, -12); ctx.lineTo(14, -10);
      ctx.lineTo(12, -6); ctx.lineTo(10, -10); ctx.lineTo(6, -12); ctx.lineTo(10, -14); ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // =========================================================================
  // 5. RICH BIOME TILE RENDERING & AMBIENT PARTICLES
  // =========================================================================
  function drawBiomeTile(ctx, ch, gx, gy, TILE, mapDef, time) {
    const px = gx * TILE;
    const py = gy * TILE;
    const pal = mapDef.palette;
    const h = hash(gx, gy);

    // Base ground
    if (ch === 'p') {
      // Textured stone/dirt path
      ctx.fillStyle = pal.path;
      ctx.fillRect(px, py, TILE, TILE);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath(); ctx.roundRect(px + 3, py + 3, TILE * 0.42, TILE * 0.38, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(px + TILE * 0.5, py + TILE * 0.48, TILE * 0.42, TILE * 0.4, 4); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(px, py + TILE - 2, TILE, 2);
    } else if (ch === 'w') {
      // Animated shimmering Water or Magma
      ctx.fillStyle = pal.water;
      ctx.fillRect(px, py, TILE, TILE);
      const isLava = mapDef.theme === 'volcano';
      const wave = Math.sin(time * 2.8 + gx * 0.9 + gy * 0.6) * 5;
      ctx.fillStyle = isLava ? 'rgba(255, 215, 70, 0.42)' : 'rgba(190, 240, 255, 0.34)';
      ctx.beginPath(); ctx.roundRect(px + 6 + wave, py + 12, 18, 4, 2); ctx.fill();
      ctx.beginPath(); ctx.roundRect(px + 18 - wave, py + 32, 16, 4, 2); ctx.fill();
    } else if (ch === 'b') {
      // Wooden timber bridge with planks & side rails
      ctx.fillStyle = pal.water;
      ctx.fillRect(px, py, TILE, TILE);
      ctx.fillStyle = '#9c6633';
      ctx.fillRect(px, py + 3, TILE, TILE - 6);
      ctx.strokeStyle = '#4d2b0f';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 4; i++) {
        ctx.strokeRect(px + i * (TILE / 4), py + 4, TILE / 4, TILE - 8);
      }
      ctx.fillStyle = '#c48a4f';
      ctx.fillRect(px, py + 2, TILE, 5);
      ctx.fillRect(px, py + TILE - 7, TILE, 5);
    } else {
      // Rich textured grass / volcanic ash / cosmic stone floor
      ctx.fillStyle = h > 0.5 ? pal.floor : pal.accent;
      ctx.fillRect(px, py, TILE, TILE);
      // Soft painterly patch
      ctx.fillStyle = h > 0.5 ? pal.accent : pal.floor;
      ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.ellipse(px + TILE * 0.5, py + TILE * 0.5, TILE * 0.42, TILE * 0.32, h * 3, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;

      // Wildflowers & grass tufts (Town/Plains) or Glowing runes (Sanctum)
      if ((mapDef.theme === 'town' || mapDef.theme === 'plains') && ch === '.') {
        if (h > 0.72) {
          ctx.fillStyle = '#2c7d33';
          ctx.fillRect(px + 10, py + 22, 3, 9);
          ctx.fillRect(px + 15, py + 24, 3, 7);
        }
        if (h > 0.84) {
          ctx.fillStyle = h > 0.92 ? '#fff299' : '#ffd1e3';
          ctx.beginPath(); ctx.arc(px + 32, py + 16, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffae2b';
          ctx.beginPath(); ctx.arc(px + 32, py + 16, 1.3, 0, Math.PI * 2); ctx.fill();
        }
      } else if (mapDef.theme === 'sanctum' && ch === '.' && h > 0.78) {
        const tw = 0.35 + Math.sin(time * 4 + gx * 2 + gy) * 0.35;
        ctx.fillStyle = `rgba(180, 230, 255, ${tw})`;
        ctx.beginPath(); ctx.arc(px + 25, py + 25, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Trees / Rocks / Pillars ('#')
    if (ch === '#') {
      const cx = px + TILE / 2;
      const cy = py + TILE / 2;
      if (mapDef.theme === 'town' || mapDef.theme === 'plains') {
        // Lush multi-layered JRPG tree!
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath(); ctx.ellipse(cx, cy + 16, 18, 7, 0, 0, Math.PI * 2); ctx.fill();
        // Trunk
        ctx.fillStyle = '#6b4222';
        ctx.fillRect(cx - 5, cy + 4, 10, 14);
        // Deep canopy
        ctx.fillStyle = '#1f5e29';
        ctx.beginPath(); ctx.arc(cx, cy - 1, 20, 0, Math.PI * 2); ctx.fill();
        // Mid leaves
        ctx.fillStyle = '#2d8237';
        ctx.beginPath(); ctx.arc(cx - 5, cy - 5, 13, 0, Math.PI * 2); ctx.arc(cx + 6, cy - 4, 12, 0, Math.PI * 2); ctx.fill();
        // Sunlit top highlight
        ctx.fillStyle = '#53b852';
        ctx.beginPath(); ctx.arc(cx - 4, cy - 9, 8.5, 0, Math.PI * 2); ctx.fill();
      } else if (mapDef.theme === 'lake') {
        // Mossy Ancient Ruins Stone & Crystal
        ctx.fillStyle = '#3b5d6e';
        ctx.strokeStyle = '#192e3b';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(px + 5, py + 6, TILE - 10, TILE - 10, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#6596ab';
        ctx.beginPath(); ctx.roundRect(px + 9, py + 9, TILE - 18, 12, 4); ctx.fill();
        if (h > 0.65) {
          ctx.fillStyle = '#5ceeff';
          ctx.beginPath(); ctx.moveTo(cx, py + 4); ctx.lineTo(cx + 6, py + 18); ctx.lineTo(cx - 6, py + 18); ctx.closePath(); ctx.fill();
        }
      } else if (mapDef.theme === 'volcano') {
        // Jagged Obsidian Rock with Glowing Magma Cracks
        ctx.fillStyle = '#2e161b';
        ctx.strokeStyle = '#14080a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, py + 3); ctx.lineTo(px + TILE - 4, py + TILE - 6); ctx.lineTo(px + 4, py + TILE - 6); ctx.closePath();
        ctx.fill(); ctx.stroke();
        if (h > 0.5) {
          ctx.strokeStyle = '#ff6b2b';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(cx, py + 12); ctx.lineTo(cx - 4, py + 28); ctx.lineTo(cx + 5, py + 38); ctx.stroke();
        }
      } else {
        // Starfall Sanctum Golden Star Pillar
        ctx.fillStyle = '#1b1640';
        ctx.strokeStyle = '#8b7ce8';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(px + 7, py + 5, TILE - 14, TILE - 8, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffe680';
        ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  function drawBiomeAtmosphere(ctx, W, H, theme, time) {
    ctx.save();
    for (let i = 0; i < 16; i++) {
      const seed = i * 73.1;
      if (theme === 'volcano') {
        // Rising glowing embers
        const x = ((seed * 19 + time * 18) % W);
        const y = H - ((seed * 37 + time * 42) % H);
        ctx.fillStyle = 'rgba(255, 160, 60, 0.65)';
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
      } else if (theme === 'sanctum') {
        // Twinkling cosmic starlight
        const x = (seed * 29) % W;
        const y = (seed * 43) % H;
        const a = 0.25 + Math.abs(Math.sin(time * 2.5 + i)) * 0.6;
        ctx.fillStyle = `rgba(170, 235, 255, ${a})`;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
      } else if (theme === 'lake') {
        // Floating aqua fireflies
        const x = (seed * 23 + Math.sin(time + i) * 28 + W) % W;
        const y = (seed * 31 + Math.cos(time * 0.8 + i) * 20 + H) % H;
        ctx.fillStyle = 'rgba(130, 250, 255, 0.55)';
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
      } else {
        // Drifting sunlit petals / pollen
        const x = ((seed * 17 + time * 20) % W);
        const y = ((seed * 27 + Math.sin(time + i) * 18) % H + H) % H;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 250, 200, 0.45)' : 'rgba(255, 210, 230, 0.45)';
        ctx.beginPath(); ctx.arc(x, y, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  window.WorldArt = {
    getMonsterImage,
    drawHeroChibi,
    drawNpcSprite,
    drawFieldMonster,
    drawFacility,
    drawTreasureChest,
    drawBiomeTile,
    drawBiomeAtmosphere,
    drawPillLabel
  };
})();
