/* =========================================================
   GIRL CHARACTER SVG GENERATOR (Customizable Bow & Dress)
   ========================================================= */
const STYLES = {
  pink:   { bow: '#ff4d94', dress: '#ff7eb3', trim: '#ffd166', bg: '#ffe4f0' },
  purple: { bow: '#9b6bff', dress: '#b68fff', trim: '#ff9f1c', bg: '#f1e6ff' },
  mint:   { bow: '#2ec4b6', dress: '#56cfe1', trim: '#ff5fa2', bg: '#dffaf7' }
};

function getGirlSVG(styleKey = 'pink', mood = 'happy', withMask = false, messyHair = false) {
  const s = STYLES[styleKey] || STYLES.pink;
  const mouth = mood === 'happy'
    ? `<path d="M88 118 Q100 131 112 118" fill="none" stroke="#c92a54" stroke-width="4" stroke-linecap="round"/>`
    : mood === 'sneeze'
    ? `<ellipse cx="100" cy="122" rx="7" ry="9" fill="#c92a54"/>`
    : `<path d="M90 122 Q100 116 110 122" fill="none" stroke="#c92a54" stroke-width="4" stroke-linecap="round"/>`;

  const eyes = mood === 'sneeze'
    ? `<path d="M74 96 L86 102 L74 108" fill="none" stroke="#3a2449" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
       <path d="M126 96 L114 102 L126 108" fill="none" stroke="#3a2449" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<circle cx="80" cy="100" r="8" fill="#3a2449"/>
       <circle cx="83" cy="97" r="2.8" fill="#fff"/>
       <circle cx="120" cy="100" r="8" fill="#3a2449"/>
       <circle cx="123" cy="97" r="2.8" fill="#fff"/>
       <path d="M71 88 Q80 83 88 88" fill="none" stroke="#5a3622" stroke-width="2.5" stroke-linecap="round"/>
       <path d="M112 88 Q120 83 129 88" fill="none" stroke="#5a3622" stroke-width="2.5" stroke-linecap="round"/>`;

  const maskSvg = withMask ? `
    <g id="svgMask">
      <line x1="56" y1="108" x2="71" y2="112" stroke="#ffffff" stroke-width="3.2"/>
      <line x1="144" y1="108" x2="129" y2="112" stroke="#ffffff" stroke-width="3.2"/>
      <rect x="69" y="105" width="62" height="34" rx="11" fill="#ff7eb3" stroke="#ffffff" stroke-width="3"/>
      <line x1="72" y1="115" x2="128" y2="115" stroke="#d6337c" stroke-width="1.5" opacity="0.55"/>
      <line x1="72" y1="123" x2="128" y2="123" stroke="#d6337c" stroke-width="1.5" opacity="0.55"/>
      <line x1="72" y1="131" x2="128" y2="131" stroke="#d6337c" stroke-width="1.5" opacity="0.55"/>
      <circle cx="88" cy="122" r="2.8" fill="#fff3b0"/>
      <circle cx="100" cy="122" r="3.2" fill="#ffffff"/>
      <circle cx="112" cy="122" r="2.8" fill="#fff3b0"/>
    </g>` : '';

  const messyPaths = messyHair ? `
    <path d="M40 70 Q20 50 45 45" fill="none" stroke="#5a3622" stroke-width="7" stroke-linecap="round"/>
    <path d="M160 70 Q180 48 152 44" fill="none" stroke="#5a3622" stroke-width="7" stroke-linecap="round"/>
    <path d="M95 36 Q105 15 118 35" fill="none" stroke="#5a3622" stroke-width="6" stroke-linecap="round"/>
  ` : '';

  return `
  <svg viewBox="0 0 200 210" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <circle cx="42" cy="92" r="24" fill="#5a3622"/>
    <circle cx="158" cy="92" r="24" fill="#5a3622"/>
    ${messyPaths}
    <g fill="${s.bow}">
      <ellipse cx="52" cy="70" rx="13" ry="8" transform="rotate(-25 52 70)"/>
      <ellipse cx="64" cy="78" rx="12" ry="8" transform="rotate(20 64 78)"/>
      <circle cx="58" cy="74" r="5" fill="${s.trim}"/>
      <ellipse cx="148" cy="70" rx="13" ry="8" transform="rotate(25 148 70)"/>
      <ellipse cx="136" cy="78" rx="12" ry="8" transform="rotate(-20 136 78)"/>
      <circle cx="142" cy="74" r="5" fill="${s.trim}"/>
    </g>
    <path d="M62 195 Q68 150 100 150 Q132 150 138 195 Z" fill="${s.dress}"/>
    <path d="M84 152 Q100 165 116 152" fill="none" stroke="${s.trim}" stroke-width="5" stroke-linecap="round"/>
    <rect x="92" y="138" width="16" height="16" rx="6" fill="#ffdbbe"/>
    <circle cx="56" cy="105" r="10" fill="#ffdbbe"/>
    <circle cx="144" cy="105" r="10" fill="#ffdbbe"/>
    <circle cx="100" cy="86" r="50" fill="#5a3622"/>
    <circle cx="100" cy="102" r="44" fill="#ffe1c6"/>
    <path d="M56 92 Q66 52 100 54 Q134 52 144 92 Q128 74 114 82 Q100 68 86 82 Q72 74 56 92 Z" fill="#5a3622"/>
    <ellipse cx="70" cy="113" rx="8" ry="5" fill="#ff9ebb" opacity="0.7"/>
    <ellipse cx="130" cy="113" rx="8" ry="5" fill="#ff9ebb" opacity="0.7"/>
    ${eyes}
    <circle cx="100" cy="109" r="2.5" fill="#e8a888"/>
    ${mouth}
    ${maskSvg}
  </svg>`;
}
