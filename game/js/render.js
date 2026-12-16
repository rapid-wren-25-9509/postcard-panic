// POSTCARD PANIC! — frame rendering: full-bleed postcard panels, seam
// counter badge with Pip on top, HUD, and the Name It! quiz banner.
import { W, H, PANEL, SCENE_W, SCENE_H, SX, SY, PAL, DESTINATIONS, MODES, clamp } from './config.js';
import { paintObject } from './paint.js';
import { QUIZ_LABELS } from './quiz.js';

export const BUTTONS = [
  { id: 'blink', label: '👁 BLINK', key: 'B', x: 724,  y: 622, w: 262, h: 42 },
  { id: 'pause', label: '⏸ PAUSE', key: 'P', x: 996,  y: 622, w: 262, h: 42 },
  { id: 'hint',  label: '💡 HINT',  key: 'H', x: 724,  y: 670, w: 262, h: 42 },
  { id: 'lens',  label: '🔍 LENS',  key: 'Z', x: 996,  y: 670, w: 262, h: 42 },
];
// Name It! answer buttons, drawn as a banner over the panels' lower edge.
export const QUIZ_BTNS = [0, 1, 2].map((i) => ({
  i, x: 252 + i * 268, y: 500, w: 252, h: 52,
}));
export const panelX = (side) => (side === 0 ? PANEL.lx : PANEL.rx);

