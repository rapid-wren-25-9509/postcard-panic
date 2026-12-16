// POSTCARD PANIC! — object painters. Every postcard object is drawn here from
// simple shapes with a bold ink outline, so scenes stay readable at phone size.
const INK = '#26324a';
let g = null;
const S = (o) => o.s;
function circ(x, y, r, fill, stroke = true) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
}
function ell(x, y, rx, ry, fill, stroke = true) {
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
}
function rr(x, y, w, h, r, fill, stroke = true) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
}
function tri(x1, y1, x2, y2, x3, y3, fill, stroke = true) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.lineTo(x3, y3); g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); }
}
function line(x1, y1, x2, y2, color, w = 4) {
  g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2);
  g.lineWidth = w; g.strokeStyle = color; g.lineCap = 'round'; g.stroke();
}
function face(x, y, s, kind, skin = '#f2c79b') {
  const ex = 11 * s, ey = y - 2 * s;
  g.fillStyle = INK;
  if (kind === 2) { // wink
    circ(x - ex, ey, 3.2 * s, INK, false);
    line(x + ex - 5 * s, ey, x + ex + 5 * s, ey, INK, 3 * s);
  } else if (kind === 3) { // sleepy
    line(x - ex - 5 * s, ey, x - ex + 5 * s, ey, INK, 3 * s);
    line(x + ex - 5 * s, ey, x + ex + 5 * s, ey, INK, 3 * s);
  } else {
    circ(x - ex, ey, 3.4 * s, INK, false);
    circ(x + ex, ey, 3.4 * s, INK, false);
  }
  g.beginPath();
  if (kind === 1) { g.arc(x, y + 12 * s, 6 * s, 0, Math.PI * 2); g.fillStyle = '#7a2e2e'; g.fill(); }
  else if (kind === 3) { line(x - 5 * s, y + 13 * s, x + 5 * s, y + 13 * s, INK, 3 * s); }
  else { g.arc(x, y + 6 * s, 9 * s, 0.15 * Math.PI, 0.85 * Math.PI); g.lineWidth = 3.4 * s; g.strokeStyle = INK; g.stroke(); }
  circ(x - 19 * s, y + 9 * s, 6 * s, 'rgba(239,111,156,.55)', false);
  circ(x + 19 * s, y + 9 * s, 6 * s, 'rgba(239,111,156,.55)', false);
  void skin;
}
function shadow(o, w) {
  ell(o.x, o.y + 4, w * o.s, 9 * o.s, 'rgba(38,50,74,.18)', false);
}

