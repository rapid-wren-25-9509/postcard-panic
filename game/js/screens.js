// POSTCARD PANIC! — title and results screens.
import { W, H, PAL, DESTINATIONS, MODES, MEDALS, TOTAL_DIFFS } from './config.js';
import { rr, txt, circ } from './render.js';
import { paintObject } from './paint.js';

export const MODE_CARDS = MODES.map((m, i) => ({
  ...m, x: 64 + (i % 4) * 222, y: 404 + Math.floor(i / 4) * 100, w: 210, h: 88,
}));
export const START_BTN = { x: 1010, y: 470, w: 218, h: 128 };
export const RESULT_BTNS = [
  { id: 'next', label: '▶ NEXT POSTCARD', x: 330, y: 596, w: 300, h: 58 },
  { id: 'replay', label: '↻ REPLAY', x: 650, y: 596, w: 190, h: 58 },
  { id: 'title', label: 'TITLE', x: 856, y: 596, w: 160, h: 58 },
];

function bg(g) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#17679f'); grad.addColorStop(1, '#0d3355');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  const cols = ['#ffb703', '#ef6f9c', '#12a594', '#ffd23f', '#e63946'];
  for (let i = 0; i < 90; i++) {
    g.save();
    g.translate((i * 149) % W, (i * 83) % H); g.rotate(i * 0.7);
    g.fillStyle = cols[i % 5] + '55'; g.fillRect(-7, -3, 14, 6);
    g.restore();
  }
}

export function drawTitle(g, G, t) {
  bg(g);
  // giant postcard behind the logo
  g.save(); g.translate(640, 196); g.rotate(-0.012);
  rr(g, -470, -128, 940, 256, 22, '#fff7e6', PAL.ink);
  for (let i = 0; i < 36; i++) {
    g.fillStyle = i % 2 ? '#1d6fb8' : '#e63946';
    g.save(); g.translate(-470 + i * 27, -128); g.rotate(0.6); g.fillRect(0, 0, 13, 26); g.restore();
    g.save(); g.translate(-470 + i * 27, 102); g.rotate(0.6); g.fillRect(0, 0, 13, 26); g.restore();
  }
  txt(g, '✉ POSTCARD PANIC!', 0, -52, 76, '#c62828');
  txt(g, 'Spot the misprints before the mail truck leaves!', 0, 8, 28, PAL.ink, 'center', 800);
  txt(g, `36 postcards · ${TOTAL_DIFFS} misprints · 10 misprint types · 7 modes · 20 medals`,
    0, 50, 21, '#5a6b84', 'center', 800);
  txt(g, '★ Perfect Stamp streaks · 📦 Pip\'s Parcel bonuses · 🗺 Mail Route album',
    0, 84, 18, '#c62828', 'center', 800);
  // postmark
  g.save(); g.translate(392, -66); g.rotate(-0.2);
  g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2);
  g.lineWidth = 4; g.strokeStyle = 'rgba(38,50,74,.55)'; g.stroke();
  g.beginPath(); g.arc(0, 0, 36, 0, Math.PI * 2); g.lineWidth = 2.5; g.stroke();
  txt(g, 'SUNNY-', 0, -14, 15, 'rgba(38,50,74,.65)');
  txt(g, 'VALE', 0, 4, 15, 'rgba(38,50,74,.65)');
  txt(g, '★ POST ★', 0, 22, 13, 'rgba(38,50,74,.65)');
  g.restore();
  g.restore();
  // Pip, big and proud
  const bob = Math.sin(t * 3) * 6;
  paintObject(g, { k: 'pigeon', x: 1128, y: 300 + bob, s: 2.1, face: 0, flip: -1 });
  txt(g, 'Pip the post pigeon', 1128, 392, 17, '#ffedb8');
  paintObject(g, { k: 'person', x: 140, y: 392, s: 1.25, v: 'chef', skin: '#c68642',
    c: '#e63946', c2: '#1d6fb8', face: 0 });
  // destination stamps
  DESTINATIONS.forEach((d, i) => {
    const x = 250 + i * 132, y = 352;
    rr(g, x - 58, y - 26, 116, 52, 10, '#fff7e6', PAL.ink);
    txt(g, `${d.icon} ${d.name.split(' ')[0]}`, x, y - 8, 16, PAL.ink);
    txt(g, d.name.split(' ').slice(1).join(' ') || '★', x, y + 13, 14, '#5a6b84', 'center', 800);
    circ(g, x + 46, y - 18, 11, d.accent, PAL.ink);
    txt(g, '6', x + 46, y - 17, 12, '#ffffff');
  });
  // mode cards
  for (const m of MODE_CARDS) {
    const sel = G.mode === m.id;
    rr(g, m.x, m.y, m.w, m.h, 16, sel ? '#ffb703' : 'rgba(255,247,230,.94)', PAL.ink);
    txt(g, m.name, m.x + m.w / 2, m.y + 28, 22, sel ? PAL.ink : '#c62828');
    txt(g, m.desc, m.x + m.w / 2, m.y + 58, 14.5, '#5a6b84', 'center', 700);
    if (sel) { circ(g, m.x + m.w - 22, m.y + 22, 14, '#43aa4e', PAL.ink);
      txt(g, '✓', m.x + m.w - 22, m.y + 23, 16, '#ffffff'); }
  }
  rr(g, START_BTN.x, START_BTN.y, START_BTN.w, START_BTN.h, 22, '#43aa4e', PAL.ink);
  txt(g, '▶ START', START_BTN.x + START_BTN.w / 2, START_BTN.y + 46, 38, '#ffffff');
  txt(g, 'stamping!', START_BTN.x + START_BTN.w / 2, START_BTN.y + 88, 22, '#dff5d2', 'center', 800);
  txt(g, 'Click a difference on either postcard · H hint · Z lens · B blink · Arrows+Enter = P2 in Duel · M mute',
    640, 646, 17, '#bfe3ff', 'center', 700);
  txt(g, `Best score ${G.best.toLocaleString()} · Daily postcard seed #${G.dailySeed}`,
    640, 678, 16, '#ffedb8', 'center', 700);
}

