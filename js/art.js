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
    `),
    debora: wrap(`
      <defs><radialGradient id="bgD" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#ffc2d4"/><stop offset="100%" stop-color="#7a163b"/></radialGradient></defs>
      <circle cx="60" cy="60" r="56" fill="url(#bgD)" stroke="#ffe0ea" stroke-width="3"/>
      <!-- Glossy jet-black long wavy hair -->
      <path d="M22 64 Q22 18 60 15 Q98 18 98 64 Q100 98 86 108 L34 108 Q20 98 22 64Z" fill="#231c2e" stroke="#0c0814" stroke-width="2.5"/>
      <path d="M32 34 Q46 22 60 24 Q74 22 88 34" fill="none" stroke="#5b4978" stroke-width="3" opacity="0.55"/>
      <!-- Crimson Rose & Gold Hair Ornament -->
      <circle cx="84" cy="34" r="9" fill="#e6294f" stroke="#5e0c1e" stroke-width="2"/>
      <circle cx="84" cy="34" r="4.5" fill="#ff6685"/>
      <path d="M90 38 L99 42 L91 45 Z" fill="#ffd94a" stroke="#7a540e" stroke-width="1.3"/>
      <!-- Glamorous Crimson & Black Noble Dress -->
      <path d="M28 112 Q34 84 60 84 Q86 84 92 112 Z" fill="#b81d3d" stroke="#4a0918" stroke-width="2.5"/>
      <path d="M40 86 Q60 98 80 86 L74 104 Q60 110 46 104 Z" fill="#2b1e36" stroke="#ffd94a" stroke-width="2"/>
      <!-- Gold Choker & Ruby Pendant -->
      <path d="M48 83 Q60 89 72 83" fill="none" stroke="#ffd94a" stroke-width="3.5" stroke-linecap="round"/>
      <polygon points="60,86 64,92 60,98 56,92" fill="#ff385c" stroke="#ffe680" stroke-width="1.4"/>
      <!-- Face -->
      <ellipse cx="60" cy="58" rx="22" ry="24" fill="#ffe6d4" stroke="#b07c63" stroke-width="2"/>
      <!-- Stylish side-swept bangs -->
      <path d="M36 49 Q47 28 62 34 Q75 28 84 49 Q73 41 64 48 Q56 38 46 49 Q40 44 36 49Z" fill="#231c2e" stroke="#0c0814" stroke-width="1.8"/>
      <!-- Confident sharp crimson-amber eyes -->
      <path d="M43 57 Q49 53 55 58 Q50 64 44 61 Z" fill="#fff" stroke="#1c1018" stroke-width="1.6"/>
      <circle cx="49.5" cy="58.5" r="3.4" fill="#a81d3d"/><circle cx="48.5" cy="57.2" r="1.4" fill="#fff"/>
      <path d="M77 57 Q71 53 65 58 Q70 64 76 61 Z" fill="#fff" stroke="#1c1018" stroke-width="1.6"/>
      <circle cx="70.5" cy="58.5" r="3.4" fill="#a81d3d"/><circle cx="69.5" cy="57.2" r="1.4" fill="#fff"/>
      <!-- Confident smirk & blush -->
      <ellipse cx="42" cy="65" rx="3.8" ry="2" fill="#ff8fa8" opacity="0.55"/>
      <ellipse cx="78" cy="65" rx="3.8" ry="2" fill="#ff8fa8" opacity="0.55"/>
      <path d="M53 71 Q61 76 68 69" fill="none" stroke="#b52b48" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Sparkle -->
      <path d="M22 24 L25 30 L31 33 L25 36 L22 42 L19 36 L13 33 L19 30 Z" fill="#ffe680"/>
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
    baby_panther: wrap(`
      <defs>
        <radialGradient id="bpFur" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffe08a"/>
          <stop offset="65%" stop-color="#f5b942"/>
          <stop offset="100%" stop-color="#d98a26"/>
        </radialGradient>
        <radialGradient id="bpEye" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#5ce87a"/>
          <stop offset="60%" stop-color="#1e8a4c"/>
          <stop offset="100%" stop-color="#0d3d22"/>
        </radialGradient>
      </defs>
      <!-- Playful Curled Kitty Tail -->
      <path d="M82 94 Q108 90 105 64 Q103 50 93 52" fill="none" stroke="#5c3312" stroke-width="11" stroke-linecap="round"/>
      <path d="M82 94 Q108 90 105 64 Q103 50 93 52" fill="none" stroke="#f5b942" stroke-width="7" stroke-linecap="round"/>
      <circle cx="93" cy="52" r="5" fill="#fff2cc" stroke="#5c3312" stroke-width="2"/>
      <!-- Soft Sitting Kitten Body & Haunches -->
      <ellipse cx="60" cy="86" rx="24" ry="20" fill="url(#bpFur)" stroke="#5c3312" stroke-width="2.6"/>
      <!-- Warm Cream Belly -->
      <ellipse cx="60" cy="88" rx="13" ry="13" fill="#fff3d1"/>
      <!-- Tiny Cute Leopard Spots on Flanks -->
      <circle cx="43" cy="84" r="2.6" fill="#c4741d" opacity="0.7"/>
      <circle cx="77" cy="84" r="2.6" fill="#c4741d" opacity="0.7"/>
      <circle cx="46" cy="92" r="2" fill="#c4741d" opacity="0.65"/>
      <circle cx="74" cy="92" r="2" fill="#c4741d" opacity="0.65"/>
      <!-- Cute Front Kitty Paws -->
      <ellipse cx="48" cy="102" rx="8.5" ry="6" fill="#ffdf8a" stroke="#5c3312" stroke-width="2.4"/>
      <ellipse cx="72" cy="102" rx="8.5" ry="6" fill="#ffdf8a" stroke="#5c3312" stroke-width="2.4"/>
      <path d="M45 104 L45 100 M50 104 L50 100 M70 104 L70 100 M75 104 L75 100" stroke="#5c3312" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Rounded Kitten Ears with Pink Inner Ears -->
      <path d="M32 45 Q24 18 42 18 Q52 19 52 34 Z" fill="url(#bpFur)" stroke="#5c3312" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M35 40 Q31 24 41 24 Q47 25 48 34 Z" fill="#ffadc2"/>
      <path d="M88 45 Q96 18 78 18 Q68 19 68 34 Z" fill="url(#bpFur)" stroke="#5c3312" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M85 40 Q89 24 79 24 Q73 25 72 34 Z" fill="#ffadc2"/>
      <!-- Fluffy Cheeked Kitten Head -->
      <path d="M32 52 Q31 31 60 30 Q89 31 88 52 Q92 60 85 66 Q76 74 60 74 Q44 74 35 66 Q28 60 32 52 Z" fill="url(#bpFur)" stroke="#5c3312" stroke-width="2.6"/>
      <!-- Cheek Fur Tufts -->
      <path d="M31 54 L25 58 L32 61 M89 54 L95 58 L88 61" fill="#f5b942" stroke="#5c3312" stroke-width="2.2" stroke-linejoin="round"/>
      <!-- Soft Cream Muzzle -->
      <ellipse cx="60" cy="63" rx="15" ry="9.5" fill="#fff4d6"/>
      <!-- Cute Forehead Kitty Tabby Stripes -->
      <path d="M60 31 L60 40 M53 32 L55 39 M67 32 L65 39" stroke="#a65a14" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Big Sparkling Anime Kitten Eyes -->
      <ellipse cx="47" cy="52" rx="7.2" ry="8" fill="#182218"/>
      <ellipse cx="47.2" cy="52.5" rx="6.2" ry="7" fill="url(#bpEye)"/>
      <ellipse cx="47.5" cy="52.5" rx="2.8" ry="4.5" fill="#111a14"/>
      <circle cx="44.5" cy="48.8" r="2.6" fill="#ffffff"/>
      <circle cx="50" cy="55.2" r="1.3" fill="#ffffff"/>
      <ellipse cx="73" cy="52" rx="7.2" ry="8" fill="#182218"/>
      <ellipse cx="72.8" cy="52.5" rx="6.2" ry="7" fill="url(#bpEye)"/>
      <ellipse cx="72.5" cy="52.5" rx="2.8" ry="4.5" fill="#111a14"/>
      <circle cx="70" cy="48.8" r="2.6" fill="#ffffff"/>
      <circle cx="75.2" cy="55.2" r="1.3" fill="#ffffff"/>
      <!-- Rosy Kitten Cheeks -->
      <ellipse cx="37" cy="60" rx="4.5" ry="2.5" fill="#ff94aa" opacity="0.65"/>
      <ellipse cx="83" cy="60" rx="4.5" ry="2.5" fill="#ff94aa" opacity="0.65"/>
      <!-- Delicate Cat Whiskers -->
      <path d="M36 59 L22 57 M36 63 L23 65 M84 59 L98 57 M84 63 L97 65" stroke="#6e4018" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Cute Pink Kitty Nose & :3 Cat Mouth + Tiny Fang -->
      <path d="M56.5 58 Q60 56 63.5 58 L60 62 Z" fill="#ff7896" stroke="#7a3242" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M51 64 Q55.5 68.5 60 63.5 Q64.5 68.5 69 64" fill="none" stroke="#5c3312" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="64,65 66,69.5 68,65" fill="#ffffff" stroke="#5c3312" stroke-width="1"/>
      <!-- Bianca's Iconic Red/Pink Ribbon Tied in a Cute Bow! -->
      <path d="M40 72 Q60 80 80 72 L78 78 Q60 85 42 78 Z" fill="#ff476c" stroke="#78142b" stroke-width="2"/>
      <!-- Ribbon Bow Loops & Tails -->
      <path d="M60 77 L48 72 Q44 78 49 83 Z" fill="#ff5c7f" stroke="#78142b" stroke-width="1.8"/>
      <path d="M60 77 L72 72 Q76 78 71 83 Z" fill="#ff5c7f" stroke="#78142b" stroke-width="1.8"/>
      <path d="M58 80 L52 91 L57 90 Z M62 80 L68 91 L63 90 Z" fill="#e6355a" stroke="#78142b" stroke-width="1.6"/>
      <circle cx="60" cy="77.5" r="3.6" fill="#ff7a98" stroke="#78142b" stroke-width="1.6"/>
    `),
    killer_panther: wrap(`
      <defs>
        <radialGradient id="kpFur" cx="42%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#ffd966"/>
          <stop offset="65%" stop-color="#f09c24"/>
          <stop offset="100%" stop-color="#bd6212"/>
        </radialGradient>
      </defs>
      <!-- Sleek Whipping Panther Tail -->
      <path d="M84 90 Q110 82 108 50 Q106 38 96 42" fill="none" stroke="#4a2409" stroke-width="11" stroke-linecap="round"/>
      <path d="M84 90 Q110 82 108 50 Q106 38 96 42" fill="none" stroke="#f09c24" stroke-width="7" stroke-linecap="round"/>
      <circle cx="96" cy="42" r="5" fill="#7a320c" stroke="#4a2409" stroke-width="2"/>
      <!-- Muscular Feline Body -->
      <ellipse cx="60" cy="84" rx="27" ry="22" fill="url(#kpFur)" stroke="#4a2409" stroke-width="2.8"/>
      <ellipse cx="60" cy="88" rx="14" ry="13" fill="#fff0c2"/>
      <!-- Sharp Big-Cat Paws with Claws -->
      <ellipse cx="45" cy="102" rx="10" ry="6.5" fill="#ffcf6b" stroke="#4a2409" stroke-width="2.4"/>
      <ellipse cx="75" cy="102" rx="10" ry="6.5" fill="#ffcf6b" stroke="#4a2409" stroke-width="2.4"/>
      <path d="M40 105 L38 109 M45 106 L45 110 M50 105 L52 109 M70 105 L68 109 M75 106 L75 110 M80 105 L82 109" stroke="#fffdf5" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Fluffy Wild Mane -->
      <path d="M26 58 Q22 36 42 26 Q60 16 78 26 Q98 36 94 58 Q96 74 78 78 Q60 84 42 78 Q24 74 26 58 Z" fill="#b85414" stroke="#4a2409" stroke-width="2.6"/>
      <!-- Pointed Lynx/Panther Ears -->
      <path d="M34 40 L24 12 L50 28 Z" fill="url(#kpFur)" stroke="#4a2409" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M36 36 L30 19 L46 29 Z" fill="#ffb0be"/>
      <path d="M86 40 L96 12 L70 28 Z" fill="url(#kpFur)" stroke="#4a2409" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M84 36 L90 19 L74 29 Z" fill="#ffb0be"/>
      <!-- Sleek Feline Face -->
      <path d="M34 48 Q35 29 60 28 Q85 29 86 48 Q88 58 80 65 Q70 72 60 72 Q50 72 40 65 Q32 58 34 48 Z" fill="url(#kpFur)" stroke="#4a2409" stroke-width="2.6"/>
      <ellipse cx="60" cy="61" rx="14" ry="9" fill="#fff0c7"/>
      <!-- Tiger Forehead Stripes -->
      <path d="M60 29 L60 39 M52 31 L55 38 M68 31 L65 38" stroke="#7a320c" stroke-width="3" stroke-linecap="round"/>
      <!-- Fierce Yet Noble Emerald Cat Eyes -->
      <path d="M40 46 Q48 44 54 50 Q47 55 41 51 Z" fill="#fff" stroke="#2a1406" stroke-width="1.8"/>
      <circle cx="48" cy="49.5" r="3.2" fill="#1ca34c"/><circle cx="48" cy="49.5" r="1.4" fill="#111"/><circle cx="46.5" cy="48" r="1.2" fill="#fff"/>
      <path d="M80 46 Q72 44 66 50 Q73 55 79 51 Z" fill="#fff" stroke="#2a1406" stroke-width="1.8"/>
      <circle cx="72" cy="49.5" r="3.2" fill="#1ca34c"/><circle cx="72" cy="49.5" r="1.4" fill="#111"/><circle cx="70.5" cy="48" r="1.2" fill="#fff"/>
      <!-- Whiskers -->
      <path d="M38 58 L23 56 M38 62 L24 65 M82 58 L97 56 M82 62 L96 65" stroke="#5c2d0e" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Nose & Saber Cat Fangs -->
      <path d="M56 56 Q60 54 64 56 L60 60.5 Z" fill="#5c231e"/>
      <path d="M50 62 Q55 66 60 62 Q65 66 70 62" fill="none" stroke="#4a2409" stroke-width="2.2" stroke-linecap="round"/>
      <polygon points="51,63 54,71 57,64" fill="#ffffff" stroke="#4a2409" stroke-width="1.2"/>
      <polygon points="69,63 66,71 63,64" fill="#ffffff" stroke="#4a2409" stroke-width="1.2"/>
      <!-- Bianca's Flowing Crimson Scarf/Ribbon -->
      <path d="M38 71 Q60 80 82 71 L78 80 Q60 88 42 80 Z" fill="#e82e50" stroke="#6b1022" stroke-width="2"/>
      <path d="M68 77 L82 92 L72 92 L62 81 Z" fill="#ff476c" stroke="#6b1022" stroke-width="1.8"/>
    `),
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
