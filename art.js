// Hand-drawn style pictures of each sweet, so the demo needs no photographs.
// A real shop's photos can replace these later.
(function () {
  const shade = '<ellipse cx="50" cy="88" rx="30" ry="5" fill="#000" opacity=".13"/>';
  const bits = (points, color, r = 2.6) => points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join('');
  const shapes = {
    ball: (c, o = {}) => `${shade}<circle cx="50" cy="50" r="34" fill="${c}"/>
      <path d="M50 84a34 34 0 0 0 32-45 42 42 0 0 1-56 37 34 34 0 0 0 24 8z" fill="#000" opacity=".15"/>
      ${o.dots ? bits([[34, 52], [46, 40], [58, 56], [66, 42], [44, 64], [56, 70], [30, 40], [70, 58], [52, 28]], o.dots, 3.2) : ''}
      ${o.top ? bits([[46, 30], [54, 34], [50, 26]], o.top, 3) : ''}
      <ellipse cx="37" cy="35" rx="11" ry="6" fill="#fff" opacity="${o.gloss || 0.3}" transform="rotate(-32 37 35)"/>`,
    disc: (c, o = {}) => `${shade}<ellipse cx="50" cy="58" rx="37" ry="25" fill="${o.side}"/>
      <ellipse cx="50" cy="50" rx="37" ry="25" fill="${c}"/>
      <ellipse cx="50" cy="50" rx="13" ry="8" fill="${o.side}" opacity=".55"/>
      <ellipse cx="50" cy="49" rx="5" ry="3.4" fill="#7FA650"/>
      <ellipse cx="32" cy="40" rx="9" ry="4" fill="#fff" opacity=".3" transform="rotate(-18 32 40)"/>`,
    diamond: (c, o = {}) => `${shade}<polygon points="50,20 90,54 50,88 10,54" fill="${o.side}"/>
      <polygon points="50,12 90,46 50,80 10,46" fill="${c}"/>
      <polygon points="50,12 90,46 50,46" fill="#fff" opacity=".35"/>
      <path d="M26 46h48" stroke="#fff" stroke-width="2" opacity=".6"/>
      ${o.top ? bits([[44, 40], [56, 52], [50, 60]], o.top, 3) : ''}`,
    square: (c, o = {}) => `${shade}<rect x="16" y="26" width="68" height="58" rx="9" fill="${o.side}"/>
      <rect x="16" y="16" width="68" height="56" rx="9" fill="${c}"/>
      <rect x="16" y="16" width="68" height="20" rx="9" fill="#fff" opacity=".22"/>
      ${bits(o.seeds ? [[30, 34], [44, 50], [60, 36], [70, 56], [36, 60], [54, 62]] : [[36, 40], [58, 34], [50, 54], [66, 52]], o.top || '#7FA650', o.seeds ? 2 : 3.4)}`,
    flaky: (c, o = {}) => `${shade}<rect x="16" y="26" width="68" height="58" rx="6" fill="${o.side}"/>
      <rect x="16" y="16" width="68" height="56" rx="6" fill="${c}"/>
      <path d="M22 28h56M22 38h56M22 48h56M22 58h56" stroke="${o.side}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
      ${bits([[40, 33], [60, 43], [48, 53]], '#7FA650', 3)}`,
    spiral: (c) => `${shade}<path d="M50 50c0-6 9-6 9 1 0 10-18 10-18-2 0-16 28-16 28 3 0 21-38 21-38-4 0-26 48-26 48 5 0 13-9 24-22 27" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>
      <path d="M50 50c0-6 9-6 9 1 0 10-18 10-18-2 0-16 28-16 28 3 0 21-38 21-38-4 0-26 48-26 48 5" fill="none" stroke="#FFD27A" stroke-width="3" stroke-linecap="round" opacity=".75" transform="translate(-2 -2)"/>`,
    oval: (c, o = {}) => `${shade}<g transform="rotate(-18 50 52)"><ellipse cx="50" cy="56" rx="38" ry="22" fill="${o.side}"/>
      <ellipse cx="50" cy="50" rx="38" ry="22" fill="${c}"/>
      <path d="M22 50h56" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>
      ${bits([[36, 42], [50, 40], [64, 44]], '#fff', 2.2)}</g>`,
    tri: (c, o = {}) => `${shade}<path d="M50 12c4 0 6 3 8 7l28 52c4 8 0 15-9 15H23c-9 0-13-7-9-15l28-52c2-4 4-7 8-7z" fill="${c}"/>
      <path d="M50 12c4 0 6 3 8 7l28 52c4 8 0 15-9 15H52z" fill="${o.side}" opacity=".5"/>
      <path d="M30 78c8-6 30-6 40 0" stroke="${o.side}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    bowl: (c, o = {}) => `${shade}<path d="M12 44h76c0 26-16 42-38 42S12 70 12 44z" fill="${o.side}"/>
      <ellipse cx="50" cy="44" rx="38" ry="13" fill="${o.rim || '#B5673A'}"/>
      <ellipse cx="50" cy="44" rx="33" ry="10" fill="${c}"/>
      ${bits(o.points || [[40, 42], [56, 46], [50, 40]], o.top || '#E8871E', 3)}`,
    box: (c, o = {}) => `${shade}<rect x="14" y="34" width="72" height="50" rx="6" fill="${o.side}"/>
      <rect x="10" y="24" width="80" height="20" rx="6" fill="${c}"/>
      <rect x="44" y="24" width="12" height="60" fill="#E2B04A"/>
      <path d="M50 24c-14-18-28-4-12 0zM50 24c14-18 28-4 12 0z" fill="#E2B04A"/>
      <circle cx="50" cy="24" r="4" fill="#F5D58A"/>`,
  };
  const ART = {
    peda: ['disc', '#D9A066', { side: '#B77B3F' }],
    kalakand: ['square', '#FBF3DF', { side: '#E6D5AE' }],
    barfi: ['square', '#FFF9EC', { side: '#E9DCBD' }],
    rabdi: ['bowl', '#FFF1CF', { side: '#C97B4A', top: '#7FA650' }],
    besan: ['ball', '#E5A823', { top: '#7FA650' }],
    motichoor: ['ball', '#F07B1A', { dots: '#FFA94D' }],
    jalebi: ['spiral', '#F28C1B'],
    gulab: ['ball', '#7A3415', { gloss: 0.45 }],
    soan: ['flaky', '#F4D68A', { side: '#D9B25A' }],
    kaju: ['diamond', '#F1EEE6', { side: '#DCCB9F' }],
    anjeer: ['square', '#8A4A5E', { side: '#5F2E40', seeds: true, top: '#F3D9A0' }],
    pista: ['diamond', '#A9C77A', { side: '#7FA650', top: '#F1EEE6' }],
    rasgulla: ['ball', '#FFFDF6', { gloss: 0.6 }],
    rasmalai: ['bowl', '#FFE08A', { side: '#E9E2D2', rim: '#FFFFFF', top: '#E8571E' }],
    chamcham: ['oval', '#F6A6BE', { side: '#DE7C9B' }],
    samosa: ['tri', '#E0A44A', { side: '#B9772A' }],
    kachori: ['ball', '#D99A3E', { dots: '#B9772A' }],
    mixture: ['bowl', '#F0B94B', { side: '#B5673A', top: '#8A3B12', points: [[36, 42], [46, 47], [58, 41], [64, 46], [50, 39]] }],
    box500: ['box', '#B5124E', { side: '#8E0E3D' }],
    box1: ['box', '#6B0A2C', { side: '#4A061E' }],
    prasad: ['box', '#F28C1B', { side: '#C96B0C' }],
  };
  // A real photograph is used when photos.js lists one for the sweet; otherwise the drawing.
  window.picture = (id) => ((window.PHOTOS || {})[id] ? `<img src="photos/${id}.jpg" alt="" width="320" height="320" decoding="async">` : window.art(id));
  window.art = (id) => {
    const [shape, color, options] = ART[id] || ART.besan;
    return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${shapes[shape](color, options)}</svg>`;
  };
})();