const PAINTERS = {
  sun(o) { const s = S(o);
    g.save(); g.translate(o.x, o.y);
    for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4);
      tri(-9 * s, -40 * s, 9 * s, -40 * s, 0, -62 * s, o.c || '#ffd23f'); }
    g.restore();
    circ(o.x, o.y, 40 * s, o.c || '#ffd23f');
    face(o.x, o.y - 4 * s, s * 0.95, o.face);
  },
  cloud(o) { const s = S(o), c = o.c || '#fff';
    ell(o.x, o.y, 46 * s, 24 * s, c); ell(o.x - 30 * s, o.y + 6 * s, 30 * s, 18 * s, c);
    ell(o.x + 32 * s, o.y + 6 * s, 32 * s, 19 * s, c); ell(o.x + 2 * s, o.y - 14 * s, 32 * s, 22 * s, c);
  },
  bird(o) { const s = S(o);
    g.beginPath(); g.arc(o.x - 14 * s, o.y, 15 * s, Math.PI * 1.15, Math.PI * 1.95);
    g.arc(o.x + 14 * s, o.y, 15 * s, Math.PI * 1.05, Math.PI * 1.85);
    g.lineWidth = 4.5 * s; g.strokeStyle = INK; g.lineCap = 'round'; g.stroke();
  },
  kite(o) { const s = S(o);
    tri(o.x, o.y - 46 * s, o.x - 34 * s, o.y, o.x, o.y + 52 * s, o.c);
    tri(o.x, o.y - 46 * s, o.x + 34 * s, o.y, o.x, o.y + 52 * s, o.c2 || '#ffb703');
    line(o.x, o.y + 52 * s, o.x - 16 * s, o.y + 104 * s, INK, 2.5);
    for (let i = 1; i <= 3; i++) {
      const bx = o.x - 5 * i * s, by = o.y + (52 + 15 * i) * s;
      tri(bx - 9 * s, by, bx + 9 * s, by, bx, by + 11 * s, i % 2 ? '#e63946' : '#12a594');
    }
  },
  balloon(o) { const s = S(o);
    ell(o.x, o.y, 26 * s, 32 * s, o.c);
    ell(o.x - 9 * s, o.y - 12 * s, 8 * s, 13 * s, 'rgba(255,255,255,.5)', false);
    tri(o.x - 6 * s, o.y + 31 * s, o.x + 6 * s, o.y + 31 * s, o.x, o.y + 40 * s, o.c);
    g.beginPath(); g.moveTo(o.x, o.y + 40 * s);
    g.quadraticCurveTo(o.x + 10 * s, o.y + 62 * s, o.x - 4 * s, o.y + 86 * s);
    g.lineWidth = 2.5; g.strokeStyle = INK; g.stroke();
  },
  planet(o) { const s = S(o);
    circ(o.x, o.y, 34 * s, o.c);
    circ(o.x - 12 * s, o.y - 8 * s, 8 * s, 'rgba(255,255,255,.45)', false);
    circ(o.x + 14 * s, o.y + 12 * s, 6 * s, 'rgba(38,50,74,.2)', false);
    g.save(); g.translate(o.x, o.y); g.rotate(-0.32);
    g.beginPath(); g.ellipse(0, 0, 58 * s, 15 * s, 0, 0, Math.PI * 2);
    g.lineWidth = 8 * s; g.strokeStyle = o.c2 || '#ffb703'; g.stroke();
    g.beginPath(); g.ellipse(0, 0, 58 * s, 15 * s, 0, 0, Math.PI);
    g.lineWidth = 8 * s; g.strokeStyle = o.c2 || '#ffb703'; g.stroke(); g.restore();
    face(o.x, o.y - 2 * s, s * 0.8, o.face);
  },
  pine(o) { const s = S(o); shadow(o, 34);
    rr(o.x - 7 * s, o.y - 34 * s, 14 * s, 34 * s, 4, '#8a5a33');
    tri(o.x - 44 * s, o.y - 26 * s, o.x + 44 * s, o.y - 26 * s, o.x, o.y - 96 * s, '#2e7d32');
    tri(o.x - 36 * s, o.y - 66 * s, o.x + 36 * s, o.y - 66 * s, o.x, o.y - 128 * s, '#43aa4e');
    tri(o.x - 26 * s, o.y - 102 * s, o.x + 26 * s, o.y - 102 * s, o.x, o.y - 156 * s, '#66bb6a');
    circ(o.x - 16 * s, o.y - 52 * s, 5 * s, '#e63946', false);
    circ(o.x + 14 * s, o.y - 86 * s, 5 * s, '#ffb703', false);
  },
  palm(o) { const s = S(o), f = o.flip; shadow(o, 36);
    g.beginPath(); g.moveTo(o.x, o.y);
    g.quadraticCurveTo(o.x + 14 * f * s, o.y - 80 * s, o.x + 34 * f * s, o.y - 142 * s);
    g.lineWidth = 15 * s; g.strokeStyle = '#a9743f'; g.lineCap = 'round'; g.stroke();
    const tx = o.x + 34 * f * s, ty = o.y - 142 * s;
    for (let i = 0; i < 6; i++) {
      const a = (-160 + i * 34) * Math.PI / 180;
      g.beginPath(); g.moveTo(tx, ty);
      g.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty + Math.sin(a) * 44 * s - 16 * s,
        tx + Math.cos(a) * 72 * s, ty + Math.sin(a) * 72 * s + 18 * s);
      g.lineWidth = 9 * s; g.strokeStyle = i % 2 ? '#43aa4e' : '#2e7d32'; g.stroke();
    }
    circ(tx - 8 * s, ty + 8 * s, 9 * s, '#8a5a33'); circ(tx + 10 * s, ty + 10 * s, 8 * s, '#8a5a33');
  },
  tree(o) { const s = S(o); shadow(o, 44);
    if (o.v === 'acacia') {
      line(o.x, o.y, o.x - 26 * s, o.y - 86 * s, '#8a5a33', 13 * s);
      line(o.x, o.y, o.x + 30 * s, o.y - 92 * s, '#8a5a33', 13 * s);
      ell(o.x, o.y - 104 * s, 86 * s, 26 * s, '#7a9a3d');
      ell(o.x - 40 * s, o.y - 92 * s, 46 * s, 20 * s, '#8fae4a');
      ell(o.x + 44 * s, o.y - 94 * s, 48 * s, 21 * s, '#6b8c34');
    } else {
      rr(o.x - 9 * s, o.y - 62 * s, 18 * s, 62 * s, 5, '#8a5a33');
      circ(o.x, o.y - 108 * s, 52 * s, '#43aa4e');
      circ(o.x - 40 * s, o.y - 82 * s, 36 * s, '#66bb6a');
      circ(o.x + 40 * s, o.y - 82 * s, 36 * s, '#2e7d32');
      circ(o.x - 18 * s, o.y - 116 * s, 7 * s, '#e63946', false);
      circ(o.x + 22 * s, o.y - 94 * s, 7 * s, '#e63946', false);
      circ(o.x + 4 * s, o.y - 76 * s, 7 * s, '#ffb703', false);
    }
  },
  bush(o) { const s = S(o);
    circ(o.x - 24 * s, o.y - 16 * s, 24 * s, o.c || '#43aa4e');
    circ(o.x + 24 * s, o.y - 16 * s, 24 * s, o.c || '#43aa4e');
    circ(o.x, o.y - 30 * s, 30 * s, '#66bb6a');
    circ(o.x - 12 * s, o.y - 34 * s, 5 * s, '#ef6f9c', false);
    circ(o.x + 16 * s, o.y - 24 * s, 5 * s, '#ffb703', false);
  },
  flower(o) { const s = S(o);
    line(o.x, o.y, o.x, o.y - 26 * s, '#2e7d32', 4 * s);
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2 - Math.PI / 2;
      circ(o.x + Math.cos(a) * 11 * s, o.y - 34 * s + Math.sin(a) * 11 * s, 9 * s, o.c || '#ef6f9c');
    }
    circ(o.x, o.y - 34 * s, 8 * s, '#ffd23f');
  },
  grass(o) { const s = S(o);
    for (let i = -2; i <= 2; i++)
      line(o.x + i * 7 * s, o.y, o.x + i * 11 * s, o.y - (24 - Math.abs(i) * 4) * s, o.c || '#43aa4e', 4.5 * s);
  },
  rock(o) { const s = S(o);
    g.beginPath();
    g.moveTo(o.x - 30 * s, o.y); g.lineTo(o.x - 18 * s, o.y - 26 * s);
    g.lineTo(o.x + 8 * s, o.y - 34 * s); g.lineTo(o.x + 30 * s, o.y - 14 * s);
    g.lineTo(o.x + 32 * s, o.y); g.closePath();
    g.fillStyle = o.c || '#90a4ae'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    line(o.x - 8 * s, o.y - 26 * s, o.x + 4 * s, o.y - 8 * s, 'rgba(255,255,255,.6)', 4 * s);
  },
  mushroom(o) { const s = S(o);
    rr(o.x - 9 * s, o.y - 26 * s, 18 * s, 26 * s, 6, '#fff7e6');
    g.beginPath(); g.arc(o.x, o.y - 24 * s, 30 * s, Math.PI, 0); g.closePath();
    g.fillStyle = o.c || '#e63946'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    circ(o.x - 13 * s, o.y - 38 * s, 6 * s, '#fff', false);
    circ(o.x + 12 * s, o.y - 32 * s, 5 * s, '#fff', false);
  },
  house(o) { const s = S(o); shadow(o, 74);
    rr(o.x - 58 * s, o.y - 92 * s, 116 * s, 92 * s, 6, o.c || '#ffe0b2');
    tri(o.x - 70 * s, o.y - 88 * s, o.x + 70 * s, o.y - 88 * s, o.x, o.y - 150 * s, o.c2 || '#c62828');
    rr(o.x - 16 * s, o.y - 58 * s, 32 * s, 58 * s, 12, '#8a5a33');
    circ(o.x + 8 * s, o.y - 30 * s, 4 * s, '#ffd23f', false);
    rr(o.x - 48 * s, o.y - 76 * s, 26 * s, 26 * s, 4, '#b3e5fc');
    rr(o.x + 24 * s, o.y - 76 * s, 26 * s, 26 * s, 4, '#b3e5fc');
    line(o.x - 35 * s, o.y - 76 * s, o.x - 35 * s, o.y - 50 * s, INK, 2.5);
    line(o.x + 37 * s, o.y - 76 * s, o.x + 37 * s, o.y - 50 * s, INK, 2.5);
    rr(o.x + 34 * s, o.y - 142 * s, 18 * s, 34 * s, 3, '#a1887f');
    if (o.label) {
      rr(o.x - 34 * s, o.y - 112 * s, 68 * s, 24 * s, 6, '#fff7e6');
      g.fillStyle = INK; g.font = `900 ${15 * s}px system-ui,sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(o.label, o.x, o.y - 99 * s);
    }
  },
  barn(o) { const s = S(o); shadow(o, 84);
    rr(o.x - 68 * s, o.y - 104 * s, 136 * s, 104 * s, 6, o.c || '#c62828');
    g.beginPath();
    g.moveTo(o.x - 78 * s, o.y - 100 * s); g.lineTo(o.x - 40 * s, o.y - 146 * s);
    g.lineTo(o.x + 40 * s, o.y - 146 * s); g.lineTo(o.x + 78 * s, o.y - 100 * s); g.closePath();
    g.fillStyle = '#8a5a33'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    rr(o.x - 30 * s, o.y - 72 * s, 60 * s, 72 * s, 4, '#a52a2a');
    line(o.x - 30 * s, o.y - 72 * s, o.x + 30 * s, o.y, '#fff7e6', 5 * s);
    line(o.x + 30 * s, o.y - 72 * s, o.x - 30 * s, o.y, '#fff7e6', 5 * s);
    rr(o.x - 18 * s, o.y - 132 * s, 36 * s, 30 * s, 4, '#fff7e6');
    if (o.label) { g.fillStyle = INK; g.font = `900 ${15 * s}px system-ui,sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(o.label, o.x, o.y - 116 * s); }
  },
  tent(o) { const s = S(o); shadow(o, 62);
    tri(o.x - 62 * s, o.y, o.x + 62 * s, o.y, o.x, o.y - 92 * s, o.c || '#ffb703');
    tri(o.x - 24 * s, o.y, o.x + 24 * s, o.y, o.x, o.y - 58 * s, '#26324a');
    line(o.x, o.y - 92 * s, o.x, o.y - 116 * s, INK, 4);
    tri(o.x, o.y - 116 * s, o.x, o.y - 98 * s, o.x + 26 * s, o.y - 107 * s, '#e63946');
  },
  umbrella(o) { const s = S(o); shadow(o, 60);
    line(o.x, o.y, o.x + 6 * s, o.y - 96 * s, '#8a5a33', 6 * s);
    for (let i = 0; i < 6; i++) {
      const a0 = Math.PI + i * Math.PI / 6, a1 = Math.PI + (i + 1) * Math.PI / 6;
      g.beginPath(); g.moveTo(o.x + 6 * s, o.y - 96 * s);
      g.arc(o.x + 6 * s, o.y - 96 * s, 74 * s, a0, a1); g.closePath();
      g.fillStyle = i % 2 ? (o.c2 || '#fff') : o.c; g.fill();
      g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    }
    circ(o.x + 6 * s, o.y - 176 * s, 7 * s, o.c);
  },
  boat(o) { const s = S(o);
    line(o.x, o.y - 8 * s, o.x, o.y - 92 * s, '#8a5a33', 6 * s);
    tri(o.x + 4 * s, o.y - 90 * s, o.x + 4 * s, o.y - 18 * s, o.x + 52 * s, o.y - 18 * s, o.c2 || '#fff');
    tri(o.x - 4 * s, o.y - 80 * s, o.x - 4 * s, o.y - 18 * s, o.x - 40 * s, o.y - 18 * s, '#ffedb8');
    tri(o.x, o.y - 92 * s, o.x, o.y - 76 * s, o.x + 24 * s, o.y - 84 * s, '#e63946');
    g.beginPath();
    g.moveTo(o.x - 58 * s, o.y - 14 * s); g.lineTo(o.x + 58 * s, o.y - 14 * s);
    g.lineTo(o.x + 40 * s, o.y + 16 * s); g.lineTo(o.x - 40 * s, o.y + 16 * s); g.closePath();
    g.fillStyle = o.c; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    circ(o.x - 24 * s, o.y + 1 * s, 6 * s, '#fff', false);
    circ(o.x + 2 * s, o.y + 1 * s, 6 * s, '#fff', false);
    circ(o.x + 28 * s, o.y + 1 * s, 6 * s, '#fff', false);
  },
  surfboard(o) { const s = S(o); shadow(o, 26);
    g.save(); g.translate(o.x, o.y - 58 * s); g.rotate(0.22);
    ell(0, 0, 24 * s, 62 * s, o.c);
    ell(0, 0, 12 * s, 62 * s, o.c2 || '#e63946');
    g.restore();
  },
  bucket(o) { const s = S(o); shadow(o, 30);
    g.beginPath();
    g.moveTo(o.x - 28 * s, o.y - 44 * s); g.lineTo(o.x + 28 * s, o.y - 44 * s);
    g.lineTo(o.x + 21 * s, o.y); g.lineTo(o.x - 21 * s, o.y); g.closePath();
    g.fillStyle = o.c; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    ell(o.x, o.y - 44 * s, 28 * s, 8 * s, '#ffedb8');
    line(o.x + 24 * s, o.y - 40 * s, o.x + 44 * s, o.y - 72 * s, '#fb8500', 6 * s);
    tri(o.x + 36 * s, o.y - 84 * s, o.x + 56 * s, o.y - 76 * s, o.x + 42 * s, o.y - 62 * s, '#fb8500');
  },
  starfish(o) { const s = S(o);
    g.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2 - Math.PI / 2, rad = (i % 2 ? 13 : 30) * s;
      const px = o.x + Math.cos(a) * rad, py = o.y - 14 * s + Math.sin(a) * rad;
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath(); g.fillStyle = o.c || '#fb8500'; g.fill();
    g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    face(o.x, o.y - 16 * s, s * 0.55, o.face);
  },
  shell(o) { const s = S(o);
    g.beginPath(); g.arc(o.x, o.y - 6 * s, 26 * s, Math.PI, 0); g.closePath();
    g.fillStyle = o.c || '#ef6f9c'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    for (let i = -2; i <= 2; i++)
      line(o.x, o.y - 6 * s, o.x + i * 11 * s, o.y - 28 * s + Math.abs(i) * 4 * s, 'rgba(38,50,74,.45)', 2.5);
  },
  snowflake(o) { const s = S(o);
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI / 3;
      line(o.x - Math.cos(a) * 18 * s, o.y - Math.sin(a) * 18 * s,
           o.x + Math.cos(a) * 18 * s, o.y + Math.sin(a) * 18 * s, o.c || '#fff', 4 * s);
    }
    circ(o.x, o.y, 5 * s, o.c || '#fff', false);
  },
  sign(o) { const s = S(o); shadow(o, 30);
    rr(o.x - 6 * s, o.y - 78 * s, 12 * s, 78 * s, 4, '#8a5a33');
    rr(o.x - 52 * s, o.y - 122 * s, 104 * s, 48 * s, 10, o.c || '#8a5a33');
    rr(o.x - 45 * s, o.y - 115 * s, 90 * s, 34 * s, 7, '#fff7e6', false);
    g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle';
    const label = o.label || 'HI!';
    g.font = `900 ${Math.min(21, 150 / Math.max(4, label.length)) * s}px system-ui,sans-serif`;
    g.fillText(label, o.x, o.y - 97 * s);
  },
  lamp(o) { const s = S(o); shadow(o, 22);
    rr(o.x - 5 * s, o.y - 104 * s, 10 * s, 104 * s, 4, '#37474f');
    circ(o.x, o.y - 118 * s, 24 * s, 'rgba(255,210,63,.35)', false);
    circ(o.x, o.y - 118 * s, 15 * s, '#ffd23f');
    tri(o.x - 20 * s, o.y - 128 * s, o.x + 20 * s, o.y - 128 * s, o.x, o.y - 148 * s, '#37474f');
  },
  barrel(o) { const s = S(o); shadow(o, 30);
    rr(o.x - 26 * s, o.y - 58 * s, 52 * s, 58 * s, 12, o.c || '#8a5a33');
    line(o.x - 26 * s, o.y - 42 * s, o.x + 26 * s, o.y - 42 * s, INK, 4 * s);
    line(o.x - 26 * s, o.y - 16 * s, o.x + 26 * s, o.y - 16 * s, INK, 4 * s);
    ell(o.x, o.y - 58 * s, 26 * s, 8 * s, '#c98d54');
  },
  crate(o) { const s = S(o); shadow(o, 34);
    rr(o.x - 32 * s, o.y - 52 * s, 64 * s, 52 * s, 5, o.c || '#b5651d');
    line(o.x - 32 * s, o.y - 52 * s, o.x + 32 * s, o.y, 'rgba(38,50,74,.5)', 4 * s);
    line(o.x + 32 * s, o.y - 52 * s, o.x - 32 * s, o.y, 'rgba(38,50,74,.5)', 4 * s);
    rr(o.x - 32 * s, o.y - 52 * s, 64 * s, 14 * s, 5, 'rgba(255,255,255,.25)', false);
  },
  gift(o) { const s = S(o); shadow(o, 30);
    rr(o.x - 28 * s, o.y - 46 * s, 56 * s, 46 * s, 5, o.c || '#ef6f9c');
    rr(o.x - 32 * s, o.y - 58 * s, 64 * s, 16 * s, 5, o.c2 || '#ffb703');
    rr(o.x - 7 * s, o.y - 58 * s, 14 * s, 58 * s, 3, o.c2 || '#ffb703', false);
    circ(o.x - 12 * s, o.y - 66 * s, 9 * s, o.c2 || '#ffb703');
    circ(o.x + 12 * s, o.y - 66 * s, 9 * s, o.c2 || '#ffb703');
  },
  flag(o) { const s = S(o); shadow(o, 20);
    rr(o.x - 4 * s, o.y - 128 * s, 8 * s, 128 * s, 3, '#eceff1');
    g.beginPath(); g.moveTo(o.x + 4 * s, o.y - 128 * s);
    g.quadraticCurveTo(o.x + 34 * s, o.y - 120 * s, o.x + 58 * s, o.y - 128 * s);
    g.lineTo(o.x + 58 * s, o.y - 92 * s);
    g.quadraticCurveTo(o.x + 32 * s, o.y - 84 * s, o.x + 4 * s, o.y - 92 * s);
    g.closePath(); g.fillStyle = o.c || '#e63946'; g.fill();
    g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    circ(o.x + 30 * s, o.y - 109 * s, 9 * s, '#fff', false);
  },
  bunting(o) { const s = S(o);
    const cols = ['#e63946', '#ffb703', '#12a594', '#ef6f9c', '#1d6fb8', '#43aa4e'];
    g.beginPath(); g.moveTo(o.x - 190 * s, o.y - 30 * s);
    g.quadraticCurveTo(o.x, o.y + 26 * s, o.x + 190 * s, o.y - 30 * s);
    g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const px = o.x + (t - 0.5) * 380 * s;
      const py = o.y - 30 * s + Math.sin(t * Math.PI) * 40 * s;
      tri(px - 15 * s, py, px + 15 * s, py, px, py + 34 * s, cols[i % cols.length]);
    }
  },
  lantern(o) { const s = S(o);
    line(o.x, o.y - 62 * s, o.x, o.y - 40 * s, INK, 3);
    ell(o.x, o.y, 30 * s, 38 * s, o.c || '#e63946');
    ell(o.x, o.y, 17 * s, 38 * s, 'rgba(255,255,255,.28)', false);
    rr(o.x - 14 * s, o.y - 44 * s, 28 * s, 10 * s, 3, '#ffb703');
    rr(o.x - 14 * s, o.y + 34 * s, 28 * s, 10 * s, 3, '#ffb703');
    line(o.x, o.y + 44 * s, o.x, o.y + 64 * s, '#ffb703', 5 * s);
    face(o.x, o.y - 4 * s, s * 0.7, o.face);
  },
};

