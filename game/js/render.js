// POSTCARD PANIC! — STAMP DESK frame rendering.
// Two framed postcards (airmail border, perforations, caption strip with
// postage stamp + round postmark) flank a wide navy stamp-desk spine that
// carries Pip, the huge remaining counter, found pips, the Perfect Stamp
// meter and the tool buttons — so nothing ever covers the artwork, every
// character stays whole inside its postcard, and the frame reads at a
// glance on a phone. Bottom strip: casebook + MAIL ROUTE; the Name It!
// quiz takes over that strip instead of covering the cast.
import { W, H, PANEL, SPINE, WIN, SCENE_W, SCENE_H, SX, SY, SCENE_OX, SCENE_OY,
  PAL, DESTINATIONS, MODES, clamp } from './config.js';
import { paintObject } from './paint.js';
import { QUIZ_LABELS } from './quiz.js';

// Tool buttons stacked on the stamp desk.
export const BUTTONS = [
  { id: 'hint',  label: '💡 HINT',  key: 'H', x: SPINE.x + 10, y: 434, w: SPINE.w - 20, h: 36 },
  { id: 'lens',  label: '🔍 LENS',  key: 'Z', x: SPINE.x + 10, y: 474, w: SPINE.w - 20, h: 36 },
  { id: 'blink', label: '👁 BLINK', key: 'B', x: SPINE.x + 10, y: 514, w: SPINE.w - 20, h: 36 },
  { id: 'pause', label: '⏸ PAUSE', key: 'P', x: SPINE.x + 10, y: 554, w: SPINE.w - 20, h: 36 },
];
// Name It! answers live in the bottom strip, clear of the characters.
export const QUIZ_BTNS = [0, 1, 2].map((i) => ({
  i, x: 356 + i * 308, y: 626, w: 292, h: 64,
}));
export const panelX = (side) => (side === 0 ? PANEL.lx : PANEL.rx);
// Screen point -> scene coordinates for one panel (inverse of the draw map).
export function toScene(x, y, side) {
  return {
    x: (x - panelX(side) - WIN.dx - SCENE_OX) / SX,
    y: (y - PANEL.y - WIN.dy - SCENE_OY) / SY,
  };
}
export function inWindow(x, y, side) {
  const px = panelX(side);
  return x >= px + WIN.dx && x <= px + WIN.dx + WIN.w &&
    y >= PANEL.y + WIN.dy && y <= PANEL.y + WIN.dy + WIN.h;
}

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
// Word-wrap to at most `maxLines` lines that fit `maxW` — never clipped
// mid-word by a neighbouring panel.
function wrapLines(g, s, size, maxW, maxLines, weight = 900) {
  g.font = `${weight} ${size}px system-ui,sans-serif`;
  const words = s.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (g.measureText(next).width <= maxW || !cur) cur = next;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = kept[maxLines - 1].replace(/\s*\S*$/, '…');
    return kept;
  }
  return lines;
}

