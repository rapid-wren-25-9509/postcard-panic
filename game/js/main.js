// POSTCARD PANIC! — game state, modes, input, timers, rival Pip, duel cursors.
import { W, H, PANEL, WIN, SX, SY, SCENE_OX, SCENE_OY, CARD_COUNT, DESTINATIONS, GOLDEN_SKY, DIFF_COUNTS, MEDALS, rng, clamp } from './config.js';
import { buildScene } from './scenes.js';
import { makeMisprints } from './differences.js';
import { drawGame, BUTTONS, QUIZ_BTNS, panelX, toScene, inWindow } from './render.js';
import { makeQuiz } from './quiz.js';
import { drawTitle, drawResults, MODE_CARDS, START_BTN, RESULT_BTNS } from './screens.js';
import { sfx } from './audio.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const g = canvas.getContext('2d');
const status = document.getElementById('status');
const now = () => performance.now() / 1000;

const G = {
  screen: 'title', mode: 'campaign', cardIndex: 0, dest: DESTINATIONS[0],
  cardName: '', objects: [], copyObjects: [], diffs: [], swapped: false,
  score: 0, combo: 1, streak: 0, hearts: 3, hintsLeft: 3, hintDiff: null, hintUntil: 0,
  timeLeft: 120, timeLimit: 120, best: Number(localStorage.getItem('postcard-panic-best') || 0),
  casebook: '', subline: '', callout: '', calloutUntil: 0, calloutColor: '#e63946',
  grades: Array(CARD_COUNT).fill(null), medals: new Set(JSON.parse(localStorage.getItem('postcard-panic-medals') || '[]')),
  particles: [], wrongMark: null, shake: 0, lensOn: false, blinkOn: false, mouse: null,
  p2: { x: 900, y: 340 }, youFound: 0, pipFound: 0, p1Found: 0, p2Found: 0,
  wrong: 0, hintsUsed: 0, bestStreak: 0, comboBest: 1, lastFindAt: 0,
  pipNextAt: 0, swapNextAt: 0, staged: false, result: null,
  postmark: null, postmarkNextAt: 0, postmarksHit: 0,
  perfect: 0, perfectStamps: 0,
  parcel: null, parcelNextAt: 0, parcelsHit: 0,
  quiz: null, quizRight: 0,
  dailySeed: Math.floor(Date.now() / 86400000) % 100000,
};

function callout(text, color = '#e63946', secs = 1.6) {
  G.callout = text; G.calloutColor = color;
  G.calloutAt = now(); G.calloutUntil = now() + secs;
}
function burst(x, y, n = 16) {
  const cols = ['#ffb703', '#ef6f9c', '#12a594', '#ffd23f', '#e63946'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 170;
    G.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70,
      life: 0.9, size: 13 + Math.random() * 13, c: cols[i % 5],
      shape: i % 3 ? 'dot' : 'star' });
  }
}