// --- vehicles & big props -------------------------------------------------
Object.assign(PAINTERS, {
  cablecar(o) { const s = S(o);
    line(o.x - 150 * s, o.y - 78 * s, o.x + 150 * s, o.y - 40 * s, INK, 3.5);
    line(o.x, o.y - 58 * s, o.x, o.y - 30 * s, INK, 6 * s);
    rr(o.x - 44 * s, o.y - 32 * s, 88 * s, 68 * s, 14, o.c || '#e63946');
    rr(o.x - 36 * s, o.y - 24 * s, 72 * s, 34 * s, 8, '#b3e5fc');
    line(o.x, o.y - 24 * s, o.x, o.y + 10 * s, INK, 3);
    face(o.x - 18 * s, o.y - 8 * s, s * 0.62, o.face);
    circ(o.x + 20 * s, o.y - 6 * s, 11 * s, '#f2c79b');
    rr(o.x - 44 * s, o.y + 22 * s, 88 * s, 14 * s, 6, '#fff7e6', false);
  },
  tractor(o) { const s = S(o); shadow(o, 72);
    rr(o.x - 62 * s, o.y - 66 * s, 78 * s, 40 * s, 10, o.c || '#43aa4e');
    rr(o.x + 8 * s, o.y - 112 * s, 52 * s, 86 * s, 10, o.c || '#43aa4e');
    rr(o.x + 16 * s, o.y - 104 * s, 36 * s, 40 * s, 7, '#b3e5fc');
    face(o.x + 34 * s, o.y - 86 * s, s * 0.66, o.face);
    rr(o.x - 58 * s, o.y - 96 * s, 12 * s, 34 * s, 5, '#37474f');
    circ(o.x - 52 * s, o.y - 104 * s, 9 * s, 'rgba(255,255,255,.75)');
    circ(o.x + 38 * s, o.y - 30 * s, 34 * s, '#26324a');
    circ(o.x + 38 * s, o.y - 30 * s, 17 * s, '#ffd23f');
    circ(o.x - 46 * s, o.y - 20 * s, 23 * s, '#26324a');
    circ(o.x - 46 * s, o.y - 20 * s, 11 * s, '#ffd23f');
    circ(o.x - 64 * s, o.y - 52 * s, 8 * s, '#fff9c4');
  },
  rocket(o) { const s = S(o); shadow(o, 52);
    tri(o.x - 34 * s, o.y - 30 * s, o.x - 66 * s, o.y + 2 * s, o.x - 30 * s, o.y + 2 * s, o.c || '#e63946');
    tri(o.x + 34 * s, o.y - 30 * s, o.x + 66 * s, o.y + 2 * s, o.x + 30 * s, o.y + 2 * s, o.c || '#e63946');
    g.beginPath();
    g.moveTo(o.x - 36 * s, o.y);
    g.quadraticCurveTo(o.x - 38 * s, o.y - 110 * s, o.x, o.y - 168 * s);
    g.quadraticCurveTo(o.x + 38 * s, o.y - 110 * s, o.x + 36 * s, o.y);
    g.closePath(); g.fillStyle = '#ffffff'; g.fill();
    g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    g.beginPath();
    g.moveTo(o.x - 24 * s, o.y - 122 * s);
    g.quadraticCurveTo(o.x, o.y - 168 * s, o.x + 24 * s, o.y - 122 * s);
    g.quadraticCurveTo(o.x, o.y - 108 * s, o.x - 24 * s, o.y - 122 * s);
    g.closePath(); g.fillStyle = o.c || '#e63946'; g.fill(); g.stroke();
    circ(o.x, o.y - 84 * s, 19 * s, '#b3e5fc');
    face(o.x, o.y - 86 * s, s * 0.62, o.face);
    rr(o.x - 36 * s, o.y - 34 * s, 72 * s, 18 * s, 6, o.c2 || '#1d6fb8', false);
    circ(o.x, o.y - 44 * s, 7 * s, '#ffd23f', false);
  },
  jeep(o) { const s = S(o); shadow(o, 70);
    rr(o.x - 66 * s, o.y - 52 * s, 132 * s, 36 * s, 12, o.c || '#43aa4e');
    rr(o.x - 40 * s, o.y - 92 * s, 72 * s, 46 * s, 10, o.c || '#43aa4e');
    rr(o.x - 32 * s, o.y - 86 * s, 56 * s, 32 * s, 7, '#b3e5fc');
    face(o.x - 12 * s, o.y - 72 * s, s * 0.6, o.face);
    circ(o.x + 14 * s, o.y - 70 * s, 10 * s, '#c68642');
    circ(o.x - 42 * s, o.y - 16 * s, 20 * s, '#26324a');
    circ(o.x - 42 * s, o.y - 16 * s, 10 * s, '#eceff1');
    circ(o.x + 44 * s, o.y - 16 * s, 20 * s, '#26324a');
    circ(o.x + 44 * s, o.y - 16 * s, 10 * s, '#eceff1');
    circ(o.x + 62 * s, o.y - 40 * s, 7 * s, '#fff9c4');
  },
  stall(o) { const s = S(o); shadow(o, 92);
    rr(o.x - 84 * s, o.y - 78 * s, 168 * s, 78 * s, 8, '#a9743f');
    rr(o.x - 84 * s, o.y - 78 * s, 168 * s, 20 * s, 8, '#8a5a33', false);
    for (let i = 0; i < 6; i++)
      tri(o.x - 96 * s + i * 32 * s, o.y - 128 * s, o.x - 64 * s + i * 32 * s, o.y - 128 * s,
          o.x - 80 * s + i * 32 * s, o.y - 96 * s, i % 2 ? '#fff7e6' : (o.c || '#e63946'));
    rr(o.x - 96 * s, o.y - 138 * s, 192 * s, 14 * s, 6, o.c || '#e63946');
    // bowls on the counter
    for (let i = -1; i <= 1; i++) {
      const bx = o.x + i * 52 * s;
      g.beginPath(); g.arc(bx, o.y - 84 * s, 20 * s, 0, Math.PI); g.closePath();
      g.fillStyle = '#1d6fb8'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
      ell(bx, o.y - 84 * s, 20 * s, 6 * s, '#ffe0b2');
      line(bx + 8 * s, o.y - 88 * s, bx + 22 * s, o.y - 108 * s, '#8a5a33', 3.5 * s);
    }
    face(o.x, o.y - 112 * s, s * 0.8, o.face);
    if (o.label) {
      rr(o.x - 52 * s, o.y - 52 * s, 104 * s, 30 * s, 8, '#fff7e6');
      g.fillStyle = '#c62828'; g.font = `900 ${19 * s}px system-ui,sans-serif`;
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(o.label, o.x, o.y - 36 * s);
    }
    circ(o.x - 66 * s, o.y - 30 * s, 10 * s, '#ffb703', false);
    circ(o.x + 66 * s, o.y - 30 * s, 10 * s, '#ffb703', false);
  },
  bowl(o) { const s = S(o); shadow(o, 44);
    g.beginPath(); g.arc(o.x, o.y - 34 * s, 46 * s, 0, Math.PI); g.closePath();
    g.fillStyle = '#e63946'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    ell(o.x, o.y - 34 * s, 46 * s, 13 * s, '#ffe0b2');
    ell(o.x - 14 * s, o.y - 38 * s, 16 * s, 8 * s, '#ffcc80', false);
    circ(o.x + 16 * s, o.y - 40 * s, 10 * s, '#fff7e6');
    circ(o.x + 16 * s, o.y - 40 * s, 5 * s, '#ffb703', false);
    line(o.x + 18 * s, o.y - 44 * s, o.x + 52 * s, o.y - 84 * s, '#8a5a33', 5 * s);
    line(o.x + 28 * s, o.y - 40 * s, o.x + 62 * s, o.y - 76 * s, '#8a5a33', 5 * s);
    face(o.x, o.y - 16 * s, s * 0.66, o.face);
  },
  telescope(o) { const s = S(o); shadow(o, 40);
    line(o.x, o.y - 58 * s, o.x - 30 * s, o.y, '#37474f', 7 * s);
    line(o.x, o.y - 58 * s, o.x + 30 * s, o.y, '#37474f', 7 * s);
    line(o.x, o.y - 58 * s, o.x, o.y, '#37474f', 7 * s);
    g.save(); g.translate(o.x, o.y - 72 * s); g.rotate(-0.6);
    rr(-52 * s, -15 * s, 104 * s, 30 * s, 14, o.c || '#7b5ea7');
    rr(34 * s, -18 * s, 22 * s, 36 * s, 8, '#ffd23f');
    rr(-62 * s, -10 * s, 16 * s, 20 * s, 6, '#37474f');
    g.restore();
  },
  pumpkin(o) { const s = S(o); shadow(o, 34);
    ell(o.x, o.y - 28 * s, 36 * s, 30 * s, o.c || '#fb8500');
    ell(o.x, o.y - 28 * s, 20 * s, 30 * s, 'rgba(255,255,255,.18)', false);
    ell(o.x, o.y - 28 * s, 36 * s, 30 * s, null);
    rr(o.x - 6 * s, o.y - 68 * s, 12 * s, 18 * s, 5, '#43aa4e');
    face(o.x, o.y - 32 * s, s * 0.8, o.face);
  },
  snowman(o) { const s = S(o); shadow(o, 44);
    circ(o.x, o.y - 34 * s, 40 * s, '#ffffff');
    circ(o.x, o.y - 96 * s, 29 * s, '#ffffff');
    circ(o.x, o.y - 140 * s, 21 * s, '#ffffff');
    line(o.x - 34 * s, o.y - 104 * s, o.x - 68 * s, o.y - 132 * s, '#8a5a33', 6 * s);
    line(o.x + 34 * s, o.y - 104 * s, o.x + 68 * s, o.y - 88 * s, '#8a5a33', 6 * s);
    tri(o.x, o.y - 140 * s, o.x + 30 * s, o.y - 134 * s, o.x, o.y - 128 * s, '#fb8500');
    circ(o.x - 8 * s, o.y - 148 * s, 3.4 * s, INK, false);
    if (o.face === 1) circ(o.x, o.y - 126 * s, 5 * s, INK, false);
    else { g.beginPath(); g.arc(o.x, o.y - 132 * s, 8 * s, 0.2 * Math.PI, 0.8 * Math.PI);
      g.lineWidth = 3 * s; g.strokeStyle = INK; g.stroke(); }
    rr(o.x - 22 * s, o.y - 122 * s, 44 * s, 13 * s, 6, o.c || '#e63946');
    rr(o.x + 10 * s, o.y - 112 * s, 13 * s, 30 * s, 5, o.c || '#e63946');
    circ(o.x, o.y - 96 * s, 5 * s, INK, false);
    circ(o.x, o.y - 76 * s, 5 * s, INK, false);
    rr(o.x - 20 * s, o.y - 168 * s, 40 * s, 10 * s, 4, '#26324a');
    rr(o.x - 14 * s, o.y - 192 * s, 28 * s, 26 * s, 4, '#26324a');
  },
  scarecrow(o) { const s = S(o); shadow(o, 40);
    rr(o.x - 5 * s, o.y - 150 * s, 10 * s, 150 * s, 4, '#8a5a33');
    line(o.x - 62 * s, o.y - 116 * s, o.x + 62 * s, o.y - 116 * s, '#8a5a33', 8 * s);
    rr(o.x - 34 * s, o.y - 132 * s, 68 * s, 76 * s, 10, o.c || '#1d6fb8');
    rr(o.x - 34 * s, o.y - 84 * s, 68 * s, 14 * s, 5, '#ffb703', false);
    for (let i = -2; i <= 2; i++) line(o.x + i * 12 * s, o.y - 58 * s, o.x + i * 15 * s, o.y - 34 * s, '#ffd23f', 5 * s);
    circ(o.x, o.y - 152 * s, 26 * s, '#ffedb8');
    face(o.x, o.y - 156 * s, s * 0.85, o.face);
    ell(o.x, o.y - 174 * s, 40 * s, 10 * s, '#ffd23f');
    rr(o.x - 22 * s, o.y - 196 * s, 44 * s, 24 * s, 8, '#ffb703');
    circ(o.x + 62 * s, o.y - 128 * s, 13 * s, '#26324a');
    tri(o.x + 73 * s, o.y - 128 * s, o.x + 88 * s, o.y - 123 * s, o.x + 73 * s, o.y - 118 * s, '#ffb703');
  },
});

