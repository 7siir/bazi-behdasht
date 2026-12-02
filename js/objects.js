/* =========================================================
   REALISTIC 3D-SHADED SVG OBJECTS (100% Offline & Crisp)
   ========================================================= */
const OBJ = {
  /* 1. Realistic Glossy Soap Bar */
  soap() {
    return `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="soapGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffb8da"/>
          <stop offset="50%" stop-color="#ff6fb0"/>
          <stop offset="100%" stop-color="#d6337c"/>
        </linearGradient>
        <linearGradient id="soapTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffe5f2" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#ff8ec4" stop-opacity="0.1"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-18 60 60)">
        <rect x="14" y="34" width="92" height="56" rx="24" fill="#b82466" transform="translate(0,5)"/>
        <rect x="14" y="32" width="92" height="54" rx="24" fill="url(#soapGrad)" stroke="#ff9ec7" stroke-width="2"/>
        <rect x="22" y="38" width="76" height="22" rx="11" fill="url(#soapTop)"/>
        <ellipse cx="60" cy="59" rx="24" ry="12" fill="none" stroke="#ffd1e6" stroke-width="2" opacity="0.7"/>
        <path d="M55 56 C55 52 60 52 60 56 C60 52 65 52 65 56 C65 61 60 64 60 65 C60 64 55 61 55 56 Z" fill="#ffe4f0" opacity="0.85"/>
        <!-- Bubbles around soap -->
        <circle cx="20" cy="28" r="8" fill="#ffffff" opacity="0.85" stroke="#90e0ef" stroke-width="1.5"/>
        <circle cx="96" cy="26" r="6" fill="#ffffff" opacity="0.85" stroke="#90e0ef" stroke-width="1.5"/>
        <circle cx="102" cy="84" r="7" fill="#ffffff" opacity="0.8" stroke="#90e0ef" stroke-width="1.5"/>
      </g>
    </svg>`;
  },

  /* 2. Realistic Metallic Shower Head */
  shower() {
    return `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/>
          <stop offset="45%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-20 60 55)">
        <!-- Handle -->
        <path d="M68 52 L98 96 C101 101 94 107 89 102 L58 60 Z" fill="url(#chrome)" stroke="#475569" stroke-width="2"/>
        <!-- Head back -->
        <ellipse cx="52" cy="40" rx="30" ry="18" fill="url(#chrome)" stroke="#475569" stroke-width="2" transform="rotate(-25 52 40)"/>
        <!-- Nozzle face -->
        <ellipse cx="48" cy="46" rx="26" ry="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2" transform="rotate(-25 48 46)"/>
        <!-- Water jets -->
        <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5">
          <line x1="30" y1="60" x2="18" y2="104"/>
          <line x1="40" y1="62" x2="32" y2="108"/>
          <line x1="50" y1="60" x2="46" y2="108"/>
          <line x1="60" y1="56" x2="60" y2="104"/>
        </g>
      </g>
    </svg>`;
  },

  /* 3. Realistic Toothbrush (with or without striped Toothpaste!) */
  toothbrush(withPaste = false) {
    const pasteSvg = withPaste ? `
      <g id="pasteOnBrush">
        <path d="M16 32 C18 20 30 20 35 23 C41 25 46 21 48 26 C50 31 44 35 38 35 L19 35 C15 35 14 33 16 32 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <path d="M19 29 C24 24 32 25 38 27 C42 28 45 26 46 28" fill="none" stroke="#ff4d94" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M21 33 C26 30 33 30 41 31" fill="none" stroke="#2ec4b6" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="24" cy="25" r="2" fill="#ffffff"/>
      </g>
    ` : '';

    return `
    <svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tbHandle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ff8ec4"/>
          <stop offset="50%" stop-color="#ff4d94"/>
          <stop offset="100%" stop-color="#c2185b"/>
        </linearGradient>
        <linearGradient id="tbBristle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#bae6fd"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-18 70 60)">
        <!-- Bristles -->
        <rect x="18" y="33" width="30" height="19" rx="3" fill="url(#tbBristle)" stroke="#7dd3fc" stroke-width="1.2"/>
        <g stroke="#38bdf8" stroke-width="1.3" opacity="0.8">
          <line x1="23" y1="34" x2="23" y2="51"/>
          <line x1="28" y1="34" x2="28" y2="51"/>
          <line x1="33" y1="34" x2="33" y2="51"/>
          <line x1="38" y1="34" x2="38" y2="51"/>
          <line x1="43" y1="34" x2="43" y2="51"/>
        </g>
        ${pasteSvg}
        <!-- Brush Head & Neck & Ergonomic Handle -->
        <path d="M14 52 C14 49 18 49 48 50 L72 52 C85 52 104 48 122 50 C131 51 134 59 128 64 C118 70 92 67 74 63 L48 61 C26 61 14 59 14 52 Z" fill="url(#tbHandle)" stroke="#a3154d" stroke-width="1.8"/>
        <!-- White rubber grip & shine -->
        <path d="M78 55 C92 54 108 53 120 55" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.75"/>
        <rect x="88" y="55" width="24" height="5" rx="2.5" fill="#ffd166" opacity="0.9"/>
      </g>
    </svg>`;
  },

  /* 4. Realistic Toothpaste Tube */
  toothpaste() {
    return `
    <svg viewBox="0 0 130 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tubeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="55%" stop-color="#e0f7ff"/>
          <stop offset="100%" stop-color="#90e0ef"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-14 65 50)">
        <!-- Crimp end -->
        <rect x="104" y="25" width="12" height="50" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <!-- Tube body -->
        <path d="M34 38 L104 25 L104 75 L34 62 Z" fill="url(#tubeGrad)" stroke="#38bdf8" stroke-width="2"/>
        <!-- Decorative stripes on tube -->
        <path d="M44 41 L98 32 L98 44 L44 48 Z" fill="#ff5fa2"/>
        <path d="M44 52 L98 54 L98 63 L44 58 Z" fill="#2ec4b6"/>
        <!-- Sparkle emblem -->
        <circle cx="72" cy="50" r="9" fill="#fff3b0" stroke="#ffb703" stroke-width="1.5"/>
        <text x="72" y="54" text-anchor="middle" font-size="11">✨</text>
        <!-- Nozzle & Cap -->
        <rect x="24" y="42" width="11" height="16" rx="2" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
        <!-- Squeezed toothpaste swirl -->
        <path d="M24 48 C15 44 10 49 14 54 C17 57 22 54 24 52 Z" fill="#ffffff" stroke="#ff5fa2" stroke-width="2"/>
      </g>
    </svg>`;
  },

  /* 5. Realistic Glossy Hair Comb */
  comb() {
    return `
    <svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="combGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ff9ec7"/>
          <stop offset="45%" stop-color="#ff4d94"/>
          <stop offset="100%" stop-color="#b81d62"/>
        </linearGradient>
        <linearGradient id="combShine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-22 70 60)">
        <!-- Spine + Ergonomic Handle -->
        <path d="M12 34 C12 24 22 22 78 24 L122 27 C131 28 134 38 124 42 L84 41 C78 41 76 41 74 41 L14 41 Z" fill="url(#combGrad)" stroke="#9c1450" stroke-width="1.8"/>
        <!-- Glossy highlight along spine -->
        <path d="M20 28 L120 31" stroke="url(#combShine)" stroke-width="4" stroke-linecap="round"/>
        <!-- Hanging hole in handle -->
        <circle cx="118" cy="34" r="3.5" fill="#fff0f6" stroke="#9c1450" stroke-width="1.2"/>
        <!-- Realistic Comb Teeth -->
        <g fill="url(#combGrad)" stroke="#9c1450" stroke-width="0.9">
          <rect x="16" y="40" width="4.2" height="36" rx="2"/>
          <rect x="23" y="40" width="4.2" height="36" rx="2"/>
          <rect x="30" y="40" width="4.2" height="36" rx="2"/>
          <rect x="37" y="40" width="4.2" height="36" rx="2"/>
          <rect x="44" y="40" width="4.2" height="36" rx="2"/>
          <rect x="51" y="40" width="4.2" height="36" rx="2"/>
          <rect x="58" y="40" width="4.2" height="36" rx="2"/>
          <rect x="65" y="40" width="4.2" height="36" rx="2"/>
          <rect x="72" y="40" width="4.2" height="36" rx="2"/>
        </g>
        <!-- Cute Bow Detail on Handle -->
        <circle cx="96" cy="34" r="4" fill="#ffd166"/>
      </g>
    </svg>`;
  },

  /* 6. Realistic Butterfly Hair Clip */
  hairClip() {
    return `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="clipGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#ff5fa2"/>
        </linearGradient>
      </defs>
      <ellipse cx="26" cy="34" rx="18" ry="14" transform="rotate(-22 26 34)" fill="url(#clipGrad)" stroke="#ffffff" stroke-width="2.5"/>
      <ellipse cx="54" cy="34" rx="18" ry="14" transform="rotate(22 54 34)" fill="url(#clipGrad)" stroke="#ffffff" stroke-width="2.5"/>
      <ellipse cx="28" cy="52" rx="12" ry="10" transform="rotate(18 28 52)" fill="#ffd166" stroke="#ffffff" stroke-width="2"/>
      <ellipse cx="52" cy="52" rx="12" ry="10" transform="rotate(-18 52 52)" fill="#ffd166" stroke="#ffffff" stroke-width="2"/>
      <rect x="36" y="24" width="8" height="34" rx="4" fill="#7a47e8"/>
      <circle cx="40" cy="38" r="4" fill="#fff3b0"/>
    </svg>`;
  },

  /* 7. Realistic Metallic Nail Clipper */
  nailClipper() {
    return `
    <svg viewBox="0 0 130 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="40%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-28 65 60)">
        <!-- Lower jaw & body -->
        <path d="M22 66 L108 62 C115 62 117 70 110 73 L28 77 C21 77 18 71 22 66 Z" fill="url(#steel)" stroke="#475569" stroke-width="2"/>
        <!-- Upper jaw -->
        <path d="M22 54 L106 58 C113 58 113 65 106 65 L24 62 C19 61 19 55 22 54 Z" fill="url(#steel)" stroke="#475569" stroke-width="2"/>
        <!-- Lever handle (pink pastel coated!) -->
        <path d="M36 46 L112 24 C120 22 124 31 116 35 L42 54 Z" fill="#ff7eb3" stroke="#b82368" stroke-width="2"/>
        <!-- Pivot pin -->
        <rect x="33" y="46" width="8" height="28" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
        <circle cx="37" cy="48" r="4.5" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
      </g>
    </svg>`;
  },

  /* 8. Realistic Yellow Bath Sponge */
  sponge() {
    return `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="spGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fff07c"/>
          <stop offset="55%" stop-color="#ffd166"/>
          <stop offset="100%" stop-color="#f4a261"/>
        </linearGradient>
      </defs>
      <g transform="rotate(-12 60 60)">
        <rect x="16" y="34" width="88" height="58" rx="18" fill="#d9822b" transform="translate(0,6)"/>
        <rect x="16" y="30" width="88" height="58" rx="18" fill="url(#spGrad)" stroke="#e9963e" stroke-width="2.5"/>
        <!-- Sponge pores -->
        <ellipse cx="34" cy="46" rx="5" ry="3.5" fill="#e08e2c" opacity="0.65"/>
        <ellipse cx="56" cy="42" rx="4" ry="3" fill="#e08e2c" opacity="0.65"/>
        <ellipse cx="78" cy="48" rx="5.5" ry="4" fill="#e08e2c" opacity="0.65"/>
        <ellipse cx="44" cy="64" rx="6" ry="4" fill="#e08e2c" opacity="0.65"/>
        <ellipse cx="70" cy="68" rx="4.5" ry="3.5" fill="#e08e2c" opacity="0.65"/>
        <ellipse cx="88" cy="62" rx="4" ry="3" fill="#e08e2c" opacity="0.65"/>
        <!-- Foam suds on top -->
        <circle cx="28" cy="30" r="10" fill="#ffffff" opacity="0.95"/>
        <circle cx="42" cy="26" r="12" fill="#ffffff" opacity="0.95"/>
        <circle cx="58" cy="29" r="9" fill="#ffffff" opacity="0.95"/>
      </g>
    </svg>`;
  },

  /* 9. Realistic Pleated Pink Kids Mask */
  mask() {
    return `
    <svg viewBox="0 0 130 90" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="maskGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffb3d9"/>
          <stop offset="50%" stop-color="#ff7eb3"/>
          <stop offset="100%" stop-color="#f0569a"/>
        </linearGradient>
      </defs>
      <!-- Elastic Ear Loops -->
      <path d="M26 24 C4 20 4 70 26 66" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M26 24 C4 20 4 70 26 66" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M104 24 C126 20 126 70 104 66" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M104 24 C126 20 126 70 104 66" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Main Mask Body -->
      <rect x="24" y="16" width="82" height="58" rx="14" fill="url(#maskGrad)" stroke="#ffffff" stroke-width="3"/>
      <!-- Nose wire highlight -->
      <line x1="46" y1="22" x2="84" y2="22" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
      <!-- 3 Realistic Pleats -->
      <line x1="28" y1="35" x2="102" y2="35" stroke="#d6337c" stroke-width="2" opacity="0.5"/>
      <line x1="28" y1="47" x2="102" y2="47" stroke="#d6337c" stroke-width="2" opacity="0.5"/>
      <line x1="28" y1="59" x2="102" y2="59" stroke="#d6337c" stroke-width="2" opacity="0.5"/>
      <!-- Cute subtle star print -->
      <circle cx="44" cy="41" r="3" fill="#fff3b0"/>
      <circle cx="65" cy="53" r="3.5" fill="#ffffff"/>
      <circle cx="86" cy="41" r="3" fill="#fff3b0"/>
    </svg>`;
  },

  /* 10. Realistic Tissue Box */
  tissueBox() {
    return `
    <svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg">
      <!-- Soft tissue emerging -->
      <path d="M40 50 C34 24 46 12 60 18 C70 10 86 22 78 50 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M52 24 C56 34 58 42 56 49" fill="none" stroke="#e2e8f0" stroke-width="2"/>
      <!-- Box body -->
      <rect x="16" y="48" width="88" height="48" rx="10" fill="#ff8ec4" stroke="#e03e84" stroke-width="2.5"/>
      <ellipse cx="60" cy="54" rx="24" ry="6" fill="#c2185b"/>
      <!-- Pattern -->
      <circle cx="34" cy="74" r="6" fill="#fff3b0" opacity="0.85"/>
      <circle cx="60" cy="78" r="7" fill="#ffffff" opacity="0.85"/>
      <circle cx="86" cy="74" r="6" fill="#fff3b0" opacity="0.85"/>
    </svg>`;
  },

  /* 11. Realistic Lidded Pedal Trash Bin */
  trashBin() {
    return `
    <svg viewBox="0 0 110 120" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="binGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#38d39f"/>
          <stop offset="50%" stop-color="#2ec4b6"/>
          <stop offset="100%" stop-color="#198278"/>
        </linearGradient>
      </defs>
      <!-- Lid -->
      <path d="M22 30 C22 18 88 18 88 30 Z" fill="#1ea87a" stroke="#137a58" stroke-width="2.5"/>
      <rect x="46" y="14" width="18" height="6" rx="3" fill="#137a58"/>
      <!-- Body -->
      <path d="M26 32 L84 32 L78 104 C77 108 33 108 32 104 Z" fill="url(#binGrad)" stroke="#137a58" stroke-width="2.5"/>
      <!-- Vertical ribs -->
      <line x1="42" y1="42" x2="44" y2="96" stroke="#ffffff" stroke-width="3" opacity="0.4" stroke-linecap="round"/>
      <line x1="55" y1="42" x2="55" y2="96" stroke="#ffffff" stroke-width="3" opacity="0.4" stroke-linecap="round"/>
      <line x1="68" y1="42" x2="66" y2="96" stroke="#ffffff" stroke-width="3" opacity="0.4" stroke-linecap="round"/>
      <!-- Foot pedal -->
      <rect x="44" y="104" width="22" height="7" rx="3" fill="#475569"/>
    </svg>`;
  },

  /* 12. Cute Glossy Rubber Duck for Bathtub */
  rubberDuck() {
    return `
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="42" cy="54" rx="24" ry="16" fill="#ffd166" stroke="#f4a261" stroke-width="2"/>
      <circle cx="28" cy="34" r="14" fill="#ffd166" stroke="#f4a261" stroke-width="2"/>
      <ellipse cx="14" cy="36" rx="8" ry="4" fill="#ff7b00"/>
      <circle cx="24" cy="31" r="2.8" fill="#3a2449"/>
      <circle cx="25" cy="30" r="1" fill="#ffffff"/>
      <path d="M36 52 Q48 46 56 54 Q46 60 36 52 Z" fill="#ffbe0b"/>
    </svg>`;
  }
};