export function setupScene(cardIndex) {
  G.cardIndex = ((cardIndex % CARD_COUNT) + CARD_COUNT) % CARD_COUNT;
  const baseDest = DESTINATIONS[Math.floor(G.cardIndex / 6)];
  const variant = G.cardIndex % 6;
  // cards 4-6 are the golden-hour printing of each destination
  G.dest = variant >= 3 ? { ...baseDest, sky: GOLDEN_SKY[baseDest.id] } : baseDest;
  G.cardName = baseDest.cards[variant];
  const r = rng(20261216 + G.cardIndex * 131);
  G.objects = buildScene(baseDest.id, variant, r);
  const made = makeMisprints(G.objects, DIFF_COUNTS[G.cardIndex], r);
  G.copyObjects = made.copy; G.diffs = made.diffs;
  G.swapped = false; G.hintDiff = null; G.blinkOn = false; G.lensOn = false;
  G.hearts = 3; G.hintsLeft = 3; G.streak = 0; G.combo = 1;
  G.wrong = 0; G.hintsUsed = 0; G.bestStreak = 0; G.comboBest = 1;
  G.youFound = 0; G.pipFound = 0; G.p1Found = 0; G.p2Found = 0;
  G.timeLimit = G.mode === 'zen' ? 0 : G.mode === 'rush' ? 90 : G.mode === 'nameit' ? 150 : 120;
  G.timeLeft = G.timeLimit;
  G.pipNextAt = now() + 12; G.swapNextAt = now() + 20;
  G.postmark = null; G.postmarkNextAt = now() + 9; G.postmarksHit = 0;
  G.perfect = 0; G.perfectStamps = 0;
  G.parcel = null; G.parcelNextAt = now() + 22; G.parcelsHit = 0;
  G.quiz = null; G.quizRight = 0;
  G.casebook = `${G.dest.icon} ${G.cardName}: stamp ${G.diffs.length} misprints!`;
  G.subline = G.mode === 'duel'
    ? 'P1 mouse · P2 arrows + Enter'
    : G.mode === 'rival' ? 'Race Pip — he stamps one every few seconds!'
    : G.mode === 'mirror' ? 'Careful: postcards swap sides every 20s!'
    : G.mode === 'nameit' ? 'Name what the press did wrong for +200!'
    : 'Click a difference · H hint · Z lens · B blink';
  status.textContent = `${G.cardName}. Find ${G.diffs.length} differences.`;
}

function startGame() {
  G.score = 0; G.screen = 'play'; G.staged = false;
  setupScene(G.cardIndex);
  callout('STAMP THE MISPRINTS!', '#12a594', 1.8);
  sfx.click();
}

function leftCount() { return G.diffs.filter((d) => !d.found).length; }

function findDiff(d, by, sx, sy) {
  d.found = true; d.by = by; d.foundAt = now();
  if (G.hintDiff === d) G.hintDiff = null;
  const t = now();
  if (by === 'pip') {
    G.pipFound++;
    G.casebook = `🐦 Pip stamped one! ${d.story}`;
    callout(`PIP SCORES! ${leftCount()} LEFT`, '#7b5ea7');
    sfx.swap();
  } else {
    if (by === 'p2') G.p2Found++; else { G.youFound++; G.p1Found++; }
    G.streak = t - G.lastFindAt < 7 ? G.streak + 1 : 1;
    G.lastFindAt = t;
    G.bestStreak = Math.max(G.bestStreak, G.streak);
    G.combo = G.streak >= 6 ? 5 : G.streak >= 4 ? 3 : G.streak >= 2 ? 2 : 1;
    G.comboBest = Math.max(G.comboBest, G.combo);
    G.score += 100 * G.combo;
    // Perfect Stamp: five clean stamps in a row arm the meter; the next
    // stamp lands PERFECT for +250 and +5s. A wrong stamp or hint resets it.
    let perfectHit = false;
    if (G.perfect >= 5) {
      perfectHit = true; G.perfect = 0; G.perfectStamps++;
      G.score += 250;
      if (G.timeLimit) G.timeLeft += 5;
    } else G.perfect = Math.min(5, G.perfect + 1);
    if (perfectHit) {
      G.casebook = '★ PERFECT STAMP! +250 and +5s on the truck!';
      burst(sx ?? 640, sy ?? 300, 38);
    } else if (G.postmark && G.postmark.diff === d) {
      G.score += 300; G.postmarksHit++;
      if (G.timeLimit) G.timeLeft += 5;
      G.postmark = null; G.postmarkNextAt = t + 14;
      G.casebook = '★ POSTMARK BONUS +300 and +5s on the truck!';
      burst(sx ?? 640, sy ?? 300, 34);
    } else G.casebook = `✉ ${d.story}`;
    if (perfectHit) callout('★ PERFECT STAMP! +250', '#b8860b');
    else callout(G.combo >= 5 ? 'COMBO x5! 🔥' : `STAMPED! ${leftCount()} LEFT`,
      G.combo >= 3 ? '#fb8500' : '#e63946');
    sfx.stamp(G.combo);
    if (sx !== undefined) burst(sx, sy, G.combo >= 3 ? 26 : 16);
  }
  status.textContent = `${d.story} ${leftCount()} left.`;
  if (G.mode === 'nameit' && by === 'you' && leftCount() > 0) {
    G.quiz = makeQuiz(d.type, 777000 + G.cardIndex * 97 + G.youFound * 13);
    G.casebook = '❓ Name that misprint for +200!';
  }
  if (leftCount() === 0) finishCard(true);
}