export function rr(g, x, y, w, h, r, fill, stroke) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = 3; g.strokeStyle = stroke; g.stroke(); }
}
export function txt(g, s, x, y, size, color = '#fff', align = 'center', weight = 900) {
  g.fillStyle = color; g.font = `${weight} ${size}px system-ui,sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle'; g.fillText(s, x, y);
}
export function circ(g, x, y, r, fill, stroke) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = 3; g.strokeStyle = stroke; g.stroke(); }
}

function backdrop(g, dest) {
  const grad = g.createLinearGradient(0, 0, 0, PANEL.h);
  grad.addColorStop(0, dest.sky[0]); grad.addColorStop(1, dest.sky[1]);
  g.fillStyle = grad; g.fillRect(0, 0, PANEL.w, PANEL.h);
  const hill = (y, amp, color) => {
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= PANEL.w; x += 72)
      g.quadraticCurveTo(x + 36, y - amp, x + 72, y);
    g.lineTo(PANEL.w, PANEL.h); g.lineTo(0, PANEL.h); g.closePath();
    g.fillStyle = color; g.fill();
  };
  if (dest.id === 'beach') {
    g.fillStyle = '#29b6c8'; g.fillRect(0, 212, PANEL.w, 158);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let row = 0; row < 4; row++)
      for (let x = 18 + (row % 2) * 34; x < PANEL.w; x += 72) {
        g.beginPath(); g.arc(x, 238 + row * 34, 17, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      }
    hill(382, 16, '#f7dc9a');
    g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 364, PANEL.w, 9);
  } else if (dest.id === 'peak') {
    const mtn = (x, w, h, c) => {
      g.beginPath(); g.moveTo(x - w / 2, 386); g.lineTo(x, 386 - h); g.lineTo(x + w / 2, 386);
      g.closePath(); g.fillStyle = c; g.fill();
      g.beginPath(); g.moveTo(x - w * 0.17, 386 - h * 0.66); g.lineTo(x, 386 - h);
      g.lineTo(x + w * 0.17, 386 - h * 0.66);
      g.lineTo(x + w * 0.06, 386 - h * 0.58); g.lineTo(x, 386 - h * 0.68);
      g.lineTo(x - w * 0.07, 386 - h * 0.57); g.closePath();
      g.fillStyle = '#ffffff'; g.fill();
    };
    mtn(110, 300, 250, '#7fb2d9'); mtn(330, 360, 300, '#5b93c4'); mtn(520, 280, 220, '#7fb2d9');
    hill(392, 20, '#ffffff');
    g.strokeStyle = 'rgba(29,111,184,.35)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(60, 512); g.quadraticCurveTo(220, 420, 360, 512); g.stroke();
    g.beginPath(); g.moveTo(300, 512); g.quadraticCurveTo(440, 428, 560, 512); g.stroke();
  } else if (dest.id === 'reef') {
    // sun rays through bright teal water + sandy floor
    g.fillStyle = 'rgba(255,255,255,.20)';
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.moveTo(40 + i * 118, 0); g.lineTo(96 + i * 118, 0);
      g.lineTo(150 + i * 118, 470); g.lineTo(66 + i * 118, 470);
      g.closePath(); g.fill();
    }
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let row = 0; row < 3; row++)
      for (let x = 26 + (row % 2) * 40; x < PANEL.w; x += 86) {
        g.beginPath(); g.arc(x, 44 + row * 30, 20, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      }
    hill(472, 18, '#ffe3a3');
    g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(0, 458, PANEL.w, 7);
    g.fillStyle = 'rgba(201,162,39,.5)';
    for (let i = 0; i < 26; i++) circ(g, (i * 67) % PANEL.w, 486 + (i * 29) % 30, 3, 'rgba(201,162,39,.55)');
  } else if (dest.id === 'rocket') {
    hill(368, 36, '#a5d6a7'); hill(414, 18, '#81c784');
    g.fillStyle = '#cfd8dc'; g.fillRect(0, 428, PANEL.w, PANEL.h - 428);
    g.fillStyle = '#90a4ae'; g.fillRect(0, 428, PANEL.w, 10);
    g.fillStyle = '#fff9c4';
    for (let x = 16; x < PANEL.w; x += 74) g.fillRect(x, 464, 42, 9);
    circ(g, 168, 452, 74, 'rgba(38,50,74,.14)');
    g.strokeStyle = '#e63946'; g.lineWidth = 5;
    g.beginPath(); g.arc(168, 452, 74, 0, Math.PI * 2); g.stroke();
  } else if (dest.id === 'oasis') {
    hill(356, 52, '#f0d48a'); hill(418, 30, '#e8c97a');
    g.fillStyle = '#f7dc9a'; g.fillRect(0, 440, PANEL.w, PANEL.h - 440);
    g.strokeStyle = 'rgba(201,162,39,.65)'; g.lineWidth = 5; g.lineCap = 'round';
    for (let row = 0; row < 3; row++)
      for (let x = 30 + (row % 2) * 46; x < PANEL.w; x += 96) {
        g.beginPath(); g.arc(x, 462 + row * 24, 30, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      }
    // oasis pool foreground-left
    g.beginPath(); g.ellipse(150, 502, 118, 20, 0, 0, Math.PI * 2);
    g.fillStyle = '#29b6c8'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#26324a'; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3.5;
    g.beginPath(); g.arc(116, 500, 24, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    g.beginPath(); g.arc(186, 505, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  } else { // market
    g.fillStyle = '#e08a5a';
    for (const [x, w, h] of [[-10, 150, 190], [128, 130, 150], [330, 140, 168], [458, 140, 200]])
      g.fillRect(x, 412 - h, w, h);
    g.fillStyle = '#b3543a';
    for (const [x, w, h] of [[-10, 150, 190], [128, 130, 150], [330, 140, 168], [458, 140, 200]]) {
      g.beginPath(); g.moveTo(x - 8, 412 - h); g.lineTo(x + w / 2, 412 - h - 42);
      g.lineTo(x + w + 8, 412 - h); g.closePath(); g.fill();
    }
    g.fillStyle = '#ffe9a8';
    for (let i = 0; i < 14; i++) g.fillRect(24 + (i % 7) * 80, 268 + Math.floor(i / 7) * 62, 26, 32);
    g.fillStyle = '#d98e5f'; g.fillRect(0, 412, PANEL.w, PANEL.h - 412);
    g.strokeStyle = 'rgba(138,90,51,.55)'; g.lineWidth = 4;
    for (let row = 0; row < 3; row++)
      for (let x = 10 + (row % 2) * 30; x < PANEL.w; x += 62) {
        g.beginPath(); g.arc(x, 448 + row * 30, 26, 0, Math.PI); g.stroke();
      }
  }
}

function airmailFrame(g, x, y, w, h) {
  // white postcard card + perforated stamp edge + red/blue airmail stripes
  rr(g, x - 7, y - 7, w + 14, h + 14, 18, '#fffdf4', PAL.ink);
  g.save();
  g.beginPath(); g.roundRect(x - 7, y - 7, w + 14, h + 14, 18); g.clip();
  for (let i = -2; i < (w + h) / 26; i++) {
    g.fillStyle = i % 2 ? '#1d6fb8' : '#e63946';
    g.save(); g.translate(x + i * 26, y - 14); g.rotate(0.6);
    g.fillRect(0, 0, 13, 30); g.restore();
    g.save(); g.translate(x + i * 26, y + h - 16); g.rotate(0.6);
    g.fillRect(0, 0, 13, 30); g.restore();
  }
  g.restore();
  rr(g, x, y, w, h, 12, null, PAL.ink);
}

export function stampRing(g, x, y, r, t, color = '#e63946') {
  const pop = 1 + Math.max(0, 0.25 - t) * 1.2;
  g.save(); g.translate(x, y); g.rotate(-0.14); g.scale(pop, pop);
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2);
  g.lineWidth = 6; g.strokeStyle = color; g.stroke();
  g.beginPath(); g.arc(0, 0, r - 9, 0, Math.PI * 2);
  g.lineWidth = 2.5; g.stroke();
  txt(g, '★', 0, -r + 13, 17, color);
  g.restore();
  circ(g, x + r * 0.72, y - r * 0.72, 15, '#43aa4e', PAL.ink);
  txt(g, '✓', x + r * 0.72, y - r * 0.71, 19, '#ffffff');
}

function drawPanel(g, G, side, t) {
  const isCopy = (side === 1) !== G.swapped;
  const blinkShowOriginal = isCopy && G.blinkOn && Math.floor(t * 2.4) % 2 === 0;
  const objects = (isCopy && !blinkShowOriginal) ? G.copyObjects : G.objects;
  const x = panelX(side), y = PANEL.y;
  airmailFrame(g, x, y, PANEL.w, PANEL.h);
  g.save();
  g.beginPath(); g.roundRect(x, y, PANEL.w, PANEL.h, 12); g.clip();
  g.translate(x, y);
  backdrop(g, G.dest);
  g.scale(SX, SY);
  for (const o of objects) if (!o.hidden) paintObject(g, o);
  for (const d of G.diffs) if (d.found)
    stampRing(g, d.x, d.y, Math.min(46, d.r), t - (d.foundAt || 0),
      d.by === 'pip' ? '#7b5ea7' : d.by === 'p2' ? '#1d6fb8' : '#e63946');
  if (G.hintDiff && !G.hintDiff.found) {
    const pulse = 34 + Math.sin(t * 7) * 8;
    g.beginPath(); g.arc(G.hintDiff.x, G.hintDiff.y, pulse, 0, Math.PI * 2);
    g.lineWidth = 6; g.strokeStyle = '#ffb703'; g.setLineDash([12, 9]); g.stroke();
    g.setLineDash([]);
    txt(g, '💡', G.hintDiff.x, G.hintDiff.y - pulse - 14, 26);
  }
  // golden postmark bonus ring on one lucky misprint
  if (G.postmark && !G.postmark.diff.found) {
    const d = G.postmark.diff, pulse = 1 + Math.sin(t * 6) * 0.08;
    g.save(); g.translate(d.x, d.y); g.rotate(-0.2); g.scale(pulse, pulse);
    g.beginPath(); g.arc(0, 0, 43, 0, Math.PI * 2);
    g.lineWidth = 6; g.strokeStyle = '#ffb703'; g.stroke();
    g.beginPath(); g.arc(0, 0, 34, 0, Math.PI * 2);
    g.lineWidth = 3; g.stroke();
    txt(g, '★ POSTMARK ★', 0, -52, 14, '#b8860b');
    txt(g, '+300', 0, 54, 18, '#b8860b');
    g.restore();
  }
  g.restore();
  // postage stamp corner + handwritten caption: stronger postcard conceit
  const sx = x + PANEL.w - 74, sy = y + 12;
  g.save(); g.translate(sx + 31, sy + 31); g.rotate(0.05);
  rr(g, -31, -31, 62, 62, 4, '#fffdf4', PAL.ink);
  g.fillStyle = G.dest.accent; g.fillRect(-25, -25, 50, 38);
  txt(g, G.dest.icon, 0, -6, 26, '#ffffff');
  txt(g, '25¢ POST', 0, 21, 12, PAL.ink);
  g.restore();
  // label tab
  const label = blinkShowOriginal ? '👁 BLINK!' : isCopy ? 'MISPRINT?' : 'ORIGINAL';
  const lw = label.length * 11 + 30;
  const tx = side === 0 ? x + 12 : x + PANEL.w - 12 - lw;
  rr(g, tx, y + PANEL.h - 46, lw, 34, 17, isCopy ? '#e63946' : '#12a594', PAL.ink);
  txt(g, label, tx + lw / 2, y + PANEL.h - 28, 17, '#ffffff');
}

// The seam badge: panels run full-bleed and the remaining counter is one
// huge gold badge straddling the seam at the bottom, Pip perched on top,
// found pips arcing over it. Nothing tall and thin steals panel width.
function drawSeamBadge(g, G, t) {
  const cx = 640, cy = 618;
  const left = G.diffs.filter((d) => !d.found).length;
  const bob = Math.sin(t * 3.2) * 4;
  circ(g, cx, cy - 94 + bob, 42, 'rgba(255,247,230,.95)', PAL.ink);
  paintObject(g, { k: 'pigeon', x: cx - 2, y: cy - 86 + bob, s: 1.0, face: 0, flip: 1 });
  // found pips arc over the badge
  G.diffs.forEach((d, i) => {
    const a = Math.PI * (1.08 + 0.84 * (G.diffs.length === 1 ? 0.5 : i / (G.diffs.length - 1)));
    const px = cx + Math.cos(a) * 66, py = cy + Math.sin(a) * 66;
    circ(g, px, py, 11, d.found ? '#43aa4e' : 'rgba(255,247,230,.9)', PAL.ink);
    if (d.found) txt(g, '✓', px, py + 1, 13, '#ffffff');
  });
  circ(g, cx, cy, 54, '#ffb703', PAL.ink);
  circ(g, cx, cy, 45, '#ffd23f');
  txt(g, String(left), cx, cy - 12, 52, PAL.ink);
  txt(g, `LEFT of ${G.diffs.length}`, cx, cy + 24, 15, PAL.ink);
  if (G.postmark && !G.postmark.diff.found) {
    const secs = Math.max(0, Math.ceil(G.postmark.until - t));
    rr(g, cx - 62, cy + 58, 124, 30, 15, '#ffb703', PAL.ink);
    txt(g, `★ +300 · ${secs}s`, cx, cy + 74, 16, PAL.ink);
  }
  if (G.mode === 'rival' || G.mode === 'duel') {
    const a = G.mode === 'rival' ? G.youFound : G.p1Found;
    const b = G.mode === 'rival' ? G.pipFound : G.p2Found;
    const pill = (x, label, n, color) => {
      rr(g, x - 62, 132, 124, 40, 20, color, PAL.ink);
      txt(g, `${label}  ${n}`, x, 153, 22, '#ffffff');
    };
    pill(548, G.mode === 'rival' ? 'YOU' : 'P1', a, '#12a594');
    pill(732, G.mode === 'rival' ? 'PIP' : 'P2', b, '#7b5ea7');
  }
}

// Name It! banner: name what the press did, three big choices, clock running.
function drawQuiz(g, G, t) {
  if (!G.quiz) return;
  rr(g, 232, 452, 816, 112, 20, 'rgba(23,58,94,.97)', '#ffb703');
  txt(g, '❓ NAME THAT MISPRINT!  +200', 640, 478, 26, '#ffd23f');
  QUIZ_BTNS.forEach((b, i) => {
    rr(g, b.x, b.y, b.w, b.h, 16, '#fff7e6', PAL.ink);
    txt(g, QUIZ_LABELS[G.quiz.choices[i]], b.x + b.w / 2, b.y + b.h / 2 + 1, 20, PAL.ink);
  });
  void t;
}

function drawTopBar(g, G, t) {
  rr(g, 8, 6, W - 16, 60, 16, 'rgba(23,58,94,.95)', '#ffb703');
  txt(g, '✉ POSTCARD PANIC!', 22, 27, 25, '#ffffff', 'left');
  txt(g, '36 postcards · 342 misprints · 10 types', 22, 50, 14, '#ffedb8', 'left', 700);
  const mode = MODES.find((m) => m.id === G.mode);
  rr(g, 348, 14, 150, 44, 22, '#e63946', PAL.ink);
  txt(g, mode ? mode.name : '', 423, 37, 18, '#ffffff');
  txt(g, `${G.cardIndex + 1}/36 · ${G.cardName}`, 648, 26, 21, '#ffffff');
  txt(g, `${G.dest.icon} ${G.dest.name} · best ${G.best.toLocaleString()}`, 648, 50, 14, '#ffedb8', 'center', 700);
  // mail-truck timer
  const frac = G.timeLimit ? clamp(G.timeLeft / G.timeLimit, 0, 1) : 1;
  rr(g, 830, 38, 150, 17, 8, 'rgba(255,255,255,.22)');
  const low = G.timeLimit && G.timeLeft <= 15;
  rr(g, 830, 38, Math.max(14, 150 * frac), 17, 8, low && Math.floor(t * 4) % 2 ? '#ffffff' : low ? '#e63946' : '#ffb703');
  txt(g, G.timeLimit ? `🚚 ${Math.ceil(G.timeLeft)}s` : '🚚 ∞', 905, 22, 17, low ? '#ffb3c1' : '#ffffff');
  txt(g, 'SCORE', 1036, 20, 13, '#ffedb8');
  txt(g, G.score.toLocaleString(), 1036, 44, 25, '#ffffff');
  txt(g, 'COMBO', 1132, 20, 13, '#ffedb8');
  txt(g, `x${G.combo}`, 1132, 44, 25, G.combo >= 5 ? '#ffd23f' : '#ffffff');
  for (let i = 0; i < 3; i++)
    txt(g, i < G.hearts ? '♥' : '♡', 1196 + i * 30, 36, 30, i < G.hearts ? '#ff5d73' : 'rgba(255,255,255,.35)');
}

function drawBottom(g, G, t) {
  // casebook left, big tool buttons right, seam badge straddling the middle
  rr(g, 8, 620, 552, 92, 16, 'rgba(23,58,94,.95)', '#ffb703');
  txt(g, '📖 CASEBOOK', 28, 640, 15, '#ffedb8', 'left');
  const cb = G.casebook || 'Stamp every misprint before the mail truck leaves!';
  txt(g, cb, 28, 668, cb.length > 32 ? 18 : 23, '#ffffff', 'left');
  txt(g, G.subline || 'Click a difference on either postcard',
    28, 696, 14, '#bfe3ff', 'left', 700);
  // destination progress: six stamps, cards done of six in each
  DESTINATIONS.forEach((dest, i) => {
    const done = G.grades.slice(i * 6, i * 6 + 6).filter(Boolean).length;
    const x = 424 + (i % 3) * 52, y = 642 + Math.floor(i / 3) * 40;
    circ(g, x, y, 17, done === 6 ? '#ffb703' : i === Math.floor(G.cardIndex / 6) ? '#e63946' : 'rgba(255,255,255,.16)',
      PAL.ink);
    txt(g, dest.icon, x, y - 6, 14, done === 6 ? PAL.ink : '#ffffff');
    txt(g, `${done}/6`, x, y + 9, 11, done === 6 ? PAL.ink : '#ffedb8');
  });
  for (const b of BUTTONS) {
    const active = (b.id === 'lens' && G.lensOn) || (b.id === 'blink' && G.blinkOn);
    rr(g, b.x, b.y, b.w, b.h, 14, active ? '#ffb703' : '#1d6fb8', PAL.ink);
    txt(g, b.label, b.x + b.w / 2 - 8, b.y + b.h / 2 + 1, 20, active ? PAL.ink : '#ffffff');
    circ(g, b.x + b.w - 17, b.y + 17, 11, 'rgba(255,255,255,.9)');
    txt(g, b.key, b.x + b.w - 17, b.y + 18, 12, PAL.ink);
  }
  txt(g, `x${G.mode === 'zen' ? '∞' : G.hintsLeft}`, 724 + 262 - 54, 670 + 42 - 12, 14, '#ffedb8');
  void t;
}

export function drawGame(g, G, t) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#14507e'); grad.addColorStop(1, '#0d3355');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  // confetti dots in the margins
  const cols = ['#ffb703', '#ef6f9c', '#12a594', '#ffd23f'];
  for (let i = 0; i < 42; i++) {
    const x = (i * 173) % W, y = (i * 97) % H;
    if (y > 70 && y < 590 && x > 4 && x < W - 4) continue;
    circ(g, x, y, 3.5, cols[i % 4] + 'aa');
  }
  g.save();
  if (G.shake > 0) g.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
  drawPanel(g, G, 0, t);
  drawPanel(g, G, 1, t);
  drawSeamBadge(g, G, t);
  g.restore();
  drawTopBar(g, G, t);
  drawBottom(g, G, t);
  drawQuiz(g, G, t);
  // big centre callout
  if (G.callout && t < G.calloutUntil) {
    const elapsed = t - (G.calloutAt || t);
    const scale = elapsed < 0.22 ? 1 + (0.22 - elapsed) * 1.5 : 1;
    g.save(); g.translate(640, 100); g.scale(scale, scale); g.rotate(-0.015);
    const w = Math.max(330, G.callout.length * 19 + 64);
    rr(g, -w / 2, -28, w, 56, 16, G.calloutColor || '#e63946', PAL.ink);
    txt(g, G.callout, 0, 2, 32, '#ffffff');
    g.restore();
  }
  // magnifier lens: real zoom of the panel under the cursor
  if (G.lensOn && G.mouse) {
    const side = G.mouse.x < 640 ? 0 : 1;
    const px = panelX(side), lx = (G.mouse.x - px) / SX, ly = (G.mouse.y - PANEL.y) / SY;
    if (lx > 0 && lx < SCENE_W && ly > 0 && ly < SCENE_H) {
      const R = 96, zoom = 1.9;
      g.save();
      g.beginPath(); g.arc(G.mouse.x, G.mouse.y, R, 0, Math.PI * 2); g.clip();
      g.translate(G.mouse.x, G.mouse.y); g.scale(zoom * SX, zoom * SY); g.translate(-lx, -ly);
      const isCopy = (side === 1) !== G.swapped;
      backdrop(g, G.dest);
      for (const o of (isCopy ? G.copyObjects : G.objects)) if (!o.hidden) paintObject(g, o);
      g.restore();
      circ(g, G.mouse.x, G.mouse.y, R, null, '#ffb703');
      g.beginPath(); g.arc(G.mouse.x, G.mouse.y, R, 0, Math.PI * 2);
      g.lineWidth = 7; g.strokeStyle = PAL.ink; g.stroke();
      g.beginPath(); g.arc(G.mouse.x, G.mouse.y, R - 5, 0, Math.PI * 2);
      g.lineWidth = 4; g.strokeStyle = '#ffb703'; g.stroke();
      line2(g, G.mouse.x + R * 0.72, G.mouse.y + R * 0.72, G.mouse.x + R * 1.18, G.mouse.y + R * 1.18);
    }
  }
  // wrong-stamp X
  if (G.wrongMark && t - G.wrongMark.t < 0.7) {
    const { x, y } = G.wrongMark;
    g.strokeStyle = '#e63946'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 24, y - 24); g.lineTo(x + 24, y + 24);
    g.moveTo(x + 24, y - 24); g.lineTo(x - 24, y + 24); g.stroke();
  }
  // particles
  for (const p of G.particles) {
    g.globalAlpha = clamp(p.life, 0, 1);
    if (p.shape === 'star') txt(g, '★', p.x, p.y, p.size, p.c);
    else circ(g, p.x, p.y, p.size / 2, p.c);
  }
  g.globalAlpha = 1;
  // duel player-2 cursor
  if (G.mode === 'duel' && G.screen === 'play') {
    const { x, y } = G.p2;
    g.strokeStyle = '#1d6fb8'; g.lineWidth = 5;
    g.beginPath(); g.arc(x, y, 26, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(x - 38, y); g.lineTo(x - 14, y);
    g.moveTo(x + 14, y); g.lineTo(x + 38, y);
    g.moveTo(x, y - 38); g.lineTo(x, y - 14);
    g.moveTo(x, y + 14); g.lineTo(x, y + 38); g.stroke();
    rr(g, x + 24, y - 46, 40, 24, 12, '#1d6fb8', PAL.ink);
    txt(g, 'P2', x + 44, y - 33, 14, '#ffffff');
  }
  if (G.screen === 'pause') {
    g.fillStyle = 'rgba(13,51,85,.72)'; g.fillRect(0, 0, W, H);
    rr(g, 440, 250, 400, 210, 24, '#fff7e6', PAL.ink);
    txt(g, '⏸ PAUSED', 640, 310, 44, PAL.ink);
    txt(g, 'The mail truck waits for no one…', 640, 356, 19, '#5a6b84', 'center', 700);
    rr(g, 520, 386, 240, 54, 16, '#43aa4e', PAL.ink);
    txt(g, '▶ RESUME (P)', 640, 414, 22, '#ffffff');
  }
}
function line2(g, x1, y1, x2, y2) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.lineWidth = 15; g.strokeStyle = '#8a5a33'; g.lineCap = 'round'; g.stroke();
}
export { DESTINATIONS };