/* =========================================================
   ADDITIONAL REALISTIC OBJECTS FOR 12-STAGE EDITION
   ========================================================= */
OBJ.floss = function() {
  return `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="flossBox" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#a8e6ff"/>
        <stop offset="100%" stop-color="#2a9fd6"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-15 60 60)">
      <rect x="30" y="24" width="60" height="72" rx="16" fill="url(#flossBox)" stroke="#1b7aa8" stroke-width="2.5"/>
      <rect x="42" y="16" width="36" height="14" rx="5" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="60" cy="60" r="18" fill="#ffffff" opacity="0.9"/>
      <circle cx="60" cy="60" r="10" fill="#ffd166"/>
      <path d="M60 16 C75 4 98 10 104 34 C108 50 96 62 108 78" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M60 16 C75 4 98 10 104 34 C108 50 96 62 108 78" fill="none" stroke="#38bdf8" stroke-width="1.2" stroke-dasharray="4 3"/>
    </g>
  </svg>`;
};

OBJ.towel = function() {
  return `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="towelGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffd6e7"/>
        <stop offset="50%" stop-color="#ff8ec4"/>
        <stop offset="100%" stop-color="#e03e84"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-12 60 60)">
      <rect x="20" y="24" width="80" height="72" rx="16" fill="url(#towelGrad)" stroke="#c2185b" stroke-width="2.5"/>
      <rect x="22" y="70" width="76" height="10" fill="#fff3b0" opacity="0.9"/>
      <rect x="22" y="84" width="76" height="5" fill="#ffffff" opacity="0.8"/>
      <path d="M32 42 Q46 34 60 42 T88 42" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.65" stroke-linecap="round"/>
      <path d="M32 54 Q46 46 60 54 T88 54" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.65" stroke-linecap="round"/>
    </g>
  </svg>`;
};

