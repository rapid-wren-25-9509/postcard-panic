// POSTCARD PANIC! — misprint generation. Picks spaced, eligible objects and
// mutates them on the copy postcard; each misprint knows its hit circle + story.
// Ten types: colour, vanish, appear, move, swap, flip, face, sign, bigger,
// smaller — the press has ten ways to get a postcard wrong.
import { DIFF_TYPES, storyFor, pick } from './config.js';
import { RADII } from './scenes.js';
import { FACE_KINDS } from './paint.js';

const ALT_COLORS = ['#e63946', '#1d6fb8', '#43aa4e', '#ffb703', '#ef6f9c', '#7b5ea7', '#12a594', '#fb8500'];
const ALT_LABELS = { BEACH: 'PEACH', SKI: 'SKY', LODGE: 'DODGE', FARM: 'HARM', PUMPKINS: 'PUMPKINZ',
  LAB: 'CAB', '3·2·1': '3·2·9', SAFARI: 'SAFAR1', TEA: 'PEA', CAKE: 'LAKE', NOODLES: 'NOODLEZ',
  SOUP: 'SOAP', EAT: 'CAT', REEF: 'BEEF', OASIS: 'OAS1S' };
const APPEAR_KINDS = ['balloon', 'gift', 'cat', 'pigeon', 'mushroom', 'kite', 'dog', 'penguin',
  'fish', 'bubble', 'pearl'];
// Kinds whose painter actually turns around when flipped.
const FLIP_KINDS = new Set(['palm', 'crab', 'penguin', 'cat', 'dog', 'pigeon',
  'turtle', 'fish', 'camel', 'pig', 'cow', 'giraffe', 'elephant', 'lion']);

export function makeMisprints(objects, count, r) {
  const eligible = objects
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.e && (RADII[o.k] || 30) * o.s >= 30);
  // shuffle, then greedily keep misprints well spaced so hunts feel fair
  for (let i = eligible.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [eligible[i], eligible[j]] = [eligible[j], eligible[i]];
  }
  const chosen = [];
  for (const cand of eligible) {
    if (chosen.length >= count) break;
    if (chosen.some((c) => Math.hypot(c.o.x - cand.o.x, c.o.y - cand.o.y) < 108)) continue;
    chosen.push(cand);
  }
  for (const cand of eligible) { // top up if spacing was too strict
    if (chosen.length >= count) break;
    if (!chosen.includes(cand)) chosen.push(cand);
  }
  const types = [...DIFF_TYPES];
  for (let i = types.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [types[i], types[j]] = [types[j], types[i]];
  }
  const copy = objects.map((o) => ({ ...o }));
  const chosenIdx = new Set(chosen.map((c) => c.i));
  const diffs = [];
  chosen.forEach(({ o, i }, n) => {
    let type = types[n % types.length];
    if (type === 'face' && !FACE_KINDS.has(o.k)) type = 'colour';
    if (type === 'flip' && !FLIP_KINDS.has(o.k)) type = FACE_KINDS.has(o.k) ? 'face' : 'colour';
    if (type === 'sign' && !o.label) type = FACE_KINDS.has(o.k) ? 'face' : 'size';
    if (type === 'vanish' && (o.k === 'person')) type = 'colour';
    if (type === 'swap' && o.k === 'bunting') type = 'move';
    const d = { idx: i, type, kind: o.k, x: o.x, y: o.y - (RADII[o.k] || 30) * o.s * 0.55,
      r: Math.max(34, (RADII[o.k] || 30) * o.s), found: false, by: null,
      story: storyFor(type, o.k) };
    const m = copy[i];
    if (type === 'colour') {
      const cur = m.c;
      m.c = pick(r, ALT_COLORS.filter((c) => c !== cur));
      if (m.k === 'person') m.c2 = pick(r, ALT_COLORS.filter((c) => c !== m.c2));
    } else if (type === 'vanish') {
      m.hidden = true;
    } else if (type === 'move') {
      const dx = (r() < 0.5 ? -1 : 1) * (44 + r() * 30);
      m.x = Math.max(50, Math.min(528, m.x + dx));
      d.x = (o.x + m.x) / 2; d.r = Math.abs(dx) / 2 + 36;
    } else if (type === 'swap') {
      // trade places with a neighbour the press left alone otherwise
      const partners = eligible.filter(({ o: p, i: pi }) =>
        !chosenIdx.has(pi) && p.k !== 'bunting' &&
        Math.hypot(p.x - o.x, p.y - o.y) > 130 &&
        Math.hypot(p.x - o.x, p.y - o.y) < 300);
      if (!partners.length) {
        m.c = pick(r, ALT_COLORS.filter((c) => c !== m.c));
        d.type = 'colour'; d.story = storyFor('colour', o.k);
      } else {
        const { o: p, i: pi } = pick(r, partners);
        const q = copy[pi];
        [m.x, q.x] = [p.x, o.x];
        [m.y, q.y] = [p.y, o.y];
        d.x = (o.x + p.x) / 2;
        d.y = (o.y + p.y) / 2 - 30;
        d.r = Math.min(96, Math.hypot(p.x - o.x, p.y - o.y) / 2 + 34);
        d.partner = pi;
      }
    } else if (type === 'flip') {
      m.flip = -(o.flip || 1);
    } else if (type === 'face') {
      m.face = (o.face + 1 + Math.floor(r() * 3)) % 4;
    } else if (type === 'sign') {
      m.label = ALT_LABELS[o.label] || (o.label + '!');
    } else if (type === 'size') {
      m.s = o.s * 1.38;
    } else if (type === 'shrink') {
      m.s = o.s * 0.6;
    } else if (type === 'appear') {
      // the original object stays; an extra guest appears beside it on the copy
      const kind = pick(r, APPEAR_KINDS);
      const guest = { k: kind, x: Math.max(56, Math.min(522, o.x + (r() < 0.5 ? -78 : 78))),
        y: kind === 'balloon' || kind === 'kite' ? Math.max(90, o.y - 130) : Math.min(502, o.y + 6),
        s: 0.92, e: 0, face: 1, flip: 1, c: pick(r, ALT_COLORS), c2: '#ffb703', skin: '#f2c79b' };
      copy.push(guest);
      d.kind = kind; d.story = storyFor('appear', kind);
      d.x = guest.x; d.y = guest.y - (RADII[kind] || 30) * 0.55; d.r = 42; d.guest = true;
    }
    diffs.push(d);
  });
  return { copy, diffs };
}