export function drawResults(g, G, t) {
  bg(g);
  // confetti rain on a win
  if (G.result && G.result.won) {
    const cols = ['#ffb703', '#ef6f9c', '#12a594', '#ffd23f', '#e63946'];
    for (let i = 0; i < 60; i++) {
      const x = (i * 211) % W, y = ((i * 137) + t * (60 + (i % 5) * 22)) % H;
      g.save(); g.translate(x, y); g.rotate(t * 2 + i);
      g.fillStyle = cols[i % 5]; g.fillRect(-7, -3, 14, 6); g.restore();
    }
  }

  const R = G.result;
  txt(g, R.won ? '🎉 POSTCARD STAMPED!' : '🚚 THE TRUCK LEFT!', 640, 52, 52, '#ffffff');
  txt(g, `${G.dest.icon} ${G.cardName} · ${G.dest.name} · ${MODES.find((m) => m.id === G.mode).name} · postcard ${G.cardIndex + 1} of 36`,
    640, 94, 20, '#ffedb8', 'center', 800);
  // grade medal
  const bob = Math.sin(t * 2.6) * 5;
  circ(g, 150, 226 + bob, 96, '#ffb703', PAL.ink);
  circ(g, 150, 226 + bob, 80, '#ffd23f');
  txt(g, R.grade, 150, 222 + bob, 92, '#8a5a00');
  txt(g, 'GRADE', 150, 344, 17, '#ffedb8');
  for (let i = 0; i < 5; i++)
    txt(g, '★', 82 + i * 34, 376, 30, i < R.stars ? '#ffd23f' : 'rgba(255,255,255,.3)');
  paintObject(g, { k: 'pigeon', x: 150, y: 478 + bob, s: 1.35, face: R.won ? 0 : 3, flip: 1 });
  txt(g, R.won ? 'Pip approves!' : 'Pip believes in you', 150, 548, 17, '#ffedb8');
  // stat cells
  const cells = [
    ['SCORE', G.score.toLocaleString()], ['FOUND', `${R.found}/${G.diffs.length}`],
    ['TIME LEFT', G.timeLimit ? `${Math.ceil(G.timeLeft)}s` : '∞'], ['WRONG', String(R.wrong)],
    ['HINTS USED', String(R.hintsUsed)], ['BEST STREAK', `🔥 ${R.bestStreak}`],
    ['COMBO BEST', `x${R.comboBest}`], ['HEARTS LEFT', '♥'.repeat(G.hearts) || '—'],
  ];
  cells.forEach(([label, value], i) => {
    const x = 292 + (i % 4) * 196, y = 116 + Math.floor(i / 4) * 90;
    rr(g, x, y, 184, 80, 16, 'rgba(23,58,94,.92)', '#ffb703');
    txt(g, label, x + 92, y + 21, 14, '#ffedb8');
    txt(g, value, x + 92, y + 53, 30, '#ffffff');
  });
  // casebook log
  rr(g, 292, 292, 772, 134, 16, 'rgba(255,247,230,.96)', PAL.ink);
  txt(g, '📖 WHAT THE MISPRINTS DID', 316, 314, 18, '#c62828', 'left');
  const stories = G.diffs.filter((d) => d.found).map((d) => d.story);
  stories.slice(0, 12).forEach((s, i) => {
    const x = 316 + (i % 2) * 384, y = 336 + Math.floor(i / 2) * 16;
    txt(g, `✓ ${s}`, x, y, 15.5, PAL.ink, 'left', 700);
  });
  if (!stories.length) txt(g, 'No misprints stamped this time…', 316, 344, 17, PAL.ink, 'left', 700);
  // postcard album: one page per destination, grades collected so far,
  // plus this card's Perfect Stamp and Pip's Parcel tallies
  rr(g, 292, 434, 772, 84, 16, 'rgba(23,58,94,.92)', '#ffb703');
  txt(g, '📚 POSTCARD ALBUM', 316, 450, 14, '#ffedb8', 'left');
  DESTINATIONS.forEach((d, i) => {
    const x = 308 + i * 102, y = 460;
    rr(g, x, y, 92, 48, 7, '#fff7e6', PAL.ink);
    g.fillStyle = d.accent; g.fillRect(x + 5, y + 5, 82, 7);
    txt(g, `${d.icon} ${d.name.split(' ')[0]}`, x + 46, y + 24, 13, PAL.ink);
    for (let k = 0; k < 6; k++) {
      const gr = G.grades[i * 6 + k];
      circ(g, x + 16 + k * 12.5, y + 39, 5.5, gr ? '#ffb703' : 'rgba(38,50,74,.15)');
      txt(g, gr || '·', x + 16 + k * 12.5, y + 40, 8, PAL.ink);
    }
  });
  txt(g, `★ Perfect ×${R.perfectStamps || 0}`, 924, 462, 16, '#ffd23f', 'left');
  txt(g, `📦 Parcels ×${R.parcelsHit || 0}`, 924, 490, 16, '#ffedb8', 'left');
  // destination stamps + medals (right rail)
  txt(g, 'DESTINATION STAMPS', 1150, 140, 14, '#ffedb8');
  DESTINATIONS.forEach((d, i) => {
    const y = 172 + i * 52;
    rr(g, 1066, y - 22, 156, 44, 10, '#fff7e6', PAL.ink);
    txt(g, `${d.icon} ${d.name.split(' ')[0]}`, 1074, y - 10, 13, PAL.ink, 'left');
    for (let k = 0; k < 6; k++) {
      const gr = G.grades[i * 6 + k];
      circ(g, 1086 + k * 22, y + 11, 10, gr ? '#ffb703' : 'rgba(38,50,74,.15)', PAL.ink);
      txt(g, gr || '·', 1086 + k * 22, y + 12, 11, PAL.ink);
    }
  });
  txt(g, `🏅 MEDALS ${G.medals.size}/${MEDALS.length}`, 1148, 500, 16, '#ffedb8');
  MEDALS.forEach((m, i) => {
    const x = 1096 + (i % 5) * 27, y = 524 + Math.floor(i / 5) * 26;
    circ(g, x, y, 12, G.medals.has(m) ? '#ffb703' : 'rgba(255,255,255,.16)',
      G.medals.has(m) ? PAL.ink : 'rgba(255,255,255,.4)');
    txt(g, '★', x, y + 1, 13, G.medals.has(m) ? '#8a5a00' : 'rgba(255,255,255,.4)');
  });
  if (R.newMedals && R.newMedals.length) {
    rr(g, 292, 524, 772, 46, 14, '#ffb703', PAL.ink);
    txt(g, `🏅 New medal${R.newMedals.length > 1 ? 's' : ''}: ${R.newMedals.join(' · ')}`,
      678, 548, 20, PAL.ink);
  }
  for (const b of RESULT_BTNS) {
    rr(g, b.x, b.y, b.w, b.h, 16, b.id === 'next' ? '#43aa4e' : '#1d6fb8', PAL.ink);
    txt(g, b.label, b.x + b.w / 2, b.y + b.h / 2, 21, '#ffffff');
  }
  txt(g, 'Enter = next postcard · Esc = title', 640, 688, 15, '#bfe3ff', 'center', 700);

}