function wrongStamp(x, y, by) {
  G.wrongMark = { x, y, t: now() };
  G.streak = 0; G.combo = 1; G.perfect = 0;
  if (by !== 'p2') {
    G.wrong++;
    if (G.mode !== 'zen') G.hearts--;
  }
  G.shake = 9;
  callout(G.hearts <= 0 && G.mode !== 'zen' ? 'OUT OF HEARTS!' : 'WRONG STAMP! 💔', '#26324a');
  sfx.wrong();
  if (G.hearts <= 0 && G.mode !== 'zen') finishCard(false);
}

function finishCard(won) {
  if (G.screen === 'results') return;
  const found = G.diffs.length - leftCount();
  if (won && G.timeLimit) G.score += Math.ceil(G.timeLeft) * 10;
  if (won && G.wrong === 0) G.score += 500;
  const frac = found / G.diffs.length;
  const grade = !won ? (frac >= 0.6 ? 'C' : 'D')
    : G.wrong === 0 && G.hintsUsed === 0 ? 'S'
    : G.wrong <= 1 ? 'A' : G.wrong <= 3 ? 'B' : 'C';
  const stars = { S: 5, A: 4, B: 3, C: 2, D: 1 }[grade];
  G.grades[G.cardIndex] = grade;
  const before = new Set(G.medals);
  const award = (m, cond) => { if (cond) G.medals.add(m); };
  award('First Stamp', found > 0);
  award('Sharp Eyes', won && G.hintsUsed === 0);
  award('Combo x5', G.comboBest >= 5);
  award('No Hints', won && G.hintsUsed === 0 && G.mode !== 'zen');
  award('Flawless', won && G.wrong === 0);
  award('Speed Post', won && G.timeLimit && G.timeLeft >= G.timeLimit * 0.45);
  award(['Beach Ace', 'Reef Ranger', 'Peak Pro', 'Oasis Ace', 'Rocket Star', 'Market Master']
    [Math.floor(G.cardIndex / 6)], won && (grade === 'S' || grade === 'A'));
  award('Pip Beater', G.mode === 'rival' && G.youFound > G.pipFound);
  award('Golden Postmark', G.postmarksHit > 0);
  award('Name Spotter', G.quizRight >= 5);
  award('Mirror Master', won && G.mode === 'mirror');
  award('Duel Winner', G.mode === 'duel' && G.p1Found > G.p2Found);
  award('Zen Master', won && G.mode === 'zen' && G.wrong === 0);
  award('World Tour', DESTINATIONS.every((_, i) =>
    G.grades.slice(i * 6, i * 6 + 6).some((x) => x)));
  award('Postcard Legend', G.grades.every((x) => x));
  const newMedals = [...G.medals].filter((m) => !before.has(m));
  localStorage.setItem('postcard-panic-medals', JSON.stringify([...G.medals]));
  if (G.score > G.best) { G.best = G.score; localStorage.setItem('postcard-panic-best', String(G.best)); }
  G.result = { won, grade, stars, found, wrong: G.wrong, hintsUsed: G.hintsUsed,
    bestStreak: G.bestStreak, comboBest: G.comboBest, newMedals,
    perfectStamps: G.perfectStamps, parcelsHit: G.parcelsHit };
  G.screen = 'results';
  if (won) { sfx.fanfare(); burst(640, 220, 60); } else sfx.lose();
}

function useHint() {
  if (G.screen !== 'play') return;
  if (G.mode !== 'zen' && G.hintsLeft <= 0) { callout('NO HINTS LEFT!', '#26324a'); return; }
  const open = G.diffs.filter((d) => !d.found);
  if (!open.length) return;
  G.hintDiff = open[Math.floor(Math.random() * open.length)];
  G.hintUntil = now() + 4;
  G.perfect = 0; // a hint breaks the perfect run
  if (G.mode !== 'zen') { G.hintsLeft--; G.hintsUsed++; G.score = Math.max(0, G.score - 150); }
  G.casebook = '💡 Pip circles a misprint for you…';
  sfx.hint();
}

