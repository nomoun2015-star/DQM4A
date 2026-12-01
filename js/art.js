/* ==========================================================================
   art.js — Expressive Illustrated SVG Art for Bianca, Flora & 28 Monsters
   Zero external images required — razor sharp at any resolution!
   ========================================================================== */
(function () {
  'use strict';

  function wrap(inner, bg = 'none') {
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" class="art-svg">${bg !== 'none' ? `<rect width="120" height="120" rx="16" fill="${bg}"/>` : ''}${inner}</svg>`;
  }

  // ---- Protagonist Portraits (Bianca & Flora) ----
  const HERO_SVG = {
    bianca: wrap(`
      <defs><radialGradient id="bgB" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#ffe799"/><stop offset="100%" stop-color="#c97b2b"/></radialGradient></defs>
      <circle cx="60" cy="60" r="56" fill="url(#bgB)" stroke="#fff3c4" stroke-width="3"/>
      <!-- Blonde braid & hair -->
      <path d="M26 56 Q28 20 60 18 Q92 20 94 56 Q96 86 84 96 Q74 88 76 74 L44 74 Q46 88 36 96 Q24 86 26 56Z" fill="#f5c94c" stroke="#8a5a14" stroke-width="2.5"/>
      <!-- Green hair ribbon -->
      <path d="M24 62 Q16 54 22 46 Q30 50 32 58 Z" fill="#2ebd59" stroke="#145c2a" stroke-width="2"/>
      <!-- Adventurer scarf & tunic -->
      <path d="M30 112 Q34 86 60 84 Q86 86 90 112 Z" fill="#2e8b57" stroke="#184d30" stroke-width="2.5"/>
      <path d="M40 88 Q60 100 80 88 L74 102 Q60 108 46 102 Z" fill="#e85d3c" stroke="#8f2914" stroke-width="2"/>
      <!-- Face -->
      <ellipse cx="60" cy="58" rx="23" ry="25" fill="#ffe1c4" stroke="#b57a52" stroke-width="2"/>
      <!-- Bangs -->
      <path d="M36 48 Q46 30 60 36 Q74 30 84 48 Q74 42 66 49 Q60 40 52 49 Q44 42 36 48Z" fill="#f5c94c" stroke="#8a5a14" stroke-width="1.8"/>
      <!-- Bright amber-green eyes -->
      <ellipse cx="50" cy="59" rx="4.5" ry="5.5" fill="#264b2c"/>
      <circle cx="48.5" cy="57" r="1.8" fill="#fff"/>
      <ellipse cx="70" cy="59" rx="4.5" ry="5.5" fill="#264b2c"/>
      <circle cx="68.5" cy="57" r="1.8" fill="#fff"/>
      <!-- Cheerful blush & smile -->
      <ellipse cx="42" cy="66" rx="4" ry="2.2" fill="#ff9e9e" opacity="0.65"/>
      <ellipse cx="78" cy="66" rx="4" ry="2.2" fill="#ff9e9e" opacity="0.65"/>
      <path d="M52 71 Q60 79 68 71" fill="none" stroke="#9e4332" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Sparkle -->
      <path d="M96 24 L99 30 L105 33 L99 36 L96 42 L93 36 L87 33 L93 30 Z" fill="#fff7b8"/>
    `),
    flora: wrap(`
      <defs><radialGradient id="bgF" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#c4ecff"/><stop offset="100%" stop-color="#3864b5"/></radialGradient></defs>
      <circle cx="60" cy="60" r="56" fill="url(#bgF)" stroke="#e6f5ff" stroke-width="3"/>
      <!-- Flowing sky-blue hair -->
      <path d="M24 62 Q24 18 60 16 Q96 18 96 62 Q98 96 86 106 L34 106 Q22 96 24 62Z" fill="#5da9f0" stroke="#224c85" stroke-width="2.5"/>
      <!-- Royal white hairband & sapphire -->
      <path d="M35 34 Q60 22 85 34" fill="none" stroke="#f0f8ff" stroke-width="5" stroke-linecap="round"/>
      <polygon points="60,22 65,28 60,34 55,28" fill="#3be0ff" stroke="#185080" stroke-width="1.6"/>
      <!-- Noble blue/gold dress -->
      <path d="M28 112 Q34 84 60 84 Q86 84 92 112 Z" fill="#3a68c4" stroke="#1d3670" stroke-width="2.5"/>
      <path d="M46 86 L60 100 L74 86" fill="#fff" stroke="#d4af37" stroke-width="2.2"/>
      <circle cx="60" cy="96" r="4" fill="#ffe066" stroke="#a67c1e" stroke-width="1.5"/>
      <!-- Face -->
      <ellipse cx="60" cy="58" rx="22" ry="24" fill="#ffead6" stroke="#b58363" stroke-width="2"/>
      <!-- Soft bangs -->
      <path d="M37 49 Q48 30 60 35 Q72 30 83 49 Q72 44 64 50 Q60 42 54 50 Q46 44 37 49Z" fill="#5da9f0" stroke="#224c85" stroke-width="1.8"/>
      <!-- Gentle sapphire eyes -->
      <ellipse cx="50" cy="59" rx="4.5" ry="5.5" fill="#1e4282"/>
      <circle cx="48.5" cy="57" r="1.9" fill="#fff"/>
      <ellipse cx="70" cy="59" rx="4.5" ry="5.5" fill="#1e4282"/>
      <circle cx="68.5" cy="57" r="1.9" fill="#fff"/>
      <!-- Gentle smile -->
      <ellipse cx="43" cy="66" rx="3.8" ry="2" fill="#ffadc2" opacity="0.6"/>
      <ellipse cx="77" cy="66" rx="3.8" ry="2" fill="#ffadc2" opacity="0.6"/>
      <path d="M54 71 Q60 76 66 71" fill="none" stroke="#a85662" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Magic star -->
      <path d="M22 24 L25 30 L31 33 L25 36 L22 42 L19 36 L13 33 L19 30 Z" fill="#d9fbff"/>
    `)
  };

  // ---- Helper primitives for Monster SVG Art ----
  function slimeBody(c1, c2, stroke, crown = false, healTentacles = false) {
    let extra = '';
    if (healTentacles) {
      extra += `<path d="M36 90 Q28 106 34 112 M50 94 Q48 108 54 114 M70 94 Q72 108 66 114 M84 90 Q92 106 86 112" stroke="${c1}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
      extra += `<path d="M36 90 Q28 106 34 112 M50 94 Q48 108 54 114 M70 94 Q72 108 66 114 M84 90 Q92 106 86 112" stroke="${stroke}" stroke-width="2" stroke-linecap="round" fill="none"/>`;
    }
    if (crown) {
      extra += `<polygon points="36,36 42,14 52,26 60,10 68,26 78,14 84,36" fill="#ffd94a" stroke="#996810" stroke-width="2.5"/>`;
      extra += `<circle cx="60" cy="24" r="4" fill="#ff385c"/>`;
    }
    return wrap(`
      <defs><radialGradient id="sg" cx="35%" cy="32%" r="68%"><stop offset="0%" stop-color="${c2}"/><stop offset="100%" stop-color="${c1}"/></radialGradient></defs>
      ${extra}
      <path d="M60 ${crown ? 28 : 18} Q66 42 86 58 Q104 72 98 92 Q90 106 60 106 Q30 106 22 92 Q16 72 34 58 Q54 42 60 ${crown ? 28 : 18} Z" fill="url(#sg)" stroke="${stroke}" stroke-width="3"/>
      <ellipse cx="44" cy="60" rx="8" ry="5" fill="#fff" opacity="0.45" transform="rotate(-24 44 60)"/>
      <circle cx="48" cy="74" r="7.5" fill="#fff" stroke="${stroke}" stroke-width="2"/>
      <circle cx="49" cy="74" r="3.6" fill="#181820"/>
      <circle cx="72" cy="74" r="7.5" fill="#fff" stroke="${stroke}" stroke-width="2"/>
      <circle cx="71" cy="74" r="3.6" fill="#181820"/>
      <path d="M44 88 Q60 100 76 88" fill="none" stroke="#c92a42" stroke-width="3.4" stroke-linecap="round"/>
    `);
  }

  function dragonArt(main, belly, wing, horn, aura = false) {
    return wrap(`
      ${aura ? `<circle cx="60" cy="60" r="54" fill="${wing}" opacity="0.22"/>` : ''}
      <!-- Wings -->
      <path d="M46 58 L10 24 Q14 52 24 68 L44 74 Z" fill="${wing}" stroke="#1c1824" stroke-width="2.5"/>
      <path d="M74 58 L110 24 Q106 52 96 68 L76 74 Z" fill="${wing}" stroke="#1c1824" stroke-width="2.5"/>
      <!-- Tail -->
      <path d="M76 92 Q104 96 106 76 Q96 82 82 82 Z" fill="${main}" stroke="#1c1824" stroke-width="2.5"/>
      <!-- Body -->
      <ellipse cx="60" cy="80" rx="25" ry="26" fill="${main}" stroke="#1c1824" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="15" ry="18" fill="${belly}"/>
      <!-- Head & Horns -->
      <polygon points="44,34 32,12 52,26" fill="${horn}" stroke="#1c1824" stroke-width="2"/>
      <polygon points="76,34 88,12 68,26" fill="${horn}" stroke="#1c1824" stroke-width="2"/>
      <ellipse cx="60" cy="46" rx="22" ry="18" fill="${main}" stroke="#1c1824" stroke-width="3"/>
      <!-- Fierce Eyes -->
      <polygon points="43,43 54,47 46,51" fill="#ffe64d"/>
      <polygon points="77,43 66,47 74,51" fill="#ffe64d"/>
      <!-- Fang Smile -->
      <path d="M46 56 Q60 63 74 56" fill="none" stroke="#1c1824" stroke-width="2.5"/>
      <polygon points="50,57 53,63 56,58" fill="#fff"/>
      <polygon points="70,57 67,63 64,58" fill="#fff"/>
    `);
  }

  function beastArt(fur, mane, scarfColor, big = false) {
    return wrap(`
      <!-- Tail -->
      <path d="M84 86 Q106 74 102 52" fill="none" stroke="${fur}" stroke-width="${big ? 9 : 6}" stroke-linecap="round"/>
      <!-- Body -->
      <ellipse cx="60" cy="82" rx="${big ? 28 : 22}" ry="${big ? 23 : 19}" fill="${fur}" stroke="#4a2b10" stroke-width="3"/>
      <!-- Mane / Fur ruff -->
      <circle cx="60" cy="54" r="${big ? 31 : 24}" fill="${mane}" stroke="#4a2b10" stroke-width="2.5"/>
      <!-- Cat Ears -->
      <polygon points="36,36 28,14 50,28" fill="${fur}" stroke="#4a2b10" stroke-width="2.5"/>
      <polygon points="84,36 92,14 70,28" fill="${fur}" stroke="#4a2b10" stroke-width="2.5"/>
      <!-- Face -->
      <ellipse cx="60" cy="52" rx="${big ? 23 : 20}" ry="${big ? 20 : 18}" fill="${fur}" stroke="#4a2b10" stroke-width="2.5"/>
      <!-- Ribbon / Scarf (Bianca's ribbon!) -->
      ${scarfColor ? `<path d="M40 68 Q60 78 80 68 L74 80 Q60 84 46 80 Z" fill="${scarfColor}" stroke="#4a1820" stroke-width="2"/>` : ''}
      <!-- Eyes -->
      <ellipse cx="50" cy="50" rx="5" ry="5.5" fill="#fff" stroke="#222" stroke-width="1.5"/>
      <circle cx="51" cy="50" r="2.8" fill="#1b5e20"/>
      <ellipse cx="70" cy="50" rx="5" ry="5.5" fill="#fff" stroke="#222" stroke-width="1.5"/>
      <circle cx="69" cy="50" r="2.8" fill="#1b5e20"/>
      <!-- Nose & Fangs -->
      <polygon points="56,57 64,57 60,62" fill="#3d2214"/>
      <path d="M51 64 Q60 69 69 64" fill="none" stroke="#3d2214" stroke-width="2.2"/>
      ${big ? `<polygon points="52,65 55,72 58,66" fill="#fff"/><polygon points="68,65 65,72 62,66" fill="#fff"/>` : ''}
    `);
  }

  function mechArt(bodyCol, trimCol, eyeCol, sword = true) {
    return wrap(`
      <!-- Shoulder cannons / armor -->
      <rect x="18" y="42" width="18" height="40" rx="6" fill="${bodyCol}" stroke="#162030" stroke-width="2.8"/>
      <rect x="84" y="42" width="18" height="40" rx="6" fill="${bodyCol}" stroke="#162030" stroke-width="2.8"/>
      <!-- Torso -->
      <rect x="34" y="34" width="52" height="54" rx="10" fill="${bodyCol}" stroke="#162030" stroke-width="3"/>
      <rect x="42" y="42" width="36" height="16" rx="5" fill="#101824"/>
      <circle cx="60" cy="50" r="6" fill="${eyeCol}"/>
      <!-- Trim -->
      <rect x="40" y="64" width="40" height="16" rx="4" fill="${trimCol}" stroke="#162030" stroke-width="2"/>
      <!-- Legs -->
      <rect x="38" y="88" width="16" height="22" rx="4" fill="${trimCol}" stroke="#162030" stroke-width="2.5"/>
      <rect x="66" y="88" width="16" height="22" rx="4" fill="${trimCol}" stroke="#162030" stroke-width="2.5"/>
      ${sword ? `<polygon points="104,16 112,24 96,74 88,68" fill="#e6f2ff" stroke="#2c3e50" stroke-width="2.2"/>` : ''}
    `);
  }

  const MONSTER_SVG = {
    slime: slimeBody('#2994f2', '#82d4ff', '#13447a'),
    heal_slime: slimeBody('#38b6ff', '#b8ecff', '#16558f', false, true),
    metal_slime: slimeBody('#8c9bb0', '#eef5ff', '#3a4659'),
    king_slime: slimeBody('#247de0', '#7cc9ff', '#123d73', true),
    liquid_metal: wrap(`
      <defs><linearGradient id="lm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#a8b7cc"/><stop offset="100%" stop-color="#5d6b80"/></linearGradient></defs>
      <path d="M12 84 Q18 54 44 58 Q60 44 76 58 Q102 52 108 82 Q112 100 84 102 Q58 106 30 102 Q8 98 12 84 Z" fill="url(#lm)" stroke="#334054" stroke-width="3"/>
      <circle cx="48" cy="76" r="7" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="49" cy="76" r="3" fill="#111"/>
      <circle cx="72" cy="76" r="7" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="71" cy="76" r="3" fill="#111"/>
      <path d="M48 90 Q60 96 72 90" fill="none" stroke="#c92a42" stroke-width="3" stroke-linecap="round"/>
      <path d="M88 30 L91 38 L99 41 L91 44 L88 52 L85 44 L77 41 L85 38 Z" fill="#fff6b8"/>
    `),
    metal_king: slimeBody('#9aa8bd', '#ffffff', '#3d4a5e', true),

    dracky: wrap(`
      <path d="M42 54 L8 28 Q16 56 26 70 L44 68 Z" fill="#2e244d" stroke="#120d24" stroke-width="2.5"/>
      <path d="M78 54 L112 28 Q104 56 94 70 L76 68 Z" fill="#2e244d" stroke="#120d24" stroke-width="2.5"/>
      <circle cx="60" cy="64" r="28" fill="#3a2c63" stroke="#120d24" stroke-width="3"/>
      <polygon points="44,38 38,20 54,34" fill="#3a2c63" stroke="#120d24" stroke-width="2.2"/>
      <polygon points="76,38 82,20 66,34" fill="#3a2c63" stroke="#120d24" stroke-width="2.2"/>
      <circle cx="50" cy="60" r="6" fill="#ffeb52"/><circle cx="50" cy="60" r="2.5" fill="#111"/>
      <circle cx="70" cy="60" r="6" fill="#ffeb52"/><circle cx="70" cy="60" r="2.5" fill="#111"/>
      <path d="M46 74 Q60 82 74 74" fill="#c92a42" stroke="#120d24" stroke-width="2"/>
      <polygon points="51,74 54,81 57,75" fill="#fff"/><polygon points="69,74 66,81 63,75" fill="#fff"/>
    `),
    momon: wrap(`
      <path d="M36 52 L14 36 Q18 58 34 66 Z" fill="#ffb8d1" stroke="#7a304d" stroke-width="2.2"/>
      <path d="M84 52 L106 36 Q102 58 86 66 Z" fill="#ffb8d1" stroke="#7a304d" stroke-width="2.2"/>
      <ellipse cx="60" cy="68" rx="30" ry="28" fill="#fff7fa" stroke="#7a304d" stroke-width="3"/>
      <ellipse cx="44" cy="54" rx="8" ry="6" fill="#ffc4da"/>
      <ellipse cx="76" cy="54" rx="8" ry="6" fill="#ffc4da"/>
      <circle cx="48" cy="64" r="5" fill="#2a1822"/><circle cx="46.5" cy="62.5" r="1.8" fill="#fff"/>
      <circle cx="72" cy="64" r="5" fill="#2a1822"/><circle cx="70.5" cy="62.5" r="1.8" fill="#fff"/>
      <path d="M52 76 Q60 83 68 76" fill="none" stroke="#c94a6e" stroke-width="2.6" stroke-linecap="round"/>
    `),
    furrat: beastArt('#d9a466', '#f7e4c6', null, false),
    baby_panther: beastArt('#f2b644', '#e08926', '#ff5978', false),
    killer_panther: beastArt('#f5a623', '#a64d12', '#ff385c', true),
    unicorn: wrap(`
      <ellipse cx="60" cy="80" rx="26" ry="22" fill="#f2f8ff" stroke="#4f6d99" stroke-width="2.8"/>
      <path d="M44 64 Q44 34 62 32 Q78 34 78 64 Z" fill="#ffffff" stroke="#4f6d99" stroke-width="2.8"/>
      <polygon points="60,8 66,34 54,34" fill="#ffe066" stroke="#a67c1e" stroke-width="2"/>
      <path d="M74 36 Q96 42 92 66 Q82 60 76 54 Z" fill="#7cd8ff" stroke="#2d6fa3" stroke-width="2"/>
      <circle cx="52" cy="48" r="4" fill="#1e4282"/><circle cx="68" cy="48" r="4" fill="#1e4282"/>
      <path d="M54 58 Q60 63 66 58" fill="none" stroke="#4f6d99" stroke-width="2"/>
    `),
    leo_sword: wrap(`
      <circle cx="60" cy="60" r="54" fill="#ffe680" opacity="0.24"/>
      ${beastArt('#fff3d1', '#e8a825', '#3278e8', true).replace(/<\/?svg[^>]*>/g, '')}
      <polygon points="104,12 114,22 92,76 84,68" fill="#7cf7ff" stroke="#1b4f8a" stroke-width="2.4"/>
    `),

    dragon_kids: dragonArt('#38b557', '#d8f59a', '#f2b84b', '#fff0b8'),
    chimera: wrap(`
      <path d="M36 56 L10 30 Q14 60 32 70 Z" fill="#e86e38" stroke="#6b250b" stroke-width="2.4"/>
      <path d="M84 56 L110 30 Q106 60 88 70 Z" fill="#e86e38" stroke="#6b250b" stroke-width="2.4"/>
      <ellipse cx="60" cy="82" rx="22" ry="22" fill="#f5b841" stroke="#6b250b" stroke-width="2.8"/>
      <path d="M52 68 Q56 42 62 34 Q72 34 70 68 Z" fill="#3cb568" stroke="#18542d" stroke-width="2.6"/>
      <circle cx="60" cy="36" r="14" fill="#3cb568" stroke="#18542d" stroke-width="2.6"/>
      <circle cx="55" cy="34" r="3.5" fill="#fff"/><circle cx="55" cy="34" r="1.6" fill="#111"/>
      <circle cx="66" cy="34" r="3.5" fill="#fff"/><circle cx="66" cy="34" r="1.6" fill="#111"/>
      <polygon points="56,42 64,42 60,52" fill="#ffd94a" stroke="#6b250b" stroke-width="1.8"/>
    `),
    battle_rex: dragonArt('#d94136', '#ffe0a3', '#a6261d', '#f2d98d'),
    great_dragon: dragonArt('#2978d9', '#c2ebff', '#5ec2ff', '#ffe680', true),
    metal_dragon: dragonArt('#7e8fa6', '#e6effa', '#4f5d73', '#ff4757', true),
    rainbow_bird: wrap(`
      <path d="M60 66 L10 26 Q18 62 42 74 Z" fill="#ff5978" stroke="#4a1530" stroke-width="2.2"/>
      <path d="M60 66 L110 26 Q102 62 78 74 Z" fill="#47d4ff" stroke="#154059" stroke-width="2.2"/>
      <path d="M60 66 L22 14 Q40 42 54 60 Z" fill="#ffd94a" stroke="#70520c" stroke-width="2"/>
      <path d="M60 66 L98 14 Q80 42 66 60 Z" fill="#52e87a" stroke="#165c2b" stroke-width="2"/>
      <ellipse cx="60" cy="76" rx="20" ry="24" fill="#8b47ff" stroke="#36146e" stroke-width="2.8"/>
      <circle cx="60" cy="44" r="14" fill="#ffe680" stroke="#7a5410" stroke-width="2.5"/>
      <circle cx="54" cy="42" r="3" fill="#111"/><circle cx="66" cy="42" r="3" fill="#111"/>
      <polygon points="56,48 64,48 60,57" fill="#ff7038"/>
    `),
    dragonlord: dragonArt('#5e269e', '#38d9ff', '#2a124a', '#ffe66b', true),
    starfall_dragon: dragonArt('#29b8e8', '#fff8cc', '#ffe066', '#ffffff', true),

    golem: wrap(`
      <rect x="20" y="34" width="18" height="46" rx="4" fill="#c97236" stroke="#5c2b0e" stroke-width="3"/>
      <rect x="82" y="34" width="18" height="46" rx="4" fill="#c97236" stroke="#5c2b0e" stroke-width="3"/>
      <rect x="36" y="24" width="48" height="62" rx="6" fill="#d97f3e" stroke="#5c2b0e" stroke-width="3"/>
      <line x1="36" y1="48" x2="84" y2="48" stroke="#5c2b0e" stroke-width="2.4"/>
      <line x1="60" y1="24" x2="60" y2="48" stroke="#5c2b0e" stroke-width="2.4"/>
      <rect x="46" y="34" width="8" height="6" fill="#fff266"/><rect x="66" y="34" width="8" height="6" fill="#fff266"/>
      <rect x="40" y="86" width="16" height="22" rx="3" fill="#b56128" stroke="#5c2b0e" stroke-width="2.8"/>
      <rect x="64" y="86" width="16" height="22" rx="3" fill="#b56128" stroke="#5c2b0e" stroke-width="2.8"/>
    `),
    gold_golem: wrap(`
      <rect x="20" y="34" width="18" height="46" rx="4" fill="#f0c038" stroke="#78540a" stroke-width="3"/>
      <rect x="82" y="34" width="18" height="46" rx="4" fill="#f0c038" stroke="#78540a" stroke-width="3"/>
      <rect x="36" y="24" width="48" height="62" rx="6" fill="#ffd952" stroke="#78540a" stroke-width="3"/>
      <rect x="46" y="34" width="8" height="6" fill="#3ef7c9"/><rect x="66" y="34" width="8" height="6" fill="#3ef7c9"/>
      <rect x="40" y="86" width="16" height="22" rx="3" fill="#d9a626" stroke="#78540a" stroke-width="2.8"/>
      <rect x="64" y="86" width="16" height="22" rx="3" fill="#d9a626" stroke="#78540a" stroke-width="2.8"/>
    `),
    wandering_armor: mechArt('#4a7cc9', '#cfd8e6', '#ff4d6d', true),
    killer_machine: mechArt('#2c6bd4', '#ff595e', '#ffe64d', true),
    super_killer: mechArt('#7a2ee6', '#ffd94a', '#5ceeff', true),

    pixie: wrap(`
      <path d="M48 56 Q16 26 24 62 Q34 74 48 66 Z" fill="#9cf5ff" opacity="0.82" stroke="#2c8aa6" stroke-width="2"/>
      <path d="M72 56 Q104 26 96 62 Q86 74 72 66 Z" fill="#9cf5ff" opacity="0.82" stroke="#2c8aa6" stroke-width="2"/>
      <path d="M44 96 L60 66 L76 96 Z" fill="#47d478" stroke="#186b36" stroke-width="2.4"/>
      <circle cx="60" cy="48" r="16" fill="#ffe5cc" stroke="#a67252" stroke-width="2"/>
      <path d="M44 42 Q60 24 76 42" fill="#ffd952" stroke="#996e14" stroke-width="2"/>
      <circle cx="54" cy="48" r="2.8" fill="#1f4e8c"/><circle cx="66" cy="48" r="2.8" fill="#1f4e8c"/>
    `),
    gigantes: wrap(`
      <ellipse cx="60" cy="76" rx="32" ry="32" fill="#e89a48" stroke="#6b3710" stroke-width="3"/>
      <rect x="34" y="90" width="52" height="16" rx="4" fill="#3a528c" stroke="#1a2645" stroke-width="2"/>
      <circle cx="60" cy="46" r="22" fill="#e89a48" stroke="#6b3710" stroke-width="3"/>
      <circle cx="60" cy="44" r="11" fill="#fff" stroke="#333" stroke-width="2.2"/>
      <circle cx="60" cy="44" r="5" fill="#d92b3a"/>
      <rect x="92" y="20" width="14" height="72" rx="6" fill="#7a4c28" stroke="#3d220d" stroke-width="2.5"/>
    `),
    arch_demon: wrap(`
      <path d="M36 52 L10 22 Q16 56 34 68 Z" fill="#5e1f45" stroke="#26081a" stroke-width="2.5"/>
      <path d="M84 52 L110 22 Q104 56 86 68 Z" fill="#5e1f45" stroke="#26081a" stroke-width="2.5"/>
      <ellipse cx="60" cy="76" rx="28" ry="28" fill="#c9364f" stroke="#4d0d1a" stroke-width="3"/>
      <polygon points="40,34 26,10 50,26" fill="#ffe49e" stroke="#6e5018" stroke-width="2"/>
      <polygon points="80,34 94,10 70,26" fill="#ffe49e" stroke="#6e5018" stroke-width="2"/>
      <circle cx="60" cy="46" r="20" fill="#c9364f" stroke="#4d0d1a" stroke-width="3"/>
      <polygon points="46,42 56,46 48,50" fill="#ffe64d"/>
      <polygon points="74,42 64,46 72,50" fill="#ffe64d"/>
      <path d="M48 56 Q60 63 72 56" fill="none" stroke="#1a050a" stroke-width="2.6"/>
    `),
    dark_valga: dragonArt('#331538', '#ff4757', '#7a1638', '#ffd94a', true),
    zoma_eclipse: wrap(`
      <circle cx="60" cy="60" r="55" fill="#4b1a8a" opacity="0.32"/>
      <path d="M22 108 L30 42 Q60 22 90 42 L98 108 Z" fill="#261447" stroke="#b388ff" stroke-width="3"/>
      <polygon points="34,36 20,10 48,26" fill="#ffd94a" stroke="#7a520c" stroke-width="2.2"/>
      <polygon points="86,36 100,10 72,26" fill="#ffd94a" stroke="#7a520c" stroke-width="2.2"/>
      <polygon points="60,8 68,26 52,26" fill="#5ceeff" stroke="#1a4e73" stroke-width="2"/>
      <ellipse cx="60" cy="48" rx="20" ry="19" fill="#5d6bd4" stroke="#181b4a" stroke-width="2.8"/>
      <polygon points="46,45 57,49 48,53" fill="#ff385c"/>
      <polygon points="74,45 63,49 72,53" fill="#ff385c"/>
      <circle cx="60" cy="80" r="12" fill="#3ef7ff" stroke="#fff" stroke-width="2.5"/>
    `)
  };

  window.ArtLib = {
    getHeroSVG(id) { return HERO_SVG[id] || HERO_SVG.bianca; },
    getMonsterSVG(id) { return MONSTER_SVG[id] || MONSTER_SVG.slime; }
  };
})();