// --- animals ---------------------------------------------------------------
Object.assign(PAINTERS, {
  crab(o) { const s = S(o); shadow(o, 42);
    for (const d of [-1, 1]) {
      line(o.x + d * 26 * s, o.y - 14 * s, o.x + d * 48 * s, o.y - 2 * s, '#c62828', 7 * s);
      line(o.x + d * 28 * s, o.y - 26 * s, o.x + d * 52 * s, o.y - 30 * s, '#c62828', 7 * s);
      circ(o.x + d * 52 * s, o.y - 52 * s, 17 * s, '#e63946');
      tri(o.x + d * 52 * s, o.y - 66 * s, o.x + d * 74 * s, o.y - 80 * s, o.x + d * 62 * s, o.y - 50 * s, '#e63946');
    }
    ell(o.x, o.y - 30 * s, 40 * s, 28 * s, '#e63946');
    ell(o.x, o.y - 38 * s, 28 * s, 18 * s, '#ef6f6f', false);
    line(o.x - 13 * s, o.y - 52 * s, o.x - 15 * s, o.y - 74 * s, '#c62828', 5 * s);
    line(o.x + 13 * s, o.y - 52 * s, o.x + 15 * s, o.y - 74 * s, '#c62828', 5 * s);
    circ(o.x - 15 * s, o.y - 78 * s, 9 * s, '#ffffff');
    circ(o.x + 15 * s, o.y - 78 * s, 9 * s, '#ffffff');
    circ(o.x - 15 * s, o.y - 78 * s, 4 * s, INK, false);
    circ(o.x + 15 * s, o.y - 78 * s, 4 * s, INK, false);
    if (o.face === 1) circ(o.x, o.y - 24 * s, 6 * s, '#7a2e2e', false);
    else { g.beginPath(); g.arc(o.x, o.y - 30 * s, 11 * s, 0.15 * Math.PI, 0.85 * Math.PI);
      g.lineWidth = 3.5 * s; g.strokeStyle = INK; g.stroke(); }
  },
  penguin(o) { const s = S(o); shadow(o, 34);
    ell(o.x - 30 * s, o.y - 46 * s, 12 * s, 30 * s, '#26324a');
    ell(o.x + 30 * s, o.y - 46 * s, 12 * s, 30 * s, '#26324a');
    ell(o.x, o.y - 52 * s, 34 * s, 52 * s, '#26324a');
    ell(o.x, o.y - 42 * s, 23 * s, 38 * s, '#ffffff', false);
    face(o.x, o.y - 88 * s, s * 0.8, o.face);
    tri(o.x - 8 * s, o.y - 76 * s, o.x + 8 * s, o.y - 76 * s, o.x, o.y - 64 * s, '#fb8500');
    ell(o.x - 15 * s, o.y - 3 * s, 14 * s, 6 * s, '#fb8500');
    ell(o.x + 15 * s, o.y - 3 * s, 14 * s, 6 * s, '#fb8500');
    rr(o.x - 24 * s, o.y - 72 * s, 48 * s, 12 * s, 6, '#e63946');
  },
  pig(o) { const s = S(o), f = o.flip; shadow(o, 46);
    ell(o.x, o.y - 40 * s, 48 * s, 34 * s, '#f4a7bb');
    circ(o.x + 42 * f * s, o.y - 52 * s, 26 * s, '#f4a7bb');
    ell(o.x + 58 * f * s, o.y - 48 * s, 13 * s, 11 * s, '#ef6f9c');
    circ(o.x + 54 * f * s, o.y - 48 * s, 3 * s, INK, false);
    circ(o.x + 62 * f * s, o.y - 48 * s, 3 * s, INK, false);
    circ(o.x + 38 * f * s, o.y - 62 * s, 4 * s, INK, false);
    tri(o.x + 26 * f * s, o.y - 74 * s, o.x + 40 * f * s, o.y - 88 * s, o.x + 44 * f * s, o.y - 68 * s, '#ef6f9c');
    for (const dx of [-30, -8, 22]) rr(o.x + dx * s - 7 * s, o.y - 20 * s, 14 * s, 20 * s, 5, '#ef6f9c');
    g.beginPath(); g.arc(o.x - 52 * f * s, o.y - 56 * s, 10 * s, 0, Math.PI * 1.6);
    g.lineWidth = 4 * s; g.strokeStyle = '#ef6f9c'; g.stroke();
    if (o.face === 1) circ(o.x + 44 * f * s, o.y - 34 * s, 6 * s, '#7a2e2e', false);
  },
  cow(o) { const s = S(o), f = o.flip; shadow(o, 56);
    ell(o.x, o.y - 52 * s, 58 * s, 40 * s, '#ffffff');
    ell(o.x - 24 * s, o.y - 66 * s, 20 * s, 15 * s, '#26324a', false);
    ell(o.x + 18 * s, o.y - 38 * s, 16 * s, 12 * s, '#26324a', false);
    circ(o.x + 58 * f * s, o.y - 72 * s, 27 * s, '#ffffff');
    ell(o.x + 72 * f * s, o.y - 58 * s, 17 * s, 13 * s, '#f4a7bb');
    circ(o.x + 66 * f * s, o.y - 58 * s, 3.4 * s, INK, false);
    circ(o.x + 78 * f * s, o.y - 58 * s, 3.4 * s, INK, false);
    circ(o.x + 52 * f * s, o.y - 82 * s, 4.4 * s, INK, false);
    tri(o.x + 40 * f * s, o.y - 94 * s, o.x + 30 * f * s, o.y - 112 * s, o.x + 52 * f * s, o.y - 100 * s, '#ffedb8');
    ell(o.x + 34 * f * s, o.y - 88 * s, 13 * s, 8 * s, '#f4a7bb');
    for (const dx of [-40, -14, 26, 46]) rr(o.x + dx * s - 8 * s, o.y - 26 * s, 16 * s, 26 * s, 6, '#ffffff');
    ell(o.x - 6 * s, o.y - 16 * s, 18 * s, 12 * s, '#f4a7bb');
    line(o.x - 58 * f * s, o.y - 78 * s, o.x - 66 * f * s, o.y - 30 * s, INK, 5 * s);
    circ(o.x - 66 * f * s, o.y - 24 * s, 8 * s, '#26324a');
    if (o.face === 1) circ(o.x + 60 * f * s, o.y - 44 * s, 6 * s, '#7a2e2e', false);
  },
  giraffe(o) { const s = S(o), f = o.flip; shadow(o, 52);
    for (const dx of [-34, -12, 24, 44]) rr(o.x + dx * s - 8 * s, o.y - 74 * s, 16 * s, 74 * s, 7, '#f2c14e');
    ell(o.x, o.y - 96 * s, 58 * s, 38 * s, '#f7cf6b');
    for (const [dx, dy, r] of [[-30, -106, 13], [4, -84, 15], [30, -110, 11], [-6, -118, 10]])
      circ(o.x + dx * s, o.y + dy * s, r * s, '#c97b2d', false);
    g.save(); g.translate(o.x + 44 * f * s, o.y - 112 * s); g.rotate(0.5 * f);
    rr(-15 * s, -104 * s, 30 * s, 110 * s, 14, '#f7cf6b');
    circ(0, -62 * s, 11 * s, '#c97b2d', false); circ(2 * s, -28 * s, 12 * s, '#c97b2d', false);
    g.restore();
    const hx = o.x + 96 * f * s, hy = o.y - 196 * s;
    ell(hx, hy, 30 * s, 22 * s, '#f7cf6b');
    ell(hx + 20 * f * s, hy + 8 * s, 16 * s, 12 * s, '#ffedb8');
    circ(hx + 24 * f * s, hy + 6 * s, 3.4 * s, INK, false);
    circ(hx - 6 * f * s, hy - 6 * s, 4.6 * s, INK, false);
    line(hx - 14 * s, hy - 18 * s, hx - 18 * s, hy - 40 * s, '#c97b2d', 7 * s);
    line(hx + 6 * s, hy - 20 * s, hx + 4 * s, hy - 42 * s, '#c97b2d', 7 * s);
    circ(hx - 18 * s, hy - 42 * s, 8 * s, '#8a5a33');
    circ(hx + 4 * s, hy - 44 * s, 8 * s, '#8a5a33');
    ell(hx - 26 * f * s, hy - 12 * s, 13 * s, 8 * s, '#f7cf6b');
    if (o.face === 1) circ(hx + 14 * f * s, hy + 16 * s, 6 * s, '#7a2e2e', false);
    line(o.x - 56 * f * s, o.y - 118 * s, o.x - 64 * f * s, o.y - 60 * s, '#c97b2d', 6 * s);
    circ(o.x - 64 * f * s, o.y - 54 * s, 9 * s, '#8a5a33');
  },
  elephant(o) { const s = S(o), f = o.flip; shadow(o, 66);
    for (const dx of [-42, -12, 30]) rr(o.x + dx * s - 12 * s, o.y - 52 * s, 24 * s, 52 * s, 9, '#90a4ae');
    ell(o.x, o.y - 88 * s, 66 * s, 48 * s, '#b0bec5');
    circ(o.x + 58 * f * s, o.y - 104 * s, 38 * s, '#b0bec5');
    ell(o.x + 40 * f * s, o.y - 104 * s, 24 * s, 32 * s, '#90a4ae');
    ell(o.x + 40 * f * s, o.y - 104 * s, 15 * s, 22 * s, '#f4a7bb', false);
    g.beginPath(); g.moveTo(o.x + 88 * f * s, o.y - 96 * s);
    g.quadraticCurveTo(o.x + 112 * f * s, o.y - 70 * s, o.x + 104 * f * s, o.y - 30 * s);
    g.lineWidth = 17 * s; g.strokeStyle = '#b0bec5'; g.lineCap = 'round'; g.stroke();
    circ(o.x + 66 * f * s, o.y - 116 * s, 5 * s, INK, false);
    if (o.face === 1) circ(o.x + 82 * f * s, o.y - 84 * s, 7 * s, '#7a2e2e', false);
    else { g.beginPath(); g.arc(o.x + 76 * f * s, o.y - 90 * s, 10 * s, 0.1 * Math.PI, 0.7 * Math.PI);
      g.lineWidth = 3.5 * s; g.strokeStyle = INK; g.stroke(); }
    tri(o.x + 78 * f * s, o.y - 78 * s, o.x + 104 * f * s, o.y - 66 * s, o.x + 80 * f * s, o.y - 62 * s, '#ffffff');
    line(o.x - 66 * f * s, o.y - 112 * s, o.x - 74 * f * s, o.y - 58 * s, '#90a4ae', 6 * s);
    circ(o.x - 30 * s, o.y - 128 * s, 12 * s, '#ef6f9c', false);
  },
  lion(o) { const s = S(o), f = o.flip; shadow(o, 52);
    ell(o.x - 6 * s, o.y - 42 * s, 52 * s, 32 * s, '#f2c14e');
    for (const dx of [-38, 26]) rr(o.x + dx * s - 9 * s, o.y - 26 * s, 18 * s, 26 * s, 7, '#f2c14e');
    circ(o.x + 44 * f * s, o.y - 72 * s, 40 * s, '#c97b2d');
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * Math.PI * 2;
      circ(o.x + 44 * f * s + Math.cos(a) * 38 * s, o.y - 72 * s + Math.sin(a) * 38 * s, 14 * s, '#b5651d', false);
    }
    circ(o.x + 44 * f * s, o.y - 72 * s, 30 * s, '#ffedb8');
    face(o.x + 44 * f * s, o.y - 78 * s, s * 0.9, o.face);
    tri(o.x + 38 * f * s, o.y - 66 * s, o.x + 50 * f * s, o.y - 66 * s, o.x + 44 * f * s, o.y - 58 * s, '#c62828');
    line(o.x - 56 * f * s, o.y - 56 * s, o.x - 76 * f * s, o.y - 86 * s, '#f2c14e', 7 * s);
    circ(o.x - 78 * f * s, o.y - 90 * s, 11 * s, '#c97b2d');
  },
  cat(o) { const s = S(o), f = o.flip; shadow(o, 34);
    ell(o.x, o.y - 30 * s, 34 * s, 26 * s, o.c || '#fb8500');
    circ(o.x + 30 * f * s, o.y - 54 * s, 24 * s, o.c || '#fb8500');
    tri(o.x + 14 * f * s, o.y - 70 * s, o.x + 16 * f * s, o.y - 92 * s, o.x + 30 * f * s, o.y - 74 * s, o.c || '#fb8500');
    tri(o.x + 34 * f * s, o.y - 74 * s, o.x + 46 * f * s, o.y - 92 * s, o.x + 50 * f * s, o.y - 68 * s, o.c || '#fb8500');
    face(o.x + 30 * f * s, o.y - 58 * s, s * 0.72, o.face);
    tri(o.x + 26 * f * s, o.y - 48 * s, o.x + 34 * f * s, o.y - 48 * s, o.x + 30 * f * s, o.y - 42 * s, '#ef6f9c');
    for (const d of [-1, 1]) line(o.x + 30 * f * s + d * 10 * s, o.y - 46 * s,
      o.x + 30 * f * s + d * 30 * s, o.y - 50 * s, INK, 2.2 * s);
    g.beginPath(); g.moveTo(o.x - 32 * f * s, o.y - 36 * s);
    g.quadraticCurveTo(o.x - 58 * f * s, o.y - 60 * s, o.x - 50 * f * s, o.y - 92 * s);
    g.lineWidth = 10 * s; g.strokeStyle = o.c || '#fb8500'; g.lineCap = 'round'; g.stroke();
    for (const dx of [-18, 16]) rr(o.x + dx * s - 7 * s, o.y - 16 * s, 14 * s, 16 * s, 6, o.c || '#fb8500');
    line(o.x - 8 * s, o.y - 54 * s, o.x - 8 * s, o.y - 34 * s, 'rgba(38,50,74,.35)', 5 * s);
    line(o.x + 8 * s, o.y - 56 * s, o.x + 8 * s, o.y - 36 * s, 'rgba(38,50,74,.35)', 5 * s);
  },
  dog(o) { const s = S(o), f = o.flip; shadow(o, 42);
    ell(o.x, o.y - 38 * s, 44 * s, 30 * s, o.c || '#c68642');
    ell(o.x - 14 * s, o.y - 50 * s, 16 * s, 12 * s, 'rgba(38,50,74,.25)', false);
    circ(o.x + 42 * f * s, o.y - 62 * s, 25 * s, o.c || '#c68642');
    ell(o.x + 60 * f * s, o.y - 54 * s, 15 * s, 11 * s, '#ffedb8');
    circ(o.x + 70 * f * s, o.y - 58 * s, 6 * s, INK, false);
    circ(o.x + 46 * f * s, o.y - 70 * s, 4.4 * s, INK, false);
    ell(o.x + 30 * f * s, o.y - 74 * s, 11 * s, 20 * s, '#8d5524');
    if (o.face === 1) { ell(o.x + 58 * f * s, o.y - 40 * s, 8 * s, 12 * s, '#ef6f9c'); }
    for (const dx of [-30, -6, 24]) rr(o.x + dx * s - 8 * s, o.y - 24 * s, 16 * s, 24 * s, 7, o.c || '#c68642');
    line(o.x - 42 * f * s, o.y - 52 * s, o.x - 62 * f * s, o.y - 80 * s, o.c || '#c68642', 9 * s);
    rr(o.x + 26 * f * s, o.y - 52 * s, 26 * s, 10 * s, 5, '#e63946');
  },
  pigeon(o) { const s = S(o), f = o.flip || 1;
    ell(o.x, o.y, 34 * s, 26 * s, '#90a4ae');
    ell(o.x + 6 * f * s, o.y + 6 * s, 22 * s, 16 * s, '#eceff1', false);
    circ(o.x + 30 * f * s, o.y - 22 * s, 17 * s, '#78909c');
    circ(o.x + 36 * f * s, o.y - 26 * s, 4 * s, INK, false);
    tri(o.x + 44 * f * s, o.y - 24 * s, o.x + 62 * f * s, o.y - 19 * s, o.x + 44 * f * s, o.y - 14 * s, '#fb8500');
    ell(o.x - 4 * s, o.y - 6 * s, 24 * s, 15 * s, '#607d8b');
    tri(o.x - 30 * f * s, o.y - 8 * s, o.x - 58 * f * s, o.y - 22 * s, o.x - 52 * f * s, o.y + 8 * s, '#607d8b');
    // mail satchel + letter: Pip is on duty
    rr(o.x - 14 * s, o.y + 8 * s, 30 * s, 22 * s, 5, '#8a5a33');
    rr(o.x - 8 * s, o.y + 2 * s, 20 * s, 13 * s, 2, '#ffffff');
    line(o.x - 8 * s, o.y + 2 * s, o.x + 2 * s, o.y + 10 * s, INK, 2);
    line(o.x + 12 * s, o.y + 2 * s, o.x + 2 * s, o.y + 10 * s, INK, 2);
    if (o.face === 1) circ(o.x + 40 * f * s, o.y - 12 * s, 5 * s, '#7a2e2e', false);
  },
});