// Scene backdrop, drawn in scene coordinates (578x522) under the objects.
function backdrop(g, dest) {
  const grad = g.createLinearGradient(0, 0, 0, SCENE_H);
  grad.addColorStop(0, dest.sky[0]); grad.addColorStop(1, dest.sky[1]);
  g.fillStyle = grad; g.fillRect(0, 0, SCENE_W, SCENE_H);
  const hill = (y, amp, color) => {
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= SCENE_W; x += 72)
      g.quadraticCurveTo(x + 36, y - amp, x + 72, y);
    g.lineTo(SCENE_W, SCENE_H); g.lineTo(0, SCENE_H); g.closePath();
    g.fillStyle = color; g.fill();
  };
  if (dest.id === 'beach') {
    g.fillStyle = '#29b6c8'; g.fillRect(0, 202, SCENE_W, 152);
    g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let row = 0; row < 4; row++)
      for (let x = 18 + (row % 2) * 34; x < SCENE_W; x += 72) {
        g.beginPath(); g.arc(x, 228 + row * 34, 17, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      }
    hill(368, 16, '#f7dc9a');
    g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(0, 350, SCENE_W, 9);
  } else if (dest.id === 'peak') {
    const mtn = (x, w, h, c) => {
      g.beginPath(); g.moveTo(x - w / 2, 372); g.lineTo(x, 372 - h); g.lineTo(x + w / 2, 372);
      g.closePath(); g.fillStyle = c; g.fill();
      g.beginPath(); g.moveTo(x - w * 0.17, 372 - h * 0.66); g.lineTo(x, 372 - h);
      g.lineTo(x + w * 0.17, 372 - h * 0.66);
      g.lineTo(x + w * 0.06, 372 - h * 0.58); g.lineTo(x, 372 - h * 0.68);
      g.lineTo(x - w * 0.07, 372 - h * 0.57); g.closePath();
      g.fillStyle = '#ffffff'; g.fill();
    };
    mtn(110, 300, 240, '#7fb2d9'); mtn(330, 360, 288, '#5b93c4'); mtn(520, 280, 212, '#7fb2d9');
    hill(378, 20, '#ffffff');
    g.strokeStyle = 'rgba(29,111,184,.35)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(60, 500); g.quadraticCurveTo(220, 410, 360, 500); g.stroke();
    g.beginPath(); g.moveTo(300, 500); g.quadraticCurveTo(440, 418, 560, 500); g.stroke();
  } else if (dest.id === 'reef') {
    g.fillStyle = 'rgba(255,255,255,.20)';
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.moveTo(40 + i * 118, 0); g.lineTo(96 + i * 118, 0);
      g.lineTo(150 + i * 118, 456); g.lineTo(66 + i * 118, 456);
      g.closePath(); g.fill();
    }
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 4; g.lineCap = 'round';
    for (let row = 0; row < 3; row++)
      for (let x = 26 + (row % 2) * 40; x < SCENE_W; x += 86) {
        g.beginPath(); g.arc(x, 44 + row * 30, 20, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
      }
    hill(458, 18, '#ffe3a3');
    g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(0, 444, SCENE_W, 7);
    g.fillStyle = 'rgba(201,162,39,.5)';
    for (let i = 0; i < 26; i++) circ(g, (i * 67) % SCENE_W, 472 + (i * 29) % 30, 3, 'rgba(201,162,39,.55)');
  } else if (dest.id === 'rocket') {
    hill(354, 36, '#a5d6a7'); hill(400, 18, '#81c784');
    g.fillStyle = '#cfd8dc'; g.fillRect(0, 414, SCENE_W, SCENE_H - 414);
    g.fillStyle = '#90a4ae'; g.fillRect(0, 414, SCENE_W, 10);
    g.fillStyle = '#fff9c4';
    for (let x = 16; x < SCENE_W; x += 74) g.fillRect(x, 450, 42, 9);
    circ(g, 168, 438, 74, 'rgba(38,50,74,.14)');
    g.strokeStyle = '#e63946'; g.lineWidth = 5;
    g.beginPath(); g.arc(168, 438, 74, 0, Math.PI * 2); g.stroke();
  } else if (dest.id === 'oasis') {
    hill(342, 52, '#f0d48a'); hill(404, 30, '#e8c97a');
    g.fillStyle = '#f7dc9a'; g.fillRect(0, 426, SCENE_W, SCENE_H - 426);
    g.strokeStyle = 'rgba(201,162,39,.65)'; g.lineWidth = 5; g.lineCap = 'round';
    for (let row = 0; row < 3; row++)
      for (let x = 30 + (row % 2) * 46; x < SCENE_W; x += 96) {
        g.beginPath(); g.arc(x, 448 + row * 24, 30, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      }
    g.beginPath(); g.ellipse(150, 490, 118, 20, 0, 0, Math.PI * 2);
    g.fillStyle = '#29b6c8'; g.fill(); g.lineWidth = 3; g.strokeStyle = '#26324a'; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3.5;
    g.beginPath(); g.arc(116, 488, 24, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    g.beginPath(); g.arc(186, 493, 16, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  } else { // market
    g.fillStyle = '#e08a5a';
    for (const [x, w, h] of [[-10, 150, 190], [128, 130, 150], [330, 140, 168], [458, 140, 200]])
      g.fillRect(x, 398 - h, w, h);
    g.fillStyle = '#b3543a';
    for (const [x, w, h] of [[-10, 150, 190], [128, 130, 150], [330, 140, 168], [458, 140, 200]]) {
      g.beginPath(); g.moveTo(x - 8, 398 - h); g.lineTo(x + w / 2, 398 - h - 42);
      g.lineTo(x + w + 8, 398 - h); g.closePath(); g.fill();
    }
    g.fillStyle = '#ffe9a8';
    for (let i = 0; i < 14; i++) g.fillRect(24 + (i % 7) * 80, 254 + Math.floor(i / 7) * 62, 26, 32);
    g.fillStyle = '#d98e5f'; g.fillRect(0, 398, SCENE_W, SCENE_H - 398);
    g.strokeStyle = 'rgba(138,90,51,.55)'; g.lineWidth = 4;
    for (let row = 0; row < 3; row++)
      for (let x = 10 + (row % 2) * 30; x < SCENE_W; x += 62) {
        g.beginPath(); g.arc(x, 434 + row * 30, 26, 0, Math.PI); g.stroke();
      }
  }
}

// Framed postcard: paper card, red/blue airmail border band, perforation
// dots, photo window, caption strip with label pill, greeting, postage
// stamp and a round postmark overlapping the stamp.
function postcardFrame(g, G, side, isCopy, blinkShowOriginal) {
  const x = panelX(side), y = PANEL.y, w = PANEL.w, h = PANEL.h;
  rr(g, x + 5, y + 7, w, h, 16, 'rgba(0,0,0,.28)');
  rr(g, x, y, w, h, 16, '#fffdf4', PAL.ink);
  g.save();
  g.beginPath(); g.roundRect(x, y, w, h, 16); g.clip();
  for (let i = -14; i < (w + h) / 26; i++) {
    g.fillStyle = i % 2 ? '#1d6fb8' : '#e63946';
    g.beginPath();
    const bx = x + i * 26;
    g.moveTo(bx, y + h); g.lineTo(bx + 13, y + h);
    g.lineTo(bx + 13 + h * 0.42, y); g.lineTo(bx + h * 0.42, y);
    g.closePath(); g.fill();
  }
  // cover the middle: stripes survive only as the border band
  rr(g, x + 11, y + 11, w - 22, h - 22, 10, '#fff7e6');
  g.restore();
  rr(g, x, y, w, h, 16, null, PAL.ink);
  // perforation dots just inside the border
  g.fillStyle = 'rgba(23,58,94,.35)';
  for (let px = x + 20; px < x + w - 12; px += 19) {
    circ(g, px, y + 6, 2.6, 'rgba(23,58,94,.35)');
    circ(g, px, y + h - 6, 2.6, 'rgba(23,58,94,.35)');
  }
  for (let py = y + 20; py < y + h - 12; py += 19) {
    circ(g, x + 6, py, 2.6, 'rgba(23,58,94,.35)');
    circ(g, x + w - 6, py, 2.6, 'rgba(23,58,94,.35)');
  }
  // caption strip under the photo window
  const cy = y + WIN.dy + WIN.h + 24; // caption centre
  const label = blinkShowOriginal ? '👁 BLINK!' : isCopy ? 'MISPRINT?' : '★ ORIGINAL';
  const lw = label.length * 10 + 26;
  rr(g, x + 16, cy - 16, lw, 32, 16, isCopy ? '#e63946' : '#12a594', PAL.ink);
  txt(g, label, x + 16 + lw / 2, cy + 1, 16, '#ffffff');
  txt(g, `Greetings from ${G.dest.name}!`, x + 28 + lw, cy + 1, 17,
    '#8a5a33', 'left', 800);
  // postage stamp, bottom corner, with perforated edge
  const sx = x + w - 74, sy = cy - 24;
  g.save(); g.translate(sx + 29, sy + 24); g.rotate(0.04);
  rr(g, -29, -24, 58, 48, 3, '#fffdf4', PAL.ink);
  g.fillStyle = G.dest.accent; g.fillRect(-23, -18, 46, 30);
  txt(g, G.dest.icon, 0, -4, 22, '#ffffff');
  txt(g, '25¢ POST', 0, 16, 11, PAL.ink);
  g.fillStyle = '#fff7e6';
  for (let px = -29; px <= 29; px += 9.7) {
    circ(g, px, -24, 2.4, '#fff7e6'); circ(g, px, 24, 2.4, '#fff7e6');
  }
  for (let py = -16; py <= 16; py += 10.7) {
    circ(g, -29, py, 2.4, '#fff7e6'); circ(g, 29, py, 2.4, '#fff7e6');
  }
  g.restore();
  // round postmark overlapping the stamp
  g.save(); g.translate(sx - 8, cy - 2); g.rotate(-0.18);
  g.strokeStyle = 'rgba(38,50,74,.55)';
  g.beginPath(); g.arc(0, 0, 25, 0, Math.PI * 2); g.lineWidth = 3; g.stroke();
  g.beginPath(); g.arc(0, 0, 18, 0, Math.PI * 2); g.lineWidth = 2; g.stroke();
  txt(g, 'POST', 0, -5, 10, 'rgba(38,50,74,.65)');
  txt(g, '★ ★ ★', 0, 7, 9, 'rgba(38,50,74,.65)');
  g.restore();
}

// Slim stamp ring: marks the find without swallowing the face under it.
export function stampRing(g, x, y, r, t, color = '#e63946') {
  const pop = 1 + Math.max(0, 0.25 - t) * 1.1;
  g.save(); g.translate(x, y); g.rotate(-0.14); g.scale(pop, pop);
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2);
  g.lineWidth = 4.5; g.strokeStyle = color; g.stroke();
  g.beginPath(); g.arc(0, 0, r - 7, 0, Math.PI * 2);
  g.lineWidth = 2; g.stroke();
  txt(g, '★', 0, -r + 10, 13, color);
  g.restore();
  circ(g, x + r * 0.74, y - r * 0.74, 11, '#43aa4e', PAL.ink);
  txt(g, '✓', x + r * 0.74, y - r * 0.73, 14, '#ffffff');
}

function drawPanel(g, G, side, t) {
  const isCopy = (side === 1) !== G.swapped;
  const blinkShowOriginal = isCopy && G.blinkOn && Math.floor(t * 2.4) % 2 === 0;
  const objects = (isCopy && !blinkShowOriginal) ? G.copyObjects : G.objects;
  const x = panelX(side), y = PANEL.y;
  postcardFrame(g, G, side, isCopy, blinkShowOriginal);
  g.save();
  g.beginPath(); g.roundRect(x + WIN.dx, y + WIN.dy, WIN.w, WIN.h, 8); g.clip();
  g.translate(x + WIN.dx + SCENE_OX, y + WIN.dy + SCENE_OY);
  g.scale(SX, SY);
  backdrop(g, G.dest);
  for (const o of objects) if (!o.hidden) paintObject(g, o);
  for (const d of G.diffs) if (d.found)
    stampRing(g, d.x, d.y, clamp(d.r * 0.66, 24, 40), t - (d.foundAt || 0),
      d.by === 'pip' ? '#7b5ea7' : d.by === 'p2' ? '#1d6fb8' : '#e63946');
  if (G.hintDiff && !G.hintDiff.found) {
    const pulse = 30 + Math.sin(t * 7) * 5;
    g.beginPath(); g.arc(G.hintDiff.x, G.hintDiff.y, pulse, 0, Math.PI * 2);
    g.lineWidth = 5; g.strokeStyle = '#ffb703'; g.setLineDash([11, 8]); g.stroke();
    g.setLineDash([]);
    txt(g, '💡', G.hintDiff.x, G.hintDiff.y - pulse - 13, 24);
  }
  // golden postmark bonus ring on one lucky misprint
  if (G.postmark && !G.postmark.diff.found) {
    const d = G.postmark.diff, pulse = 1 + Math.sin(t * 6) * 0.07;
    g.save(); g.translate(d.x, d.y); g.rotate(-0.2); g.scale(pulse, pulse);
    g.beginPath(); g.arc(0, 0, 37, 0, Math.PI * 2);
    g.lineWidth = 5; g.strokeStyle = '#ffb703'; g.stroke();
    g.beginPath(); g.arc(0, 0, 29, 0, Math.PI * 2);
    g.lineWidth = 2.5; g.stroke();
    txt(g, '★ POSTMARK ★', 0, -47, 13, '#b8860b');
    txt(g, '+300', 0, 48, 17, '#b8860b');
    g.restore();
  }
  // Pip's Parcel: a bonus parcel glowing on both postcards — stamp it
  // before it vanishes for +150 and +4 seconds on the truck.
  if (G.parcel) {
    const p = G.parcel, pulse = 1 + Math.sin(t * 8) * 0.06;
    g.save(); g.translate(p.x, p.y); g.scale(pulse, pulse); g.translate(-p.x, -p.y);
    g.beginPath(); g.arc(p.x, p.y - 34, 42, 0, Math.PI * 2);
    g.lineWidth = 5; g.strokeStyle = '#ffb703'; g.setLineDash([12, 8]); g.stroke();
    g.setLineDash([]);
    paintObject(g, { k: 'gift', x: p.x, y: p.y, s: 1.15, face: 0, flip: 1,
      c: '#7b5ea7', c2: '#ffd23f' });
    g.restore();
    const secs = p.labelSecs ?? Math.max(0, Math.ceil(p.until - t));
    rr(g, p.x - 52, p.y - 118, 104, 30, 15, '#7b5ea7', PAL.ink);
    txt(g, `📦 +150 · ${secs}s`, p.x, p.y - 102, 16, '#ffffff');
  }
  g.restore();
  rr(g, x + WIN.dx, y + WIN.dy, WIN.w, WIN.h, 8, null, PAL.ink);
}

// The stamp desk: Pip, huge remaining counter, found pips, Perfect Stamp
// meter, context row (combo/hearts or race score), stacked tool buttons.
function drawSpine(g, G, t) {
  const x = SPINE.x, w = SPINE.w, cx = x + w / 2;
  rr(g, x + 4, SPINE.y + 6, w, SPINE.h, 16, 'rgba(0,0,0,.28)');
  rr(g, x, SPINE.y, w, SPINE.h, 16, '#173a5e', '#ffb703');
  g.save();
  g.beginPath(); g.roundRect(x + 6, SPINE.y + 6, w - 12, SPINE.h - 12, 12);
  g.setLineDash([6, 6]); g.lineWidth = 2;
  g.strokeStyle = 'rgba(255,237,184,.45)'; g.stroke(); g.setLineDash([]);
  g.restore();
  txt(g, '✉ STAMP DESK', cx, SPINE.y + 20, 15, '#ffedb8');
  // Pip, big, on a sunny badge — below the callout zone so the banner
  // never hides him
  const bob = Math.sin(t * 3.2) * 3;
  circ(g, cx, 168 + bob, 38, '#fff7e6', PAL.ink);
  circ(g, cx, 168 + bob, 31, '#ffedb8');
  paintObject(g, { k: 'pigeon', x: cx - 2, y: 175 + bob, s: 1.0, face: 0, flip: 1 });
  rr(g, cx - 44, 202, 88, 22, 11, '#e63946', PAL.ink);
  txt(g, 'PIP ★ POST', cx, 214, 13, '#ffffff');
  // huge remaining counter
  const left = G.diffs.filter((d) => !d.found).length;
  rr(g, x + 10, 230, w - 20, 88, 16, '#ffb703', PAL.ink);
  rr(g, x + 16, 236, w - 32, 76, 12, '#ffd23f');
  txt(g, String(left), cx, 268, 54, PAL.ink);
  txt(g, `LEFT of ${G.diffs.length}`, cx, 300, 16, PAL.ink);
  // found pips, two tidy rows
  const perRow = Math.ceil(G.diffs.length / 2);
  G.diffs.forEach((d, i) => {
    const row = Math.floor(i / perRow), col = i % perRow;
    const rowCount = Math.min(perRow, G.diffs.length - row * perRow);
    const px = cx + (col - (rowCount - 1) / 2) * 21;
    const py = 330 + row * 18;
    circ(g, px, py, 8.5, d.found ? '#43aa4e' : 'rgba(255,247,230,.22)',
      d.found ? PAL.ink : 'rgba(255,237,184,.6)');
    if (d.found) txt(g, '✓', px, py + 1, 11, '#ffffff');
  });
  // Perfect Stamp meter: five clean stamps arm a +250 bonus
  txt(g, '★ PERFECT STAMP', cx, 364, 13, '#ffedb8');
  for (let i = 0; i < 5; i++) {
    const filled = i < G.perfect;
    rr(g, x + 15 + i * 26, 374, 22, 14, 4,
      filled ? (G.perfect >= 5 ? '#ffd23f' : '#fb8500') : 'rgba(255,255,255,.16)',
      filled ? PAL.ink : 'rgba(255,237,184,.5)');
  }
  let status;
  if (G.parcel) status = `📦 PARCEL! +150 · ${G.parcel.labelSecs ?? Math.max(0, Math.ceil(G.parcel.until - t))}s`;
  else if (G.postmark && !G.postmark.diff.found)
    status = `★ POSTMARK +300 · ${Math.max(0, Math.ceil(G.postmark.until - t))}s`;
  else if (G.perfect >= 5) status = 'READY! NEXT +250 ★';
  else if (G.perfect > 0) status = `${5 - G.perfect} MORE = +250!`;
  else status = '5 clean stamps = +250';
  txt(g, status, cx, 400, 13,
    G.parcel || G.perfect >= 5 ? '#ffd23f' : '#bfe3ff');
  // context row: race score, or combo + hearts
  if (G.mode === 'rival' || G.mode === 'duel') {
    const a = G.mode === 'rival' ? G.youFound : G.p1Found;
    const b = G.mode === 'rival' ? G.pipFound : G.p2Found;
    const pill = (px, label, n, color) => {
      rr(g, px, 408, 66, 24, 12, color, PAL.ink);
      txt(g, `${label} ${n}`, px + 33, 421, 15, '#ffffff');
    };
    pill(x + 8, G.mode === 'rival' ? 'YOU' : 'P1', a, '#12a594');
    pill(x + w - 74, G.mode === 'rival' ? 'PIP' : 'P2', b, '#7b5ea7');
  } else {
    rr(g, x + 8, 408, 62, 24, 12, G.combo >= 3 ? '#fb8500' : 'rgba(255,255,255,.14)', PAL.ink);
    txt(g, `🔥 x${G.combo}`, x + 39, 421, 15, '#ffffff');
    for (let i = 0; i < 3; i++)
      txt(g, i < G.hearts ? '♥' : '♡', x + 92 + i * 24, 420, 23,
        i < G.hearts ? '#ff5d73' : 'rgba(255,255,255,.35)');
  }
  // stacked tool buttons
  for (const b of BUTTONS) {
    const active = (b.id === 'lens' && G.lensOn) || (b.id === 'blink' && G.blinkOn);
    rr(g, b.x, b.y, b.w, b.h, 12, active ? '#ffb703' : '#1d6fb8', PAL.ink);
    const label = b.id === 'hint'
      ? `💡 HINT x${G.mode === 'zen' ? '∞' : G.hintsLeft}` : b.label;
    txt(g, label, b.x + b.w / 2 - 10, b.y + b.h / 2 + 1, 17,
      active ? PAL.ink : '#ffffff');
    circ(g, b.x + b.w - 16, b.y + 16, 10, 'rgba(255,255,255,.92)');
    txt(g, b.key, b.x + b.w - 16, b.y + 17, 11, PAL.ink);
  }
}

function drawTopBar(g, G, t) {
  rr(g, 8, 6, W - 16, 54, 16, 'rgba(23,58,94,.96)', '#ffb703');
  txt(g, '✉ POSTCARD PANIC!', 22, 24, 23, '#ffffff', 'left');
  txt(g, '36 postcards · 342 misprints · 10 types', 22, 46, 13, '#ffedb8', 'left', 700);
  const mode = MODES.find((m) => m.id === G.mode);
  rr(g, 298, 13, 144, 40, 20, '#e63946', PAL.ink);
  txt(g, mode ? mode.name : '', 370, 34, 16, '#ffffff');
  txt(g, `${G.cardIndex + 1}/36 · ${G.cardName}`, 628, 23, 20, '#ffffff');
  txt(g, `${G.dest.icon} ${G.dest.name} · best ${G.best.toLocaleString()}`,
    628, 45, 13.5, '#ffedb8', 'center', 700);
  // mail-truck timer
  const frac = G.timeLimit ? clamp(G.timeLeft / G.timeLimit, 0, 1) : 1;
  const low = G.timeLimit && G.timeLeft <= 15;
  txt(g, G.timeLimit ? `🚚 ${Math.ceil(G.timeLeft)}s` : '🚚 ∞', 835, 20, 16,
    low ? '#ffb3c1' : '#ffffff');
  rr(g, 770, 34, 130, 14, 7, 'rgba(255,255,255,.22)');
  rr(g, 770, 34, Math.max(14, 130 * frac), 14, 7,
    low && Math.floor(t * 4) % 2 ? '#ffffff' : low ? '#e63946' : '#ffb703');
  txt(g, 'SCORE', 952, 19, 12, '#ffedb8');
  txt(g, G.score.toLocaleString(), 952, 42, 23, '#ffffff');
  txt(g, 'COMBO', 1046, 19, 12, '#ffedb8');
  txt(g, `x${G.combo}`, 1046, 42, 23, G.combo >= 5 ? '#ffd23f' : '#ffffff');
  for (let i = 0; i < 3; i++)
    txt(g, i < G.hearts ? '♥' : '♡', 1128 + i * 38, 34, 30,
      i < G.hearts ? '#ff5d73' : 'rgba(255,255,255,.35)');
}

// Bottom strip: casebook (wrapped, always fully readable) + MAIL ROUTE
// with the six destination stamps and the truck's progress along the road.
function drawBottom(g, G, t) {
  rr(g, 12, 602, 548, 112, 16, 'rgba(23,58,94,.96)', '#ffb703');
  txt(g, '📖 CASEBOOK', 32, 622, 14, '#ffedb8', 'left');
  if (G.perfectStamps || G.parcelsHit)
    txt(g, `★ Perfect ×${G.perfectStamps} · 📦 Parcels ×${G.parcelsHit}`,
      540, 622, 13.5, '#ffd23f', 'right', 700);
  const cb = G.casebook || 'Stamp every misprint before the mail truck leaves!';
  const lines = wrapLines(g, cb, 21, 508, 2);
  lines.forEach((line, i) =>
    txt(g, line, 32, lines.length === 1 ? 650 : 644 + i * 25, 21, '#ffffff', 'left'));
  txt(g, G.subline || 'Click a difference on either postcard',
    32, 694, 14, '#bfe3ff', 'left', 700);
  // mail route
  rr(g, 572, 602, 696, 112, 16, 'rgba(23,58,94,.96)', '#ffb703');
  txt(g, '🗺 MAIL ROUTE', 592, 622, 14, '#ffedb8', 'left');
  const doneTotal = G.grades.filter(Boolean).length;
  txt(g, `${doneTotal}/36 postcards stamped`, 1248, 622, 13.5, '#bfe3ff', 'right', 700);
  const roadY = 660, x0 = 648, x1 = 1188;
  g.save();
  g.beginPath(); g.moveTo(x0, roadY); g.lineTo(x1, roadY);
  g.lineWidth = 5; g.strokeStyle = 'rgba(255,237,184,.75)';
  g.setLineDash([14, 10]); g.lineCap = 'round'; g.stroke(); g.setLineDash([]);
  g.restore();
  // the mail truck rolls along the route as postcards get stamped
  const truckX = x0 + 54 + (x1 - x0 - 64) * clamp(doneTotal / 36, 0, 1);
  circ(g, truckX, roadY - 23, 16, '#fff7e6', PAL.ink);
  txt(g, '🚚', truckX, roadY - 22, 20);
  DESTINATIONS.forEach((dest, i) => {
    const done = G.grades.slice(i * 6, i * 6 + 6).filter(Boolean).length;
    const x = x0 + i * ((x1 - x0) / 5);
    const current = i === Math.floor(G.cardIndex / 6);
    if (current) circ(g, x, roadY, 31, null, '#ffd23f');
    circ(g, x, roadY, 25, done === 6 ? '#ffb703' : current ? '#e63946' : '#fff7e6', PAL.ink);
    txt(g, dest.icon, x, roadY - 6, 17, done === 6 || current ? '#ffffff' : PAL.ink);
    txt(g, `${done}/6`, x, roadY + 11, 11.5, done === 6 || current ? '#ffffff' : '#8a5a33');
    txt(g, dest.name, x, 700, 12.5, current ? '#ffd23f' : '#ffedb8');
  });
  void t;
}

// Name It! sheet: takes over the bottom strip, cast stays fully visible.
function drawQuiz(g, G) {
  if (!G.quiz) return false;
  rr(g, 12, 602, W - 24, 112, 16, 'rgba(23,58,94,.98)', '#ffb703');
  txt(g, '❓ NAME THAT', 36, 638, 25, '#ffd23f', 'left');
  txt(g, 'MISPRINT! +200', 36, 672, 25, '#ffd23f', 'left');
  QUIZ_BTNS.forEach((b, i) => {
    rr(g, b.x, b.y, b.w, b.h, 16, '#fff7e6', PAL.ink);
    txt(g, QUIZ_LABELS[G.quiz.choices[i]], b.x + b.w / 2, b.y + b.h / 2 + 1, 20, PAL.ink);
  });
  return true;
}

export function drawGame(g, G, t) {
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, '#17679f'); grad.addColorStop(1, '#0d3355');
  g.fillStyle = grad; g.fillRect(0, 0, W, H);
  // confetti dots in the margins only — the desk stays tidy
  const cols = ['#ffb703', '#ef6f9c', '#12a594', '#ffd23f'];
  for (let i = 0; i < 42; i++) {
    const x = (i * 173) % W, y = (i * 97) % H;
    if (y > 62 && y < 600) continue;
    circ(g, x, y, 3.5, cols[i % 4] + 'aa');
  }
  g.save();
  if (G.shake > 0) g.translate((Math.random() - 0.5) * G.shake, (Math.random() - 0.5) * G.shake);
  drawPanel(g, G, 0, t);
  drawPanel(g, G, 1, t);
  drawSpine(g, G, t);
  g.restore();
  drawTopBar(g, G, t);
  if (!drawQuiz(g, G)) drawBottom(g, G, t);
  // big centre callout, rubber-stamp style, over the sky — never a face
  if (G.callout && t < G.calloutUntil) {
    const elapsed = t - (G.calloutAt || t);
    const scale = elapsed < 0.22 ? 1 + (0.22 - elapsed) * 1.4 : 1;
    g.font = '900 30px system-ui,sans-serif';
    const w = Math.min(580, Math.max(320, g.measureText(G.callout).width + 64));
    g.save(); g.translate(640, 98); g.scale(scale, scale); g.rotate(-0.018);
    rr(g, -w / 2, -25, w, 50, 15, G.calloutColor || '#e63946', '#ffffff');
    txt(g, G.callout, 0, 2, 30, '#ffffff');
    g.restore();
  }
  // magnifier lens: real zoom of the postcard under the cursor
  if (G.lensOn && G.mouse) {
    const side = G.mouse.x < 640 ? 0 : 1;
    if (inWindow(G.mouse.x, G.mouse.y, side)) {
      const { x: lx, y: ly } = toScene(G.mouse.x, G.mouse.y, side);
      const R = 92, zoom = 1.9;
      g.save();
      g.beginPath(); g.arc(G.mouse.x, G.mouse.y, R, 0, Math.PI * 2); g.clip();
      g.translate(G.mouse.x, G.mouse.y); g.scale(zoom * SX, zoom * SY); g.translate(-lx, -ly);
      const isCopy = (side === 1) !== G.swapped;
      backdrop(g, G.dest);
      for (const o of (isCopy ? G.copyObjects : G.objects)) if (!o.hidden) paintObject(g, o);
      g.restore();
      g.beginPath(); g.arc(G.mouse.x, G.mouse.y, R, 0, Math.PI * 2);
      g.lineWidth = 7; g.strokeStyle = PAL.ink; g.stroke();
      g.beginPath(); g.arc(G.mouse.x, G.mouse.y, R - 5, 0, Math.PI * 2);
      g.lineWidth = 4; g.strokeStyle = '#ffb703'; g.stroke();
      g.beginPath();
      g.moveTo(G.mouse.x + R * 0.72, G.mouse.y + R * 0.72);
      g.lineTo(G.mouse.x + R * 1.18, G.mouse.y + R * 1.18);
      g.lineWidth = 15; g.strokeStyle = '#8a5a33'; g.lineCap = 'round'; g.stroke();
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
export { DESTINATIONS };
