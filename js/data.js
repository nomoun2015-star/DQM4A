/* ==========================================================================
   data.js — 28 Monsters, Skills, Synthesis Recipes, Items, Arena & 5 Maps
   ========================================================================== */
(function () {
  'use strict';

  const RANK_ORDER = ['F', 'E', 'D', 'C', 'B', 'A', 'S', 'SS'];
  const RANK_COLORS = {
    F: '#9aa8b8',
    E: '#5cd68d',
    D: '#4db8ff',
    C: '#a77dff',
    B: '#ff9642',
    A: '#ff4f79',
    S: '#ffd94a',
    SS: '#5cf5ff'
  };

  // =========================================================================
  // SKILLS & SPELLS (Authentic DQM + Monster-Specific Physical Actions!)
  // =========================================================================
  const SKILLS = {
    mera:         { id: 'mera',         name: 'メラ',         mp: 2,  type: 'magic', target: 'one',  power: 24,  fx: 'fire', desc: '小さな火の玉で敵1体にダメージ' },
    merami:       { id: 'merami',       name: 'メラミ',       mp: 6,  type: 'magic', target: 'one',  power: 68,  fx: 'fire', desc: '激しい火球で敵1体に大ダメージ' },
    merazoma:     { id: 'merazoma',     name: 'メラゾーマ',   mp: 14, type: 'magic', target: 'one',  power: 145, fx: 'fire', desc: '極大の業火で敵1体を焼き尽くす' },
    hyado:        { id: 'hyado',        name: 'ヒャド',       mp: 3,  type: 'magic', target: 'one',  power: 28,  fx: 'ice',  desc: '氷の刃で敵1体にダメージ' },
    hyadaruko:    { id: 'hyadaruko',    name: 'ヒャダルコ',   mp: 8,  type: 'magic', target: 'all',  power: 52,  fx: 'ice',  desc: '吹雪で敵全体にダメージ' },
    mahyado:      { id: 'mahyado',      name: 'マヒャド',     mp: 16, type: 'magic', target: 'all',  power: 108, fx: 'ice',  desc: '絶対零度の吹雪で敵全体に大ダメージ' },
    bagima:       { id: 'bagima',       name: 'バギマ',       mp: 7,  type: 'magic', target: 'all',  power: 48,  fx: 'wind', desc: '真空の竜巻で敵全体にダメージ' },
    raidein:      { id: 'raidein',      name: 'ライデイン',   mp: 10, type: 'magic', target: 'one',  power: 96,  fx: 'bolt', desc: '聖なる雷撃で敵1体に大ダメージ' },
    gigadein:     { id: 'gigadein',     name: 'ギガデイン',   mp: 20, type: 'magic', target: 'all',  power: 138, fx: 'bolt', desc: '天を裂く雷嵐で敵全体に超ダメージ' },
    dark_nova:    { id: 'dark_nova',    name: '暗黒の波動',   mp: 15, type: 'magic', target: 'all',  power: 118, fx: 'dark', desc: '禍々しい闇の衝撃波で敵全体に大ダメージ' },

    // Monster-Specific Signature Physical Actions!
    tsume_hikkaki:{ id: 'tsume_hikkaki',name: 'するどいツメ', mp: 4,  type: 'phys',  target: 'one',  mult: 0.8, hits: 2, fx: 'claw',  verb: '鋭い爪で 2連続ひっかいた！', desc: '鋭い爪で素早く2連続ひっかき攻撃！' },
    kiba_kamitsuki:{id: 'kiba_kamitsuki',name:'猛獣のキバ',   mp: 6,  type: 'phys',  target: 'one',  mult: 1.48, debuffDef: true, fx: 'bite', verb: '鋭い牙で ガブリとかみついた！', desc: '強烈なかみつき攻撃＋相手の守備力ダウン！' },
    slime_press:  { id: 'slime_press',  name: 'ボディプレス', mp: 4,  type: 'phys',  target: 'one',  mult: 1.4,  fx: 'slam',  verb: '高く跳ねて ドスンと押し潰した！', desc: '高く飛び上がり体ごと押し潰す！' },
    golem_punch:  { id: 'golem_punch',  name: 'メガトンパンチ',mp: 6, type: 'phys',  target: 'one',  mult: 1.72, fx: 'smash', verb: '大地を砕く剛腕を 振り下ろした！', desc: '渾身の剛腕パンチで敵1体を粉砕！' },
    laser_blade:  { id: 'laser_blade',  name: 'レーザー斬り', mp: 7,  type: 'phys',  target: 'one',  mult: 0.88, hits: 2, fx: 'slash', verb: '光の刃で 2連続斬りつけた！', desc: '光の剣による超高速X字2連斬撃！' },
    wing_dive:    { id: 'wing_dive',    name: 'きりもみダイブ',mp: 5, type: 'phys',  target: 'one',  mult: 1.46, fx: 'dive',  verb: '旋風を纏って 急降下突進した！', desc: '空中から鋭く急降下して敵を貫く！' },
    holy_horn:    { id: 'holy_horn',    name: 'ホーリーホーン',mp: 8, type: 'phys',  target: 'one',  mult: 1.65, fx: 'holy',  verb: '聖なる光の角で 貫いた！', desc: '聖光を纏った角の一撃で敵1体を貫く！' },

    renzoku:      { id: 'renzoku',      name: 'れんぞくぎり', mp: 4,  type: 'phys',  target: 'one',  mult: 0.76, hits: 2, fx: 'slash', verb: '素早い連撃を 叩き込んだ！', desc: '素早い2連続攻撃で敵1体にダメージ' },
    majin_giri:   { id: 'majin_giri',   name: 'まじん斬り',   mp: 6,  type: 'crit',  target: 'one',  mult: 2.3,  fx: 'smash', verb: '渾身のまじん斬りを 放った！', desc: '命中率65%だが当たれば会心の一撃！（メタル系にも有効）' },
    shinkuha:     { id: 'shinkuha',     name: 'しんくうは',   mp: 8,  type: 'phys',  target: 'all',  mult: 0.95, fx: 'wind',  verb: '真空の刃を 放った！', desc: '烈風の衝撃波で敵全体に物理ダメージ' },
    gigaslash:    { id: 'gigaslash',    name: 'ギガスラッシュ', mp: 18, type: 'phys', target: 'all', mult: 1.55, fx: 'slash', verb: '雷光を纏った剣撃で 薙ぎ払った！', desc: '聖なる雷光を纏った剣撃で敵全体に超ダメージ' },

    hinoki_breath:{ id: 'hinoki_breath',name: 'かえんの息',   mp: 5,  type: 'breath',target: 'all',  power: 38,  fx: 'breath_fire', verb: '激しい炎の息を 吐き出した！', desc: '熱い炎を吐き敵全体にダメージ' },
    shakunetsu:   { id: 'shakunetsu',   name: 'しゃくねつ',   mp: 14, type: 'breath',target: 'all',  power: 112, fx: 'breath_fire', verb: '灼熱の炎を 吹き荒らした！', desc: '灼熱の炎で敵全体を焼き払う' },
    kagayaku_iki: { id: 'kagayaku_iki', name: 'かがやく息',   mp: 16, type: 'breath',target: 'all',  power: 126, fx: 'breath_ice',  verb: 'まばゆい極寒の息を 放った！', desc: '神々しい極寒のブレスで敵全体に大ダメージ' },

    hoimi:        { id: 'hoimi',        name: 'ホイミ',       mp: 3,  type: 'heal',  target: 'ally', power: 42,  fx: 'heal',  desc: '味方1体のHPを回復' },
    behoimi:      { id: 'behoimi',      name: 'ベホイミ',     mp: 7,  type: 'heal',  target: 'ally', power: 110, fx: 'heal',  desc: '味方1体のHPを大きく回復' },
    behomara:     { id: 'behomara',     name: 'ベホマラー',   mp: 14, type: 'heal',  target: 'allies',power: 98, fx: 'heal',  desc: '味方全員のHPを大きく回復' },
    zaoral:       { id: 'zaoral',       name: 'ザオラル',     mp: 12, type: 'revive',target: 'dead', power: 0.6, fx: 'heal',  desc: '倒れた仲間1体をHP60%で復活させる' },
    baikiruto:    { id: 'baikiruto',    name: 'バイキルト',   mp: 6,  type: 'buff',  target: 'ally', stat: 'atk',fx: 'buff',  desc: '味方1体の攻撃力を大きく上昇' },
    sukara:       { id: 'sukara',       name: 'スクルト',     mp: 6,  type: 'buff',  target: 'allies',stat: 'def',fx: 'buff', desc: '味方全員の守備力を上昇' },
    rukani:       { id: 'rukani',       name: 'ルカナン',     mp: 5,  type: 'debuff',target: 'all',  stat: 'def',fx: 'debuff',desc: '敵全体の守備力を下げる' }
  };

  // Monster-Specific Normal Attack Motions, VFX & Vivid Action Verbs!
  function getNormalAttackProfile(speciesId) {
    const m = MONSTERS[speciesId];
    if (!m) return { fx: 'slash', motion: 'lunge', sfx: 'hit', verb: '攻撃した！' };
    if (['baby_panther', 'killer_panther', 'furrat'].includes(speciesId)) {
      return Math.random() < 0.55
        ? { fx: 'claw', motion: 'lunge', sfx: 'claw', verb: '鋭い爪で ひっかいた！' }
        : { fx: 'bite', motion: 'lunge', sfx: 'bite', verb: '鋭い牙で ガブリとかみついた！' };
    }
    if (['dragon_kids', 'battle_rex', 'great_dragon', 'metal_dragon', 'dragonlord', 'dark_valga', 'starfall_dragon'].includes(speciesId)) {
      return Math.random() < 0.55
        ? { fx: 'bite', motion: 'lunge', sfx: 'bite', verb: '強靭な牙で かみ砕いた！' }
        : { fx: 'claw', motion: 'lunge', sfx: 'claw', verb: '鋭い竜爪で 引き裂いた！' };
    }
    if (['slime', 'heal_slime', 'metal_slime', 'king_slime', 'liquid_metal', 'metal_king'].includes(speciesId)) {
      return { fx: 'slam', motion: 'hop', sfx: 'slam', verb: 'ぷるんと跳ねて 体当たりした！' };
    }
    if (['golem', 'gold_golem', 'gigantes'].includes(speciesId)) {
      return { fx: 'smash', motion: 'lunge', sfx: 'smash', verb: '巨大な剛腕を 振り下ろした！' };
    }
    if (['wandering_armor', 'killer_machine', 'super_killer', 'leo_sword'].includes(speciesId)) {
      return { fx: 'slash', motion: 'lunge', sfx: 'slash', verb: '鋭い剣で 斬りつけた！' };
    }
    if (['dracky', 'momon', 'chimera', 'rainbow_bird', 'pixie'].includes(speciesId)) {
      return { fx: 'dive', motion: 'lunge', sfx: 'claw', verb: '素早く急降下して 突進した！' };
    }
    if (speciesId === 'unicorn') {
      return { fx: 'holy', motion: 'lunge', sfx: 'slash', verb: '輝く一角で 突き上げた！' };
    }
    return { fx: 'dark', motion: 'cast', sfx: 'spell', verb: '闇の魔撃を 放った！' };
  }

  // =========================================================================
  // 28 MONSTERS ACROSS 6 FAMILIES & RANKS F -> SS
  // =========================================================================
  const MONSTERS = {
    // --- SLIME FAMILY ---
    slime: {
      id: 'slime', name: 'スライム', family: 'スライム', rank: 'F',
      base: { hp: 28, mp: 10, atk: 14, def: 12, agi: 14, wis: 12 },
      growth: { hp: 5.5, mp: 2.2, atk: 3.1, def: 2.6, agi: 3.0, wis: 2.4 },
      exp: 14, gold: 10, catchDiff: 18,
      learn: [{ lv: 1, skill: 'slime_press' }, { lv: 3, skill: 'mera' }, { lv: 6, skill: 'hoimi' }, { lv: 10, skill: 'rukani' }],
      desc: 'ぷるぷるした青い魔物。とても懐きやすく、配合のベースにも最適！'
    },
    heal_slime: {
      id: 'heal_slime', name: 'ホイミスライム', family: 'スライム', rank: 'E',
      base: { hp: 34, mp: 22, atk: 13, def: 14, agi: 16, wis: 20 },
      growth: { hp: 6.0, mp: 4.5, atk: 2.4, def: 3.0, agi: 3.2, wis: 4.2 },
      exp: 24, gold: 16, catchDiff: 24,
      learn: [{ lv: 1, skill: 'hoimi' }, { lv: 6, skill: 'behoimi' }, { lv: 12, skill: 'behomara' }],
      desc: '回復呪文の名手。パーティに1体いるだけで冒険がぐっと安定する！'
    },
    metal_slime: {
      id: 'metal_slime', name: 'メタルスライム', family: 'スライム', rank: 'D',
      base: { hp: 22, mp: 24, atk: 18, def: 72, agi: 48, wis: 24 },
      growth: { hp: 3.8, mp: 4.0, atk: 3.4, def: 9.5, agi: 6.5, wis: 4.0 },
      exp: 240, gold: 45, catchDiff: 52, isMetal: true,
      learn: [{ lv: 1, skill: 'mera' }, { lv: 6, skill: 'sukara' }, { lv: 11, skill: 'merami' }],
      desc: '硬い金属の体を持つレアモンスター。倒すと莫大な経験値が手に入る！'
    },
    king_slime: {
      id: 'king_slime', name: 'キングスライム', family: 'スライム', rank: 'C',
      base: { hp: 72, mp: 28, atk: 34, def: 34, agi: 22, wis: 28 },
      growth: { hp: 11.5, mp: 4.5, atk: 5.5, def: 5.8, agi: 3.6, wis: 4.5 },
      exp: 95, gold: 80, catchDiff: 40,
      learn: [{ lv: 1, skill: 'slime_press' }, { lv: 4, skill: 'behoimi' }, { lv: 8, skill: 'sukara' }, { lv: 12, skill: 'behomara' }],
      desc: 'スライムたちの王。スライム同士の配合でも誕生する頼もしい守護神！'
    },
    liquid_metal: {
      id: 'liquid_metal', name: 'はぐれメタル', family: 'スライム', rank: 'A',
      base: { hp: 36, mp: 46, atk: 32, def: 115, agi: 82, wis: 45 },
      growth: { hp: 5.2, mp: 6.2, atk: 5.0, def: 13.0, agi: 9.2, wis: 6.4 },
      exp: 760, gold: 120, catchDiff: 66, isMetal: true,
      learn: [{ lv: 1, skill: 'merami' }, { lv: 6, skill: 'hyadaruko' }, { lv: 12, skill: 'merazoma' }],
      desc: '伝説級の経験値を持つ銀のスライム。呪文耐性と守備力は圧巻！'
    },
    metal_king: {
      id: 'metal_king', name: 'メタルキング', family: 'スライム', rank: 'S',
      base: { hp: 96, mp: 64, atk: 54, def: 145, agi: 88, wis: 62 },
      growth: { hp: 12.5, mp: 7.5, atk: 7.4, def: 15.0, agi: 9.8, wis: 7.6 },
      exp: 1400, gold: 300, catchDiff: 78, isMetal: true,
      learn: [{ lv: 1, skill: 'behomara' }, { lv: 5, skill: 'mahyado' }, { lv: 10, skill: 'zaoral' }, { lv: 14, skill: 'gigadein' }],
      desc: '鉄壁の守りと王者の風格を兼ね備えた最高位スライム。配合で誕生！'
    },

    // --- BEAST FAMILY ---
    furrat: {
      id: 'furrat', name: 'ファーラット', family: '魔獣', rank: 'F',
      base: { hp: 30, mp: 10, atk: 17, def: 12, agi: 18, wis: 10 },
      growth: { hp: 5.8, mp: 2.0, atk: 3.6, def: 2.5, agi: 3.8, wis: 2.0 },
      exp: 16, gold: 12, catchDiff: 20,
      learn: [{ lv: 1, skill: 'tsume_hikkaki' }, { lv: 5, skill: 'rukani' }],
      desc: 'もふもふの毛並みと素早さが自慢の草原の魔獣。'
    },
    baby_panther: {
      id: 'baby_panther', name: 'ベビーパンサー', family: '魔獣', rank: 'E',
      base: { hp: 38, mp: 12, atk: 24, def: 15, agi: 26, wis: 12 },
      growth: { hp: 7.2, mp: 2.4, atk: 4.8, def: 3.1, agi: 5.0, wis: 2.3 },
      exp: 28, gold: 18, catchDiff: 24,
      learn: [{ lv: 1, skill: 'tsume_hikkaki' }, { lv: 3, skill: 'kiba_kamitsuki' }, { lv: 7, skill: 'baikiruto' }, { lv: 11, skill: 'shinkuha' }],
      desc: 'ビアンカのリボンが似合う勇敢な子ヒョウ。配合で伝説の姿へ進化！'
    },
    killer_panther: {
      id: 'killer_panther', name: 'キラーパンサー', family: '魔獣', rank: 'B',
      base: { hp: 82, mp: 24, atk: 54, def: 34, agi: 58, wis: 24 },
      growth: { hp: 12.2, mp: 3.6, atk: 8.4, def: 5.2, agi: 8.6, wis: 3.6 },
      exp: 180, gold: 110, catchDiff: 48,
      learn: [{ lv: 1, skill: 'tsume_hikkaki' }, { lv: 3, skill: 'kiba_kamitsuki' }, { lv: 7, skill: 'baikiruto' }, { lv: 11, skill: 'shinkuha' }, { lv: 15, skill: 'gigaslash' }],
      desc: '疾風のごとき速さと鋭い牙を持つ魔獣の誇り。ビアンカ最愛の相棒！'
    },
    unicorn: {
      id: 'unicorn', name: 'ユニコーン', family: '魔獣', rank: 'B',
      base: { hp: 74, mp: 48, atk: 34, def: 36, agi: 48, wis: 52 },
      growth: { hp: 10.5, mp: 7.2, atk: 5.2, def: 5.5, agi: 7.0, wis: 8.0 },
      exp: 170, gold: 100, catchDiff: 46,
      learn: [{ lv: 1, skill: 'holy_horn' }, { lv: 4, skill: 'behoimi' }, { lv: 8, skill: 'behomara' }, { lv: 12, skill: 'zaoral' }],
      desc: '清らかな一角を持つ聖獣。回復と蘇生で仲間を奇跡のように支える。'
    },
    leo_sword: {
      id: 'leo_sword', name: '聖獣レオソード', family: '魔獣', rank: 'S',
      base: { hp: 124, mp: 54, atk: 76, def: 56, agi: 72, wis: 52 },
      growth: { hp: 16.0, mp: 7.0, atk: 10.8, def: 7.8, agi: 9.6, wis: 6.8 },
      exp: 600, gold: 320, catchDiff: 80,
      learn: [{ lv: 1, skill: 'baikiruto' }, { lv: 5, skill: 'raidein' }, { lv: 9, skill: 'gigaslash' }, { lv: 14, skill: 'behomara' }],
      desc: '聖剣を携えた白銀の獅子王。キラーパンサー×ユニコーンの奇跡の配合！'
    },

    // --- DRAGON FAMILY ---
    dragon_kids: {
      id: 'dragon_kids', name: 'ドラゴンキッズ', family: 'ドラゴン', rank: 'D',
      base: { hp: 48, mp: 16, atk: 28, def: 24, agi: 22, wis: 16 },
      growth: { hp: 8.6, mp: 3.0, atk: 5.2, def: 4.5, agi: 4.0, wis: 3.0 },
      exp: 46, gold: 30, catchDiff: 30,
      learn: [{ lv: 1, skill: 'kiba_kamitsuki' }, { lv: 4, skill: 'hinoki_breath' }, { lv: 9, skill: 'mera' }],
      desc: '元気いっぱいのちびドラゴン。ブレス攻撃が得意で成長性抜群！'
    },
    chimera: {
      id: 'chimera', name: 'キメラ', family: 'ドラゴン', rank: 'D',
      base: { hp: 44, mp: 26, atk: 24, def: 20, agi: 32, wis: 26 },
      growth: { hp: 7.8, mp: 4.4, atk: 4.4, def: 3.8, agi: 5.6, wis: 4.8 },
      exp: 48, gold: 32, catchDiff: 30,
      learn: [{ lv: 1, skill: 'wing_dive' }, { lv: 4, skill: 'hinoki_breath' }, { lv: 8, skill: 'hoimi' }, { lv: 11, skill: 'bagima' }],
      desc: '翼と炎の息をあわせ持つ怪鳥。回復もこなす器用な冒険仲間。'
    },
    battle_rex: {
      id: 'battle_rex', name: 'バトルレックス', family: 'ドラゴン', rank: 'C',
      base: { hp: 74, mp: 20, atk: 46, def: 36, agi: 28, wis: 18 },
      growth: { hp: 11.8, mp: 3.2, atk: 7.6, def: 6.0, agi: 4.4, wis: 3.0 },
      exp: 115, gold: 76, catchDiff: 42,
      learn: [{ lv: 1, skill: 'hinoki_breath' }, { lv: 5, skill: 'majin_giri' }, { lv: 10, skill: 'shakunetsu' }],
      desc: '紅蓮の鱗を持つ戦士の竜。圧倒的な攻撃力と豪快なブレスが持ち味！'
    },
    great_dragon: {
      id: 'great_dragon', name: 'グレイトドラゴン', family: 'ドラゴン', rank: 'B',
      base: { hp: 96, mp: 34, atk: 56, def: 48, agi: 42, wis: 34 },
      growth: { hp: 14.0, mp: 5.0, atk: 8.6, def: 7.4, agi: 6.2, wis: 5.0 },
      exp: 210, gold: 135, catchDiff: 50,
      learn: [{ lv: 1, skill: 'hyadaruko' }, { lv: 5, skill: 'shakunetsu' }, { lv: 11, skill: 'kagayaku_iki' }],
      desc: '蒼く輝く古龍。灼熱と極寒の両ブレスを操る頼もしき主戦力！'
    },
    metal_dragon: {
      id: 'metal_dragon', name: 'メタルドラゴン', family: 'ドラゴン', rank: 'A',
      base: { hp: 108, mp: 36, atk: 66, def: 74, agi: 44, wis: 34 },
      growth: { hp: 14.8, mp: 5.2, atk: 9.6, def: 10.2, agi: 6.4, wis: 4.8 },
      exp: 320, gold: 210, catchDiff: 58,
      learn: [{ lv: 1, skill: 'renzoku' }, { lv: 5, skill: 'shakunetsu' }, { lv: 10, skill: 'gigaslash' }],
      desc: '鋼鉄の装甲を纏う機械竜。高い守備力と強力な範囲攻撃を誇る！'
    },
    rainbow_bird: {
      id: 'rainbow_bird', name: 'にじくじゃく', family: 'ドラゴン', rank: 'A',
      base: { hp: 94, mp: 62, atk: 44, def: 46, agi: 64, wis: 68 },
      growth: { hp: 13.0, mp: 8.8, atk: 6.6, def: 6.8, agi: 8.8, wis: 9.6 },
      exp: 310, gold: 220, catchDiff: 56,
      learn: [{ lv: 1, skill: 'merami' }, { lv: 5, skill: 'behomara' }, { lv: 9, skill: 'kagayaku_iki' }, { lv: 13, skill: 'gigadein' }],
      desc: '七色の羽根が輝く神鳥。最強クラスの呪文と回復を操る！'
    },
    dragonlord: {
      id: 'dragonlord', name: '竜王・真龍', family: '？？？', rank: 'S',
      base: { hp: 138, mp: 68, atk: 78, def: 64, agi: 58, wis: 68 },
      growth: { hp: 17.5, mp: 8.6, atk: 11.2, def: 8.8, agi: 7.8, wis: 9.2 },
      exp: 700, gold: 400, catchDiff: 85,
      learn: [{ lv: 1, skill: 'shakunetsu' }, { lv: 5, skill: 'merazoma' }, { lv: 10, skill: 'kagayaku_iki' }, { lv: 14, skill: 'gigaslash' }],
      desc: '闇と炎を統べる伝説の竜王。グレイトドラゴン×アークデーモンで降臨！'
    },
    starfall_dragon: {
      id: 'starfall_dragon', name: '星降りの神龍', family: '？？？', rank: 'SS',
      base: { hp: 168, mp: 92, atk: 88, def: 78, agi: 78, wis: 88 },
      growth: { hp: 20.0, mp: 10.5, atk: 12.6, def: 10.6, agi: 10.2, wis: 11.5 },
      exp: 1200, gold: 800, catchDiff: 95,
      learn: [{ lv: 1, skill: 'gigadein' }, { lv: 5, skill: 'behomara' }, { lv: 9, skill: 'kagayaku_iki' }, { lv: 12, skill: 'gigaslash' }],
      desc: '星々の祈りから生まれる究極の神龍。にじくじゃく×竜王・真龍の究極配合！'
    },

    // --- MATERIAL FAMILY ---
    golem: {
      id: 'golem', name: 'ゴーレム', family: '物質', rank: 'D',
      base: { hp: 64, mp: 10, atk: 34, def: 36, agi: 12, wis: 10 },
      growth: { hp: 11.2, mp: 1.8, atk: 6.2, def: 6.4, agi: 2.2, wis: 1.8 },
      exp: 52, gold: 36, catchDiff: 32,
      learn: [{ lv: 1, skill: 'golem_punch' }, { lv: 5, skill: 'majin_giri' }, { lv: 9, skill: 'sukara' }],
      desc: '煉瓦の巨体を持つ守護者。圧倒的なHPとパワーで前衛を任される！'
    },
    wandering_armor: {
      id: 'wandering_armor', name: 'さまようよろい', family: '物質', rank: 'C',
      base: { hp: 66, mp: 18, atk: 40, def: 40, agi: 26, wis: 18 },
      growth: { hp: 10.2, mp: 3.0, atk: 6.8, def: 6.6, agi: 4.2, wis: 3.0 },
      exp: 86, gold: 64, catchDiff: 38,
      learn: [{ lv: 1, skill: 'renzoku' }, { lv: 5, skill: 'rukani' }, { lv: 10, skill: 'majin_giri' }],
      desc: '闘志が宿った騎士の鎧。キラーマシン配合の重要な素材！'
    },
    killer_machine: {
      id: 'killer_machine', name: 'キラーマシン', family: '物質', rank: 'B',
      base: { hp: 86, mp: 26, atk: 58, def: 52, agi: 46, wis: 24 },
      growth: { hp: 12.6, mp: 3.8, atk: 9.0, def: 7.8, agi: 6.8, wis: 3.6 },
      exp: 195, gold: 130, catchDiff: 50,
      learn: [{ lv: 1, skill: 'laser_blade' }, { lv: 5, skill: 'majin_giri' }, { lv: 9, skill: 'hyadaruko' }, { lv: 13, skill: 'gigaslash' }],
      desc: '剣と弓を備えた戦闘機械。超火力の物理アタッカーとして大人気！'
    },
    gold_golem: {
      id: 'gold_golem', name: 'ゴールデンゴーレム', family: '物質', rank: 'A',
      base: { hp: 118, mp: 28, atk: 68, def: 72, agi: 24, wis: 24 },
      growth: { hp: 16.5, mp: 4.0, atk: 9.8, def: 10.2, agi: 3.8, wis: 3.6 },
      exp: 300, gold: 420, catchDiff: 56,
      learn: [{ lv: 1, skill: 'majin_giri' }, { lv: 5, skill: 'sukara' }, { lv: 9, skill: 'baikiruto' }, { lv: 13, skill: 'shinkuha' }],
      desc: '純金でできた豪華な巨人。倒すと大金が手に入る上、戦闘力も一級品！'
    },
    super_killer: {
      id: 'super_killer', name: 'スーパーキラーマシン', family: '物質', rank: 'S',
      base: { hp: 132, mp: 46, atk: 84, def: 76, agi: 64, wis: 40 },
      growth: { hp: 16.8, mp: 6.0, atk: 12.0, def: 10.4, agi: 8.6, wis: 5.4 },
      exp: 680, gold: 380, catchDiff: 84,
      learn: [{ lv: 1, skill: 'renzoku' }, { lv: 5, skill: 'baikiruto' }, { lv: 9, skill: 'gigaslash' }, { lv: 13, skill: 'mahyado' }],
      desc: '古代技術の結晶。キラーマシン×ゴールデンゴーレムで誕生する最強兵器！'
    },

    // --- DEMON / FAIRY / BOSS FAMILY ---
    dracky: {
      id: 'dracky', name: 'ドラキー', family: '悪魔', rank: 'F',
      base: { hp: 26, mp: 16, atk: 14, def: 11, agi: 19, wis: 16 },
      growth: { hp: 5.2, mp: 3.4, atk: 2.8, def: 2.3, agi: 4.0, wis: 3.6 },
      exp: 15, gold: 11, catchDiff: 19,
      learn: [{ lv: 1, skill: 'wing_dive' }, { lv: 3, skill: 'hyado' }, { lv: 7, skill: 'rukani' }, { lv: 11, skill: 'hyadaruko' }],
      desc: '夜空を飛び回るかわいいコウモリ魔物。素早く呪文を放つ。'
    },
    momon: {
      id: 'momon', name: 'モーモン', family: '悪魔', rank: 'F',
      base: { hp: 29, mp: 18, atk: 15, def: 13, agi: 17, wis: 17 },
      growth: { hp: 5.6, mp: 3.6, atk: 3.0, def: 2.7, agi: 3.5, wis: 3.6 },
      exp: 16, gold: 12, catchDiff: 18,
      learn: [{ lv: 1, skill: 'hoimi' }, { lv: 5, skill: 'mera' }, { lv: 10, skill: 'bagima' }],
      desc: 'ふわふわ愛らしい小悪魔。フローラも思わず笑顔になる癒やし系！'
    },
    pixie: {
      id: 'pixie', name: 'ピクシー', family: '悪魔', rank: 'D',
      base: { hp: 38, mp: 34, atk: 18, def: 18, agi: 34, wis: 34 },
      growth: { hp: 6.8, mp: 5.8, atk: 3.2, def: 3.4, agi: 5.8, wis: 6.2 },
      exp: 46, gold: 34, catchDiff: 30,
      learn: [{ lv: 1, skill: 'bagima' }, { lv: 5, skill: 'behoimi' }, { lv: 10, skill: 'raidein' }],
      desc: '湖畔に棲む魔法の妖精。フローラとの相性も抜群な呪文アタッカー！'
    },
    gigantes: {
      id: 'gigantes', name: 'ギガンテス', family: '悪魔', rank: 'B',
      base: { hp: 104, mp: 16, atk: 60, def: 38, agi: 26, wis: 14 },
      growth: { hp: 15.2, mp: 2.6, atk: 9.2, def: 5.8, agi: 4.2, wis: 2.2 },
      exp: 190, gold: 125, catchDiff: 48,
      learn: [{ lv: 1, skill: 'golem_punch' }, { lv: 5, skill: 'majin_giri' }, { lv: 9, skill: 'baikiruto' }],
      desc: '巨大こんぼうを振るう一つ目の豪傑。一撃の破壊力は桁違い！'
    },
    arch_demon: {
      id: 'arch_demon', name: 'アークデーモン', family: '悪魔', rank: 'B',
      base: { hp: 90, mp: 48, atk: 50, def: 44, agi: 40, wis: 52 },
      growth: { hp: 13.0, mp: 7.2, atk: 7.8, def: 6.6, agi: 6.0, wis: 7.8 },
      exp: 205, gold: 140, catchDiff: 50,
      learn: [{ lv: 1, skill: 'merami' }, { lv: 6, skill: 'shakunetsu' }, { lv: 11, skill: 'merazoma' }],
      desc: '紅蓮の翼を持つ大悪魔。強力な炎呪文と竜王配合の鍵を握る存在！'
    },
    dark_valga: {
      id: 'dark_valga', name: '魔竜ヴァルガ', family: '？？？', rank: 'A',
      base: { hp: 126, mp: 54, atk: 68, def: 56, agi: 52, wis: 56 },
      growth: { hp: 16.0, mp: 7.5, atk: 9.8, def: 8.2, agi: 7.2, wis: 7.8 },
      exp: 420, gold: 280, catchDiff: 72,
      learn: [{ lv: 1, skill: 'shakunetsu' }, { lv: 6, skill: 'mahyado' }, { lv: 11, skill: 'gigaslash' }],
      desc: '古龍の谷を支配していた漆黒の魔竜。星降りの門を守護する強敵。'
    },
    zoma_eclipse: {
      id: 'zoma_eclipse', name: '魔王ゾーマ・エクリプス', family: '？？？', rank: 'SS',
      base: { hp: 160, mp: 88, atk: 82, def: 74, agi: 72, wis: 86 },
      growth: { hp: 19.0, mp: 10.0, atk: 11.8, def: 10.0, agi: 9.6, wis: 11.2 },
      exp: 1500, gold: 1000, catchDiff: 99,
      learn: [{ lv: 1, skill: 'dark_nova' }, { lv: 5, skill: 'mahyado' }, { lv: 9, skill: 'kagayaku_iki' }, { lv: 13, skill: 'gigadein' }],
      desc: '星降りの聖殿の最奥で世界を闇に染めようとする大魔王。'
    }
  };

  // =========================================================================
  // SPECIAL SYNTHESIS RECIPES (配合レシピ — Order Independent!)
  // =========================================================================
  const SPECIAL_RECIPES = [
    { a: 'slime', b: 'slime', result: 'king_slime', hint: 'スライム × スライム → キングスライム (C)' },
    { a: 'baby_panther', b: 'dragon_kids', result: 'killer_panther', hint: 'ベビーパンサー × ドラゴンキッズ → キラーパンサー (B)' },
    { a: 'baby_panther', b: 'furrat', result: 'killer_panther', hint: 'ベビーパンサー × ファーラット → キラーパンサー (B)' },
    { a: 'golem', b: 'wandering_armor', result: 'killer_machine', hint: 'ゴーレム × さまようよろい → キラーマシン (B)' },
    { a: 'dragon_kids', b: 'battle_rex', result: 'great_dragon', hint: 'ドラゴンキッズ × バトルレックス → グレイトドラゴン (B)' },
    { a: 'chimera', b: 'pixie', result: 'rainbow_bird', hint: 'キメラ × ピクシー → にじくじゃく (A)' },
    { a: 'king_slime', b: 'metal_slime', result: 'metal_king', hint: 'キングスライム × メタルスライム → メタルキング (S)' },
    { a: 'king_slime', b: 'liquid_metal', result: 'metal_king', hint: 'キングスライム × はぐれメタル → メタルキング (S)' },
    { a: 'killer_panther', b: 'unicorn', result: 'leo_sword', hint: 'キラーパンサー × ユニコーン → 聖獣レオソード (S)' },
    { a: 'great_dragon', b: 'arch_demon', result: 'dragonlord', hint: 'グレイトドラゴン × アークデーモン → 竜王・真龍 (S)' },
    { a: 'killer_machine', b: 'gold_golem', result: 'super_killer', hint: 'キラーマシン × ゴールデンゴーレム → スーパーキラーマシン (S)' },
    { a: 'rainbow_bird', b: 'dragonlord', result: 'starfall_dragon', hint: 'にじくじゃく × 竜王・真龍 → 星降りの神龍 (SS)' }
  ];

  // Universal Synthesis Candidate Resolver (always gives 2-3 fun choices!)
  function getSynthesisCandidates(idA, idB) {
    const mA = MONSTERS[idA];
    const mB = MONSTERS[idB];
    if (!mA || !mB) return [];

    const results = [];
    const pushUnique = id => {
      if (id && MONSTERS[id] && !results.includes(id)) results.push(id);
    };

    // 1. Check Special Recipes
    for (const r of SPECIAL_RECIPES) {
      if ((r.a === idA && r.b === idB) || (r.a === idB && r.b === idA)) {
        pushUnique(r.result);
      }
    }

    // 2. Family-based rank-up candidates (average rank + 1)
    const rA = RANK_ORDER.indexOf(mA.rank);
    const rB = RANK_ORDER.indexOf(mB.rank);
    const targetIdx = Math.min(RANK_ORDER.indexOf('A'), Math.max(rA, rB) + (rA === rB ? 1 : 0));

    const findBestInFamily = (family, desiredIdx) => {
      const pool = Object.values(MONSTERS).filter(m => m.family === family && m.id !== 'zoma_eclipse' && m.id !== 'starfall_dragon');
      pool.sort((x, y) => Math.abs(RANK_ORDER.indexOf(x.rank) - desiredIdx) - Math.abs(RANK_ORDER.indexOf(y.rank) - desiredIdx));
      return pool.find(m => m.id !== idA && m.id !== idB) || pool[0];
    };

    const candA = findBestInFamily(mA.family, targetIdx);
    const candB = findBestInFamily(mB.family, targetIdx);
    if (candA) pushUnique(candA.id);
    if (candB) pushUnique(candB.id);

    // 3. Cross-family surprise candidate
    const crossPool = Object.values(MONSTERS).filter(m =>
      RANK_ORDER.indexOf(m.rank) === Math.min(RANK_ORDER.indexOf('A'), Math.max(1, targetIdx)) &&
      m.id !== 'zoma_eclipse' && m.id !== 'starfall_dragon'
    );
    if (crossPool.length > 0 && results.length < 3) {
      const idx = (idA.length + idB.length) % crossPool.length;
      pushUnique(crossPool[idx].id);
    }

    return results.slice(0, 3);
  }

  // =========================================================================
  // ITEMS & MEATS
  // =========================================================================
  const ITEMS = {
    yakuso:    { id: 'yakuso',    name: 'やくそう',         price: 15,  kind: 'heal',   power: 45,  desc: '仲間1体のHPを45回復' },
    jou_yakuso:{ id: 'jou_yakuso',name: '上やくそう',       price: 55,  kind: 'heal',   power: 120, desc: '仲間1体のHPを120回復' },
    seisui:    { id: 'seisui',    name: 'まほうのせいすい', price: 80,  kind: 'mp',     power: 35,  desc: '仲間1体のMPを35回復' },
    sekaizu:   { id: 'sekaizu',   name: 'せかいじゅの葉',   price: 220, kind: 'revive', power: 1.0, desc: '倒れた仲間1体を完全復活' },
    esa:       { id: 'esa',       name: 'まもののエサ',     price: 30,  kind: 'meat',   bonus: 14,  desc: '野生モンスターに与えてスカウト率+14%' },
    kunsei:    { id: 'kunsei',    name: 'くんせいにく',     price: 90,  kind: 'meat',   bonus: 28,  desc: '香ばしい肉でスカウト率+28%' },
    shimofuri: { id: 'shimofuri', name: 'しもふりにく',     price: 260, kind: 'meat',   bonus: 48,  desc: '最高級肉！スカウト率が一気に+48%！' }
  };

  // =========================================================================
  // ARENA TOURNAMENT CUPS (格闘場 — Rank E -> S)
  // =========================================================================
  const ARENA_CUPS = [
    {
      id: 'E', name: 'Eクラス杯（新人マスター）', rewardGold: 180, rewardItem: 'kunsei', rewardQty: 2,
      enemies: [{ id: 'slime', lv: 5 }, { id: 'dracky', lv: 5 }, { id: 'furrat', lv: 6 }]
    },
    {
      id: 'D', name: 'Dクラス杯（草原の覇者）', rewardGold: 360, rewardItem: 'kunsei', rewardQty: 3,
      enemies: [{ id: 'baby_panther', lv: 9 }, { id: 'heal_slime', lv: 9 }, { id: 'dragon_kids', lv: 10 }]
    },
    {
      id: 'C', name: 'Cクラス杯（遺跡の挑戦者）', rewardGold: 650, rewardItem: 'shimofuri', rewardQty: 1,
      enemies: [{ id: 'king_slime', lv: 13 }, { id: 'golem', lv: 13 }, { id: 'pixie', lv: 13 }]
    },
    {
      id: 'B', name: 'Bクラス杯（炎の猛者たち）', rewardGold: 1200, rewardItem: 'shimofuri', rewardQty: 2,
      enemies: [{ id: 'killer_panther', lv: 18 }, { id: 'killer_machine', lv: 18 }, { id: 'unicorn', lv: 18 }]
    },
    {
      id: 'A', name: 'Aクラス杯（古龍の試練）', rewardGold: 2200, rewardItem: 'sekaizu', rewardQty: 2,
      enemies: [{ id: 'great_dragon', lv: 23 }, { id: 'arch_demon', lv: 23 }, { id: 'rainbow_bird', lv: 24 }]
    },
    {
      id: 'S', name: 'Sクラス杯（星降りの頂点）', rewardGold: 5000, rewardItem: 'shimofuri', rewardQty: 3,
      enemies: [{ id: 'leo_sword', lv: 29 }, { id: 'super_killer', lv: 29 }, { id: 'dragonlord', lv: 30 }]
    }
  ];

  // =========================================================================
  // 5 OVERWORLD MAPS (18 cols x 13 rows)
  // Tile codes:
  //   '.' grass/floor, 'p' path, 'w' water/lava, '#' tree/wall/rock, 'b' bridge,
  //   'H' healing spring, 'S' synthesis shrine, 'M' shop, 'A' arena, 'R' ranch/leader
  // =========================================================================
  const MAPS = {
    town: {
      id: 'town',
      name: 'アルカパの聖域（拠点）',
      subtitle: 'Monster Sanctuary',
      theme: 'town',
      bgm: 'town',
      palette: { floor: '#4ba34c', path: '#d8be8a', wall: '#286330', water: '#3488d1', accent: '#62bf5e' },
      grid: [
        '########pp########',
        '#......pppp......#',
        '#..SS..pppp..AA..#',
        '#..SS..p..p..AA..#',
        '#......p..p......#',
        '#..pppppppppppp..#',
        '#..p....HH....p..#',
        '#..p....HH....p..#',
        '#..pppppppppppp..#',
        '#..MM...pp...RR..#',
        '#..MM...pp...RR..#',
        '#.......pp.......#',
        '##################'
      ],
      defaultSpawn: { x: 8, y: 8 },
      portals: [
        { x: 8, y: 0, to: 'plains', tx: 8, ty: 11 },
        { x: 9, y: 0, to: 'plains', tx: 9, ty: 11 }
      ],
      facilities: [
        { x: 3, y: 2, w: 2, h: 2, kind: 'synthesis', label: '配合のほこら', icon: '✨' },
        { x: 13, y: 2, w: 2, h: 2, kind: 'arena', label: '格闘場', icon: '🏆' },
        { x: 8, y: 6, w: 2, h: 2, kind: 'heal', label: '回復の泉', icon: '💧' },
        { x: 3, y: 9, w: 2, h: 2, kind: 'shop', label: '道具・にく屋', icon: '🍖' },
        { x: 13, y: 9, w: 2, h: 2, kind: 'ranch', label: '牧場＆リーダー交代', icon: '🐾' }
      ],
      npcs: [
        {
          x: 7, y: 4, name: 'モンスター爺さん', color: '#ffd94a',
          text: 'ようこそアルカパの聖域へ！\n北の草原へ出てモンスターを「スカウト」し、Lv.5以上になったら西の『配合のほこら』で強いモンスターを生み出すのじゃ！\nビアンカ・フローラ・デボラ、3人の力を合わせれば星降りの魔王もきっと倒せるぞい！'
        }
      ],
      chests: [
        { id: 'chest_town_esa', x: 15, y: 6, item: 'kunsei', qty: 2, gold: 80 }
      ],
      wildPool: []
    },

    plains: {
      id: 'plains',
      name: '緑の草原・はじまりの森',
      subtitle: 'Emerald Plains (推奨Lv 1~8)',
      theme: 'plains',
      bgm: 'field',
      palette: { floor: '#4eb048', path: '#d9c088', wall: '#245e2b', water: '#3494db', accent: '#68c95d' },
      grid: [
        '##################',
        '#...###....###...#',
        '#..........www...#',
        '#..##......www...#',
        '#..........www...#',
        '#...pppppppbbppppp',
        '#...p.....pbbppppp',
        '#...p..#..pwww...#',
        '#...p.....pwww...#',
        '#...ppppppp......#',
        '#.......pp.......#',
        '#.......pp.......#',
        '########pp########'
      ],
      defaultSpawn: { x: 8, y: 11 },
      portals: [
        { x: 8, y: 12, to: 'town', tx: 8, ty: 1 },
        { x: 9, y: 12, to: 'town', tx: 9, ty: 1 },
        { x: 17, y: 5, to: 'lake', tx: 1, ty: 6, reqFlag: 'boss_plains' },
        { x: 17, y: 6, to: 'lake', tx: 1, ty: 6, reqFlag: 'boss_plains' }
      ],
      boss: {
        flag: 'boss_plains', x: 14, y: 5, monsterId: 'king_slime', name: '森の王 キングスライム',
        enemies: [{ id: 'slime', lv: 5 }, { id: 'king_slime', lv: 8 }, { id: 'heal_slime', lv: 5 }],
        introBianca: 'わっ、大きなキングスライムが橋を塞いでる！よ〜し、仲間たちと力を合わせて突破しよう！',
        winFlora: 'やりましたわ！これで東の『蒼き湖畔と魔法の遺跡』へ進めますね♪'
      },
      chests: [
        { id: 'chest_plains_1', x: 2, y: 2, item: 'esa', qty: 3, gold: 60 },
        { id: 'chest_plains_2', x: 14, y: 10, item: 'yakuso', qty: 3, gold: 100 }
      ],
      wildPool: [
        { id: 'slime', lvMin: 2, lvMax: 4, w: 30 },
        { id: 'dracky', lvMin: 2, lvMax: 4, w: 22 },
        { id: 'momon', lvMin: 2, lvMax: 4, w: 20 },
        { id: 'furrat', lvMin: 2, lvMax: 5, w: 18 },
        { id: 'heal_slime', lvMin: 3, lvMax: 5, w: 16 },
        { id: 'baby_panther', lvMin: 3, lvMax: 5, w: 18 }
      ]
    },

    lake: {
      id: 'lake',
      name: '蒼き湖畔と魔法の遺跡',
      subtitle: 'Azure Lake & Ruins (推奨Lv 8~15)',
      theme: 'lake',
      bgm: 'field',
      palette: { floor: '#3e8c84', path: '#b8c4cf', wall: '#264d59', water: '#2369b5', accent: '#52aba0' },
      grid: [
        '########pp########',
        '#..www..pp..www..#',
        '#..www..pp..www..#',
        '#.......pp.......#',
        '#..##...pp...##..#',
        'pppppppppp.......#',
        'pppppppppp..www..#',
        '#.......pp..www..#',
        '#..www......www..#',
        '#..www...........#',
        '#.......##.......#',
        '#................#',
        '##################'
      ],
      defaultSpawn: { x: 1, y: 6 },
      portals: [
        { x: 0, y: 5, to: 'plains', tx: 16, ty: 5 },
        { x: 0, y: 6, to: 'plains', tx: 16, ty: 6 },
        { x: 8, y: 0, to: 'volcano', tx: 8, ty: 11, reqFlag: 'boss_lake' },
        { x: 9, y: 0, to: 'volcano', tx: 9, ty: 11, reqFlag: 'boss_lake' }
      ],
      boss: {
        flag: 'boss_lake', x: 8, y: 2, monsterId: 'gigantes', name: '遺跡の豪傑 ギガンテス',
        enemies: [{ id: 'wandering_armor', lv: 11 }, { id: 'gigantes', lv: 14 }, { id: 'pixie', lv: 11 }],
        introBianca: 'うわぁ、すごい迫力のギガンテス！そろそろ配合で強い仲間を作って挑むと楽かも！',
        winFlora: '見事な勝利ですわ！北の『紅蓮の火山と古龍の谷』への道が開けました！'
      },
      chests: [
        { id: 'chest_lake_1', x: 15, y: 3, item: 'kunsei', qty: 2, gold: 180 },
        { id: 'chest_lake_2', x: 2, y: 11, item: 'seisui', qty: 2, gold: 220 }
      ],
      wildPool: [
        { id: 'dragon_kids', lvMin: 7, lvMax: 10, w: 24 },
        { id: 'chimera', lvMin: 7, lvMax: 10, w: 20 },
        { id: 'pixie', lvMin: 8, lvMax: 11, w: 20 },
        { id: 'golem', lvMin: 8, lvMax: 11, w: 22 },
        { id: 'wandering_armor', lvMin: 9, lvMax: 12, w: 18 },
        { id: 'metal_slime', lvMin: 9, lvMax: 12, w: 8 }
      ]
    },

    volcano: {
      id: 'volcano',
      name: '紅蓮の火山と古龍の谷',
      subtitle: 'Crimson Volcano (推奨Lv 15~22)',
      theme: 'volcano',
      bgm: 'field',
      palette: { floor: '#6e3d35', path: '#996a52', wall: '#3b1c1c', water: '#e84c24', accent: '#874d42' },
      grid: [
        '##################',
        '#..www......www..#',
        '#..www..##..www..#',
        '#................#',
        '#......ppppppppppp',
        '#..##..p....bbpppp',
        '#......p..www....#',
        '#..www.p..www....#',
        '#..www.p.........#',
        '#......ppp.......#',
        '#........pp......#',
        '#.......ppp......#',
        '########pp########'
      ],
      defaultSpawn: { x: 8, y: 11 },
      portals: [
        { x: 8, y: 12, to: 'lake', tx: 8, ty: 1 },
        { x: 9, y: 12, to: 'lake', tx: 9, ty: 1 },
        { x: 17, y: 4, to: 'sanctum', tx: 1, ty: 6, reqFlag: 'boss_volcano' },
        { x: 17, y: 5, to: 'sanctum', tx: 1, ty: 6, reqFlag: 'boss_volcano' }
      ],
      boss: {
        flag: 'boss_volcano', x: 14, y: 4, monsterId: 'dark_valga', name: '古龍の覇王 魔竜ヴァルガ',
        enemies: [{ id: 'great_dragon', lv: 18 }, { id: 'dark_valga', lv: 21 }, { id: 'arch_demon', lv: 18 }],
        introBianca: 'ここが古龍の谷の最奥…魔竜ヴァルガ！みんな、全力でいくよっ！',
        winFlora: 'ついに星降りの門が開きましたわ！この先がいよいよ最終決戦『星降りの聖殿』です！'
      },
      chests: [
        { id: 'chest_volcano_1', x: 15, y: 10, item: 'shimofuri', qty: 1, gold: 450 },
        { id: 'chest_volcano_2', x: 2, y: 4, item: 'sekaizu', qty: 2, gold: 350 }
      ],
      wildPool: [
        { id: 'battle_rex', lvMin: 13, lvMax: 17, w: 22 },
        { id: 'killer_machine', lvMin: 14, lvMax: 18, w: 20 },
        { id: 'great_dragon', lvMin: 15, lvMax: 19, w: 18 },
        { id: 'arch_demon', lvMin: 15, lvMax: 19, w: 18 },
        { id: 'unicorn', lvMin: 14, lvMax: 18, w: 16 },
        { id: 'liquid_metal', lvMin: 16, lvMax: 20, w: 8 }
      ]
    },

    sanctum: {
      id: 'sanctum',
      name: '星降りの聖殿（最終決戦）',
      subtitle: 'Starfall Sanctum (推奨Lv 22+)',
      theme: 'sanctum',
      bgm: 'boss',
      palette: { floor: '#28244a', path: '#5c5899', wall: '#141129', water: '#1b1440', accent: '#3d3770' },
      grid: [
        '##################',
        '#..www......www..#',
        '#......pppp......#',
        '#......pppp......#',
        '#..##..pppp..##..#',
        'pppppppppppp.....#',
        'pppppppppppp..HH.#',
        '#..##..pppp..HH..#',
        '#......pppp......#',
        '#..www......www..#',
        '#................#',
        '#................#',
        '##################'
      ],
      defaultSpawn: { x: 1, y: 6 },
      portals: [
        { x: 0, y: 5, to: 'volcano', tx: 16, ty: 4 },
        { x: 0, y: 6, to: 'volcano', tx: 16, ty: 5 }
      ],
      facilities: [
        { x: 14, y: 6, w: 2, h: 2, kind: 'heal', label: '星光の回復泉', icon: '✨' }
      ],
      boss: {
        flag: 'boss_final', x: 9, y: 2, monsterId: 'zoma_eclipse', name: '星喰らいの魔王 ゾーマ・エクリプス',
        enemies: [{ id: 'metal_dragon', lv: 24 }, { id: 'zoma_eclipse', lv: 28 }, { id: 'rainbow_bird', lv: 24 }],
        introBianca: 'ついにここまで来たね、フローラ！今まで仲間にして育てたモンスターたちと、この世界に光を取り戻そう！',
        winFlora: 'ビアンカさん、みんな、ありがとう…！星降りの聖殿にまばゆい光が戻りましたわ！'
      },
      chests: [
        { id: 'chest_sanctum_1', x: 9, y: 10, item: 'shimofuri', qty: 2, gold: 1000 }
      ],
      wildPool: [
        { id: 'gold_golem', lvMin: 20, lvMax: 24, w: 28 },
        { id: 'metal_dragon', lvMin: 20, lvMax: 24, w: 26 },
        { id: 'rainbow_bird', lvMin: 20, lvMax: 24, w: 24 },
        { id: 'liquid_metal', lvMin: 21, lvMax: 25, w: 12 }
      ]
    }
  };

  // Helper to compute stats for any monster instance
  function calcStats(speciesId, lv, plus = 0, bonus = null) {
    const sp = MONSTERS[speciesId];
    const mult = 1 + plus * 0.06; // Each synthesis +1 adds 6% permanent power!
    const b = bonus || { hp: 0, mp: 0, atk: 0, def: 0, agi: 0, wis: 0 };
    const lvAdd = Math.max(0, lv - 1);
    return {
      maxHp: Math.round((sp.base.hp + sp.growth.hp * lvAdd) * mult + (b.hp || 0)),
      maxMp: Math.round((sp.base.mp + sp.growth.mp * lvAdd) * mult + (b.mp || 0)),
      atk:   Math.round((sp.base.atk + sp.growth.atk * lvAdd) * mult + (b.atk || 0)),
      def:   Math.round((sp.base.def + sp.growth.def * lvAdd) * mult + (b.def || 0)),
      agi:   Math.round((sp.base.agi + sp.growth.agi * lvAdd) * mult + (b.agi || 0)),
      wis:   Math.round((sp.base.wis + sp.growth.wis * lvAdd) * mult + (b.wis || 0))
    };
  }

  function expForNextLevel(lv) {
    return Math.round(22 * Math.pow(lv, 1.55));
  }

  window.MonstersData = {
    RANK_ORDER,
    RANK_COLORS,
    SKILLS,
    getNormalAttackProfile,
    MONSTERS,
    SPECIAL_RECIPES,
    getSynthesisCandidates,
    ITEMS,
    ARENA_CUPS,
    MAPS,
    calcStats,
    expForNextLevel
  };
})();