function clickPanel(x, y, by = 'you') {
  for (const side of [0, 1]) {
    if (!inWindow(x, y, side)) continue;
    const { x: lx, y: ly } = toScene(x, y, side);
    // Pip's Parcel first: stamping it is never a wrong stamp
    if (G.parcel && by !== 'p2' &&
        Math.hypot(lx - G.parcel.x, ly - G.parcel.y + 34) <= 52) {
      G.score += 150; G.parcelsHit++;
      if (G.timeLimit) G.timeLeft += 4;
      G.casebook = '📦 Pip\'s Parcel stamped! +150 and +4s on the truck!';
      callout('📦 PARCEL! +150', '#7b5ea7');
      burst(x, y, 30); sfx.stamp(4);
      G.parcel = null; G.parcelNextAt = now() + 18;
      return true;
    }
    let best = null, bestDist = 1e9;
    for (const d of G.diffs) {
      if (d.found) continue;
      const dist = Math.hypot(lx - d.x, ly - d.y);
      if (dist <= d.r + 14 && dist < bestDist) { best = d; bestDist = dist; }
    }
    if (best) findDiff(best, by, x, y);
    else wrongStamp(x, y, by);
    return true;
  }
  return false;
}

function toGame(ev) {
  const rect = canvas.getBoundingClientRect();
  return { x: (ev.clientX - rect.left) / rect.width * W,
           y: (ev.clientY - rect.top) / rect.height * H };
}
canvas.addEventListener('pointermove', (ev) => { G.mouse = toGame(ev); });
canvas.addEventListener('pointerdown', (ev) => {
  const { x, y } = toGame(ev); G.mouse = { x, y };
  if (G.screen === 'title') {
    for (const m of MODE_CARDS) if (x >= m.x && x <= m.x + m.w && y >= m.y && y <= m.y + m.h) {
      G.mode = m.id; sfx.click(); return;
    }
    if (x >= START_BTN.x && x <= START_BTN.x + START_BTN.w &&
        y >= START_BTN.y && y <= START_BTN.y + START_BTN.h) startGame();
    return;
  }
  if (G.screen === 'results') {
    for (const b of RESULT_BTNS) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      if (b.id === 'next') { G.screen = 'play'; setupScene(G.cardIndex + 1); }
      if (b.id === 'replay') { G.screen = 'play'; setupScene(G.cardIndex); }
      if (b.id === 'title') G.screen = 'title';
      sfx.click(); return;
    }
    return;
  }
  if (G.screen === 'pause') { G.screen = 'play'; return; }
  if (G.screen !== 'play') return;
  if (G.quiz) {
    for (const b of QUIZ_BTNS) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      if (b.i === G.quiz.answer) {
        G.score += 200; G.quizRight++;
        G.casebook = '✅ Named it! +200 — the press confesses.';
        callout('NAMED IT! +200', '#43aa4e');
        burst(x, y, 22); sfx.stamp(3);
      } else {
        G.score = Math.max(0, G.score - 100); G.streak = 0; G.combo = 1;
        G.casebook = '❌ Wrong name! The press stays silent.';
        callout('WRONG NAME!', '#26324a');
        sfx.wrong();
      }
      G.quiz = null;
      return;
    }
    return; // name it first: the hunt waits, the clock does not
  }
  for (const b of BUTTONS) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
    if (b.id === 'hint') useHint();
    if (b.id === 'lens') G.lensOn = !G.lensOn;
    if (b.id === 'blink') { G.blinkOn = !G.blinkOn; sfx.swap(); }
    if (b.id === 'pause') G.screen = 'pause';
    return;
  }
  clickPanel(x, y, 'you');
});

