// Flat drawings for the story cards, one per subject, as inline SVG strings on a 200x100 canvas:
// big shapes and few words, so each picture still reads when the page is shown small.

const sky = (c1, c2) => `<defs><linearGradient id="g${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="200" height="100" fill="url(#g${c1.slice(1)})"/>`;
const label = (x, y, text, fill = '#fff', bg = '#c62828', size = 13) =>
  `<rect x="${x - 3}" y="${y - size}" width="${text.length * size * 0.62 + 6}" height="${size + 5}" rx="2" fill="${bg}"/><text x="${x}" y="${y}" font-family="Liberation Sans" font-weight="700" font-size="${size}" fill="${fill}">${text}</text>`;

const ART = {
  nukes: () => sky('#0d1b3d', '#28406e') +
    '<circle cx="168" cy="22" r="10" fill="#f4e7a1"/>' +
    '<g fill="#cfd8dc"><path d="M88 18 l8 -14 l8 14 v46 h-16z"/><path d="M88 52 l-9 14 h9z"/><path d="M104 52 l9 14 h-9z"/></g>' +
    '<rect x="70" y="66" width="52" height="10" fill="#4e5b31"/><circle cx="78" cy="80" r="5" fill="#222"/><circle cx="114" cy="80" r="5" fill="#222"/>' +
    '<g transform="translate(38 50)"><circle r="20" fill="#ffd600"/><circle r="4" fill="#111"/>' +
    [0, 120, 240].map((a) => `<path d="M0 0 L${17 * Math.cos((a - 30) * Math.PI / 180)} ${17 * Math.sin((a - 30) * Math.PI / 180)} A17 17 0 0 1 ${17 * Math.cos((a + 30) * Math.PI / 180)} ${17 * Math.sin((a + 30) * Math.PI / 180)} Z" fill="#111"/>`).join('') +
    '<circle r="6" fill="#ffd600"/><circle r="3.5" fill="#111"/></g>' +
    '<rect y="86" width="200" height="14" fill="#1b2a1b"/><path d="M150 86 l10 -10 l10 10z" fill="#c62828"/>',
  tariffs: () => sky('#cfe3f3', '#eaf3fa') +
    '<rect y="78" width="200" height="22" fill="#2f5d7c"/>' +
    '<g stroke="#00000033">' +
    '<rect x="8" y="34" width="42" height="40" fill="#c62828"/><rect x="54" y="34" width="42" height="40" fill="#1565c0"/><rect x="100" y="34" width="42" height="40" fill="#2e7d32"/></g>' +
    '<text x="16" y="60" font-family="Liberation Sans" font-weight="700" font-size="15" fill="#fff">CN</text><text x="63" y="60" font-family="Liberation Sans" font-weight="700" font-size="15" fill="#fff">EU</text><text x="109" y="60" font-family="Liberation Sans" font-weight="700" font-size="15" fill="#fff">BR</text>' +
    '<circle cx="172" cy="52" r="21" fill="#fff" stroke="#c62828" stroke-width="5"/><text x="172" y="58" text-anchor="middle" font-family="Liberation Sans" font-weight="700" font-size="16" fill="#c62828">20%</text>' +
    '<path d="M157 37 l30 30" stroke="#c62828" stroke-width="5"/>',
  eu: () => sky('#0b3a8c', '#1450b4') +
    Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<text x="${70 + Math.cos(a) * 34}" y="${54 + Math.sin(a) * 34}" font-size="14" fill="#ffd600" text-anchor="middle" dominant-baseline="middle">★</text>`; }).join('') +
    '<circle cx="150" cy="50" r="30" fill="#ffd600" stroke="#b8860b" stroke-width="3"/><text x="150" y="60" font-family="Liberation Sans" font-weight="700" font-size="28" fill="#0b3a8c" text-anchor="middle">€</text>' +
    '<rect x="118" y="84" width="64" height="8" fill="#0057b7"/><rect x="118" y="92" width="64" height="8" fill="#ffd700"/>',
  bank: () => sky('#e8f1f8', '#f7fbff') +
    '<g fill="#1565c0"><rect x="22" y="62" width="22" height="26"/><rect x="52" y="52" width="22" height="36"/><rect x="82" y="40" width="22" height="48"/><rect x="112" y="26" width="22" height="62"/></g>' +
    '<path d="M18 70 L60 52 L96 44 L136 18" stroke="#c62828" stroke-width="4" fill="none"/><path d="M128 14 l12 3 l-6 10z" fill="#c62828"/>' +
    label(146, 60, '3.25%', '#fff', '#c62828', 16),
  depot: () => sky('#3a2b25', '#7a4b2a') +
    '<circle cx="110" cy="40" r="30" fill="#ff7b00"/><circle cx="96" cy="34" r="20" fill="#ffb300"/><circle cx="125" cy="28" r="16" fill="#ffd54f"/>' +
    '<path d="M60 20 q20 -20 50 -8 q30 -14 60 4 v20 h-110z" fill="#222" opacity=".8"/>' +
    '<g fill="#cfd8dc" stroke="#555"><rect x="20" y="58" width="40" height="30" rx="4"/><rect x="66" y="62" width="34" height="26" rx="4"/><rect x="140" y="58" width="44" height="30" rx="4"/></g>' +
    '<rect y="88" width="200" height="12" fill="#333"/>',
  virus: () => sky('#fff3e0', '#ffe0b2') +
    '<g transform="translate(62 50)"><circle r="26" fill="#c62828"/>' + Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<line x1="${Math.cos(a) * 26}" y1="${Math.sin(a) * 26}" x2="${Math.cos(a) * 36}" y2="${Math.sin(a) * 36}" stroke="#c62828" stroke-width="4"/><circle cx="${Math.cos(a) * 37}" cy="${Math.sin(a) * 37}" r="4" fill="#c62828"/>`; }).join('') + '</g>' +
    '<text x="112" y="58" font-family="Liberation Sans" font-weight="700" font-size="24" fill="#7f0000">12,000+</text>',
  gavel: () => sky('#efe6d8', '#f8f2e8') +
    '<g transform="rotate(-30 80 50)"><rect x="40" y="36" width="56" height="22" rx="4" fill="#6d4c41"/><rect x="92" y="44" width="70" height="7" fill="#8d6e63"/></g>' +
    '<rect x="30" y="80" width="70" height="10" rx="3" fill="#4e342e"/>' +
    '<path d="M128 84 l26 -30 l26 30z" fill="#fff" stroke="#c62828" stroke-width="3"/><text x="146" y="80" font-family="Liberation Sans" font-weight="700" font-size="12" fill="#c62828">+</text>',
  gaza: () => sky('#cfc6bb', '#e9e2d8') +
    '<path d="M30 90 v-40 l14 -8 l6 10 v-16 h22 v54z" fill="#8d8378"/><path d="M110 90 v-30 l18 -14 l14 18 v26z" fill="#6f665c"/>' +
    '<circle cx="128" cy="28" r="16" fill="#5d5d5d" opacity=".7"/><circle cx="146" cy="20" r="12" fill="#5d5d5d" opacity=".6"/>' +
    '<path d="M150 60 l8 -14 l8 14z" fill="#ff7b00"/><rect y="90" width="200" height="10" fill="#9e9488"/>',
  bars: () => sky('#eceff1', '#f7f9fa') +
    '<rect x="30" y="16" width="140" height="74" fill="#37474f"/>' +
    Array.from({ length: 7 }, (_, i) => `<rect x="${40 + i * 19}" y="16" width="6" height="74" fill="#cfd8dc"/>`).join('') +
    label(62, 60, 'LIFE ×8', '#fff', '#c62828', 16),
  laser: () => sky('#101a33', '#20325a') +
    '<path d="M20 90 L150 26" stroke="#ff1744" stroke-width="4"/><path d="M20 90 L150 26" stroke="#ff8a80" stroke-width="1.5"/>' +
    '<rect x="8" y="84" width="30" height="12" fill="#546e7a"/>' +
    '<g transform="translate(156 24)"><path d="M-18 0 l14 -4 h20 l6 4 l-6 4 h-20z" fill="#9e9e9e"/><path d="M-4 -4 l6 -12 h6 l-4 12z M-4 4 l6 12 h6 l-4 -12z" fill="#757575"/></g>' +
    '<circle cx="152" cy="25" r="10" fill="#ffab00" opacity=".85"/>',
  mine: () => sky('#a5d6a7', '#c8e6c9') +
    '<path d="M0 40 q50 -10 100 0 t100 0 v60 h-200z" fill="#795548"/><path d="M40 52 h120 l-20 40 h-80z" fill="#4e342e"/>' +
    '<path d="M46 64 h108 l-14 28 h-80z" fill="#4fc3f7"/><path d="M58 72 q10 -4 20 0 t20 0 t20 0 t20 0" stroke="#e1f5fe" stroke-width="2" fill="none"/>',
  shop: () => sky('#e3f2fd', '#f5faff') +
    '<rect x="30" y="30" width="140" height="62" fill="#fff" stroke="#90a4ae"/><rect x="30" y="18" width="140" height="18" fill="#00897b"/>' +
    '<rect x="44" y="46" width="50" height="46" fill="#cfd8dc"/><rect x="106" y="46" width="50" height="30" fill="#cfd8dc"/>' +
    label(66, 70, 'CLOSED', '#fff', '#c62828', 14),
  tanker: () => sky('#9ec3dc', '#cfe3f1') +
    '<rect y="66" width="200" height="34" fill="#2f5d7c"/>' +
    '<path d="M20 64 h120 l-10 16 h-104z" fill="#37474f"/><rect x="110" y="48" width="22" height="16" fill="#eceff1"/><rect x="40" y="56" width="60" height="8" fill="#b0453b"/>' +
    '<circle cx="70" cy="44" r="16" fill="#ff7b00"/><circle cx="62" cy="36" r="10" fill="#ffb300"/><circle cx="84" cy="26" r="13" fill="#455a64" opacity=".7"/>' +
    '<g transform="translate(162 74)"><circle r="9" fill="#212121"/>' + [0, 60, 120, 180, 240, 300].map((a) => `<line x1="0" y1="0" x2="${13 * Math.cos(a * Math.PI / 180)}" y2="${13 * Math.sin(a * Math.PI / 180)}" stroke="#212121" stroke-width="3"/>`).join('') + '</g>',
  flood: () => sky('#b0bec5', '#cfd8dc') +
    '<path d="M0 60 l40 -40 l30 26 l34 -36 l46 44 l50 -20 v66 h-200z" fill="#78909c"/><path d="M70 46 l34 -36 l14 13 l-12 4z" fill="#eceff1"/>' +
    '<path d="M0 70 q25 -8 50 0 t50 0 t50 0 t50 0 v30 h-200z" fill="#5c8fb3"/>' +
    label(64, 92, '4,000 MISSING', '#fff', '#c62828', 13),
  parade: () => sky('#3d4f66', '#6f8299') +
    // Rain, skyscrapers, and a grounded parade balloon pinned down under a storm cloud.
    Array.from({ length: 22 }, (_, i) => `<line x1="${(i * 37) % 200}" y1="${(i * 23) % 40}" x2="${(i * 37) % 200 - 6}" y2="${(i * 23) % 40 + 16}" stroke="#cfd8dc" stroke-width="1.4" opacity=".7"/>`).join('') +
    '<path d="M10 26 q14 -16 32 -6 q12 -14 30 -2 q16 -6 22 8 z" fill="#263238"/><path d="M60 22 l-6 14 h8 l-8 16 l18 -20 h-8 l6 -10z" fill="#ffd54f"/>' +
    '<g fill="#1c2733"><rect x="128" y="22" width="18" height="70"/><rect x="150" y="36" width="20" height="56"/><rect x="174" y="14" width="18" height="78"/></g>' +
    '<g fill="#ffd54f" opacity=".7">' + Array.from({ length: 12 }, (_, i) => `<rect x="${132 + (i % 3) * 20}" y="${40 + Math.floor(i / 3) * 12}" width="4" height="5"/>`).join('') + '</g>' +
    '<ellipse cx="80" cy="64" rx="34" ry="16" fill="#e53935"/><circle cx="104" cy="56" r="11" fill="#e53935"/><circle cx="108" cy="54" r="2.5" fill="#fff"/>' +
    '<path d="M58 78 l-6 14 M80 80 v12 M100 76 l6 16" stroke="#eceff1" stroke-width="2"/><rect y="92" width="200" height="8" fill="#37474f"/>' +
    label(8, 76, 'POSTPONED', '#fff', '#c62828', 12),
  grainship: () => sky('#8fb3cf', '#c5dbea') +
    '<rect y="64" width="200" height="36" fill="#2f5d7c"/>' +
    '<path d="M18 62 h140 l-12 20 h-118z" fill="#3e4c59"/><rect x="128" y="44" width="22" height="18" fill="#eceff1"/>' +
    '<path d="M34 62 l14 -14 l14 14z M66 62 l14 -14 l14 14z M98 62 l14 -14 l14 14z" fill="#e0b84f"/>' +
    '<circle cx="146" cy="40" r="13" fill="#ff7b00"/><circle cx="140" cy="32" r="8" fill="#ffb300"/><circle cx="160" cy="22" r="12" fill="#455a64" opacity=".7"/>' +
    label(10, 78, '100,000 t GRAIN', '#fff', '#c62828', 12),
  syringe: () => sky('#e8f5e9', '#f6fbf6') +
    '<g transform="rotate(-20 100 50)"><rect x="40" y="42" width="96" height="18" rx="3" fill="#fff" stroke="#546e7a" stroke-width="2.5"/><rect x="44" y="45" width="60" height="12" fill="#81c784"/>' +
    '<rect x="136" y="47" width="14" height="8" fill="#546e7a"/><rect x="150" y="50" width="28" height="2.5" fill="#546e7a"/><rect x="24" y="38" width="16" height="26" rx="2" fill="#546e7a"/></g>' +
    '<path d="M150 16 q8 -10 16 0 q8 -10 16 0 q0 12 -16 22 q-16 -10 -16 -22z" fill="#c62828"/>' +
    label(14, 92, 'TWICE A YEAR', '#fff', '#2e7d32', 12),
  passport: () => sky('#e3eaf5', '#f5f8fc') +
    '<rect x="26" y="18" width="52" height="70" rx="5" fill="#7b1f2b"/><circle cx="52" cy="46" r="11" fill="none" stroke="#e0b84f" stroke-width="2.5"/><rect x="38" y="66" width="28" height="3" fill="#e0b84f"/>' +
    '<path d="M98 58 h36" stroke="#1f3f7a" stroke-width="5"/><path d="M130 48 l14 10 l-14 10z" fill="#1f3f7a"/>' +
    '<path d="M154 80 v-48" stroke="#c62828" stroke-width="5"/><path d="M144 72 l10 12 l10 -12z" fill="#c62828"/>' +
    label(100, 96, '77,000', '#fff', '#c62828', 12),
  envoy: () => sky('#eef3f7', '#f9fbfc') +
    '<rect x="16" y="24" width="70" height="46" fill="#009c3b"/><path d="M51 30 l30 17 l-30 17 l-30 -17z" fill="#ffdf00"/><circle cx="51" cy="47" r="9" fill="#002776"/>' +
    '<rect x="114" y="24" width="70" height="46" fill="#74acdf"/><rect x="114" y="39" width="70" height="16" fill="#fff"/><circle cx="149" cy="47" r="5" fill="#f6b40e"/>' +
    '<path d="M90 40 l10 8 l-10 8 M110 40 l-10 8 l10 8" stroke="#c62828" stroke-width="4" fill="none"/>' +
    label(56, 92, 'ENVOY RECALLED', '#fff', '#c62828', 12),
  court: () => sky('#eceff1', '#fafafa') +
    '<path d="M30 34 l70 -24 l70 24z" fill="#90a4ae"/><rect x="30" y="34" width="140" height="6" fill="#78909c"/>' +
    Array.from({ length: 6 }, (_, i) => `<rect x="${40 + i * 24}" y="42" width="10" height="40" fill="#b0bec5"/>`).join('') +
    '<rect x="26" y="82" width="148" height="8" fill="#78909c"/>',
};

export function art(name) {
  const body = (ART[name] || (() => sky('#ddd', '#eee')))();
  return `<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}
