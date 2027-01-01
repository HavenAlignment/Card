/**
 * Lenormand Card Artwork Registry
 * - ILLUSTRATED_CARD_NUMBERS: cards with bespoke 3:4 Japanese colored-pencil storybook
 *   illustrations saved under assets/cards/XX.jpg.
 * - CARD_ICONS: warm pastel-filled storybook SVG illustrations (120x160 3:4 parchment frame
 *   with matching 4-corner sage botanical flourishes) used seamlessly for cards awaiting
 *   bespoke image generation or as offline/error fallbacks.
 */
export const ILLUSTRATED_CARD_NUMBERS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 27
]);

export const STORYBOOK_FRAME_DEFS = `
  <defs>
    <radialGradient id="sbPaper" cx="50%" cy="46%" r="65%">
      <stop offset="0%" stop-color="#fbf8ef"/>
      <stop offset="100%" stop-color="#f1e9d4"/>
    </radialGradient>
    <radialGradient id="sbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#f7dca1" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#f7dca1" stop-opacity="0"/>
    </radialGradient>
    <g id="sbCorner">
      <path d="M10 34 Q10 14 34 10" fill="none" stroke="#7d9070" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M10 26 Q14 14 26 10" fill="none" stroke="#7d9070" stroke-width="0.9" stroke-linecap="round"/>
      <ellipse cx="18" cy="11" rx="3.2" ry="1.4" transform="rotate(-18 18 11)" fill="#b7c6a8" stroke="#6c7d61" stroke-width="0.7"/>
      <ellipse cx="26" cy="9.5" rx="3" ry="1.3" transform="rotate(-10 26 9.5)" fill="#c7d4b8" stroke="#6c7d61" stroke-width="0.7"/>
      <ellipse cx="11" cy="19" rx="1.4" ry="3.2" transform="rotate(-15 11 19)" fill="#b7c6a8" stroke="#6c7d61" stroke-width="0.7"/>
      <ellipse cx="9.5" cy="27" rx="1.3" ry="3" transform="rotate(-8 9.5 27)" fill="#c7d4b8" stroke="#6c7d61" stroke-width="0.7"/>
      <circle cx="15" cy="15" r="1.4" fill="#f3d6a2" stroke="#8a7254" stroke-width="0.5"/>
    </g>
  </defs>
  <rect width="120" height="160" fill="url(#sbPaper)"/>
  <circle cx="60" cy="78" r="44" fill="url(#sbGlow)"/>
  <use href="#sbCorner"/>
  <use href="#sbCorner" transform="translate(120,0) scale(-1,1)"/>
  <use href="#sbCorner" transform="translate(0,160) scale(1,-1)"/>
  <use href="#sbCorner" transform="translate(120,160) scale(-1,-1)"/>
  <g fill="#ddb462" opacity="0.65">
    <circle cx="30" cy="54" r="1.2"/><circle cx="91" cy="58" r="1.4"/>
    <circle cx="27" cy="104" r="1.1"/><circle cx="92" cy="108" r="1.2"/>
    <circle cx="76" cy="40" r="1"/><circle cx="44" cy="122" r="1.1"/>
  </g>
`;

const INK = "#6b5441";