const keys = new Set();
addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  keys.add(k);
  if (k === 'm') { callout(sfx.toggleMute() ? '🔇 MUTED' : '🔊 SOUND ON', '#26324a'); return; }
  if (G.screen === 'title' && (k === 'enter' || k === ' ')) { startGame(); return; }
  if (G.screen === 'results') {
    if (k === 'enter') { G.screen = 'play'; setupScene(G.cardIndex + 1); }
    if (k === 'escape') G.screen = 'title';
    return;
  }
  if (k === 'p' || k === 'escape') {
    if (G.screen === 'play') G.screen = 'pause';
    else if (G.screen === 'pause') G.screen = 'play';
    return;
  }
  if (G.screen !== 'play') return;
  if (k === 'h') useHint();
  if (k === 'z') G.lensOn = true;
  if (k === 'b') { G.blinkOn = !G.blinkOn; sfx.swap(); }
  if (G.mode === 'duel' && (k === 'enter' || k === ' ')) {
    ev.preventDefault(); clickPanel(G.p2.x, G.p2.y, 'p2');
  }
});
addEventListener('keyup', (ev) => {
  const k = ev.key.toLowerCase(); keys.delete(k);
  if (k === 'z') G.lensOn = false;
});

let last = now(), lastTickSec = -1;
function frame() {
  const t = now(), dt = Math.min(0.05, t - last); last = t;
  if (G.screen === 'play' && !G.staged) {
    if (G.timeLimit) {
      G.timeLeft -= dt;
      const sec = Math.ceil(G.timeLeft);
      if (sec <= 10 && sec !== lastTickSec && sec > 0) { lastTickSec = sec; sfx.tick(); }
      if (G.timeLeft <= 0) { G.timeLeft = 0; finishCard(leftCount() === 0); }
    }
    if (G.mode === 'rival' && t >= G.pipNextAt && leftCount() > 0) {
      const open = G.diffs.filter((d) => !d.found);
      findDiff(open[Math.floor(Math.random() * open.length)], 'pip');
      G.pipNextAt = t + Math.max(7, 15 - G.cardIndex * 0.4) + Math.random() * 4;
    }
    if (!G.postmark && t >= G.postmarkNextAt && leftCount() > 1) {
      const open = G.diffs.filter((d) => !d.found);
      G.postmark = { diff: open[Math.floor(Math.random() * open.length)], until: t + 5 };
      callout('★ GOLDEN POSTMARK! +300', '#b8860b', 1.4); sfx.hint();
    }
    if (G.postmark && t > G.postmark.until) {
      G.postmark = null; G.postmarkNextAt = t + 12;
    }
    // Pip's Parcel drops onto both postcards every so often, briefly
    if (!G.parcel && t >= G.parcelNextAt && leftCount() > 0) {
      let px = 289, py = 240;
      for (let tries = 0; tries < 24; tries++) {
        px = 80 + Math.random() * 418; py = 150 + Math.random() * 300;
        if (G.diffs.every((d) => d.found || Math.hypot(px - d.x, py - 34 - d.y) > 96)) break;
      }
      G.parcel = { x: px, y: py, until: t + 6 };
      sfx.hint();
    }
    if (G.parcel && t > G.parcel.until) {
      G.parcel = null; G.parcelNextAt = t + 15 + Math.random() * 8;
    }
    if (G.mode === 'mirror' && t >= G.swapNextAt) {
      G.swapped = !G.swapped; G.swapNextAt = t + 20;
      callout('🔀 MIRROR MAIL SWAP!', '#7b5ea7'); sfx.swap();
    }
    if (G.mode === 'duel') {
      const sp = 430 * dt;
      if (keys.has('arrowleft')) G.p2.x -= sp;
      if (keys.has('arrowright')) G.p2.x += sp;
      if (keys.has('arrowup')) G.p2.y -= sp;
      if (keys.has('arrowdown')) G.p2.y += sp;
      G.p2.x = clamp(G.p2.x, 20, W - 20); G.p2.y = clamp(G.p2.y, 80, 580);
    }
  }
  if (G.hintDiff && t > G.hintUntil && !G.staged) G.hintDiff = null;
  G.shake = Math.max(0, G.shake - dt * 26);
  for (const p of G.particles) {
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt; p.life -= dt * 1.1;
  }
  G.particles = G.particles.filter((p) => p.life > 0);
  if (G.screen === 'title') drawTitle(g, G, t);
  else if (G.screen === 'results') drawResults(g, G, t);
  else drawGame(g, G, t);
  requestAnimationFrame(frame);
}