// --- reef & oasis creatures/props (overhaul destinations) ------------------
Object.assign(PAINTERS, {
  turtle(o) { const s = S(o), f = o.flip || 1;
    ell(o.x - 34 * f * s, o.y + 26 * s, 24 * s, 12 * s, '#2e9e6b');
    ell(o.x + 30 * f * s, o.y + 28 * s, 24 * s, 12 * s, '#2e9e6b');
    ell(o.x, o.y, 62 * s, 44 * s, o.c || '#43aa4e');
    ell(o.x, o.y - 6 * s, 46 * s, 32 * s, o.c2 || '#ffb703');
    circ(o.x - 18 * s, o.y - 14 * s, 11 * s, 'rgba(255,255,255,.4)', false);
    circ(o.x + 16 * s, o.y + 2 * s, 9 * s, 'rgba(38,50,74,.18)', false);
    circ(o.x + 66 * f * s, o.y - 14 * s, 20 * s, '#66bb6a');
    face(o.x + 66 * f * s, o.y - 18 * s, s * 0.72, o.face);
  },
  fish(o) { const s = S(o), f = o.flip || 1;
    tri(o.x - 34 * f * s, o.y, o.x - 62 * f * s, o.y - 26 * s, o.x - 62 * f * s, o.y + 26 * s, o.c2 || '#ffffff');
    ell(o.x, o.y, 42 * s, 27 * s, o.c || '#fb8500');
    g.beginPath(); g.arc(o.x + 8 * f * s, o.y, 24 * s, -1.1, 1.1);
    g.lineWidth = 5 * s; g.strokeStyle = o.c2 || '#ffffff'; g.stroke();
    tri(o.x - 6 * s, o.y - 24 * s, o.x + 14 * s, o.y - 24 * s, o.x + 4 * s, o.y - 42 * s, o.c2 || '#ffffff');
    circ(o.x + 24 * f * s, o.y - 6 * s, 5 * s, INK, false);
    circ(o.x + 26 * f * s, o.y - 8 * s, 1.8 * s, '#ffffff', false);
    g.beginPath(); g.arc(o.x + 30 * f * s, o.y + 8 * s, 7 * s, 0.2, Math.PI - 0.6);
    g.lineWidth = 3 * s; g.strokeStyle = INK; g.stroke();
  },
  coral(o) { const s = S(o), c = o.c || '#ff7b6b'; shadow(o, 36);
    const branch = (x, y, h, lean) => {
      line(x, y, x + lean * s, y - h * s, c, 15 * s);
      circ(x + lean * s, y - h * s, 10 * s, c);
      line(x + lean * 0.5 * s, y - h * 0.55 * s, x + (lean + 22) * s, y - h * 0.8 * s, c, 10 * s);
      circ(x + (lean + 22) * s, y - h * 0.8 * s, 7 * s, c);
    };
    branch(o.x, o.y, 74, -6); branch(o.x - 30 * s, o.y, 52, -20); branch(o.x + 30 * s, o.y, 58, 18);
    circ(o.x - 12 * s, o.y - 34 * s, 5 * s, '#ffffff', false);
    circ(o.x + 16 * s, o.y - 52 * s, 5 * s, '#ffffff', false);
  },
  octopus(o) { const s = S(o), c = o.c || '#ef6f9c'; shadow(o, 44);
    for (let i = 0; i < 5; i++) {
      const tx = o.x + (i - 2) * 24 * s;
      g.beginPath(); g.moveTo(tx, o.y - 26 * s);
      g.quadraticCurveTo(tx + (i % 2 ? 16 : -16) * s, o.y - 4 * s, tx + (i - 2) * 6 * s, o.y + 4 * s);
      g.lineWidth = 15 * s; g.strokeStyle = c; g.lineCap = 'round'; g.stroke();
    }
    ell(o.x, o.y - 58 * s, 46 * s, 52 * s, c);
    circ(o.x - 18 * s, o.y - 92 * s, 9 * s, 'rgba(255,255,255,.45)', false);
    circ(o.x + 20 * s, o.y - 76 * s, 7 * s, 'rgba(255,255,255,.35)', false);
    face(o.x, o.y - 62 * s, s * 1.05, o.face);
    circ(o.x, o.y - 112 * s, 10 * s, '#ffb703');
  },
  chest(o) { const s = S(o); shadow(o, 46);
    rr(o.x - 46 * s, o.y - 44 * s, 92 * s, 46 * s, 8, o.c || '#8a5a33');
    g.beginPath(); g.arc(o.x, o.y - 44 * s, 46 * s, Math.PI, 0); g.closePath();
    g.fillStyle = o.c || '#8a5a33'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    rr(o.x - 8 * s, o.y - 88 * s, 16 * s, 88 * s, 4, o.c2 || '#ffb703');
    circ(o.x, o.y - 40 * s, 13 * s, '#ffd23f');
    txt2(o.x, o.y - 39 * s, '★', 16 * s, INK);
    circ(o.x - 30 * s, o.y - 92 * s, 9 * s, '#ffd23f');
    circ(o.x + 28 * s, o.y - 94 * s, 8 * s, '#ffd23f');
  },
  bubble(o) { const s = S(o);
    circ(o.x, o.y, 20 * s, 'rgba(255,255,255,.28)');
    circ(o.x - 7 * s, o.y - 8 * s, 6 * s, 'rgba(255,255,255,.85)', false);
  },
  seaweed(o) { const s = S(o), c = o.c || '#2e9e6b';
    for (let i = 0; i < 3; i++) {
      const bx = o.x + (i - 1) * 18 * s, h = (86 - i * 16) * s;
      g.beginPath(); g.moveTo(bx, o.y);
      g.quadraticCurveTo(bx + 20 * s, o.y - h * 0.5, bx - 8 * s, o.y - h);
      g.lineWidth = 12 * s; g.strokeStyle = i % 2 ? '#43aa4e' : c; g.lineCap = 'round'; g.stroke();
      circ(bx - 8 * s, o.y - h, 7 * s, i % 2 ? '#43aa4e' : c, false);
    }
  },
  pearl(o) { const s = S(o); shadow(o, 34);
    g.beginPath(); g.arc(o.x, o.y, 40 * s, Math.PI * 1.02, Math.PI * 1.98);
    g.lineTo(o.x, o.y); g.closePath();
    g.fillStyle = '#ef6f9c'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
    ell(o.x, o.y + 2 * s, 42 * s, 16 * s, '#e75480');
    circ(o.x, o.y - 16 * s, 17 * s, '#ffffff');
    circ(o.x - 6 * s, o.y - 22 * s, 6 * s, 'rgba(179,229,252,.9)', false);
    txt2(o.x + 30 * s, o.y - 40 * s, '✦', 20 * s, '#ffd23f');
  },
  camel(o) { const s = S(o), f = o.flip || 1, c = o.c || '#d9a05b'; shadow(o, 62);
    for (const lx of [-38, -14, 26, 48]) {
      line(o.x + lx * f * s, o.y - 58 * s, o.x + lx * f * s, o.y - 4 * s, c, 13 * s);
      ell(o.x + lx * f * s, o.y - 3 * s, 11 * s, 6 * s, '#8a5a33');
    }
    ell(o.x, o.y - 84 * s, 66 * s, 38 * s, c);
    ell(o.x - 16 * s, o.y - 124 * s, 26 * s, 24 * s, c);
    ell(o.x + 24 * s, o.y - 120 * s, 22 * s, 20 * s, c);
    rr(o.x - 34 * s, o.y - 140 * s, 62 * s, 26 * s, 10, '#e63946');
    rr(o.x - 34 * s, o.y - 140 * s, 62 * s, 10 * s, 5, '#ffb703', false);
    line(o.x + 56 * f * s, o.y - 100 * s, o.x + 84 * f * s, o.y - 150 * s, c, 20 * s);
    ell(o.x + 96 * f * s, o.y - 156 * s, 24 * s, 16 * s, c);
    circ(o.x + 88 * f * s, o.y - 162 * s, 4.5 * s, INK, false);
    g.beginPath(); g.arc(o.x + 104 * f * s, o.y - 146 * s, 8 * s, 0.2, Math.PI - 0.8);
    g.lineWidth = 3 * s; g.strokeStyle = INK; g.stroke();
    line(o.x - 64 * f * s, o.y - 96 * s, o.x - 78 * f * s, o.y - 48 * s, c, 9 * s);
    circ(o.x - 79 * f * s, o.y - 44 * s, 8 * s, '#8a5a33');
  },
  cactus(o) { const s = S(o), c = o.c || '#43aa4e'; shadow(o, 30);
    rr(o.x - 17 * s, o.y - 128 * s, 34 * s, 128 * s, 17, c);
    g.beginPath(); g.moveTo(o.x - 17 * s, o.y - 76 * s);
    g.quadraticCurveTo(o.x - 48 * s, o.y - 76 * s, o.x - 48 * s, o.y - 108 * s);
    g.lineWidth = 20 * s; g.strokeStyle = c; g.lineCap = 'round'; g.stroke();
    g.beginPath(); g.moveTo(o.x + 17 * s, o.y - 92 * s);
    g.quadraticCurveTo(o.x + 48 * s, o.y - 92 * s, o.x + 48 * s, o.y - 126 * s);
    g.lineWidth = 20 * s; g.strokeStyle = c; g.stroke();
    line(o.x, o.y - 118 * s, o.x, o.y - 14 * s, 'rgba(255,255,255,.4)', 5 * s);
    circ(o.x, o.y - 136 * s, 11 * s, '#ef6f9c');
    circ(o.x, o.y - 136 * s, 5 * s, '#ffd23f', false);
    face(o.x, o.y - 84 * s, s * 0.8, o.face);
  },
  pyramid(o) { const s = S(o); shadow(o, 110);
    tri(o.x - 120 * s, o.y, o.x, o.y - 190 * s, o.x + 120 * s, o.y, o.c || '#e8c97a');
    tri(o.x, o.y - 190 * s, o.x + 120 * s, o.y, o.x + 26 * s, o.y, o.c2 || '#c9a227');
    tri(o.x - 26 * s, o.y - 148 * s, o.x, o.y - 190 * s, o.x + 26 * s, o.y - 148 * s, '#fff3d6');
    for (let i = 1; i <= 3; i++)
      line(o.x - (120 - i * 28) * s, o.y - i * 42 * s, o.x + (120 - i * 28) * s, o.y - i * 42 * s,
        'rgba(138,90,51,.45)', 4 * s);
    tri(o.x - 20 * s, o.y, o.x, o.y - 52 * s, o.x + 20 * s, o.y, '#5d4037');
  },
});
function txt2(x, y, str, size, color) {
  g.fillStyle = color; g.font = `900 ${size}px system-ui,sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(str, x, y);
}

// --- people ------------------------------------------------------------------
// One friendly character rig, dressed per role. Feet at (x, y), ~168px tall at s=1.
function person(o) {
  const s = S(o), x = o.x, y = o.y;
  shadow(o, 40);
  const skin = o.skin || '#f2c79b', shirt = o.c || '#e63946', pants = o.c2 || '#1d6fb8';
  // legs + shoes
  rr(x - 24 * s, y - 58 * s, 19 * s, 52 * s, 8, pants);
  rr(x + 6 * s, y - 58 * s, 19 * s, 52 * s, 8, pants);
  ell(x - 15 * s, y - 4 * s, 16 * s, 8 * s, '#26324a');
  ell(x + 17 * s, y - 4 * s, 16 * s, 8 * s, '#26324a');
  // arms (one waving up, one down) — lively in every frame
  line(x - 30 * s, y - 108 * s, x - 54 * s, y - 148 * s, skin, 15 * s);
  circ(x - 56 * s, y - 152 * s, 10 * s, skin);
  line(x + 30 * s, y - 108 * s, x + 50 * s, y - 72 * s, skin, 15 * s);
  circ(x + 52 * s, y - 68 * s, 10 * s, skin);
  // torso
  rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, shirt);
  rr(x - 34 * s, y - 122 * s, 68 * s, 20 * s, 10, 'rgba(255,255,255,.35)', false);
  circ(x, y - 88 * s, 11 * s, '#ffffff', false);
  g.fillStyle = shirt; g.font = `900 ${15 * s}px system-ui,sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('✉', x, y - 87 * s);
  // head
  circ(x, y - 146 * s, 31 * s, skin);
  face(x, y - 150 * s, s * 1.05, o.face);
  // role dressing
  switch (o.v) {
    case 'lifeguard':
      g.beginPath(); g.arc(x, y - 152 * s, 32 * s, Math.PI, 0); g.closePath();
      g.fillStyle = '#e63946'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
      ell(x + 34 * s, y - 152 * s, 20 * s, 7 * s, '#e63946');
      circ(x, y - 112 * s, 8 * s, '#ffd23f');
      break;
    case 'kid':
      g.beginPath(); g.arc(x, y - 154 * s, 32 * s, Math.PI, 0); g.closePath();
      g.fillStyle = '#12a594'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
      ell(x - 36 * s, y - 154 * s, 19 * s, 7 * s, '#12a594');
      circ(x, y - 186 * s, 7 * s, '#ffb703');
      break;
    case 'grandma':
      circ(x, y - 182 * s, 16 * s, '#eceff1');
      g.beginPath(); g.arc(x, y - 156 * s, 33 * s, Math.PI * 1.05, Math.PI * 1.95);
      g.lineWidth = 13 * s; g.strokeStyle = '#eceff1'; g.stroke();
      circ(x - 13 * s, y - 150 * s, 11 * s, null);
      circ(x + 13 * s, y - 150 * s, 11 * s, null);
      line(x - 2 * s, y - 150 * s, x + 2 * s, y - 150 * s, INK, 3);
      break;
    case 'skier':
      g.beginPath(); g.arc(x, y - 152 * s, 33 * s, Math.PI, 0); g.closePath();
      g.fillStyle = '#1d6fb8'; g.fill(); g.lineWidth = 3; g.strokeStyle = INK; g.stroke();
      rr(x - 33 * s, y - 158 * s, 66 * s, 12 * s, 6, '#ffb703');
      circ(x, y - 188 * s, 9 * s, '#ffffff');
      rr(x - 26 * s, y - 158 * s, 52 * s, 17 * s, 8, 'rgba(38,50,74,.85)');
      rr(x - 20 * s, y - 154 * s, 18 * s, 7 * s, 3, '#b3e5fc', false);
      break;
    case 'farmer':
      ell(x, y - 168 * s, 46 * s, 11 * s, '#ffd23f');
      rr(x - 24 * s, y - 194 * s, 48 * s, 28 * s, 10, '#ffb703');
      rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, null);
      line(x - 20 * s, y - 122 * s, x - 20 * s, y - 84 * s, '#1d6fb8', 10 * s);
      line(x + 20 * s, y - 122 * s, x + 20 * s, y - 84 * s, '#1d6fb8', 10 * s);
      break;
    case 'astronaut':
      circ(x, y - 146 * s, 42 * s, 'rgba(179,229,252,.45)');
      circ(x - 16 * s, y - 164 * s, 10 * s, 'rgba(255,255,255,.8)', false);
      rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, '#ffffff');
      rr(x - 20 * s, y - 112 * s, 40 * s, 30 * s, 7, '#eceff1');
      circ(x - 9 * s, y - 102 * s, 6 * s, '#e63946', false);
      circ(x + 9 * s, y - 102 * s, 6 * s, '#43aa4e', false);
      circ(x, y - 90 * s, 6 * s, '#ffb703', false);
      break;
    case 'scientist':
      circ(x - 24 * s, y - 168 * s, 15 * s, '#5d4037', false);
      circ(x + 24 * s, y - 168 * s, 15 * s, '#5d4037', false);
      circ(x, y - 180 * s, 16 * s, '#5d4037', false);
      circ(x - 13 * s, y - 150 * s, 11 * s, null);
      circ(x + 13 * s, y - 150 * s, 11 * s, null);
      rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, '#ffffff');
      tri(x - 12 * s, y - 122 * s, x + 12 * s, y - 122 * s, x, y - 96 * s, shirt);
      break;
    case 'ranger':
      ell(x, y - 166 * s, 44 * s, 11 * s, '#a9743f');
      rr(x - 23 * s, y - 192 * s, 46 * s, 28 * s, 9, '#c98d54');
      rr(x - 23 * s, y - 172 * s, 46 * s, 10 * s, 4, '#43aa4e', false);
      circ(x + 52 * s, y - 92 * s, 13 * s, '#26324a');
      circ(x + 52 * s, y - 92 * s, 7 * s, '#b3e5fc', false);
      break;
    case 'diver':
      circ(x, y - 146 * s, 43 * s, 'rgba(179,229,252,.5)');
      circ(x - 17 * s, y - 166 * s, 10 * s, 'rgba(255,255,255,.85)', false);
      rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, '#12a594');
      rr(x - 34 * s, y - 86 * s, 68 * s, 14 * s, 6, '#ffb703', false);
      circ(x, y - 104 * s, 10 * s, '#ffd23f');
      break;
    case 'explorer':
      ell(x, y - 168 * s, 47 * s, 11 * s, '#e8c97a');
      rr(x - 24 * s, y - 196 * s, 48 * s, 30 * s, 10, '#d9a05b');
      rr(x - 24 * s, y - 176 * s, 48 * s, 10 * s, 4, '#e63946', false);
      rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, '#c98d54');
      line(x - 30 * s, y - 118 * s, x + 30 * s, y - 66 * s, '#8a5a33', 9 * s);
      break;
    case 'chef':
      rr(x - 26 * s, y - 168 * s, 52 * s, 18 * s, 7, '#ffffff');
      circ(x - 18 * s, y - 176 * s, 17 * s, '#ffffff');
      circ(x + 18 * s, y - 176 * s, 17 * s, '#ffffff');
      circ(x, y - 188 * s, 19 * s, '#ffffff');
      rr(x - 34 * s, y - 122 * s, 68 * s, 72 * s, 18, '#ffffff');
      tri(x - 14 * s, y - 124 * s, x + 14 * s, y - 124 * s, x, y - 100 * s, '#e63946');
      circ(x - 10 * s, y - 92 * s, 4.5 * s, INK, false);
      circ(x + 10 * s, y - 92 * s, 4.5 * s, INK, false);
      break;
    default:
      g.beginPath(); g.arc(x, y - 156 * s, 32 * s, Math.PI * 1.08, Math.PI * 1.92);
      g.lineWidth = 14 * s; g.strokeStyle = '#5d4037'; g.stroke();
  }
}
PAINTERS.person = person;

export function paintObject(ctx, o) {
  g = ctx;
  const fn = PAINTERS[o.k];
  if (fn) fn(o);
}
export const FACE_KINDS = new Set(['person', 'crab', 'penguin', 'pig', 'cow', 'giraffe',
  'elephant', 'lion', 'cat', 'dog', 'pigeon', 'snowman', 'scarecrow', 'sun', 'planet',
  'lantern', 'starfish', 'pumpkin', 'stall', 'bowl', 'rocket', 'tractor', 'jeep', 'cablecar',
  'turtle', 'octopus', 'cactus']);
