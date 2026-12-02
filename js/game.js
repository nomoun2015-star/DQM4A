/* ==========================================================================
   game.js — Bianca & Flora's Monster Master Adventure Engine
   Overworld Exploration, 3v3 DQM Scout Battle, AI Tactics & Synthesis
   ========================================================================== */
(function () {
  'use strict';

  const SAVE_KEY = 'bianca_flora_monsters_save_v1';
  const TILE = 50;
  const COLS = 18;
  const ROWS = 13;

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const randInt = (lo, hi) => Math.floor(Math.random() * (hi - lo + 1)) + lo;

  let uidCounter = 1;
  function nextUid() { return `m_${Date.now().toString(36)}_${uidCounter++}`; }

  class MonstersGame {
    constructor() {
      this.mode = 'title'; // 'title' | 'world' | 'battle' | 'modal' | 'dialogue'
      this.selectedStartHero = 'bianca';
      this.state = null;

      // Overworld Runtime
      this.px = 8;
      this.py = 8;
      this.prevPx = 8;
      this.prevPy = 9;
      this.prev2Px = 8;
      this.prev2Py = 10;
      this.visPx = 8;
      this.visPy = 8;
      this.visPrevPx = 8;
      this.visPrevPy = 9;
      this.visPrev2Px = 8;
      this.visPrev2Py = 10;
      this.facing = 'down';
      this.followerFacing = 'up';
      this.follower2Facing = 'up';
      this.walkPhase = 0;
      this.walkTarget = null;
      this.moveTimer = 0;
      this.keys = {};
      this.padDir = null;
      this.wildEntities = [];
      this.toastTimer = 0;
      this.animTime = 0;
      this.dialogueCb = null;

      // Battle Runtime
      this.battle = null;
      this.battleSpeed = 1;
      this.tactic = 'manual';

      // Synthesis UI State
      this.synthA = null;
      this.synthB = null;

      this.cacheDOM();
      this.initTitleArt();
      if (window.BattleFX && document.getElementById('battle-fx-canvas')) {
        window.BattleFX.init(document.getElementById('battle-fx-canvas'));
      }
      this.bindUI();
      this.bindInputs();
      this.checkSave();
      this.loop();
    }

    cacheDOM() {
      const $ = id => document.getElementById(id);
      this.dom = {
        titleScreen: $('title-screen'),
        mainScreen: $('main-screen'),
        battleScreen: $('battle-screen'),
        btnContinue: $('btn-continue'),
        btnNewGame: $('btn-new-game'),
        areaName: $('area-name'),
        areaQuest: $('area-quest'),
        hudGold: $('hud-gold'),
        canvas: $('world-canvas'),
        ctx: $('world-canvas').getContext('2d'),
        fieldPrompt: $('field-prompt'),
        fieldPromptText: $('field-prompt-text'),
        worldToast: $('world-toast'),
        leaderCard: $('leader-card'),
        hudLeaderArt: $('hud-leader-art'),
        hudLeaderName: $('hud-leader-name'),
        hudLeaderPerk: $('hud-leader-perk'),
        hudPartyStrip: $('hud-party-strip'),
        btnMute: $('btn-mute'),
        // Battle
        battleTitle: $('battle-title'),
        battleTactic: $('battle-tactic'),
        btnBattleSpeed: $('btn-battle-speed'),
        battleEnemies: $('battle-enemies'),
        battleAllies: $('battle-allies'),
        battleLog: $('battle-log'),
        cmdActorBanner: $('cmd-actor-banner'),
        cmdRoot: $('cmd-root'),
        cmdSub: $('cmd-sub'),
        cmdSubList: $('cmd-sub-list'),
        cmdAttack: $('cmd-attack'),
        cmdSkill: $('cmd-skill'),
        cmdScout: $('cmd-scout'),
        cmdItem: $('cmd-item'),
        cmdHeroSkill: $('cmd-hero-skill'),
        cmdRun: $('cmd-run'),
        scoutOverlay: $('scout-overlay'),
        scoutTargetName: $('scout-target-name'),
        scoutMeterFill: $('scout-meter-fill'),
        scoutPctText: $('scout-pct-text'),
        // Modals
        dialogueModal: $('dialogue-modal'),
        dlgPortrait: $('dlg-portrait'),
        dlgSpeaker: $('dlg-speaker'),
        dlgText: $('dlg-text'),
        synthModal: $('synth-modal'),
        synthAView: $('synth-a-view'),
        synthBView: $('synth-b-view'),
        synthCandidates: $('synth-candidates'),
        synthRoster: $('synth-roster'),
        partyModal: $('party-modal'),
        pmLeaderName: $('pm-leader-name'),
        pmActive: $('pm-active'),
        pmBench: $('pm-bench'),
        shopModal: $('shop-modal'),
        shopGold: $('shop-gold'),
        shopList: $('shop-list'),
        arenaModal: $('arena-modal'),
        arenaList: $('arena-list'),
        zukanModal: $('zukan-modal'),
        zukanCount: $('zukan-count'),
        tabZukan: $('tab-zukan'),
        tabRecipes: $('tab-recipes'),
        zoomModal: $('zoom-modal'),
        zoomList: $('zoom-list'),
        victoryModal: $('victory-modal'),
        victoryParty: $('victory-party-showcase'),
        vTime: $('v-time'),
        vZukan: $('v-zukan'),
        vSynths: $('v-synths'),
        vArena: $('v-arena'),
        vShareMsg: $('v-share-msg')
      };
    }

    initTitleArt() {
      document.getElementById('title-art-bianca').innerHTML = window.ArtLib.getHeroSVG('bianca');
      document.getElementById('title-art-flora').innerHTML = window.ArtLib.getHeroSVG('flora');
      document.getElementById('title-art-debora').innerHTML = window.ArtLib.getHeroSVG('debora');
    }

    // =========================================================================
    // MONSTER INSTANCE FACTORY
    // =========================================================================
    makeMonster(speciesId, lv = 1, opts = {}) {
      const sp = window.MonstersData.MONSTERS[speciesId];
      const plus = opts.plus || 0;
      const bonus = opts.bonus || { hp: 0, mp: 0, atk: 0, def: 0, agi: 0, wis: 0 };
      const stats = window.MonstersData.calcStats(speciesId, lv, plus, bonus);
      const baseSkills = sp.learn.filter(l => l.lv <= lv).map(l => l.skill);
      const skills = [...new Set([...(opts.inheritedSkills || []), ...baseSkills])].slice(0, 6);
      return {
        uid: nextUid(),
        speciesId,
        name: opts.name || sp.name,
        lv,
        exp: 0,
        plus,
        bonus,
        hp: stats.maxHp,
        mp: stats.maxMp,
        maxHp: stats.maxHp,
        maxMp: stats.maxMp,
        atk: stats.atk,
        def: stats.def,
        agi: stats.agi,
        wis: stats.wis,
        skills
      };
    }

    recalcMonster(m, healFull = false) {
      const s = window.MonstersData.calcStats(m.speciesId, m.lv, m.plus, m.bonus);
      const hpDiff = s.maxHp - m.maxHp;
      const mpDiff = s.maxMp - m.maxMp;
      m.maxHp = s.maxHp;
      m.maxMp = s.maxMp;
      m.atk = s.atk;
      m.def = s.def;
      m.agi = s.agi;
      m.wis = s.wis;
      if (healFull) {
        m.hp = m.maxHp;
        m.mp = m.maxMp;
      } else {
        m.hp = clamp(m.hp + Math.max(0, hpDiff), 0, m.maxHp);
        m.mp = clamp(m.mp + Math.max(0, mpDiff), 0, m.maxMp);
      }
    }

    registerZukan(speciesId) {
      if (!this.state.zukan[speciesId]) {
        this.state.zukan[speciesId] = true;
      }
    }

    createFreshState(hero) {
      const m1 = this.makeMonster('slime', 3, { name: 'スラリン' });
      const m2 = this.makeMonster('baby_panther', 3, { name: 'ゲレゲレ' });
      return {
        leader: hero,
        gold: 180,
        mapId: 'town',
        x: 8,
        y: 8,
        party: [m1, m2],
        ranch: [],
        items: {
          yakuso: 5,
          jou_yakuso: 1,
          seisui: 2,
          sekaizu: 1,
          esa: 3,
          kunsei: 1,
          shimofuri: 0
        },
        flags: {},
        openedChests: {},
        visitedMaps: { town: true },
        zukan: { slime: true, baby_panther: true },
        arenaCleared: {},
        stats: { elapsedSec: 0, battles: 0, scouts: 0, synths: 0 }
      };
    }

    // =========================================================================
    // UI EVENT BINDINGS
    // =========================================================================
    bindUI() {
      const $ = id => document.getElementById(id);

      document.querySelectorAll('.hero-pick-card').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MonstersAudio.cursor();
          this.selectedStartHero = btn.dataset.hero;
          document.querySelectorAll('.hero-pick-card').forEach(b => b.classList.toggle('active', b === btn));
        });
      });

      this.dom.btnNewGame.addEventListener('click', () => {
        window.MonstersAudio.init();
        window.MonstersAudio.confirm();
        this.startNewGame();
      });

      this.dom.btnContinue.addEventListener('click', () => {
        window.MonstersAudio.init();
        window.MonstersAudio.confirm();
        this.loadSavedGame();
      });

      // Top bar buttons
      $('btn-zoom').addEventListener('click', () => this.openZoomModal());
      $('btn-party').addEventListener('click', () => this.openPartyModal());
      $('btn-zukan').addEventListener('click', () => this.openZukanModal());
      $('btn-save').addEventListener('click', () => {
        this.saveGame();
        window.MonstersAudio.confirm();
        this.showToast('💾 冒険の書に記録しました！');
      });
      this.dom.btnMute.addEventListener('click', () => {
        window.MonstersAudio.init();
        const next = !window.MonstersAudio.muted;
        window.MonstersAudio.setMuted(next);
        this.dom.btnMute.textContent = next ? '🔇' : '🔊';
      });
      this.dom.leaderCard.addEventListener('click', () => this.swapLeader());

      // Dialogue OK
      $('btn-dlg-ok').addEventListener('click', () => this.closeDialogue());

      // Generic modal closers
      document.querySelectorAll('.close-x').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MonstersAudio.cancel();
          this.closeModal(btn.dataset.close);
        });
      });

      // Party Modal extra buttons
      $('btn-pm-swap-leader').addEventListener('click', () => {
        this.swapLeader();
        this.renderPartyModal();
      });
      $('btn-pm-heal-all').addEventListener('click', () => this.quickHealWithHerb());

      // Zukan Tabs
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MonstersAudio.cursor();
          document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
          const isZ = btn.dataset.tab === 'zukan';
          this.dom.tabZukan.classList.toggle('hidden', !isZ);
          this.dom.tabRecipes.classList.toggle('hidden', isZ);
        });
      });

      // Battle Controls
      this.dom.battleTactic.addEventListener('change', e => {
        this.tactic = e.target.value;
        if (this.battle && this.battle.phase === 'input' && this.tactic !== 'manual') {
          this.autoFillRemainingCommands();
        }
      });
      this.dom.btnBattleSpeed.addEventListener('click', () => {
        this.battleSpeed = this.battleSpeed === 1 ? 2 : 1;
        this.dom.btnBattleSpeed.textContent = `⚡ ${this.battleSpeed}x`;
      });

      this.dom.cmdAttack.addEventListener('click', () => this.onCmdAttack());
      this.dom.cmdSkill.addEventListener('click', () => this.onCmdSkillMenu());
      this.dom.cmdScout.addEventListener('click', () => this.onCmdScout());
      this.dom.cmdItem.addEventListener('click', () => this.onCmdItemMenu());
      this.dom.cmdHeroSkill.addEventListener('click', () => this.onCmdHeroSkill());
      this.dom.cmdRun.addEventListener('click', () => this.onCmdRun());
      $('cmd-sub-back').addEventListener('click', () => this.showBattleRootCmds());

      // Victory
      $('btn-share-master').addEventListener('click', () => this.copyShareCard());
      $('btn-keep-playing').addEventListener('click', () => {
        this.closeModal('victory-modal');
        this.showToast('✨ 格闘場Sクラス杯や図鑑コンプリートを目指そう！');
      });

      // Mobile D-pad
      document.querySelectorAll('[data-dir]').forEach(b => {
        const d = b.dataset.dir;
        b.addEventListener('pointerdown', e => { e.preventDefault(); this.padDir = d; });
        const stop = () => { if (this.padDir === d) this.padDir = null; };
        b.addEventListener('pointerup', stop);
        b.addEventListener('pointercancel', stop);
        b.addEventListener('pointerleave', stop);
      });
      $('btn-pad-act').addEventListener('click', () => this.interactInWorld());

      // Canvas click-to-walk / interact
      this.dom.canvas.addEventListener('click', e => {
        if (this.mode !== 'world') return;
        window.MonstersAudio.init();
        const rect = this.dom.canvas.getBoundingClientRect();
        const tx = Math.floor(((e.clientX - rect.left) / rect.width) * COLS);
        const ty = Math.floor(((e.clientY - rect.top) / rect.height) * ROWS);
        if (tx === this.px && ty === this.py) {
          this.interactInWorld();
        } else {
          this.walkTarget = { x: clamp(tx, 0, COLS - 1), y: clamp(ty, 0, ROWS - 1) };
        }
      });
    }

    bindInputs() {
      window.addEventListener('keydown', e => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
          if (this.mode === 'world' || this.mode === 'dialogue') e.preventDefault();
        }
        this.keys[e.code] = true;

        if (this.mode === 'dialogue' && !e.repeat && (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE')) {
          this.closeDialogue();
          return;
        }
        if (this.mode === 'world' && !e.repeat) {
          if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyE') {
            this.interactInWorld();
          }
        }
      });
      window.addEventListener('keyup', e => { this.keys[e.code] = false; });
    }

    // =========================================================================
    // SAVE / LOAD / START
    // =========================================================================
    checkSave() {
      try {
        this.dom.btnContinue.classList.toggle('hidden', !localStorage.getItem(SAVE_KEY));
      } catch (_) {}
    }

    saveGame() {
      if (!this.state) return;
      this.state.x = this.px;
      this.state.y = this.py;
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
        this.checkSave();
      } catch (_) {}
    }

    startNewGame() {
      this.state = this.createFreshState(this.selectedStartHero);
      this.dom.titleScreen.classList.add('hidden');
      this.dom.mainScreen.classList.remove('hidden');
      this.mode = 'world';
      this.enterMap('town', 8, 8);
      this.saveGame();
      this.showDialogue(
        'bianca',
        'ビアンカ',
        'さぁフローラ、デボラさん！私たちのモンスターズ大冒険の始まりだよっ！\nまずは北の『緑の草原』へ出て、モンスターを「スカウト」して仲間にしよう！\n仲間がLv.5以上になったら、この町の『配合のほこら』で強いモンスターを生み出せるんだって！',
        () => {
          this.showDialogue(
            'flora',
            'フローラ',
            'ふふ、楽しみですわ♪\n疲れたら中央の『回復の泉』でいつでも全回復できますし、画面上の「ルーラ」でいつでも町へ戻れますよ。',
            () => {
              this.showDialogue(
                'debora',
                'デボラ',
                'まったく、あんたたちだけに任せておけないわね！\n私をリーダーにすれば「会心率UP」に「お金ザクザク1.5倍」よ。左下の顔をクリックして、いつでも私に交代しなさいよねっ！'
              );
            }
          );
        }
      );
    }

    loadSavedGame() {
      try {
        const raw = JSON.parse(localStorage.getItem(SAVE_KEY));
        if (!raw) return this.startNewGame();
        this.state = raw;
        // Ensure existing monsters learn any newly added signature skills for their level!
        [...(this.state.party || []), ...(this.state.ranch || [])].forEach(m => {
          const sp = window.MonstersData.MONSTERS[m.speciesId];
          if (!sp) return;
          sp.learn.forEach(l => {
            if (l.lv <= m.lv && !m.skills.includes(l.skill) && m.skills.length < 6) {
              m.skills.unshift(l.skill);
            }
          });
        });
        this.dom.titleScreen.classList.add('hidden');
        this.dom.mainScreen.classList.remove('hidden');
        this.mode = 'world';
        this.enterMap(this.state.mapId || 'town', this.state.x || 8, this.state.y || 8);
      } catch (_) {
        this.startNewGame();
      }
    }

    swapLeader() {
      const order = ['bianca', 'flora', 'debora'];
      const curIdx = order.indexOf(this.state.leader);
      this.state.leader = order[(curIdx + 1) % order.length];
      window.MonstersAudio.confirm();
      this.updateHUD();
      const labels = {
        bianca: 'ビアンカ（攻撃＆スカウト率+12%！）',
        flora: 'フローラ（呪文+15%＆毎ターンMP回復！）',
        debora: 'デボラ（会心+18%＆獲得ゴールド1.5倍！）'
      };
      this.showToast(`✨ リーダーを ${labels[this.state.leader]} に交代した！`);
      this.saveGame();
    }

    // =========================================================================
    // OVERWORLD MAP MANAGEMENT & MOVEMENT
    // =========================================================================
    enterMap(mapId, sx, sy) {
      const m = window.MonstersData.MAPS[mapId];
      if (!m) return;
      this.state.mapId = mapId;
      this.state.visitedMaps[mapId] = true;
      this.px = sx;
      this.py = sy;
      this.prevPx = sx;
      this.prevPy = clamp(sy + 1, 0, ROWS - 1);
      this.prev2Px = sx;
      this.prev2Py = clamp(sy + 2, 0, ROWS - 1);
      this.visPx = this.px;
      this.visPy = this.py;
      this.visPrevPx = this.prevPx;
      this.visPrevPy = this.prevPy;
      this.visPrev2Px = this.prev2Px;
      this.visPrev2Py = this.prev2Py;
      this.walkTarget = null;

      this.spawnWildFieldMonsters(m);
      window.MonstersAudio.playBGM(m.bgm);
      this.updateHUD();
      this.saveGame();
    }

    spawnWildFieldMonsters(mapDef) {
      this.wildEntities = [];
      if (!mapDef.wildPool || mapDef.wildPool.length === 0) return;

      const totalW = mapDef.wildPool.reduce((s, p) => s + p.w, 0);
      const pickPool = () => {
        let r = Math.random() * totalW;
        for (const p of mapDef.wildPool) {
          r -= p.w;
          if (r <= 0) return p;
        }
        return mapDef.wildPool[0];
      };

      let tries = 0;
      while (this.wildEntities.length < 5 && tries < 120) {
        tries++;
        const x = randInt(1, COLS - 2);
        const y = randInt(1, ROWS - 2);
        const ch = mapDef.grid[y][x];
        if (ch !== '.' && ch !== 'p') continue;
        if (Math.abs(x - this.px) + Math.abs(y - this.py) < 4) continue;
        if (mapDef.boss && Math.abs(x - mapDef.boss.x) + Math.abs(y - mapDef.boss.y) < 3) continue;
        if (this.wildEntities.some(w => w.x === x && w.y === y)) continue;

        const pick = pickPool();
        this.wildEntities.push({
          x, y,
          visX: x,
          visY: y,
          facingLeft: Math.random() < 0.5,
          speciesId: pick.id,
          lv: randInt(pick.lvMin, pick.lvMax),
          moveCd: 1.0 + Math.random() * 1.5
        });
      }
    }

    isWalkable(mapDef, x, y) {
      if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return false;
      const ch = mapDef.grid[y][x];
      if (ch === '#' || ch === 'w') return false;
      return true;
    }

    tryStep(dx, dy) {
      const mapDef = window.MonstersData.MAPS[this.state.mapId];
      const nx = this.px + dx;
      const ny = this.py + dy;
      if (dx < 0) this.facing = 'left';
      else if (dx > 0) this.facing = 'right';
      else if (dy < 0) this.facing = 'up';
      else if (dy > 0) this.facing = 'down';

      // Check portals
      const portal = (mapDef.portals || []).find(p => p.x === nx && p.y === ny);
      if (portal) {
        if (portal.reqFlag && !this.state.flags[portal.reqFlag]) {
          this.walkTarget = null;
          this.showToast('🔒 先にこのエリアのボスを倒して道を開こう！');
          return;
        }
        window.MonstersAudio.cursor();
        this.enterMap(portal.to, portal.tx, portal.ty);
        return;
      }

      // Check boss encounter on contact
      if (mapDef.boss && !this.state.flags[mapDef.boss.flag] && nx === mapDef.boss.x && ny === mapDef.boss.y) {
        this.walkTarget = null;
        this.triggerAreaBoss(mapDef.boss);
        return;
      }

      // Check NPC bump -> talk
      const npc = (mapDef.npcs || []).find(n => n.x === nx && n.y === ny);
      if (npc) {
        this.walkTarget = null;
        this.showDialogue('bianca', npc.name, npc.text);
        return;
      }

      // Check Chest bump -> open
      const chest = (mapDef.chests || []).find(c => !this.state.openedChests[c.id] && c.x === nx && c.y === ny);
      if (chest) {
        this.walkTarget = null;
        this.openChest(chest);
        return;
      }

      // Check Facilities on bump/step
      const fac = (mapDef.facilities || []).find(f => nx >= f.x && nx < f.x + f.w && ny >= f.y && ny < f.y + f.h);
      if (fac) {
        this.walkTarget = null;
        this.openFacility(fac);
        return;
      }

      if (!this.isWalkable(mapDef, nx, ny)) {
        this.walkTarget = null;
        return;
      }

      const f2dx = this.prevPx - this.prev2Px;
      const f2dy = this.prevPy - this.prev2Py;
      if (Math.abs(f2dx) + Math.abs(f2dy) > 0) {
        if (f2dx < 0) this.follower2Facing = 'left';
        else if (f2dx > 0) this.follower2Facing = 'right';
        else if (f2dy < 0) this.follower2Facing = 'up';
        else this.follower2Facing = 'down';
      }
      const fdx = this.px - this.prevPx;
      const fdy = this.py - this.prevPy;
      if (Math.abs(fdx) + Math.abs(fdy) > 0) {
        if (fdx < 0) this.followerFacing = 'left';
        else if (fdx > 0) this.followerFacing = 'right';
        else if (fdy < 0) this.followerFacing = 'up';
        else this.followerFacing = 'down';
      }
      this.prev2Px = this.prevPx;
      this.prev2Py = this.prevPy;
      this.prevPx = this.px;
      this.prevPy = this.py;
      this.px = nx;
      this.py = ny;

      // Check roaming wild monster collision
      const wildIdx = this.wildEntities.findIndex(w => w.x === this.px && w.y === this.py);
      if (wildIdx >= 0) {
        const w = this.wildEntities[wildIdx];
        this.wildEntities.splice(wildIdx, 1);
        this.walkTarget = null;
        this.startWildBattle(w);
      }
    }

    interactInWorld() {
      const mapDef = window.MonstersData.MAPS[this.state.mapId];
      const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0], [0, 0]];
      for (const [dx, dy] of dirs) {
        const tx = this.px + dx;
        const ty = this.py + dy;
        const fac = (mapDef.facilities || []).find(f => tx >= f.x && tx < f.x + f.w && ty >= f.y && ty < f.y + f.h);
        if (fac) { this.openFacility(fac); return; }
        const npc = (mapDef.npcs || []).find(n => n.x === tx && n.y === ty);
        if (npc) { this.showDialogue('bianca', npc.name, npc.text); return; }
        const chest = (mapDef.chests || []).find(c => !this.state.openedChests[c.id] && c.x === tx && c.y === ty);
        if (chest) { this.openChest(chest); return; }
        if (mapDef.boss && !this.state.flags[mapDef.boss.flag] && tx === mapDef.boss.x && ty === mapDef.boss.y) {
          this.triggerAreaBoss(mapDef.boss);
          return;
        }
      }
    }

    openChest(c) {
      this.state.openedChests[c.id] = true;
      this.state.gold += c.gold || 0;
      if (c.item) {
        this.state.items[c.item] = (this.state.items[c.item] || 0) + (c.qty || 1);
      }
      window.MonstersAudio.victory();
      const itemName = c.item ? `${window.MonstersData.ITEMS[c.item].name}×${c.qty}` : '';
      this.showToast(`🎁 宝箱を開けた！ ${itemName} ${c.gold ? `+ ${c.gold}G` : ''}`);
      this.updateHUD();
      this.saveGame();
    }

    openFacility(fac) {
      window.MonstersAudio.confirm();
      if (fac.kind === 'heal') {
        this.healAllMonsters();
        window.MonstersAudio.heal();
        this.showToast('💧 回復の泉の力で仲間全員のHP・MPが全回復した！');
        this.updateHUD();
        this.saveGame();
      } else if (fac.kind === 'synthesis') {
        this.openSynthModal();
      } else if (fac.kind === 'shop') {
        this.openShopModal();
      } else if (fac.kind === 'arena') {
        this.openArenaModal();
      } else if (fac.kind === 'ranch') {
        this.openPartyModal();
      }
    }

    healAllMonsters() {
      [...this.state.party, ...this.state.ranch].forEach(m => {
        m.hp = m.maxHp;
        m.mp = m.maxMp;
      });
    }

    triggerAreaBoss(boss) {
      this.showDialogue('bianca', 'ビアンカ', boss.introBianca, () => {
        const enemies = boss.enemies.map(e => this.makeMonster(e.id, e.lv));
        this.startBattle({
          kind: 'boss',
          title: `🔥 BOSS：${boss.name}`,
          enemies,
          bossDef: boss,
          canScout: false,
          canRun: true
        });
      });
    }

    startWildBattle(wild) {
      const mapDef = window.MonstersData.MAPS[this.state.mapId];
      const count = Math.random() < 0.45 ? 1 : (Math.random() < 0.7 ? 2 : 3);
      const enemies = [this.makeMonster(wild.speciesId, wild.lv)];
      for (let i = 1; i < count; i++) {
        const p = mapDef.wildPool[randInt(0, mapDef.wildPool.length - 1)];
        enemies.push(this.makeMonster(p.id, randInt(p.lvMin, p.lvMax)));
      }
      this.startBattle({
        kind: 'wild',
        title: `野生の${enemies[0].name}たちが現れた！`,
        enemies,
        canScout: true,
        canRun: true
      });
    }

    // =========================================================================
    // 3v3 DQM BATTLE SYSTEM (SCOUT + AI TACTICS + PARTNER SKILLS)
    // =========================================================================
    startBattle(cfg) {
      this.mode = 'battle';
      this.state.stats.battles++;
      const mapDef = window.MonstersData.MAPS[this.state.mapId];
      this.dom.battleScreen.className = `battle-screen theme-${mapDef.theme || 'plains'}`;
      this.dom.battleScreen.classList.remove('hidden');
      this.dom.battleTitle.textContent = cfg.title;
      this.dom.battleLog.innerHTML = '';
      this.dom.scoutOverlay.classList.add('hidden');

      cfg.enemies.forEach(e => this.registerZukan(e.speciesId));

      this.battle = {
        kind: cfg.kind,
        bossDef: cfg.bossDef || null,
        arenaCup: cfg.arenaCup || null,
        canScout: cfg.canScout,
        canRun: cfg.canRun,
        enemies: cfg.enemies.map(e => Object.assign({}, e, { atkBuff: 1, defBuff: 1, meatBonus: 0 })),
        allies: this.state.party.map(m => Object.assign(m, { atkBuff: 1, defBuff: 1 })),
        selectedEnemy: 0,
        phase: 'input', // 'input' | 'executing' | 'ended'
        turn: 1,
        heroSkillCd: 0,
        tensionBonus: 0,
        actorIndex: 0,
        queuedActions: []
      };

      window.MonstersAudio.playBGM(cfg.kind === 'wild' ? 'battle' : 'boss');
      this.logBattle(cfg.title, 'accent');
      this.beginInputPhase();
    }

    logBattle(text, cls = '') {
      const div = document.createElement('div');
      div.className = `log-line ${cls}`;
      div.textContent = text;
      this.dom.battleLog.appendChild(div);
      this.dom.battleLog.scrollTop = this.dom.battleLog.scrollHeight;
    }

    renderBattleFighters() {
      const b = this.battle;
      if (!b) return;
      const rankCol = r => window.MonstersData.RANK_COLORS[r] || '#ccc';

      // Ensure selectedEnemy points to alive enemy
      if (!b.enemies[b.selectedEnemy] || b.enemies[b.selectedEnemy].hp <= 0) {
        const idx = b.enemies.findIndex(e => e.hp > 0);
        if (idx >= 0) b.selectedEnemy = idx;
      }

      this.dom.battleEnemies.innerHTML = b.enemies.map((e, i) => {
        const sp = window.MonstersData.MONSTERS[e.speciesId];
        const hpPct = Math.round((e.hp / e.maxHp) * 100);
        const buffs = [
          e.defBuff < 1 ? '守備↓' : '',
          e.meatBonus > 0 ? `🍖+${e.meatBonus}%` : ''
        ].filter(Boolean).join(' ');
        return `<div class="fighter-card enemy ${e.hp <= 0 ? 'dead' : ''} ${i === b.selectedEnemy ? 'selected' : ''}" data-eidx="${i}" id="f-enemy-${i}">
          <div class="fighter-art">${window.ArtLib.getMonsterSVG(e.speciesId)}</div>
          <div class="fighter-name">
            <span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span>
            <span>${e.name}</span>
          </div>
          <div class="fighter-lv">Lv.${e.lv}</div>
          <div class="bar-wrap"><div class="bar-track"><div class="bar-fill hp ${hpPct < 30 ? 'low' : ''}" style="width:${hpPct}%"></div></div></div>
          <div class="fighter-buffs">${buffs}</div>
        </div>`;
      }).join('');

      this.dom.battleEnemies.querySelectorAll('[data-eidx]').forEach(el => {
        el.addEventListener('click', () => {
          const i = Number(el.dataset.eidx);
          if (b.enemies[i] && b.enemies[i].hp > 0) {
            b.selectedEnemy = i;
            window.MonstersAudio.cursor();
            this.renderBattleFighters();
          }
        });
      });

      const activeAllyIdx = b.phase === 'input' ? b.actorIndex : -1;
      this.dom.battleAllies.innerHTML = b.allies.map((a, i) => {
        const sp = window.MonstersData.MONSTERS[a.speciesId];
        const hpPct = Math.round((a.hp / a.maxHp) * 100);
        const mpPct = Math.round((a.mp / Math.max(1, a.maxMp)) * 100);
        const buffs = [a.atkBuff > 1 ? '攻↑' : '', a.defBuff > 1 ? '守↑' : ''].filter(Boolean).join(' ');
        return `<div class="fighter-card ${a.hp <= 0 ? 'dead' : ''} ${i === activeAllyIdx ? 'active-turn' : ''}" id="f-ally-${i}">
          <div class="fighter-art">${window.ArtLib.getMonsterSVG(a.speciesId)}</div>
          <div class="fighter-name">
            <span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span>
            <span>${a.name}${a.plus ? `+${a.plus}` : ''}</span>
          </div>
          <div class="fighter-lv">Lv.${a.lv}</div>
          <div class="bar-wrap"><span>HP</span><div class="bar-track"><div class="bar-fill hp ${hpPct < 30 ? 'low' : ''}" style="width:${hpPct}%"></div></div><span>${a.hp}</span></div>
          <div class="bar-wrap"><span>MP</span><div class="bar-track"><div class="bar-fill mp" style="width:${mpPct}%"></div></div><span>${a.mp}</span></div>
          <div class="fighter-buffs">${buffs}</div>
        </div>`;
      }).join('');
    }

    popDamage(domId, text, cls = '') {
      const el = document.getElementById(domId);
      if (!el) return;
      if (!cls.includes('heal')) {
        el.classList.remove('shake');
        void el.offsetWidth;
        el.classList.add('shake');
      }
      const pop = document.createElement('div');
      pop.className = `dmg-pop ${cls}`;
      pop.textContent = text;
      el.appendChild(pop);
      setTimeout(() => pop.remove(), 860);
    }

    animateFighter(domId, animClass) {
      const el = document.getElementById(domId);
      if (!el) return;
      el.classList.remove('lunge-up', 'lunge-down', 'hop-slam', 'cast-glow');
      void el.offsetWidth;
      el.classList.add(animClass);
      setTimeout(() => el.classList.remove(animClass), 460);
    }

    shakeArena() {
      const el = document.getElementById('battle-arena');
      if (!el) return;
      el.classList.remove('arena-shake');
      void el.offsetWidth;
      el.classList.add('arena-shake');
      setTimeout(() => el.classList.remove('arena-shake'), 380);
    }

    playActionSFX(fxType, isCrit = false) {
      if (isCrit) { window.MonstersAudio.crit(); return; }
      const A = window.MonstersAudio;
      if (fxType === 'claw' || fxType === 'dive') A.claw();
      else if (fxType === 'bite') A.bite();
      else if (fxType === 'slash' || fxType === 'holy') A.slash();
      else if (fxType === 'smash') A.smash();
      else if (fxType === 'slam') A.slam();
      else if (fxType === 'heal') A.heal();
      else if (fxType === 'buff') A.buff();
      else if (['fire', 'ice', 'wind', 'bolt', 'breath_fire', 'breath_ice', 'dark', 'debuff'].includes(fxType)) A.spell();
      else A.hit();
    }

    beginInputPhase() {
      const b = this.battle;
      if (!b || b.phase === 'ended') return;
      b.phase = 'input';
      b.queuedActions = [];
      b.tensionBonus = 0;

      // Flora leader passive: gentle MP regen every turn!
      if (this.state.leader === 'flora' && b.turn > 1) {
        b.allies.forEach(a => {
          if (a.hp > 0) a.mp = Math.min(a.maxMp, a.mp + 2);
        });
      }

      b.actorIndex = b.allies.findIndex(a => a.hp > 0);
      this.renderBattleFighters();

      if (this.tactic !== 'manual') {
        this.autoFillRemainingCommands();
      } else {
        this.showBattleRootCmds();
      }
    }

    showBattleRootCmds() {
      const b = this.battle;
      const actor = b.allies[b.actorIndex];
      if (!actor) return;
      this.dom.cmdSub.classList.add('hidden');
      this.dom.cmdRoot.classList.remove('hidden');
      this.dom.cmdActorBanner.textContent = `▶ ${actor.name} の行動を選ぼう（クリックでターゲット変更）`;
      this.dom.cmdScout.disabled = !b.canScout;
      this.dom.cmdRun.disabled = !b.canRun;
      const hName = this.state.leader === 'bianca'
        ? '🔥 ビアンカ応援'
        : (this.state.leader === 'debora' ? '👑 デボラ命令' : '💖 フローラ祝福');
      this.dom.cmdHeroSkill.textContent = b.heroSkillCd > 0 ? `${hName} (${b.heroSkillCd})` : hName;
      this.dom.cmdHeroSkill.disabled = b.heroSkillCd > 0;
      this.renderBattleFighters();
    }

    queueAllyAction(action) {
      const b = this.battle;
      b.queuedActions.push(Object.assign({ actorIndex: b.actorIndex }, action));
      // Find next living ally
      let next = b.actorIndex + 1;
      while (next < b.allies.length && b.allies[next].hp <= 0) next++;
      if (next < b.allies.length) {
        b.actorIndex = next;
        this.showBattleRootCmds();
      } else {
        this.executeBattleRound();
      }
    }

    chooseAIAction(ally) {
      const b = this.battle;
      const aliveEnemies = b.enemies.filter(e => e.hp > 0);
      const lowAlly = b.allies.find(a => a.hp > 0 && a.hp / a.maxHp < 0.55);
      const deadAlly = b.allies.find(a => a.hp <= 0);
      const skills = ally.skills.map(id => window.MonstersData.SKILLS[id]).filter(s => s && ally.mp >= s.mp);

      // Heal / Revive logic
      if (this.tactic === 'heal' || this.tactic === 'balanced') {
        if (deadAlly) {
          const rev = skills.find(s => s.type === 'revive');
          if (rev) return { type: 'skill', skillId: rev.id };
        }
        if (lowAlly) {
          const heal = skills.find(s => s.type === 'heal' && s.target === 'allies') || skills.find(s => s.type === 'heal');
          if (heal) return { type: 'skill', skillId: heal.id };
        }
      }
      // Offensive skill
      const offSkills = skills.filter(s => ['magic', 'phys', 'breath', 'crit'].includes(s.type));
      if (offSkills.length > 0 && (this.tactic === 'attack' || Math.random() < 0.65)) {
        const best = offSkills.sort((x, y) => (y.power || y.mult * 50) - (x.power || x.mult * 50))[0];
        return { type: 'skill', skillId: best.id, targetEnemy: b.enemies.indexOf(aliveEnemies[0]) };
      }
      return { type: 'attack', targetEnemy: b.enemies.indexOf(aliveEnemies[0]) };
    }

    autoFillRemainingCommands() {
      const b = this.battle;
      for (let i = b.actorIndex; i < b.allies.length; i++) {
        if (b.allies[i].hp > 0) {
          b.queuedActions.push(Object.assign({ actorIndex: i }, this.chooseAIAction(b.allies[i])));
        }
      }
      this.executeBattleRound();
    }

    onCmdAttack() {
      window.MonstersAudio.cursor();
      this.queueAllyAction({ type: 'attack', targetEnemy: this.battle.selectedEnemy });
    }

    onCmdSkillMenu() {
      window.MonstersAudio.cursor();
      const actor = this.battle.allies[this.battle.actorIndex];
      this.dom.cmdRoot.classList.add('hidden');
      this.dom.cmdSub.classList.remove('hidden');
      this.dom.cmdSubList.innerHTML = actor.skills.map(sid => {
        const s = window.MonstersData.SKILLS[sid];
        const cant = actor.mp < s.mp;
        return `<button class="sub-opt-btn" data-sid="${sid}" ${cant ? 'disabled' : ''}>
          ${s.name} (MP:${s.mp})
          <span class="sub-opt-desc">${s.desc}</span>
        </button>`;
      }).join('');
      this.dom.cmdSubList.querySelectorAll('[data-sid]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MonstersAudio.confirm();
          this.queueAllyAction({ type: 'skill', skillId: btn.dataset.sid, targetEnemy: this.battle.selectedEnemy });
        });
      });
    }

    onCmdItemMenu() {
      window.MonstersAudio.cursor();
      this.dom.cmdRoot.classList.add('hidden');
      this.dom.cmdSub.classList.remove('hidden');
      const owned = Object.values(window.MonstersData.ITEMS).filter(it => (this.state.items[it.id] || 0) > 0);
      if (owned.length === 0) {
        this.dom.cmdSubList.innerHTML = '<div class="empty-note">使える道具や肉がありません。町の道具屋で買おう！</div>';
        return;
      }
      this.dom.cmdSubList.innerHTML = owned.map(it => {
        const disabled = it.kind === 'meat' && !this.battle.canScout;
        return `<button class="sub-opt-btn" data-iid="${it.id}" ${disabled ? 'disabled' : ''}>
          ${it.name} (残り${this.state.items[it.id]})
          <span class="sub-opt-desc">${it.desc}</span>
        </button>`;
      }).join('');
      this.dom.cmdSubList.querySelectorAll('[data-iid]').forEach(btn => {
        btn.addEventListener('click', () => {
          window.MonstersAudio.confirm();
          this.queueAllyAction({ type: 'item', itemId: btn.dataset.iid, targetEnemy: this.battle.selectedEnemy });
        });
      });
    }

    onCmdHeroSkill() {
      const b = this.battle;
      if (b.heroSkillCd > 0) return;
      b.heroSkillCd = 3;
      const aliveIds = b.allies.map((a, i) => a.hp > 0 ? `f-ally-${i}` : null).filter(Boolean);
      if (this.state.leader === 'bianca') {
        window.MonstersAudio.buff();
        if (window.BattleFX) window.BattleFX.play('buff', aliveIds[0] || 'f-ally-0', aliveIds);
        b.tensionBonus = 14;
        b.allies.forEach((a, i) => {
          if (a.hp > 0) {
            this.animateFighter(`f-ally-${i}`, 'cast-glow');
            a.atkBuff = Math.min(1.8, a.atkBuff + 0.35);
            this.popDamage(`f-ally-${i}`, '攻撃UP!', 'heal');
          }
        });
        this.logBattle('🔥 ビアンカの「全力応援」！味方全員の攻撃力＆スカウト気迫が大幅UP！', 'accent');
      } else if (this.state.leader === 'debora') {
        window.MonstersAudio.buff();
        const eIds = b.enemies.map((e, i) => e.hp > 0 ? `f-enemy-${i}` : null).filter(Boolean);
        if (window.BattleFX) {
          window.BattleFX.play('buff', aliveIds[0] || 'f-ally-0', aliveIds);
          window.BattleFX.play('debuff', aliveIds[0] || 'f-ally-0', eIds);
        }
        b.allies.forEach((a, i) => {
          if (a.hp > 0) {
            this.animateFighter(`f-ally-${i}`, 'cast-glow');
            a.atkBuff = Math.min(2.0, a.atkBuff + 0.42);
            this.popDamage(`f-ally-${i}`, '会心気迫!', 'crit');
          }
        });
        b.enemies.forEach((e, i) => {
          if (e.hp > 0) {
            e.defBuff = Math.max(0.5, e.defBuff - 0.25);
            this.popDamage(`f-enemy-${i}`, '守備↓');
          }
        });
        this.logBattle('👑 デボラの「女王の命令」！「さあ、さっさと片付けなさい！」味方攻撃大幅UP＆敵全体守備ダウン！', 'accent');
      } else {
        window.MonstersAudio.heal();
        if (window.BattleFX) window.BattleFX.play('heal', aliveIds[0] || 'f-ally-0', aliveIds);
        b.allies.forEach((a, i) => {
          if (a.hp > 0) {
            this.animateFighter(`f-ally-${i}`, 'cast-glow');
            const h = Math.round(a.maxHp * 0.38);
            const m = Math.round(a.maxMp * 0.25);
            a.hp = Math.min(a.maxHp, a.hp + h);
            a.mp = Math.min(a.maxMp, a.mp + m);
            a.defBuff = Math.min(1.8, a.defBuff + 0.3);
            this.popDamage(`f-ally-${i}`, `+${h}`, 'heal');
          }
        });
        this.logBattle('💖 フローラの「聖なる祝福」！味方全員のHP・MPが回復し守備力UP！', 'heal');
      }
      this.showBattleRootCmds();
    }

    async onCmdScout() {
      const b = this.battle;
      if (!b.canScout || b.phase !== 'input') return;
      const target = b.enemies[b.selectedEnemy];
      if (!target || target.hp <= 0) return;

      b.phase = 'executing';
      this.dom.cmdRoot.classList.add('hidden');
      this.dom.cmdSub.classList.add('hidden');
      window.MonstersAudio.scoutCharge();

      // All living allies lunge forward with golden Scout energy beams!
      b.allies.forEach((a, i) => {
        if (a.hp > 0) {
          this.animateFighter(`f-ally-${i}`, 'lunge-up');
          if (window.BattleFX) window.BattleFX.play('scout', `f-ally-${i}`, `f-enemy-${b.selectedEnemy}`);
        }
      });
      await sleep(340 / this.battleSpeed);

      // Calculate Scout % (transparent, exciting, fair!)
      const sp = window.MonstersData.MONSTERS[target.speciesId];
      const livingAllies = b.allies.filter(a => a.hp > 0);
      const teamPower = livingAllies.reduce((sum, a) => sum + a.atk * a.atkBuff, 0);
      const hpFactor = (1 - target.hp / target.maxHp) * 28; // Lower enemy HP = up to +28%!
      const powerFactor = clamp((teamPower / Math.max(18, target.def * 2.2)) * 24, 8, 52);
      const leaderBonus = this.state.leader === 'bianca' ? 12 : 0;
      const chance = clamp(
        Math.round(32 + powerFactor + hpFactor + target.meatBonus + leaderBonus + b.tensionBonus - sp.catchDiff),
        8,
        96
      );

      this.dom.scoutOverlay.classList.remove('hidden');
      this.dom.scoutTargetName.textContent = `${target.name} にパーティ全員で猛アピール！`;
      this.dom.scoutMeterFill.style.width = '0%';
      this.dom.scoutPctText.textContent = '0%';

      // Animate gauge rising smoothly
      const steps = 12;
      for (let s = 1; s <= steps; s++) {
        const cur = Math.round((chance * s) / steps);
        this.dom.scoutMeterFill.style.width = `${cur}%`;
        this.dom.scoutPctText.textContent = `${cur}%`;
        await sleep(75 / this.battleSpeed);
      }
      await sleep(360 / this.battleSpeed);

      const roll = Math.random() * 100;
      this.dom.scoutOverlay.classList.add('hidden');

      if (roll <= chance) {
        window.MonstersAudio.scoutSuccess();
        this.state.stats.scouts++;
        const recruited = this.makeMonster(target.speciesId, target.lv);
        this.registerZukan(target.speciesId);

        let destText = '';
        if (this.state.party.length < 3) {
          this.state.party.push(recruited);
          destText = '戦闘パーティに加わった！';
        } else {
          this.state.ranch.push(recruited);
          destText = '牧場（控え）へ送られた！';
        }
        this.logBattle(`✨ スカウト大成功！${target.name}(Lv.${target.lv})が仲間になりたそうにこちらを見ている！${destText}`, 'accent');
        await sleep(1100 / this.battleSpeed);
        await this.finishBattleVictory(true);
      } else {
        window.MonstersAudio.scoutFail();
        this.logBattle(`💦 ${target.name}は警戒している…スカウト失敗！(${chance}%)`, 'warn');
        // Enemies get their turn!
        b.queuedActions = [];
        await this.executeEnemyTurnsOnly();
      }
    }

    async onCmdRun() {
      const b = this.battle;
      if (!b.canRun) return;
      window.MonstersAudio.cancel();
      this.logBattle('ビアンカたちは素早く逃げ出した！');
      await sleep(500 / this.battleSpeed);
      this.endBattleToWorld();
    }

    async executeBattleRound() {
      const b = this.battle;
      b.phase = 'executing';
      this.dom.cmdRoot.classList.add('hidden');
      this.dom.cmdSub.classList.add('hidden');

      // Build speed-ordered turn queue (allies + enemies)
      const turns = [];
      for (const act of b.queuedActions) {
        const ally = b.allies[act.actorIndex];
        if (ally && ally.hp > 0) turns.push({ side: 'ally', idx: act.actorIndex, unit: ally, act, spd: ally.agi + Math.random() * 6 });
      }
      b.enemies.forEach((e, i) => {
        if (e.hp > 0) turns.push({ side: 'enemy', idx: i, unit: e, spd: e.agi + Math.random() * 6 });
      });
      turns.sort((x, y) => y.spd - x.spd);

      for (const t of turns) {
        if (b.phase === 'ended') return;
        if (t.unit.hp <= 0) continue;

        if (t.side === 'ally') {
          await this.performAllyAction(t.idx, t.act);
        } else {
          await this.performEnemyAction(t.idx);
        }

        if (b.enemies.every(e => e.hp <= 0)) {
          await this.finishBattleVictory(false);
          return;
        }
        if (b.allies.every(a => a.hp <= 0)) {
          await this.finishBattleDefeat();
          return;
        }
      }

      b.turn++;
      if (b.heroSkillCd > 0) b.heroSkillCd--;
      this.beginInputPhase();
    }

    async executeEnemyTurnsOnly() {
      const b = this.battle;
      for (let i = 0; i < b.enemies.length; i++) {
        if (b.enemies[i].hp > 0) {
          await this.performEnemyAction(i);
          if (b.allies.every(a => a.hp <= 0)) {
            await this.finishBattleDefeat();
            return;
          }
        }
      }
      b.turn++;
      if (b.heroSkillCd > 0) b.heroSkillCd--;
      this.beginInputPhase();
    }

    calcDamage(attacker, defender, opts = {}) {
      const spDef = window.MonstersData.MONSTERS[defender.speciesId];
      const critChance = (opts.isAlly && this.state.leader === 'debora') ? 0.26 : 0.08;
      const isCrit = opts.forceCrit || Math.random() < critChance;
      if (spDef.isMetal && !isCrit && opts.type !== 'breath') {
        return { dmg: Math.random() < 0.7 ? 1 : 2, crit: false };
      }

      let raw = 1;
      if (opts.type === 'magic') {
        const leaderMult = opts.isAlly && this.state.leader === 'flora' ? 1.15 : 1.0;
        raw = (opts.power + attacker.wis * 0.55) * leaderMult;
      } else if (opts.type === 'breath') {
        raw = opts.power * (0.9 + Math.random() * 0.25);
      } else {
        const leaderMult = opts.isAlly && this.state.leader === 'bianca' ? 1.12 : 1.0;
        const atk = attacker.atk * (attacker.atkBuff || 1) * (opts.mult || 1) * leaderMult;
        const def = isCrit ? 0 : defender.def * (defender.defBuff || 1) * 0.45;
        raw = Math.max(2, atk - def);
        if (isCrit) raw *= 1.65;
      }
      const dmg = Math.max(1, Math.round(raw * (0.88 + Math.random() * 0.24)));
      return { dmg, crit: isCrit };
    }

    async performAllyAction(idx, act) {
      const b = this.battle;
      const actor = b.allies[idx];
      const actorDom = `f-ally-${idx}`;
      const getLivingEnemy = pref => {
        if (b.enemies[pref] && b.enemies[pref].hp > 0) return pref;
        return b.enemies.findIndex(e => e.hp > 0);
      };

      if (act.type === 'attack') {
        const ei = getLivingEnemy(act.targetEnemy);
        if (ei < 0) return;
        const target = b.enemies[ei];
        const prof = window.MonstersData.getNormalAttackProfile(actor.speciesId);
        const anim = prof.motion === 'hop' ? 'hop-slam' : (prof.motion === 'cast' ? 'cast-glow' : 'lunge-up');
        this.animateFighter(actorDom, anim);
        if (window.BattleFX) window.BattleFX.play(prof.fx, actorDom, `f-enemy-${ei}`);
        await sleep(160 / this.battleSpeed);

        const res = this.calcDamage(actor, target, { type: 'phys', isAlly: true });
        target.hp = Math.max(0, target.hp - res.dmg);
        this.playActionSFX(prof.fx, res.crit);
        if (prof.fx === 'smash' || res.crit) this.shakeArena();
        this.popDamage(`f-enemy-${ei}`, res.crit ? `会心 ${res.dmg}!` : `${res.dmg}`, res.crit ? 'crit' : '');
        this.logBattle(`${actor.name}は ${prof.verb} ${target.name}に ${res.dmg} のダメージ！${res.crit ? '（会心の一撃！）' : ''}`);
      } else if (act.type === 'skill') {
        const sk = window.MonstersData.SKILLS[act.skillId];
        if (!sk || actor.mp < sk.mp) {
          return this.performAllyAction(idx, { type: 'attack', targetEnemy: act.targetEnemy });
        }
        actor.mp -= sk.mp;
        if (sk.type === 'heal') {
          this.animateFighter(actorDom, 'cast-glow');
          window.MonstersAudio.heal();
          const targets = sk.target === 'allies'
            ? b.allies.map((a, i) => ({ a, i })).filter(x => x.a.hp > 0)
            : [b.allies.map((a, i) => ({ a, i })).filter(x => x.a.hp > 0).sort((x, y) => x.a.hp / x.a.maxHp - y.a.hp / y.a.maxHp)[0]].filter(Boolean);
          if (window.BattleFX) window.BattleFX.play('heal', actorDom, targets.map(t => `f-ally-${t.i}`));
          targets.forEach(({ a, i }) => {
            const val = Math.round(sk.power + actor.wis * 0.35);
            a.hp = Math.min(a.maxHp, a.hp + val);
            this.popDamage(`f-ally-${i}`, `+${val}`, 'heal');
          });
          this.logBattle(`✨ ${actor.name}は ${sk.name} を唱えた！HPが回復した！`, 'heal');
        } else if (sk.type === 'revive') {
          this.animateFighter(actorDom, 'cast-glow');
          const di = b.allies.findIndex(a => a.hp <= 0);
          if (di >= 0) {
            window.MonstersAudio.heal();
            if (window.BattleFX) window.BattleFX.play('heal', actorDom, `f-ally-${di}`);
            b.allies[di].hp = Math.max(1, Math.round(b.allies[di].maxHp * sk.power));
            this.popDamage(`f-ally-${di}`, '復活!', 'heal');
            this.logBattle(`✨ ${actor.name}の ${sk.name}！${b.allies[di].name}が生き返った！`, 'heal');
          } else {
            this.logBattle(`${actor.name}は ${sk.name} を唱えたが対象がいなかった。`);
          }
        } else if (sk.type === 'buff') {
          this.animateFighter(actorDom, 'cast-glow');
          window.MonstersAudio.buff();
          const list = sk.target === 'allies' ? b.allies.map((a, i) => ({ a, i })).filter(x => x.a.hp > 0) : [{ a: actor, i: idx }];
          if (window.BattleFX) window.BattleFX.play('buff', actorDom, list.map(t => `f-ally-${t.i}`));
          list.forEach(({ a, i }) => {
            if (sk.stat === 'atk') a.atkBuff = Math.min(1.9, a.atkBuff + 0.45);
            if (sk.stat === 'def') a.defBuff = Math.min(1.9, a.defBuff + 0.35);
            this.popDamage(`f-ally-${i}`, sk.stat === 'atk' ? '攻UP!' : '守UP!', 'heal');
          });
          this.logBattle(`✨ ${actor.name}は ${sk.name} を唱えた！`, 'accent');
        } else if (sk.type === 'debuff') {
          this.animateFighter(actorDom, 'cast-glow');
          window.MonstersAudio.spell();
          const eIds = b.enemies.map((e, i) => e.hp > 0 ? `f-enemy-${i}` : null).filter(Boolean);
          if (window.BattleFX) window.BattleFX.play('debuff', actorDom, eIds);
          b.enemies.forEach((e, i) => {
            if (e.hp > 0) {
              e.defBuff = Math.max(0.5, e.defBuff - 0.25);
              this.popDamage(`f-enemy-${i}`, '守備↓');
            }
          });
          this.logBattle(`${actor.name}の ${sk.name}！敵全体の守備力が下がった！`);
        } else {
          // Offensive Skill / Spell / Signature Claw, Bite, Slam, Punch, Laser!
          const fx = sk.fx || 'slash';
          const motion = fx === 'slam' ? 'hop-slam' : (['claw', 'bite', 'slash', 'smash', 'dive', 'holy'].includes(fx) ? 'lunge-up' : 'cast-glow');
          const hitCount = sk.hits || 1;

          if (sk.type === 'crit' && Math.random() > 0.68) {
            this.animateFighter(actorDom, motion);
            this.logBattle(`${actor.name}の ${sk.name}！しかしミスしてしまった！`);
          } else {
            const indices = sk.target === 'all'
              ? b.enemies.map((e, i) => i).filter(i => b.enemies[i].hp > 0)
              : [getLivingEnemy(act.targetEnemy)].filter(i => i >= 0);

            let totalDmg = 0;
            for (let h = 0; h < hitCount; h++) {
              const liveNow = indices.filter(i => b.enemies[i].hp > 0);
              if (liveNow.length === 0) break;
              this.animateFighter(actorDom, motion);
              if (window.BattleFX) window.BattleFX.play(fx, actorDom, liveNow.map(i => `f-enemy-${i}`));
              await sleep(150 / this.battleSpeed);
              this.playActionSFX(fx, sk.type === 'crit');
              if (['smash', 'dark', 'bolt', 'breath_fire', 'breath_ice'].includes(fx) || sk.type === 'crit') {
                this.shakeArena();
              }
              for (const ei of liveNow) {
                const target = b.enemies[ei];
                const res = this.calcDamage(actor, target, {
                  type: sk.type === 'crit' ? 'phys' : sk.type,
                  power: sk.power,
                  mult: sk.mult,
                  forceCrit: sk.type === 'crit',
                  isAlly: true
                });
                target.hp = Math.max(0, target.hp - res.dmg);
                totalDmg += res.dmg;
                this.popDamage(`f-enemy-${ei}`, `${res.dmg}`, res.crit ? 'crit' : '');
                if (sk.debuffDef && target.hp > 0 && h === hitCount - 1) {
                  target.defBuff = Math.max(0.55, target.defBuff - 0.22);
                  setTimeout(() => this.popDamage(`f-enemy-${ei}`, '守備↓'), 220);
                }
              }
              this.renderBattleFighters();
              if (h < hitCount - 1) await sleep(220 / this.battleSpeed);
            }
            const verb = sk.verb ? `${sk.name}！${sk.verb}` : `「${sk.name}」を放った！`;
            this.logBattle(`✨ ${actor.name}の ${verb}（合計 ${totalDmg} ダメージ！）`, 'accent');
          }
        }
      } else if (act.type === 'item') {
        const it = window.MonstersData.ITEMS[act.itemId];
        if (!it || (this.state.items[it.id] || 0) <= 0) return;
        this.state.items[it.id]--;
        if (it.kind === 'meat') {
          const ei = getLivingEnemy(act.targetEnemy);
          if (ei >= 0) {
            window.MonstersAudio.buff();
            if (window.BattleFX) window.BattleFX.play('scout', actorDom, `f-enemy-${ei}`);
            b.enemies[ei].meatBonus = Math.min(75, b.enemies[ei].meatBonus + it.bonus);
            this.popDamage(`f-enemy-${ei}`, `🍖+${it.bonus}%`, 'heal');
            this.logBattle(`🍖 ${b.enemies[ei].name}に ${it.name} をあげた！スカウト率が大幅に上がった！`, 'accent');
          }
        } else if (it.kind === 'heal') {
          window.MonstersAudio.heal();
          const low = b.allies.map((a, i) => ({ a, i })).filter(x => x.a.hp > 0).sort((x, y) => x.a.hp / x.a.maxHp - y.a.hp / y.a.maxHp)[0];
          if (low) {
            if (window.BattleFX) window.BattleFX.play('heal', actorDom, `f-ally-${low.i}`);
            low.a.hp = Math.min(low.a.maxHp, low.a.hp + it.power);
            this.popDamage(`f-ally-${low.i}`, `+${it.power}`, 'heal');
            this.logBattle(`🌿 ${it.name}を使った！${low.a.name}のHPが回復！`, 'heal');
          }
        } else if (it.kind === 'mp') {
          window.MonstersAudio.heal();
          if (window.BattleFX) window.BattleFX.play('heal', actorDom, actorDom);
          actor.mp = Math.min(actor.maxMp, actor.mp + it.power);
          this.popDamage(actorDom, `MP+${it.power}`, 'heal');
          this.logBattle(`💧 ${it.name}で${actor.name}のMPが回復！`, 'heal');
        } else if (it.kind === 'revive') {
          const di = b.allies.findIndex(a => a.hp <= 0);
          if (di >= 0) {
            window.MonstersAudio.heal();
            if (window.BattleFX) window.BattleFX.play('heal', actorDom, `f-ally-${di}`);
            b.allies[di].hp = b.allies[di].maxHp;
            this.popDamage(`f-ally-${di}`, '完全復活!', 'heal');
            this.logBattle(`🍃 せかいじゅの葉！${b.allies[di].name}が完全復活！`, 'heal');
          }
        }
      }

      this.renderBattleFighters();
      await sleep(480 / this.battleSpeed);
    }

    async performEnemyAction(ei) {
      const b = this.battle;
      const enemy = b.enemies[ei];
      const enemyDom = `f-enemy-${ei}`;
      const living = b.allies.map((a, i) => ({ a, i })).filter(x => x.a.hp > 0);
      if (living.length === 0) return;

      const usableSkills = enemy.skills.map(id => window.MonstersData.SKILLS[id]).filter(s => s && enemy.mp >= s.mp && ['magic', 'phys', 'breath', 'heal'].includes(s.type));
      if (usableSkills.length > 0 && Math.random() < 0.48) {
        const sk = usableSkills[randInt(0, usableSkills.length - 1)];
        enemy.mp -= sk.mp;
        if (sk.type === 'heal') {
          this.animateFighter(enemyDom, 'cast-glow');
          window.MonstersAudio.heal();
          if (window.BattleFX) window.BattleFX.play('heal', enemyDom, enemyDom);
          enemy.hp = Math.min(enemy.maxHp, enemy.hp + sk.power);
          this.popDamage(enemyDom, `+${sk.power}`, 'heal');
          this.logBattle(`${enemy.name}は ${sk.name} で回復した！`);
        } else {
          const fx = sk.fx || 'dark';
          const motion = fx === 'slam' ? 'hop-slam' : (['claw', 'bite', 'slash', 'smash', 'dive', 'holy'].includes(fx) ? 'lunge-down' : 'cast-glow');
          const hitCount = sk.hits || 1;
          const targets = sk.target === 'all' ? living : [living[randInt(0, living.length - 1)]];

          for (let h = 0; h < hitCount; h++) {
            const liveTargets = targets.filter(t => t.a.hp > 0);
            if (liveTargets.length === 0) break;
            this.animateFighter(enemyDom, motion);
            if (window.BattleFX) window.BattleFX.play(fx, enemyDom, liveTargets.map(t => `f-ally-${t.i}`));
            await sleep(150 / this.battleSpeed);
            this.playActionSFX(fx, false);
            if (['smash', 'dark', 'bolt', 'breath_fire', 'breath_ice'].includes(fx)) this.shakeArena();
            for (const t of liveTargets) {
              const res = this.calcDamage(enemy, t.a, { type: sk.type, power: sk.power, mult: sk.mult, isAlly: false });
              t.a.hp = Math.max(0, t.a.hp - res.dmg);
              this.popDamage(`f-ally-${t.i}`, `${res.dmg}`);
            }
            this.renderBattleFighters();
            if (h < hitCount - 1) await sleep(210 / this.battleSpeed);
          }
          const verb = sk.verb ? `${sk.name}！${sk.verb}` : `${sk.name}！`;
          this.logBattle(`⚡ ${enemy.name}の ${verb}`, 'warn');
        }
      } else {
        const pick = living[randInt(0, living.length - 1)];
        const prof = window.MonstersData.getNormalAttackProfile(enemy.speciesId);
        const anim = prof.motion === 'hop' ? 'hop-slam' : (prof.motion === 'cast' ? 'cast-glow' : 'lunge-down');
        this.animateFighter(enemyDom, anim);
        if (window.BattleFX) window.BattleFX.play(prof.fx, enemyDom, `f-ally-${pick.i}`);
        await sleep(150 / this.battleSpeed);

        const res = this.calcDamage(enemy, pick.a, { type: 'phys', isAlly: false });
        pick.a.hp = Math.max(0, pick.a.hp - res.dmg);
        this.playActionSFX(prof.fx, res.crit);
        if (prof.fx === 'smash' || res.crit) this.shakeArena();
        this.popDamage(`f-ally-${pick.i}`, `${res.dmg}`);
        this.logBattle(`${enemy.name}は ${prof.verb} ${pick.a.name}に ${res.dmg} のダメージ！`, 'warn');
      }

      this.renderBattleFighters();
      await sleep(460 / this.battleSpeed);
    }

    async finishBattleVictory(wasScouted) {
      const b = this.battle;
      b.phase = 'ended';
      window.MonstersAudio.victory();

      let expGain = 0;
      let goldGain = 0;
      b.enemies.forEach(e => {
        const sp = window.MonstersData.MONSTERS[e.speciesId];
        expGain += Math.round(sp.exp * (1 + (e.lv - 1) * 0.14));
        goldGain += Math.round(sp.gold * (1 + (e.lv - 1) * 0.1));
      });
      if (wasScouted) { expGain = Math.round(expGain * 0.65); goldGain = Math.round(goldGain * 0.5); }
      if (this.state.leader === 'debora') { goldGain = Math.round(goldGain * 1.5); }

      this.state.gold += goldGain;
      this.logBattle(`🏆 勝利！ 経験値 ${expGain} ・ ${goldGain} G${this.state.leader === 'debora' ? '（デボラ効果1.5倍!）' : ''} を手に入れた！`, 'accent');

      // Award EXP to all active party monsters (even newly scouted!)
      let leveled = false;
      for (const m of this.state.party) {
        if (m.hp <= 0) m.hp = 1; // Revive at 1 HP after winning so no harsh lock!
        m.exp += expGain;
        while (m.exp >= window.MonstersData.expForNextLevel(m.lv) && m.lv < 50) {
          m.exp -= window.MonstersData.expForNextLevel(m.lv);
          m.lv++;
          leveled = true;
          this.recalcMonster(m, true);
          this.logBattle(`🎉 ${m.name} は Lv.${m.lv} にレベルアップした！`, 'accent');
          // Learn new skills
          const sp = window.MonstersData.MONSTERS[m.speciesId];
          sp.learn.forEach(l => {
            if (l.lv === m.lv && !m.skills.includes(l.skill)) {
              m.skills.push(l.skill);
              if (m.skills.length > 6) m.skills.shift();
              this.logBattle(`✨ ${m.name} は「${window.MonstersData.SKILLS[l.skill].name}」を覚えた！`, 'heal');
            }
          });
        }
      }
      if (leveled) window.MonstersAudio.levelUp();

      // Arena Cup Reward
      if (b.kind === 'arena' && b.arenaCup) {
        const cup = b.arenaCup;
        this.state.arenaCleared[cup.id] = true;
        this.state.gold += cup.rewardGold;
        this.state.items[cup.rewardItem] = (this.state.items[cup.rewardItem] || 0) + cup.rewardQty;
        this.logBattle(`👑 ${cup.name} 優勝！賞金 ${cup.rewardGold}G と ${window.MonstersData.ITEMS[cup.rewardItem].name}×${cup.rewardQty} を獲得！`, 'accent');
      }

      // Boss Flag
      const defeatedBoss = b.kind === 'boss' ? b.bossDef : null;
      if (defeatedBoss) {
        this.state.flags[defeatedBoss.flag] = true;
      }

      this.renderBattleFighters();
      await sleep(1650 / this.battleSpeed);
      this.endBattleToWorld();

      if (defeatedBoss) {
        if (defeatedBoss.flag === 'boss_final') {
          this.showDialogue('flora', 'フローラ', defeatedBoss.winFlora, () => this.openVictoryModal());
        } else {
          this.showDialogue('flora', 'フローラ', defeatedBoss.winFlora);
        }
      }
    }

    async finishBattleDefeat() {
      const b = this.battle;
      b.phase = 'ended';
      this.logBattle('💦 パーティが全滅してしまった…アルカパの聖域へ撤退します。', 'warn');
      await sleep(1500);
      this.healAllMonsters();
      this.endBattleToWorld();
      this.enterMap('town', 8, 8);
      this.showToast('💧 聖域の泉で回復した！仲間を育成・配合して再挑戦しよう！');
    }

    endBattleToWorld() {
      this.dom.battleScreen.classList.add('hidden');
      this.battle = null;
      this.mode = 'world';
      const m = window.MonstersData.MAPS[this.state.mapId];
      window.MonstersAudio.playBGM(m.bgm);
      this.updateHUD();
      this.saveGame();
    }

    // =========================================================================
    // MODALS: SYNTHESIS, PARTY, SHOP, ARENA, ZUKAN, ZOOM, VICTORY
    // =========================================================================
    openModal(id) {
      this.mode = 'modal';
      document.getElementById(id).classList.remove('hidden');
    }

    closeModal(id) {
      document.getElementById(id).classList.add('hidden');
      this.mode = 'world';
      this.updateHUD();
    }

    openSynthModal() {
      this.synthA = null;
      this.synthB = null;
      this.openModal('synth-modal');
      this.renderSynthModal();
    }

    renderSynthModal() {
      const all = [...this.state.party, ...this.state.ranch];
      const rankCol = r => window.MonstersData.RANK_COLORS[r] || '#ccc';

      const slotHTML = m => {
        if (!m) return '下のリストからLv.5以上の仲間を選択';
        const sp = window.MonstersData.MONSTERS[m.speciesId];
        return `<div style="display:flex;align-items:center;gap:8px">
          <div style="width:44px;height:44px">${window.ArtLib.getMonsterSVG(m.speciesId)}</div>
          <div><b>${m.name}${m.plus ? `+${m.plus}` : ''}</b> <span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span><br><small>Lv.${m.lv} (${sp.family}系)</small></div>
        </div>`;
      };
      this.dom.synthAView.innerHTML = slotHTML(this.synthA);
      this.dom.synthBView.innerHTML = slotHTML(this.synthB);

      // Candidates
      if (this.synthA && this.synthB) {
        const cands = window.MonstersData.getSynthesisCandidates(this.synthA.speciesId, this.synthB.speciesId);
        const newPlus = this.synthA.plus + this.synthB.plus + 1;
        const inherited = [...new Set([...this.synthA.skills, ...this.synthB.skills])].slice(0, 4);
        const bonus = {
          hp: Math.round((this.synthA.maxHp + this.synthB.maxHp) * 0.14),
          mp: Math.round((this.synthA.maxMp + this.synthB.maxMp) * 0.14),
          atk: Math.round((this.synthA.atk + this.synthB.atk) * 0.14),
          def: Math.round((this.synthA.def + this.synthB.def) * 0.14),
          agi: Math.round((this.synthA.agi + this.synthB.agi) * 0.14),
          wis: Math.round((this.synthA.wis + this.synthB.wis) * 0.14)
        };

        this.dom.synthCandidates.innerHTML = cands.map(cid => {
          const sp = window.MonstersData.MONSTERS[cid];
          const preview = window.MonstersData.calcStats(cid, 1, newPlus, bonus);
          const skillNames = [...new Set([...inherited, ...sp.learn.filter(l => l.lv <= 1).map(l => l.skill)])]
            .slice(0, 5).map(s => window.MonstersData.SKILLS[s].name).join('・');
          return `<div class="cand-card">
            <div class="cand-art">${window.ArtLib.getMonsterSVG(cid)}</div>
            <div class="cand-name">${sp.name} +${newPlus} <span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span></div>
            <div class="mon-card-stats">Lv.1初期値: HP${preview.maxHp} 攻${preview.atk} 守${preview.def}</div>
            <div class="cand-skills">継承特技: ${skillNames}</div>
            <button class="dq-btn primary small" data-birth="${cid}">✨ この子を生む！</button>
          </div>`;
        }).join('');

        this.dom.synthCandidates.querySelectorAll('[data-birth]').forEach(btn => {
          btn.addEventListener('click', () => this.executeSynthesis(btn.dataset.birth, newPlus, bonus, inherited));
        });
      } else {
        this.dom.synthCandidates.innerHTML = '<div class="empty-note">Lv.5以上の親モンスターを2体選ぶと、誕生する上位モンスター候補が表示されます！</div>';
      }

      // Eligible Roster
      this.dom.synthRoster.innerHTML = all.map(m => {
        const sp = window.MonstersData.MONSTERS[m.speciesId];
        const tooLow = m.lv < 5;
        const isPicked = (this.synthA && this.synthA.uid === m.uid) || (this.synthB && this.synthB.uid === m.uid);
        return `<div class="mon-card ${tooLow ? 'disabled' : ''} ${isPicked ? 'picked' : ''}" data-suid="${m.uid}">
          <div class="mon-card-art">${window.ArtLib.getMonsterSVG(m.speciesId)}</div>
          <div class="mon-card-info">
            <div class="mon-card-name"><span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span> ${m.name}${m.plus ? `+${m.plus}` : ''}</div>
            <div class="mon-card-stats">Lv.${m.lv} ${tooLow ? '(Lv.5以上必要)' : `${sp.family}系`}</div>
          </div>
        </div>`;
      }).join('');

      this.dom.synthRoster.querySelectorAll('[data-suid]').forEach(el => {
        el.addEventListener('click', () => {
          const m = all.find(x => x.uid === el.dataset.suid);
          if (!m || m.lv < 5) return;
          window.MonstersAudio.cursor();
          if (this.synthA && this.synthA.uid === m.uid) this.synthA = null;
          else if (this.synthB && this.synthB.uid === m.uid) this.synthB = null;
          else if (!this.synthA) this.synthA = m;
          else if (!this.synthB) this.synthB = m;
          else { this.synthA = this.synthB; this.synthB = m; }
          this.renderSynthModal();
        });
      });
    }

    executeSynthesis(childSpeciesId, newPlus, bonus, inherited) {
      const uidA = this.synthA.uid;
      const uidB = this.synthB.uid;
      this.state.party = this.state.party.filter(m => m.uid !== uidA && m.uid !== uidB);
      this.state.ranch = this.state.ranch.filter(m => m.uid !== uidA && m.uid !== uidB);

      const child = this.makeMonster(childSpeciesId, 1, { plus: newPlus, bonus, inheritedSkills: inherited });
      this.registerZukan(childSpeciesId);
      if (this.state.party.length < 3) this.state.party.push(child);
      else this.state.ranch.push(child);

      // Ensure party never empty
      if (this.state.party.length === 0 && this.state.ranch.length > 0) {
        this.state.party.push(this.state.ranch.shift());
      }

      this.state.stats.synths++;
      window.MonstersAudio.synthesis();
      this.saveGame();
      this.closeModal('synth-modal');
      this.showDialogue(
        'bianca',
        '配合大成功！',
        `まばゆい光の中から『${child.name} +${newPlus}』（ランク${window.MonstersData.MONSTERS[childSpeciesId].rank}）が誕生した！\n親の技と力を受け継いだ頼もしい仲間だよ！`
      );
    }

    openPartyModal() {
      this.openModal('party-modal');
      this.renderPartyModal();
    }

    renderPartyModal() {
      const rankCol = r => window.MonstersData.RANK_COLORS[r] || '#ccc';
      const pmLabels = {
        bianca: 'ビアンカ（攻撃＆スカウト率+12%）',
        flora: 'フローラ（呪文+15%＆毎ターンMP回復）',
        debora: 'デボラ（会心+18%＆獲得ゴールド1.5倍）'
      };
      this.dom.pmLeaderName.textContent = pmLabels[this.state.leader] || pmLabels.bianca;

      const cardHTML = (m, role) => {
        const sp = window.MonstersData.MONSTERS[m.speciesId];
        const sk = m.skills.map(id => window.MonstersData.SKILLS[id].name).join('・');
        return `<div class="mon-card" data-role="${role}" data-puid="${m.uid}">
          <div class="mon-card-art">${window.ArtLib.getMonsterSVG(m.speciesId)}</div>
          <div class="mon-card-info">
            <div class="mon-card-name"><span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span> ${m.name}${m.plus ? `+${m.plus}` : ''}</div>
            <div class="mon-card-stats">Lv.${m.lv} HP:${m.hp}/${m.maxHp} 攻:${m.atk}</div>
            <div class="mon-card-stats" style="font-size:10px;color:#8ed4ff">${sk}</div>
          </div>
        </div>`;
      };

      this.dom.pmActive.innerHTML = this.state.party.map(m => cardHTML(m, 'active')).join('');
      this.dom.pmBench.innerHTML = this.state.ranch.length
        ? this.state.ranch.map(m => cardHTML(m, 'bench')).join('')
        : '<div class="empty-note">控えのモンスターはまだいません。草原でスカウトして増やそう！</div>';

      this.dom.partyModal.querySelectorAll('[data-puid]').forEach(el => {
        el.addEventListener('click', () => {
          const uid = el.dataset.puid;
          const role = el.dataset.role;
          if (role === 'active') {
            if (this.state.party.length <= 1) {
              this.showToast('戦闘パーティは最低1体必要です！');
              return;
            }
            const idx = this.state.party.findIndex(m => m.uid === uid);
            this.state.ranch.push(this.state.party.splice(idx, 1)[0]);
          } else {
            if (this.state.party.length >= 3) {
              this.showToast('戦闘パーティは最大3体です！先に上の枠をクリックして交代しよう。');
              return;
            }
            const idx = this.state.ranch.findIndex(m => m.uid === uid);
            this.state.party.push(this.state.ranch.splice(idx, 1)[0]);
          }
          window.MonstersAudio.cursor();
          this.renderPartyModal();
          this.updateHUD();
          this.saveGame();
        });
      });
    }

    quickHealWithHerb() {
      const need = this.state.party.filter(m => m.hp < m.maxHp);
      if (need.length === 0) { this.showToast('みんな元気いっぱいだよ！'); return; }
      if ((this.state.items.yakuso || 0) <= 0) { this.showToast('やくそうがありません！'); return; }
      for (const m of need) {
        if ((this.state.items.yakuso || 0) <= 0) break;
        this.state.items.yakuso--;
        m.hp = Math.min(m.maxHp, m.hp + 45);
      }
      window.MonstersAudio.heal();
      this.renderPartyModal();
      this.updateHUD();
    }

    openShopModal() {
      this.openModal('shop-modal');
      this.renderShopModal();
    }

    renderShopModal() {
      this.dom.shopGold.textContent = String(this.state.gold);
      this.dom.shopList.innerHTML = Object.values(window.MonstersData.ITEMS).map(it => {
        const owned = this.state.items[it.id] || 0;
        const can = this.state.gold >= it.price;
        return `<div class="list-row">
          <div>
            <div class="row-title">${it.name} <small style="color:#ffd94a">(${it.price} G)</small></div>
            <div class="row-sub">${it.desc} ｜ 所持：${owned}個</div>
          </div>
          <button class="dq-btn primary small" data-buy="${it.id}" ${can ? '' : 'disabled'}>買う</button>
        </div>`;
      }).join('');

      this.dom.shopList.querySelectorAll('[data-buy]').forEach(btn => {
        btn.addEventListener('click', () => {
          const it = window.MonstersData.ITEMS[btn.dataset.buy];
          if (this.state.gold < it.price) return;
          this.state.gold -= it.price;
          this.state.items[it.id] = (this.state.items[it.id] || 0) + 1;
          window.MonstersAudio.confirm();
          this.renderShopModal();
          this.updateHUD();
          this.saveGame();
        });
      });
    }

    openArenaModal() {
      this.openModal('arena-modal');
      this.dom.arenaList.innerHTML = window.MonstersData.ARENA_CUPS.map(cup => {
        const cleared = !!this.state.arenaCleared[cup.id];
        const enemyNames = cup.enemies.map(e => `${window.MonstersData.MONSTERS[e.id].name}Lv.${e.lv}`).join('・');
        return `<div class="list-row">
          <div>
            <div class="row-title">${cleared ? '✅ ' : '🏆 '}${cup.name}</div>
            <div class="row-sub">対戦相手：${enemyNames}<br>優勝賞品：${cup.rewardGold}G ＋ ${window.MonstersData.ITEMS[cup.rewardItem].name}×${cup.rewardQty}</div>
          </div>
          <button class="dq-btn primary small" data-cup="${cup.id}">挑戦！</button>
        </div>`;
      }).join('');

      this.dom.arenaList.querySelectorAll('[data-cup]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cup = window.MonstersData.ARENA_CUPS.find(c => c.id === btn.dataset.cup);
          this.closeModal('arena-modal');
          const enemies = cup.enemies.map(e => this.makeMonster(e.id, e.lv));
          this.startBattle({
            kind: 'arena',
            title: `🏆 格闘場：${cup.name}`,
            enemies,
            arenaCup: cup,
            canScout: false,
            canRun: true
          });
        });
      });
    }

    openZukanModal() {
      this.openModal('zukan-modal');
      const all = Object.values(window.MonstersData.MONSTERS);
      const found = all.filter(m => this.state.zukan[m.id]).length;
      this.dom.zukanCount.textContent = `${found}/${all.length}`;
      const rankCol = r => window.MonstersData.RANK_COLORS[r] || '#ccc';

      this.dom.tabZukan.innerHTML = all.map(m => {
        const seen = !!this.state.zukan[m.id];
        return `<div class="zukan-card ${seen ? '' : 'unseen'}">
          <div class="zukan-art">${window.ArtLib.getMonsterSVG(m.id)}</div>
          <div class="zukan-name"><span class="rank-badge" style="background:${rankCol(m.rank)}">${m.rank}</span> ${seen ? m.name : '？？？'}</div>
          <div class="zukan-desc">${seen ? `${m.family}系｜${m.desc}` : '未発見のモンスター'}</div>
        </div>`;
      }).join('');

      this.dom.tabRecipes.innerHTML = window.MonstersData.SPECIAL_RECIPES.map(r => {
        const res = window.MonstersData.MONSTERS[r.result];
        return `<div class="list-row">
          <div>
            <div class="row-title"><span class="rank-badge" style="background:${rankCol(res.rank)}">${res.rank}</span> ${r.hint}</div>
            <div class="row-sub">${res.desc}</div>
          </div>
        </div>`;
      }).join('');
    }

    openZoomModal() {
      this.openModal('zoom-modal');
      const maps = Object.values(window.MonstersData.MAPS);
      this.dom.zoomList.innerHTML = maps.map(m => {
        const visited = !!this.state.visitedMaps[m.id];
        return `<div class="list-row">
          <div>
            <div class="row-title">${m.name}</div>
            <div class="row-sub">${m.subtitle}</div>
          </div>
          <button class="dq-btn primary small" data-zoom="${m.id}" ${visited ? '' : 'disabled'}>${visited ? '飛ぶ！' : '未到達'}</button>
        </div>`;
      }).join('');

      this.dom.zoomList.querySelectorAll('[data-zoom]').forEach(btn => {
        btn.addEventListener('click', () => {
          const m = window.MonstersData.MAPS[btn.dataset.zoom];
          window.MonstersAudio.spell();
          this.closeModal('zoom-modal');
          this.enterMap(m.id, m.defaultSpawn.x, m.defaultSpawn.y);
          this.showToast(`🕊️ ルーラで「${m.name}」へ飛んだ！`);
        });
      });
    }

    openVictoryModal() {
      this.openModal('victory-modal');
      const sec = Math.floor(this.state.stats.elapsedSec);
      const timeStr = `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
      const zFound = Object.keys(this.state.zukan).length;
      const zTotal = Object.keys(window.MonstersData.MONSTERS).length;
      const cups = window.MonstersData.ARENA_CUPS.filter(c => this.state.arenaCleared[c.id]);
      const bestCup = cups.length ? `${cups[cups.length - 1].id}クラス制覇` : '未挑戦';

      this.dom.vTime.textContent = timeStr;
      this.dom.vZukan.textContent = `${zFound} / ${zTotal}`;
      this.dom.vSynths.textContent = `${this.state.stats.synths}回`;
      this.dom.vArena.textContent = bestCup;

      this.dom.victoryParty.innerHTML = this.state.party.map(m => `
        <div class="fighter-card" style="width:140px">
          <div class="fighter-art" style="width:64px;height:64px">${window.ArtLib.getMonsterSVG(m.speciesId)}</div>
          <div class="fighter-name">${m.name}${m.plus ? `+${m.plus}` : ''}</div>
          <div class="fighter-lv">Lv.${m.lv}</div>
        </div>
      `).join('');

      const teamNames = this.state.party.map(m => `${m.name}${m.plus ? `+${m.plus}` : ''}(Lv.${m.lv})`).join(' / ');
      this.shareText =
        `🌟『ビアンカ＆フローラ＆デボラのモンスターズ大冒険』クリア！\n` +
        `⚔️ 殿堂入りパーティ：${teamNames}\n` +
        `📖 図鑑：${zFound}/${zTotal} ｜ ✨ 配合：${this.state.stats.synths}回 ｜ 🏆 格闘場：${bestCup}\n` +
        `⏱️ プレイ時間：${timeStr}`;
      this.dom.vShareMsg.textContent = '';
    }

    copyShareCard() {
      if (!this.shareText) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(this.shareText).then(() => {
          this.dom.vShareMsg.textContent = '✅ 冒険記録をコピーしました！友達に自慢しよう！';
        }).catch(() => { this.dom.vShareMsg.textContent = this.shareText; });
      } else {
        this.dom.vShareMsg.textContent = this.shareText;
      }
    }

    // =========================================================================
    // DIALOGUE, HUD & TOAST
    // =========================================================================
    showDialogue(portraitHero, speaker, text, onClose = null) {
      this.mode = 'dialogue';
      this.dialogueCb = onClose;
      this.dom.dlgPortrait.innerHTML = window.ArtLib.getHeroSVG(portraitHero);
      this.dom.dlgSpeaker.textContent = speaker;
      this.dom.dlgText.textContent = text;
      this.dom.dialogueModal.classList.remove('hidden');
    }

    closeDialogue() {
      this.dom.dialogueModal.classList.add('hidden');
      this.mode = 'world';
      if (this.dialogueCb) {
        const cb = this.dialogueCb;
        this.dialogueCb = null;
        cb();
      }
    }

    showToast(msg) {
      this.dom.worldToast.textContent = msg;
      this.dom.worldToast.classList.remove('hidden');
      this.toastTimer = 3.0;
    }

    getCurrentObjective() {
      const f = this.state.flags;
      if (!f.boss_plains) return '目標：北の『緑の草原』でスカウト＆東のキングスライムを倒そう！';
      if (!f.boss_lake) return '目標：『配合』で仲間を強化し、『蒼き湖畔』北のギガンテスに挑もう！';
      if (!f.boss_volcano) return '目標：『紅蓮の火山』東の魔竜ヴァルガを倒し、星降りの門を開けよう！';
      if (!f.boss_final) return '目標：最終決戦！『星降りの聖殿』の魔王ゾーマ・エクリプスを討伐せよ！';
      return 'クリア達成！格闘場Sクラス杯＆全31種モンスター図鑑コンプリートを目指そう！';
    }

    updateHUD() {
      if (!this.state) return;
      const m = window.MonstersData.MAPS[this.state.mapId];
      this.dom.areaName.textContent = `${m.name} — ${m.subtitle}`;
      this.dom.areaQuest.textContent = this.getCurrentObjective();
      this.dom.hudGold.textContent = String(this.state.gold);

      const heroMeta = {
        bianca: { name: 'ビアンカ', perk: '攻撃＆スカウト率+12%' },
        flora:  { name: 'フローラ', perk: '呪文+15%＆毎ターンMP回復' },
        debora: { name: 'デボラ',   perk: '会心+18%＆獲得G 1.5倍' }
      };
      const hm = heroMeta[this.state.leader] || heroMeta.bianca;
      this.dom.hudLeaderArt.innerHTML = window.ArtLib.getHeroSVG(this.state.leader);
      this.dom.hudLeaderName.textContent = hm.name;
      this.dom.hudLeaderPerk.textContent = hm.perk;

      const rankCol = r => window.MonstersData.RANK_COLORS[r] || '#ccc';
      let strip = '';
      for (let i = 0; i < 3; i++) {
        const mon = this.state.party[i];
        if (!mon) {
          strip += `<div class="party-mini-card empty">空き枠（スカウトで加入！）</div>`;
        } else {
          const sp = window.MonstersData.MONSTERS[mon.speciesId];
          const hpP = Math.round((mon.hp / mon.maxHp) * 100);
          const mpP = Math.round((mon.mp / Math.max(1, mon.maxMp)) * 100);
          strip += `<div class="party-mini-card">
            <div class="mini-mon-art">${window.ArtLib.getMonsterSVG(mon.speciesId)}</div>
            <div class="mini-mon-meta">
              <div class="mini-mon-top">
                <span class="mini-mon-name">${mon.name}${mon.plus ? `+${mon.plus}` : ''}</span>
                <span class="rank-badge" style="background:${rankCol(sp.rank)}">${sp.rank}</span>
              </div>
              <div class="bar-wrap"><span>Lv${mon.lv}</span><div class="bar-track"><div class="bar-fill hp ${hpP < 30 ? 'low' : ''}" style="width:${hpP}%"></div></div><span>${mon.hp}</span></div>
              <div class="bar-wrap"><span>MP</span><div class="bar-track"><div class="bar-fill mp" style="width:${mpP}%"></div></div><span>${mon.mp}</span></div>
            </div>
          </div>`;
        }
      }
      this.dom.hudPartyStrip.innerHTML = strip;
    }

    // =========================================================================
    // OVERWORLD CANVAS RENDERER & GAME LOOP
    // =========================================================================
    loop() {
      requestAnimationFrame(() => this.loop());
      const dt = 1 / 60;
      this.animTime += dt;

      if (this.state && (this.mode === 'world' || this.mode === 'battle')) {
        this.state.stats.elapsedSec += dt;
      }

      if (this.toastTimer > 0) {
        this.toastTimer -= dt;
        if (this.toastTimer <= 0) this.dom.worldToast.classList.add('hidden');
      }

      if (this.mode === 'world') {
        this.updateWorld(dt);
        this.renderWorld();
      }
    }

    updateWorld(dt) {
      this.moveTimer -= dt;
      if (this.moveTimer <= 0) {
        let dx = 0, dy = 0;
        if (this.keys['ArrowUp'] || this.keys['KeyW'] || this.padDir === 'up') dy = -1;
        else if (this.keys['ArrowDown'] || this.keys['KeyS'] || this.padDir === 'down') dy = 1;
        else if (this.keys['ArrowLeft'] || this.keys['KeyA'] || this.padDir === 'left') dx = -1;
        else if (this.keys['ArrowRight'] || this.keys['KeyD'] || this.padDir === 'right') dx = 1;

        if (dx !== 0 || dy !== 0) {
          this.walkTarget = null;
          this.tryStep(dx, dy);
          this.moveTimer = 0.145;
        } else if (this.walkTarget) {
          const tx = this.walkTarget.x;
          const ty = this.walkTarget.y;
          if (tx === this.px && ty === this.py) {
            this.walkTarget = null;
          } else {
            const sdx = tx > this.px ? 1 : (tx < this.px ? -1 : 0);
            const sdy = ty > this.py ? 1 : (ty < this.py ? -1 : 0);
            if (Math.abs(tx - this.px) >= Math.abs(ty - this.py)) this.tryStep(sdx, 0);
            else this.tryStep(0, sdy);
            this.moveTimer = 0.145;
          }
        }
      }

      // Smooth visual gliding for Bianca, Flora, Debora & wild roaming monsters
      const glide = Math.min(1, dt * 16);
      const movingNow = Math.hypot(this.px - this.visPx, this.py - this.visPy) > 0.03;
      this.visPx += (this.px - this.visPx) * glide;
      this.visPy += (this.py - this.visPy) * glide;
      this.visPrevPx += (this.prevPx - this.visPrevPx) * glide;
      this.visPrevPy += (this.prevPy - this.visPrevPy) * glide;
      this.visPrev2Px += (this.prev2Px - this.visPrev2Px) * glide;
      this.visPrev2Py += (this.prev2Py - this.visPrev2Py) * glide;
      if (movingNow) {
        this.walkPhase += dt * 15;
      } else {
        this.walkPhase += dt * 2.2;
      }

      // Roaming Wild Monsters gentle wander
      const mapDef = window.MonstersData.MAPS[this.state.mapId];
      for (let i = 0; i < this.wildEntities.length; i++) {
        const w = this.wildEntities[i];
        w.visX += (w.x - w.visX) * Math.min(1, dt * 8);
        w.visY += (w.y - w.visY) * Math.min(1, dt * 8);
        w.moveCd -= dt;
        if (w.moveCd <= 0) {
          w.moveCd = 1.2 + Math.random() * 1.4;
          const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
          const [ddx, ddy] = dirs[randInt(0, 3)];
          const nx = w.x + ddx, ny = w.y + ddy;
          if (nx > 0 && nx < COLS - 1 && ny > 0 && ny < ROWS - 1 && (mapDef.grid[ny][nx] === '.' || mapDef.grid[ny][nx] === 'p')) {
            if (nx !== this.px || ny !== this.py) {
              if (ddx !== 0) w.facingLeft = ddx < 0;
              w.x = nx; w.y = ny;
            }
          }
        }
      }

      // Respawn field monsters if fewer than 3
      if (mapDef.wildPool && mapDef.wildPool.length > 0 && this.wildEntities.length < 3 && Math.random() < 0.02) {
        this.spawnWildFieldMonsters(mapDef);
      }

      // Contextual interact prompt
      let prompt = null;
      const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]];
      for (const [dx, dy] of dirs) {
        const tx = this.px + dx, ty = this.py + dy;
        const fac = (mapDef.facilities || []).find(f => tx >= f.x && tx < f.x + f.w && ty >= f.y && ty < f.y + f.h);
        if (fac) { prompt = `${fac.icon} ${fac.label}を利用する`; break; }
        const npc = (mapDef.npcs || []).find(n => n.x === tx && n.y === ty);
        if (npc) { prompt = `${npc.name}に話す`; break; }
        const chest = (mapDef.chests || []).find(c => !this.state.openedChests[c.id] && c.x === tx && c.y === ty);
        if (chest) { prompt = '🎁 宝箱を開ける'; break; }
        if (mapDef.boss && !this.state.flags[mapDef.boss.flag] && tx === mapDef.boss.x && ty === mapDef.boss.y) {
          prompt = `🔥 ${mapDef.boss.name}に挑む！`; break;
        }
      }
      if (prompt) {
        this.dom.fieldPrompt.classList.remove('hidden');
        this.dom.fieldPromptText.textContent = prompt;
      } else {
        this.dom.fieldPrompt.classList.add('hidden');
      }
    }

    renderWorld() {
      const ctx = this.dom.ctx;
      const mapDef = window.MonstersData.MAPS[this.state.mapId];
      const WA = window.WorldArt;
      const W = COLS * TILE;
      const H = ROWS * TILE;

      ctx.clearRect(0, 0, W, H);

      // 1. Rich Painterly Biome Tiles & Trees/Rocks
      for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
          WA.drawBiomeTile(ctx, mapDef.grid[y][x], x, y, TILE, mapDef, this.animTime);
        }
      }

      // 2. Animated Portal Glowing Gateways
      (mapDef.portals || []).forEach(p => {
        const locked = p.reqFlag && !this.state.flags[p.reqFlag];
        const pulse = 0.45 + Math.sin(this.animTime * 4.5) * 0.25;
        const px = p.x * TILE + TILE / 2;
        const py = p.y * TILE + TILE / 2;
        const g = ctx.createRadialGradient(px, py, 4, px, py, TILE * 0.58);
        g.addColorStop(0, locked ? `rgba(255, 65, 95, ${pulse})` : `rgba(255, 235, 110, ${pulse})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(p.x * TILE, p.y * TILE, TILE, TILE);

        // Directional Arrow Glyph
        ctx.fillStyle = locked ? '#ff8fa3' : '#fff8c9';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const glyph = locked ? '🔒' : (p.y === 0 ? '▲' : (p.y === ROWS - 1 ? '▼' : (p.x === 0 ? '◀' : '▶')));
        ctx.fillText(glyph, px, py);
      });

      // 3. Illustrated Town Facilities & Shrines
      (mapDef.facilities || []).forEach(f => {
        WA.drawFacility(ctx, f, TILE, this.animTime);
      });

      // 4. Y-Sorted Render Queue (Chests, NPCs, Wild Monsters, Boss, Bianca & Flora!)
      const drawables = [];

      // Treasure Chests
      (mapDef.chests || []).forEach(c => {
        if (this.state.openedChests[c.id]) return;
        const cx = c.x * TILE + TILE / 2;
        const cy = c.y * TILE + TILE / 2;
        drawables.push({
          y: cy,
          draw: () => WA.drawTreasureChest(ctx, cx, cy, this.animTime)
        });
      });

      // NPCs
      (mapDef.npcs || []).forEach(n => {
        const nx = n.x * TILE + TILE / 2;
        const ny = n.y * TILE + TILE / 2;
        drawables.push({
          y: ny,
          draw: () => WA.drawNpcSprite(ctx, nx, ny, n.name, this.animTime)
        });
      });

      // Roaming Wild Monsters (Real SVG Monster Art!)
      this.wildEntities.forEach(w => {
        const sp = window.MonstersData.MONSTERS[w.speciesId];
        const wx = w.visX * TILE + TILE / 2;
        const wy = w.visY * TILE + TILE / 2;
        drawables.push({
          y: wy,
          draw: () => WA.drawFieldMonster(ctx, wx, wy, w.speciesId, false, sp.name, w.facingLeft, this.animTime, sp.rank)
        });
      });

      // Area Boss (Giant Illustrated Boss!)
      if (mapDef.boss && !this.state.flags[mapDef.boss.flag]) {
        const b = mapDef.boss;
        const sp = window.MonstersData.MONSTERS[b.monsterId];
        const bx = b.x * TILE + TILE / 2;
        const by = b.y * TILE + TILE / 2;
        drawables.push({
          y: by + 6,
          draw: () => WA.drawFieldMonster(ctx, bx, by, b.monsterId, true, `👑 ${b.name}`, false, this.animTime, sp ? sp.rank : 'A')
        });
      }

      // Bianca, Flora & Debora Walking Together in a Classic 3-Heroine Train!
      const allHeroes = ['bianca', 'flora', 'debora'];
      const leaderHero = allHeroes.includes(this.state.leader) ? this.state.leader : 'bianca';
      const others = allHeroes.filter(h => h !== leaderHero);
      const lx = this.visPx * TILE + TILE / 2;
      const ly = this.visPy * TILE + TILE / 2;
      const fx = this.visPrevPx * TILE + TILE / 2;
      const fy = this.visPrevPy * TILE + TILE / 2;
      const f2x = this.visPrev2Px * TILE + TILE / 2;
      const f2y = this.visPrev2Py * TILE + TILE / 2;

      drawables.push({
        y: f2y,
        draw: () => WA.drawHeroChibi(ctx, f2x, f2y, others[1], this.follower2Facing, this.walkPhase + 2.8, false, this.animTime)
      });
      drawables.push({
        y: fy,
        draw: () => WA.drawHeroChibi(ctx, fx, fy, others[0], this.followerFacing, this.walkPhase + 1.4, false, this.animTime)
      });
      drawables.push({
        y: ly,
        draw: () => WA.drawHeroChibi(ctx, lx, ly, leaderHero, this.facing, this.walkPhase, true, this.animTime)
      });

      drawables.sort((a, b) => a.y - b.y);
      drawables.forEach(d => d.draw());

      // 5. Biome Atmospheric Floating Particles (Petals / Fireflies / Embers / Starlight)
      WA.drawBiomeAtmosphere(ctx, W, H, mapDef.theme, this.animTime);
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    window.MonstersApp = new MonstersGame();
  });
})();