// --- staged screenshots (?shot=1..4): real renders, peak moments -------------
function stage(shot) {
  G.staged = true; G.best = 24800;
  const mark = (n, by = 'you') => {
    G.diffs.slice(0, n).forEach((d) => { d.found = true; d.by = by; d.foundAt = now() - 2; });
  };
  if (shot === 1) {
    // cover: warm Crab Parade, five stamped, Perfect meter nearly armed,
    // Pip's Parcel glowing over the sea — every system visible, cast whole
    G.mode = 'campaign'; setupScene(2); mark(5);
    G.score = 4900; G.combo = 3; G.streak = 5; G.timeLeft = 74; G.youFound = 5;
    G.perfect = 4;
    G.grades = ['S', 'A', null, null, null, null, ...Array(30).fill(null)];
    G.parcel = { x: 165, y: 240, until: now() + 999, labelSecs: 4 };
    G.casebook = `✉ ${G.diffs[4].story}`;
    callout(`STAMPED! ${G.diffs.length - 5} LEFT`, '#e63946', 999);
  } else if (shot === 2) {
    // rival race at Rocket Bay, hint ring pulsing, truck nearly gone
    G.mode = 'rival'; setupScene(25); mark(3);
    G.diffs.slice(3, 5).forEach((d) => { d.found = true; d.by = 'pip'; d.foundAt = now() - 2; });
    G.score = 3400; G.combo = 2; G.timeLeft = 18; G.youFound = 3; G.pipFound = 2;
    G.perfect = 2;
    G.hintDiff = G.diffs[5]; G.hintUntil = now() + 999; G.hintsLeft = 2;
    G.grades = [...Array(24).fill('A'), 'S', null, null, null, null, null, ...Array(6).fill(null)];
    G.casebook = '🐦 Pip stamped one! The rocket changed colour!';
    callout('🚚 18 SECONDS!', '#e63946', 999);
  } else if (shot === 3) {
    // Name It! at the golden-hour oasis: quiz banner over a late card
    G.mode = 'nameit'; setupScene(23); mark(8);
    G.score = 9650; G.combo = 5; G.streak = 7; G.timeLeft = 86; G.youFound = 8;
    G.quizRight = 6; G.perfect = 5;
    G.quiz = makeQuiz(G.diffs[7].type, 777000 + 23 * 97 + 8 * 13);
    G.grades = [...Array(23).fill('A'), null, ...Array(12).fill(null)];
    G.casebook = '❓ Name that misprint for +200!';
    callout('COMBO x5! 🔥', '#fb8500', 999);
  } else if (shot === 4) {
    G.mode = 'nameit'; setupScene(35); mark(12);
    G.score = 18920; G.timeLeft = 64; G.youFound = 12; G.quizRight = 11;
    G.grades = Array.from({ length: 36 }, (_, i) => ['S', 'A', 'S', 'B', 'A', 'S'][i % 6]);
    G.medals = new Set(MEDALS.slice(0, 19));
    G.perfectStamps = 3; G.parcelsHit = 2;
    G.result = { won: true, grade: 'S', stars: 5, found: 12, wrong: 0, hintsUsed: 0,
      bestStreak: 12, comboBest: 5, newMedals: ['Name Spotter', 'World Tour'],
      perfectStamps: 3, parcelsHit: 2 };
    G.screen = 'results';
    return;
  }
  G.screen = 'play';
}

const params = new URLSearchParams(location.search);
setupScene(0);
if (params.has('shot')) stage(Number(params.get('shot')));
window.__game = { G, setupScene, startGame, findDiff, clickPanel, useHint, finishCard, stage, QUIZ_BTNS, BUTTONS, PANEL, WIN, SX, SY, SCENE_OX, SCENE_OY, panelX };
requestAnimationFrame(frame);