OBJ.cleanDress = function() {
  return `
  <svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="dressGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ff8ec4"/>
        <stop offset="100%" stop-color="#ff4d94"/>
      </linearGradient>
    </defs>
    <path d="M36 22 L46 22 Q55 32 64 22 L74 22 L84 40 L72 48 L68 42 L82 92 Q55 100 28 92 L42 42 L38 48 L26 40 Z" fill="url(#dressGrad)" stroke="#c2185b" stroke-width="2.5"/>
    <rect x="38" y="48" width="34" height="7" rx="3.5" fill="#ffd166"/>
    <circle cx="55" cy="51.5" r="5" fill="#ffffff"/>
    <text x="86" y="30" font-size="18">✨</text>
  </svg>`;
};

OBJ.dirtyDress = function() {
  return `
  <svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
    <path d="M36 22 L46 22 Q55 32 64 22 L74 22 L84 40 L72 48 L68 42 L82 92 Q55 100 28 92 L42 42 L38 48 L26 40 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>
    <circle cx="48" cy="64" r="9" fill="#8b5a2b" opacity="0.8"/>
    <circle cx="64" cy="76" r="11" fill="#8b5a2b" opacity="0.75"/>
    <circle cx="58" cy="48" r="6" fill="#7c4d00" opacity="0.7"/>
  </svg>`;
};