export const CARD_ICONS = {
  // 01 騎士 (fallback)
  1: `<g stroke="${INK}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="112" rx="30" ry="6" fill="#cdd9bd" stroke="none"/>
    <path d="M38 106 L44 82 L68 78 L80 62 L88 64 L84 74 L76 80 L80 106 M50 86 L46 106 M70 84 L68 106" fill="#f7f0df"/>
    <rect x="52" y="74" width="14" height="12" rx="3" fill="#c98e5b"/>
    <path d="M55 74 L59 79 L63 74" fill="#fbf6e9"/>
  </g>`,

  // 02 四葉草 (fallback)
  2: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 80 C60 98 56 112 48 122" fill="none" stroke="#6c825e" stroke-width="2.2"/>
    <path d="M60 80 C48 64 30 68 34 80 C38 90 52 86 60 80Z" fill="#9fb98c"/>
    <path d="M60 80 C72 64 90 68 86 80 C82 90 68 86 60 80Z" fill="#aec79c"/>
    <path d="M60 80 C44 68 48 48 60 52 C70 56 66 72 60 80Z" fill="#a8c295"/>
    <path d="M60 80 C46 92 48 110 60 106 C70 102 66 88 60 80Z" fill="#94b082"/>
    <circle cx="60" cy="80" r="3" fill="#f3d68a"/>
  </g>`,

  // 03 船 Ship
  3: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="112" rx="38" ry="10" fill="#c8dce6" stroke="none" opacity="0.8"/>
    <path d="M26 94 L94 94 L85 110 L35 110 Z" fill="#c99568"/>
    <path d="M31 101 L89 101" stroke="#8f6340" stroke-width="1.2"/>
    <line x1="60" y1="42" x2="60" y2="94" stroke="${INK}" stroke-width="2"/>
    <path d="M60 46 Q82 64 88 86 L60 86 Z" fill="#fdf8ec"/>
    <path d="M58 52 Q40 68 35 86 L58 86 Z" fill="#f4ebd6"/>
    <path d="M60 42 L72 46 L60 50 Z" fill="#e6a68d"/>
    <path d="M22 114 Q34 109 46 114 T70 114 T94 114" fill="none" stroke="#7da1b5" stroke-width="1.8"/>
    <path d="M30 121 Q42 117 54 121 T78 121" fill="none" stroke="#9ab8c9" stroke-width="1.4"/>
  </g>`,

  // 04 房子 House
  4: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="116" rx="40" ry="8" fill="#c8d6b6" stroke="none"/>
    <rect x="74" y="46" width="9" height="18" rx="1.5" fill="#d39677"/>
    <path d="M78 44 Q82 37 77 32 Q74 28 79 24" fill="none" stroke="#c8c2b6" stroke-width="1.6"/>
    <rect x="33" y="72" width="54" height="42" rx="2" fill="#f6ecda"/>
    <path d="M24 75 L60 44 L96 75 Z" fill="#d68c6e"/>
    <path d="M51 114 L51 89 A9 9 0 0 1 69 89 L69 114 Z" fill="#b9875d"/>
    <circle cx="64" cy="102" r="1.3" fill="#f5d58c"/>
    <rect x="38" y="84" width="9" height="10" rx="1.5" fill="#f9d88c"/>
    <rect x="73" y="84" width="9" height="10" rx="1.5" fill="#f9d88c"/>
    <circle cx="32" cy="110" r="7" fill="#9fb68c"/><circle cx="88" cy="110" r="7" fill="#9fb68c"/>
    <circle cx="42" cy="76" r="2.6" fill="#efb2a2" stroke="none"/><circle cx="47" cy="79" r="2.2" fill="#f5c6b8" stroke="none"/>
  </g>`,

  // 05 樹 Tree
  5: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="118" rx="34" ry="7" fill="#cdd9bd" stroke="none"/>
    <path d="M53 116 Q56 96 55 78 L65 78 Q64 96 67 116 Q60 113 53 116 Z" fill="#a87c59"/>
    <path d="M57 86 L46 76 M63 84 L74 74" fill="none" stroke="#8c6445" stroke-width="2"/>
    <circle cx="43" cy="68" r="17" fill="#9bb388"/>
    <circle cx="77" cy="68" r="17" fill="#95ae82"/>
    <circle cx="60" cy="54" r="22" fill="#acc399"/>
    <circle cx="52" cy="48" r="3" fill="#f5d0bf" stroke="none"/>
    <circle cx="71" cy="58" r="2.8" fill="#f7dca1" stroke="none"/>
    <circle cx="44" cy="69" r="2.5" fill="#f5d0bf" stroke="none"/>
    <circle cx="66" cy="72" r="2.5" fill="#fff7e2" stroke="none"/>
  </g>`,

  // 06 雲 (fallback)
  6: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 92 H88 A15 15 0 0 0 88 62 A20 20 0 0 0 50 56 A16 16 0 0 0 30 92 Z" fill="#f8ecd4"/>
    <path d="M58 92 H88 A15 15 0 0 0 88 62 A18 18 0 0 0 66 56" fill="#c7cad6" opacity="0.65"/>
  </g>`,

  // 07 蛇 (fallback)
  7: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M38 106 C38 92 82 92 82 78 C82 64 42 66 42 52 C42 40 64 38 74 44" fill="none" stroke="#8ea97d" stroke-width="9"/>
    <path d="M38 106 C38 92 82 92 82 78 C82 64 42 66 42 52 C42 40 64 38 74 44" fill="none" stroke="#d9bc7a" stroke-width="2" stroke-dasharray="3 5"/>
  </g>`,

  // 08 棺材 Coffin (peaceful wooden keepsake box with sprouting snowdrops)
  8: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="116" rx="34" ry="8" fill="#c7d5b5" stroke="none"/>
    <path d="M47 44 L73 44 L83 68 L71 114 L49 114 L37 68 Z" fill="#c9a27b"/>
    <path d="M51 50 L69 50 L77 69 L67 108 L53 108 L43 69 Z" fill="#dcc09e" stroke="#8f6d4d" stroke-width="1"/>
    <path d="M60 58 L60 94 M49 71 L71 71" stroke="#8f6d4d" stroke-width="1.3"/>
    <path d="M38 114 Q36 98 44 92 M82 114 Q84 96 76 90" fill="none" stroke="#6d8660" stroke-width="1.6"/>
    <circle cx="44" cy="91" r="4" fill="#fffaf0"/><circle cx="76" cy="89" r="4" fill="#fffaf0"/>
    <circle cx="60" cy="114" r="3" fill="#a8c094"/>
  </g>`,

  // 09 花束 (fallback)
  9: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M46 84 L74 84 L66 116 L54 116 Z" fill="#f3e6cc"/>
    <circle cx="60" cy="64" r="11" fill="#f2b6a4"/><circle cx="45" cy="72" r="9" fill="#f7dca1"/><circle cx="75" cy="72" r="9" fill="#c9bde0"/>
  </g>`,

  // 10 鐮刀 Scythe (harvest scythe + golden wheat bundle)
  10: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="118" rx="34" ry="7" fill="#d5dec6" stroke="none"/>
    <path d="M58 114 L52 60 M63 114 L64 56 M68 114 L76 62" stroke="#c89a45" stroke-width="2.2"/>
    <ellipse cx="52" cy="56" rx="4" ry="9" transform="rotate(-12 52 56)" fill="#ebd086"/>
    <ellipse cx="64" cy="52" rx="4" ry="10" fill="#f2da92"/>
    <ellipse cx="76" cy="58" rx="4" ry="9" transform="rotate(14 76 58)" fill="#ebd086"/>
    <path d="M53 94 Q63 98 73 94" fill="none" stroke="#d98972" stroke-width="3.2"/>
    <path d="M36 116 L80 46" stroke="#9e714c" stroke-width="4"/>
    <path d="M80 46 C58 38 38 46 30 62 C46 54 62 56 74 62 Z" fill="#c8d2d9"/>
  </g>`,

  // 11 鞭子 Whip (cozy birch besom & soft sage cord)
  11: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="118" rx="34" ry="7" fill="#d2dcc4" stroke="none"/>
    <path d="M34 110 L76 46" stroke="#a67954" stroke-width="4.5"/>
    <path d="M26 114 L42 96 L52 106 L38 122 Z" fill="#d9b47a"/>
    <path d="M31 116 L44 100 M35 120 L48 104" stroke="#8f6a3f" stroke-width="1.2"/>
    <path d="M54 84 C68 72 86 78 86 92 C86 104 68 106 66 96 C64 88 78 86 84 96" fill="none" stroke="#c98e6b" stroke-width="2.6"/>
    <ellipse cx="76" cy="60" rx="5" ry="2.4" transform="rotate(-30 76 60)" fill="#a5bb93"/>
    <ellipse cx="83" cy="66" rx="5" ry="2.4" transform="rotate(-15 83 66)" fill="#b9cba8"/>
  </g>`,

  // 12–14 fallbacks
  12: `<g stroke="${INK}" stroke-width="1.5"><circle cx="48" cy="76" r="12" fill="#e6b09c"/><circle cx="74" cy="68" r="11" fill="#a8c4d4"/></g>`,
  13: `<g stroke="${INK}" stroke-width="1.5"><ellipse cx="60" cy="86" rx="22" ry="9" fill="#ebd296"/><path d="M46 84 A14 14 0 0 1 74 84 Z" fill="#f3dfa9"/></g>`,
  14: `<g stroke="${INK}" stroke-width="1.5"><path d="M40 58 L52 72 L68 72 L80 58 L82 88 L60 108 L38 88 Z" fill="#db885a"/></g>`,

  // 15 熊 Bear
  15: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="118" rx="34" ry="7" fill="#cdd9bd" stroke="none"/>
    <circle cx="42" cy="52" r="9" fill="#b48460"/><circle cx="42" cy="52" r="4.5" fill="#dfb996" stroke="none"/>
    <circle cx="78" cy="52" r="9" fill="#b48460"/><circle cx="78" cy="52" r="4.5" fill="#dfb996" stroke="none"/>
    <ellipse cx="60" cy="96" rx="26" ry="22" fill="#b98a66"/>
    <ellipse cx="60" cy="98" rx="14" ry="13" fill="#e5c7a7" stroke="none"/>
    <circle cx="60" cy="68" r="22" fill="#be8f6b"/>
    <ellipse cx="60" cy="75" rx="9" ry="7" fill="#edd3b6"/>
    <circle cx="52" cy="64" r="2" fill="#4b382a" stroke="none"/><circle cx="68" cy="64" r="2" fill="#4b382a" stroke="none"/>
    <ellipse cx="60" cy="72" rx="3.2" ry="2.2" fill="#594130"/>
    <path d="M56 77 Q60 80 64 77" fill="none" stroke="#594130" stroke-width="1.4"/>
    <rect x="77" y="96" width="16" height="18" rx="5" fill="#f0c869"/>
    <rect x="79" y="93" width="12" height="4" rx="2" fill="#d99a54"/>
  </g>`,

  // 16 星星 Stars
  16: `<g stroke="${INK}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="78" r="34" fill="#d9e5ee" stroke="none" opacity="0.55"/>
    <path d="M60 38 L66 66 L94 72 L66 78 L60 106 L54 78 L26 72 L54 66 Z" fill="#f4d47c"/>
    <circle cx="60" cy="72" r="5" fill="#fff9e3" stroke="none"/>
    <path d="M36 46 L38.5 53 L45 55.5 L38.5 58 L36 65 L33.5 58 L27 55.5 L33.5 53 Z" fill="#f7e2a3"/>
    <path d="M84 92 L86.5 99 L93 101.5 L86.5 104 L84 111 L81.5 104 L75 101.5 L81.5 99 Z" fill="#f7e2a3"/>
    <path d="M86 44 L88 49 L93 51 L88 53 L86 58 L84 53 L79 51 L84 49 Z" fill="#fff6d9"/>
    <circle cx="38" cy="100" r="2.2" fill="#f4d47c" stroke="none"/>
  </g>`,

  // 17–19 fallbacks
  17: `<g stroke="${INK}" stroke-width="1.5"><path d="M30 78 Q58 60 88 76 Q64 88 30 78 Z" fill="#fffaf0"/></g>`,
  18: `<g stroke="${INK}" stroke-width="1.5"><circle cx="60" cy="72" r="20" fill="#e8c892"/></g>`,
  19: `<g stroke="${INK}" stroke-width="1.5"><rect x="46" y="60" width="28" height="52" fill="#ebe2cf"/><path d="M40 62 L60 38 L80 62 Z" fill="#d38b6d"/></g>`,

  // 20 花園 Garden
  20: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="116" rx="40" ry="10" fill="#c7d6b4" stroke="none"/>
    <rect x="34" y="76" width="52" height="14" rx="2" fill="#c99a6e"/>
    <rect x="32" y="92" width="56" height="6" rx="2" fill="#b78559"/>
    <line x1="38" y1="98" x2="38" y2="112" stroke-width="2.6"/><line x1="82" y1="98" x2="82" y2="112" stroke-width="2.6"/>
    <circle cx="32" cy="104" r="9" fill="#9fb78b"/><circle cx="88" cy="104" r="9" fill="#9fb78b"/>
    <circle cx="30" cy="99" r="3.8" fill="#f0b0a0"/><circle cx="38" cy="105" r="3.2" fill="#f6c7b8"/>
    <circle cx="86" cy="99" r="3.8" fill="#c4b5dc"/><circle cx="91" cy="105" r="3.2" fill="#f0b0a0"/>
    <path d="M54 56 Q48 48 44 54 Q46 62 54 60 Q62 62 64 54 Q60 48 54 56 Z" fill="#f8dfa1"/>
    <path d="M76 48 Q72 42 69 47 Q71 52 76 51 Q81 52 83 47 Q80 42 76 48 Z" fill="#f3c6b8"/>
  </g>`,

  // 21 山 Mountain
  21: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="82" cy="48" r="10" fill="#f6d88b" stroke="none" opacity="0.8"/>
    <path d="M18 112 L50 52 L74 96 L84 78 L104 112 Z" fill="#9fb3a8"/>
    <path d="M36 112 L68 58 L102 112 Z" fill="#89a094"/>
    <path d="M50 52 L42 68 L50 64 L57 68 Z" fill="#fdfaf2"/>
    <path d="M68 58 L60 72 L68 68 L76 72 Z" fill="#fdfaf2"/>
    <path d="M28 114 L33 98 L38 114 Z M84 114 L89 96 L94 114 Z" fill="#758f6e"/>
  </g>`,

  // 22 岔路 Crossroads
  22: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="108" rx="40" ry="18" fill="#ccd9ba" stroke="none"/>
    <path d="M52 124 Q55 102 58 92 L28 62 L38 56 L62 84 L86 56 L94 62 L66 94 Q67 106 68 124 Z" fill="#efe2c6"/>
    <line x1="60" y1="54" x2="60" y2="90" stroke="#8f6746" stroke-width="3"/>
    <path d="M40 60 L60 60 L60 68 L40 68 L35 64 Z" fill="#d7a875"/>
    <path d="M60 68 L80 68 L85 72 L80 76 L60 76 Z" fill="#c99566"/>
    <circle cx="34" cy="96" r="3" fill="#f3c2b3" stroke="none"/><circle cx="86" cy="98" r="3" fill="#f7dca1" stroke="none"/>
  </g>`,

  // 23 老鼠 Mice
  23: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="116" rx="34" ry="8" fill="#cdd9bd" stroke="none"/>
    <path d="M36 106 C26 104 22 96 28 90" fill="none" stroke="#c89e8c" stroke-width="2"/>
    <ellipse cx="56" cy="94" rx="20" ry="15" fill="#d9cfc2"/>
    <circle cx="64" cy="76" r="8" fill="#d9cfc2"/><circle cx="64" cy="76" r="4.5" fill="#f2c4ba" stroke="none"/>
    <circle cx="52" cy="78" r="7" fill="#cfc4b6"/><circle cx="52" cy="78" r="3.8" fill="#f2c4ba" stroke="none"/>
    <circle cx="69" cy="90" r="1.8" fill="#4b382a" stroke="none"/>
    <circle cx="77" cy="94" r="2.2" fill="#e59e93"/>
    <path d="M78 106 Q86 86 92 70" fill="none" stroke="#c99b44" stroke-width="2"/>
    <ellipse cx="90" cy="70" rx="3.5" ry="8" transform="rotate(18 90 70)" fill="#f0d58a"/>
    <circle cx="83" cy="108" r="4" fill="#df8274"/>
  </g>`,

  // 24 心 Heart
  24: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 112 C60 112 24 88 24 62 A18 18 0 0 1 60 54 A18 18 0 0 1 96 62 C96 88 60 112 60 112 Z" fill="#eca294"/>
    <path d="M34 62 A11 11 0 0 1 48 52" fill="none" stroke="#fce6df" stroke-width="2.5"/>
    <ellipse cx="32" cy="88" rx="7" ry="3.5" transform="rotate(-30 32 88)" fill="#9fb88d"/>
    <ellipse cx="88" cy="88" rx="7" ry="3.5" transform="rotate(30 88 88)" fill="#9fb88d"/>
    <circle cx="60" cy="72" r="7" fill="#f6c7b8"/><circle cx="60" cy="72" r="3" fill="#e48d7e" stroke="none"/>
  </g>`,

  // 25 戒指 Ring
  25: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="112" rx="32" ry="9" fill="#b4c8a1" stroke="#6f8461" stroke-width="1.2"/>
    <circle cx="60" cy="84" r="24" fill="none" stroke="#e4bc67" stroke-width="7"/>
    <circle cx="60" cy="84" r="24" fill="none" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="60" cy="84" r="18" fill="none" stroke="${INK}" stroke-width="1"/>
    <path d="M49 58 L55 46 L65 46 L71 58 L60 65 Z" fill="#e9f1f5"/>
    <circle cx="60" cy="54" r="4.5" fill="#fffdf8" stroke="none"/>
  </g>`,

  // 26 書 Book
  26: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="118" rx="34" ry="7" fill="#d3dcc6" stroke="none"/>
    <rect x="34" y="46" width="52" height="66" rx="5" fill="#8ea689"/>
    <rect x="40" y="52" width="40" height="54" rx="2" fill="none" stroke="#e8c87a" stroke-width="1.3"/>
    <line x1="42" y1="46" x2="42" y2="112" stroke="#5f745b" stroke-width="2"/>
    <path d="M62 112 L62 126 L67 121 L72 126 L72 112 Z" fill="#e5b864"/>
    <circle cx="61" cy="78" r="9" fill="#f7e5b6" stroke="#b9934c" stroke-width="1"/>
    <path d="M61 72 L63 76 L67 78 L63 80 L61 84 L59 80 L55 78 L59 76 Z" fill="#c99b44" stroke="none"/>
  </g>`,

  // 27 信 Letter
  27: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="116" rx="34" ry="7" fill="#d4ddc7" stroke="none"/>
    <rect x="24" y="56" width="72" height="48" rx="5" fill="#faf2e1"/>
    <path d="M25 58 L60 84 L95 58" fill="#f2e6ce"/>
    <path d="M26 102 L48 82 M94 102 L72 82" stroke="#bca98f" stroke-width="1.2"/>
    <circle cx="60" cy="83" r="8" fill="#d87f6f"/>
    <path d="M60 79 L61.3 82 L64 83 L61.3 84 L60 87 L58.7 84 L56 83 L58.7 82 Z" fill="#f9e3a8" stroke="none"/>
    <path d="M74 52 Q86 38 96 42 Q88 54 74 56" fill="#d8e3ec"/>
  </g>`,

  // 28 男士 Gentleman
  28: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="78" r="34" fill="#e5ece2" stroke="#9db296" stroke-width="1.2"/>
    <circle cx="60" cy="64" r="14" fill="#f6dec8"/>
    <path d="M46 62 Q50 48 62 49 Q73 50 74 62 Q68 56 60 56 Q52 56 46 62 Z" fill="#8b6b52"/>
    <path d="M36 108 C38 90 48 84 60 84 C72 84 82 90 84 108 Z" fill="#7c947d"/>
    <path d="M54 84 L60 94 L66 84" fill="#faf4e6"/>
    <circle cx="55" cy="65" r="1.4" fill="#4b382a" stroke="none"/><circle cx="65" cy="65" r="1.4" fill="#4b382a" stroke="none"/>
    <path d="M57 71 Q60 73.5 63 71" fill="none" stroke="#8c644d" stroke-width="1.2"/>
  </g>`,

  // 29 女士 Lady
  29: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="78" r="34" fill="#f4e8e1" stroke="#d5b3a6" stroke-width="1.2"/>
    <path d="M42 74 Q42 46 60 46 Q78 46 78 74 Q80 90 73 96 L47 96 Q40 90 42 74 Z" fill="#8d684f"/>
    <circle cx="60" cy="65" r="13.5" fill="#f8e2cf"/>
    <path d="M38 108 C40 90 48 84 60 84 C72 84 80 90 82 108 Z" fill="#dfa493"/>
    <circle cx="48" cy="54" r="3.5" fill="#fff8e8"/><circle cx="54" cy="50" r="3" fill="#f4c2b2"/>
    <circle cx="55" cy="66" r="1.4" fill="#4b382a" stroke="none"/><circle cx="65" cy="66" r="1.4" fill="#4b382a" stroke="none"/>
    <path d="M57 72 Q60 74.5 63 72" fill="none" stroke="#9e6d5b" stroke-width="1.2"/>
  </g>`,

  // 30 百合 Lily
  30: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M60 120 L60 72 M60 104 Q44 96 36 84 M60 102 Q76 94 84 82" fill="none" stroke="#758f6c" stroke-width="2.2"/>
    <ellipse cx="44" cy="100" rx="10" ry="4" transform="rotate(-28 44 100)" fill="#a5bb93"/>
    <ellipse cx="76" cy="98" rx="10" ry="4" transform="rotate(28 76 98)" fill="#a5bb93"/>
    <path d="M60 40 C50 52 50 66 60 76 C70 66 70 52 60 40 Z" fill="#fffdf6"/>
    <path d="M60 74 C44 62 32 66 34 78 C46 82 54 78 60 74 Z" fill="#faf4e4"/>
    <path d="M60 74 C76 62 88 66 86 78 C74 82 66 78 60 74 Z" fill="#faf4e4"/>
    <circle cx="60" cy="62" r="2.6" fill="#e6b75a" stroke="none"/><circle cx="55" cy="66" r="2" fill="#e6b75a" stroke="none"/><circle cx="65" cy="66" r="2" fill="#e6b75a" stroke="none"/>
  </g>`,

  // 31 太陽 Sun
  31: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#e0b254" stroke-width="2.4">
      <line x1="60" y1="34" x2="60" y2="44"/><line x1="60" y1="106" x2="60" y2="116"/>
      <line x1="20" y1="75" x2="30" y2="75"/><line x1="90" y1="75" x2="100" y2="75"/>
      <line x1="32" y1="47" x2="39" y2="54"/><line x1="81" y1="96" x2="88" y2="103"/>
      <line x1="88" y1="47" x2="81" y2="54"/><line x1="39" y1="96" x2="32" y2="103"/>
    </g>
    <circle cx="60" cy="75" r="24" fill="#f7d274"/>
    <circle cx="60" cy="75" r="18" fill="#fbe39c" stroke="none"/>
    <circle cx="52" cy="74" r="2.2" fill="#efb29c" stroke="none"/><circle cx="68" cy="74" r="2.2" fill="#efb29c" stroke="none"/>
    <path d="M51 70 Q53 68 55 70 M65 70 Q67 68 69 70" fill="none" stroke="${INK}" stroke-width="1.3"/>
    <path d="M56 79 Q60 83 64 79" fill="none" stroke="${INK}" stroke-width="1.3"/>
  </g>`,

  // 32 月亮 Moon
  32: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="78" r="34" fill="#d7e1ec" stroke="none" opacity="0.55"/>
    <path d="M72 44 A30 30 0 1 0 86 100 A24 24 0 0 1 72 44 Z" fill="#f6dca0"/>
    <path d="M78 56 L80 62 L86 64 L80 66 L78 72 L76 66 L70 64 L76 62 Z" fill="#f4d47c"/>
    <circle cx="88" cy="78" r="2.2" fill="#f4d47c" stroke="none"/>
    <path d="M24 106 H54 A8 8 0 0 0 54 90 A10 10 0 0 0 36 88 A8 8 0 0 0 24 106 Z" fill="#fbf7ee" opacity="0.9"/>
  </g>`,

  // 33 鑰匙 Key
  33: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <g transform="rotate(-35 60 80)">
      <circle cx="60" cy="48" r="15" fill="#e9c46c"/>
      <circle cx="60" cy="48" r="7" fill="#fbf8ef"/>
      <rect x="57" y="63" width="6" height="48" rx="2" fill="#e9c46c"/>
      <rect x="63" y="92" width="11" height="5" rx="1.5" fill="#e9c46c"/>
      <rect x="63" y="102" width="8" height="5" rx="1.5" fill="#e9c46c"/>
    </g>
    <path d="M44 76 Q34 86 42 94 Q50 86 52 78" fill="#a8be97"/>
    <path d="M52 78 Q62 84 68 78 Q62 72 52 78" fill="#95ae84"/>
  </g>`,

  // 34 魚 Fish
  34: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="60" cy="80" r="34" fill="#d3e4ec" stroke="#99b6c5" stroke-width="1" stroke-dasharray="4 4"/>
    <path d="M32 68 Q52 52 76 66 L90 58 L88 76 L76 70 Q54 84 32 68 Z" fill="#eba084"/>
    <circle cx="44" cy="66" r="1.8" fill="#4b382a" stroke="none"/>
    <path d="M88 92 Q68 108 44 94 L30 102 L32 84 L44 90 Q66 76 88 92 Z" fill="#8cb4cc"/>
    <circle cx="76" cy="94" r="1.8" fill="#4b382a" stroke="none"/>
  </g>`,

  // 35 錨 Anchor
  35: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <ellipse cx="60" cy="116" rx="34" ry="8" fill="#cde0e8" stroke="none"/>
    <circle cx="60" cy="46" r="7" fill="none" stroke="#c89f54" stroke-width="3.5"/>
    <line x1="60" y1="53" x2="60" y2="110" stroke="#c89f54" stroke-width="4.5"/>
    <line x1="42" y1="64" x2="78" y2="64" stroke="#c89f54" stroke-width="4"/>
    <path d="M32 86 C32 104 44 113 60 113 C76 113 88 104 88 86" fill="none" stroke="#c89f54" stroke-width="4.5"/>
    <path d="M27 90 L33 82 L38 89 M93 90 L87 82 L82 89" fill="#c89f54"/>
    <path d="M52 56 Q72 72 52 88 Q42 98 54 108" fill="none" stroke="#efe2c4" stroke-width="2.5"/>
  </g>`,

  // 36 十字架 Cross
  36: `<g stroke="${INK}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M53 40 H67 V64 H88 V78 H67 V116 H53 V78 H32 V64 H53 Z" fill="#ebd08c"/>
    <path d="M57 46 H63 V68 H82 V74 H63 V110 H57 V74 H38 V68 H57 Z" fill="#f7e6b7" stroke="none"/>
    <path d="M46 114 Q52 94 64 84 Q74 74 76 58" fill="none" stroke="#758f6c" stroke-width="1.8"/>
    <circle cx="52" cy="96" r="3.5" fill="#fffdf6"/><circle cx="72" cy="70" r="3.8" fill="#fffdf6"/><circle cx="64" cy="54" r="3" fill="#fffdf6"/>
  </g>`
};