OBJ.shoeBrush = function() {
  return `
  <svg viewBox="0 0 130 110" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f4a261"/>
        <stop offset="100%" stop-color="#b5651d"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-18 65 55)">
      <rect x="18" y="28" width="94" height="26" rx="13" fill="url(#woodGrad)" stroke="#7c3f00" stroke-width="2.2"/>
      <rect x="24" y="54" width="82" height="24" rx="4" fill="#ffe8c2" stroke="#d4a373" stroke-width="1.5"/>
      <g stroke="#b08968" stroke-width="1.8">
        <line x1="34" y1="54" x2="34" y2="78"/>
        <line x1="44" y1="54" x2="44" y2="78"/>
        <line x1="54" y1="54" x2="54" y2="78"/>
        <line x1="64" y1="54" x2="64" y2="78"/>
        <line x1="74" y1="54" x2="74" y2="78"/>
        <line x1="84" y1="54" x2="84" y2="78"/>
        <line x1="94" y1="54" x2="94" y2="78"/>
      </g>
    </g>
  </svg>`;
};

OBJ.waterSpray = function() {
  return `
  <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="faucetGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="50%" stop-color="#90e0ef"/>
        <stop offset="100%" stop-color="#0096c7"/>
      </linearGradient>
    </defs>
    <g transform="rotate(-15 60 55)">
      <circle cx="58" cy="42" r="24" fill="url(#faucetGrad)" stroke="#0077b6" stroke-width="2.5"/>
      <text x="58" y="50" text-anchor="middle" font-size="24">💧</text>
      <g stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="6 5">
        <line x1="42" y1="68" x2="34" y2="104"/>
        <line x1="58" y1="70" x2="58" y2="108"/>
        <line x1="74" y1="68" x2="82" y2="104"/>
      </g>
    </g>
  </svg>`;
};
