// POSTCARD PANIC! — the 36 postcards. Each builder returns a list of drawn objects
// in panel-local coordinates (578x522). The misprint engine mutates a copy of this
// list for the right-hand postcard, so every difference is fair and clickable.
// Cards 4-6 of each destination are the golden-hour printing: the whole
// composition mirrors, a new guest joins the cast, and the light turns warm.
import { pick } from './config.js';

const o = (k, x, y, s = 1, extra = {}) => ({ k, x, y, s, e: 1, face: 0, flip: 1, ...extra });
const scatter = (r, list, kind, n, x0, x1, y0, y1, s0, s1, colors) => {
  for (let i = 0; i < n; i++) {
    list.push(o(kind, x0 + r() * (x1 - x0), y0 + r() * (y1 - y0),
      s0 + r() * (s1 - s0), { e: 0, c: pick(r, colors) }));
  }
};
const SKIN = ['#f2c79b', '#c68642', '#8d5524', '#ffdbac'];
const SHIRT = ['#e63946', '#1d6fb8', '#43aa4e', '#ffb703', '#ef6f9c', '#7b5ea7', '#12a594'];
const person = (r, x, y, s, role) => o('person', x, y, s * 1.16, {
  v: role, skin: pick(r, SKIN), c: pick(r, SHIRT), c2: pick(r, SHIRT), face: Math.floor(r() * 3),
});

function beach(r, v) {
  const L = [
    o('sun', 88, 82, 1.15, { c: '#ffd23f' }),
    o('cloud', 250, 64, 1, { c: '#ffffff' }), o('cloud', 452, 96, 0.8, { c: '#ffffff' }),
    o('bird', 340, 130, 1), o('bird', 392, 108, 0.8),
    o('kite', 500, 150, 1, { c: '#ef6f9c', c2: '#ffb703' }),
    o('boat', 150 + v * 60, 268, 1, { c: '#e63946', c2: '#ffffff' }),
    o('boat', 470 - v * 40, 292, 0.75, { c: '#1d6fb8', c2: '#ffb703' }),
    o('palm', 52, 470, 1.25), o('palm', 540, 452, 1.05, { flip: -1 }),
    o('umbrella', 190, 428, 1.2, { c: '#e63946', c2: '#ffffff' }),
    o('umbrella', 428, 408, 0.95, { c: '#12a594', c2: '#ffedb8' }),
    person(r, 268, 492, 1.12, 'lifeguard'),
    person(r, 372, 488, 1.0, 'kid'),
    o('crab', 118, 486, 1.1), o('crab', 492, 492, 0.9, { flip: -1 }),
    o('surfboard', 322, 452, 1, { c: '#ffb703', c2: '#e63946' }),
    o('bucket', 150, 500, 1, { c: '#1d6fb8' }),
    o('sign', 520, 356, 0.95, { label: 'BEACH', c: '#8a5a33' }),
    o('starfish', 222, 500, 1, { c: '#fb8500' }),
    o('shell', 448, 502, 1, { c: '#ef6f9c' }),
    o('balloon', 96, 330, 0.9, { c: '#7b5ea7' }),
    o('dog', 478, 470, 0.95, { c: '#c68642' }),
    o('bunting', 289, 196, 1, { c: '#e63946' }),
  ];
  if (v === 1) L.push(person(r, 150, 478, 0.92, 'grandma'), o('tent', 470, 440, 0.9, { c: '#ffb703' }));
  if (v === 2) L.push(o('crab', 300, 502, 0.8), person(r, 96, 484, 0.95, 'kid'), o('kite', 180, 140, 0.8, { c: '#12a594', c2: '#e63946' }));
  scatter(r, L, 'shell', 8, 30, 550, 452, 505, 0.5, 0.8, ['#ef6f9c', '#ffffff', '#ffb703']);
  scatter(r, L, 'starfish', 5, 40, 540, 440, 505, 0.5, 0.8, ['#fb8500', '#e63946']);
  scatter(r, L, 'grass', 7, 20, 560, 420, 470, 0.6, 1, ['#43aa4e']);
  scatter(r, L, 'cloud', 3, 60, 520, 40, 150, 0.5, 0.8, ['#ffffff']);
  return L;
}

function peak(r, v) {
  const L = [
    o('sun', 500, 78, 1.05, { c: '#ffd23f' }),
    o('cloud', 150, 66, 1, { c: '#ffffff' }), o('cloud', 340, 110, 0.8, { c: '#ffffff' }),
    o('cablecar', 170 + v * 70, 150, 1.1, { c: '#e63946' }),
    o('cablecar', 430 - v * 50, 196, 0.9, { c: '#1d6fb8' }),
    o('house', 96, 420, 1.15, { c: '#b5651d', c2: '#e63946', label: 'LODGE' }),
    o('house', 492, 436, 0.9, { c: '#8a5a33', c2: '#1d6fb8' }),
    o('pine', 220, 446, 1.3), o('pine', 330, 424, 1.05), o('pine', 540, 470, 1.2),
    o('pine', 36, 486, 1.1),
    o('snowman', 282, 486, 1.15, { c: '#e63946' }),
    person(r, 392, 494, 1.1, 'skier'),
    person(r, 168, 492, 1.0, 'kid'),
    o('penguin', 462, 494, 1), o('penguin', 70, 500, 0.85, { flip: -1 }),
    o('sign', 520, 330, 0.95, { label: 'SKI', c: '#1d6fb8' }),
    o('lamp', 246, 470, 1), o('lamp', 430, 462, 0.9),
    o('gift', 330, 500, 0.9, { c: '#ef6f9c', c2: '#ffb703' }),
    o('bird', 270, 90, 0.9),
    o('bunting', 289, 262, 0.95, { c: '#1d6fb8' }),
  ];
  if (v === 1) L.push(o('snowman', 120, 494, 0.9, { c: '#12a594' }), person(r, 500, 488, 0.95, 'grandma'));
  if (v === 2) L.push(o('penguin', 320, 502, 0.8), o('kite', 120, 150, 0.85, { c: '#e63946', c2: '#ffffff' }));
  scatter(r, L, 'pine', 6, 20, 560, 380, 460, 0.55, 0.85, ['#2e7d32']);
  scatter(r, L, 'snowflake', 13, 30, 550, 40, 330, 0.6, 1.1, ['#ffffff', '#b3e5fc']);
  scatter(r, L, 'rock', 5, 30, 550, 450, 505, 0.6, 1, ['#90a4ae']);
  return L;
}

function reef(r, v) {
  const L = [
    o('turtle', 180, 210, 1.45, { c: '#43aa4e', c2: '#ffb703' }),
    o('fish', 430, 140, 1.25, { c: '#fb8500', c2: '#ffffff' }),
    o('fish', 500, 250, 1.0, { c: '#ef6f9c', c2: '#ffd23f', flip: -1 }),
    o('fish', 90, 330, 0.95, { c: '#7b5ea7', c2: '#ffffff' }),
    o('octopus', 470, 470, 1.3, { c: '#ef6f9c' }),
    o('coral', 70, 496, 1.3, { c: '#ff7b6b' }),
    o('coral', 300, 506, 1.05, { c: '#ef6f9c' }),
    o('coral', 548, 420, 0.95, { c: '#fb8500' }),
    person(r, 300, 500, 1.05, 'diver'),
    o('chest', 150, 498, 1.15, { c: '#8a5a33', c2: '#ffb703' }),
    o('pearl', 392, 502, 1.05, { c: '#ffffff' }),
    o('crab', 520, 504, 1.0, { flip: -1 }),
    o('starfish', 232, 506, 1.05, { c: '#fb8500' }),
    o('shell', 448, 508, 1.0, { c: '#ef6f9c' }),
    o('seaweed', 36, 500, 1.25), o('seaweed', 556, 498, 1.1),
    o('sign', 520, 340, 0.95, { label: 'REEF', c: '#0e7c86' }),
    o('bubble', 250, 110, 1.1), o('bubble', 350, 300, 0.95),
    o('bunting', 289, 84, 0.95, { c: '#ef6f9c' }),
  ];
  if (v === 1) L.push(o('turtle', 480, 120, 0.95, { c: '#12a594', c2: '#ef6f9c', flip: -1 }),
    person(r, 110, 494, 0.95, 'kid'));
  if (v === 2) L.push(o('octopus', 120, 470, 0.95, { c: '#7b5ea7' }),
    o('fish', 300, 90, 0.9, { c: '#12a594', c2: '#ffb703' }));
  scatter(r, L, 'bubble', 14, 30, 550, 40, 420, 0.55, 1.05, ['#ffffff']);
  scatter(r, L, 'fish', 6, 40, 540, 60, 340, 0.5, 0.75, ['#ffb703', '#ef6f9c', '#12a594']);
  scatter(r, L, 'coral', 6, 30, 550, 452, 508, 0.5, 0.8, ['#ff7b6b', '#ef6f9c', '#ffb703']);
  scatter(r, L, 'shell', 7, 30, 550, 470, 510, 0.5, 0.8, ['#ffffff', '#ef6f9c']);
  scatter(r, L, 'seaweed', 6, 20, 560, 440, 505, 0.6, 0.95, ['#2e9e6b']);
  return L;
}

function oasis(r, v) {
  const L = [
    o('sun', 110, 92, 1.35, { c: '#fb8500' }),
    o('cloud', 340, 66, 0.95, { c: '#ffffff' }), o('cloud', 500, 118, 0.75, { c: '#ffffff' }),
    o('pyramid', 452, 430, 1.35, { c: '#e8c97a', c2: '#c9a227' }),
    o('pyramid', 150, 448, 0.9, { c: '#f0d48a', c2: '#c9a227' }),
    o('camel', 270, 486, 1.3, { c: '#d9a05b' }),
    o('palm', 70, 486, 1.3), o('palm', 540, 470, 1.1, { flip: -1 }),
    o('cactus', 392, 492, 1.2), o('cactus', 60, 420, 0.9),
    person(r, 170, 498, 1.05, 'explorer'),
    person(r, 470, 494, 0.98, 'kid'),
    o('tent', 356, 470, 0.95, { c: '#e63946' }),
    o('sign', 44, 316, 0.95, { label: 'OASIS', c: '#8a5a33' }),
    o('barrel', 512, 502, 0.95, { c: '#1d6fb8' }),
    o('crate', 116, 504, 0.9, { c: '#b5651d' }),
    o('dog', 330, 504, 0.9, { c: '#c68642' }),
    o('bird', 420, 140, 1), o('kite', 250, 160, 0.9, { c: '#e63946', c2: '#ffb703' }),
    o('bunting', 289, 232, 0.95, { c: '#fb8500' }),
    o('lamp', 216, 478, 0.95),
  ];
  if (v === 1) L.push(o('camel', 510, 478, 0.95, { c: '#c98d54', flip: -1 }),
    person(r, 96, 490, 0.95, 'grandma'));
  if (v === 2) L.push(o('cactus', 300, 500, 0.95), o('camel', 120, 492, 0.9, { c: '#e0aa6e' }));
  scatter(r, L, 'rock', 8, 30, 550, 452, 508, 0.55, 0.95, ['#c9a227', '#a1887f']);
  scatter(r, L, 'grass', 10, 20, 560, 440, 505, 0.6, 1, ['#c9a227', '#43aa4e']);
  scatter(r, L, 'flower', 6, 40, 540, 462, 505, 0.55, 0.85, ['#ef6f9c', '#e63946']);
  scatter(r, L, 'cactus', 4, 40, 540, 446, 500, 0.45, 0.65, ['#43aa4e']);
  return L;
}

function rocketBay(r, v) {
  const L = [
    o('sun', 512, 76, 1.0, { c: '#ffd23f' }),
    o('planet', 96, 96, 1.1, { c: '#ef6f9c', c2: '#ffb703' }),
    o('cloud', 280, 66, 0.95, { c: '#ffffff' }), o('cloud', 420, 130, 0.75, { c: '#ffffff' }),
    o('rocket', 168, 420, 1.5, { c: '#e63946', c2: '#1d6fb8' }),
    o('house', 470, 428, 1.05, { c: '#eceff1', c2: '#1d6fb8', label: 'LAB' }),
    person(r, 316, 494, 1.12, 'astronaut'),
    person(r, 420, 490, 1.0, 'scientist'),
    o('telescope', 96, 486, 1.05, { c: '#7b5ea7' }),
    o('sign', 540, 322, 0.95, { label: '3·2·1', c: '#26324a' }),
    o('flag', 252, 400, 1.1, { c: '#e63946' }),
    o('crate', 520, 500, 0.95, { c: '#90a4ae' }),
    o('barrel', 356, 504, 0.9, { c: '#1d6fb8' }),
    o('dog', 492, 496, 0.9, { c: '#eceff1' }),
    o('balloon', 380, 300, 0.95, { c: '#ffb703' }),
    o('bird', 330, 150, 0.9),
    o('bunting', 380, 226, 0.95, { c: '#e63946' }),
    o('gift', 262, 502, 0.85, { c: '#12a594', c2: '#ffffff' }),
    o('lamp', 60, 462, 1), o('lamp', 548, 452, 0.9),
  ];
  if (v === 1) L.push(person(r, 140, 490, 0.95, 'kid'), o('planet', 470, 180, 0.8, { c: '#12a594', c2: '#e63946' }));
  if (v === 2) L.push(o('rocket', 520, 452, 0.85, { c: '#ffb703', c2: '#e63946' }), o('cat', 300, 502, 0.95, { c: '#fb8500' }));
  scatter(r, L, 'grass', 11, 20, 560, 440, 505, 0.6, 1, ['#66bb6a']);
  scatter(r, L, 'flower', 6, 30, 550, 452, 505, 0.6, 0.95, ['#ef6f9c', '#ffffff', '#ffb703']);
  scatter(r, L, 'rock', 5, 30, 550, 460, 508, 0.55, 0.9, ['#b0bec5']);
  scatter(r, L, 'cloud', 3, 60, 520, 40, 170, 0.5, 0.75, ['#ffffff']);
  return L;
}

function market(r, v) {
  const L = [
    o('sun', 516, 74, 0.95, { c: '#fb8500' }),
    o('cloud', 140, 62, 0.9, { c: '#ffffff' }),
    o('house', 92, 396, 1.2, { c: '#ffe0b2', c2: '#c62828', label: 'TEA' }),
    o('house', 492, 404, 1.1, { c: '#ffccbc', c2: '#6a1b9a', label: 'CAKE' }),
    o('stall', 289, 452, 1.3, { c: '#e63946', label: 'NOODLES' }),
    person(r, 176, 496, 1.12, 'chef'),
    person(r, 404, 492, 1.02, 'kid'),
    o('cat', 492, 300, 1.05, { c: '#fb8500' }),
    o('cat', 96, 500, 0.9, { c: '#26324a', flip: -1 }),
    o('lantern', 150, 190, 1.1, { c: '#e63946' }), o('lantern', 289, 160, 1.2, { c: '#ffb703' }),
    o('lantern', 428, 190, 1.1, { c: '#ef6f9c' }),
    o('bowl', 289, 500, 1.05),
    o('sign', 44, 300, 0.95, { label: 'EAT', c: '#c62828' }),
    o('barrel', 520, 498, 0.95, { c: '#8a5a33' }),
    o('crate', 64, 502, 0.9, { c: '#b5651d' }),
    o('dog', 470, 500, 0.88, { c: '#c68642' }),
    o('pigeon', 380, 300, 1),
    o('bunting', 289, 248, 1, { c: '#e63946' }),
    o('lamp', 210, 470, 0.95), o('lamp', 372, 466, 0.9),
  ];
  if (v === 1) L.push(person(r, 500, 488, 0.95, 'grandma'), o('lantern', 80, 240, 0.95, { c: '#12a594' }));
  if (v === 2) L.push(o('cat', 289, 330, 0.9, { c: '#ffffff' }), o('stall', 96, 470, 0.85, { c: '#12a594', label: 'SOUP' }));
  scatter(r, L, 'lantern', 9, 40, 540, 120, 270, 0.55, 0.85, ['#e63946', '#ffb703', '#ef6f9c', '#12a594']);
  scatter(r, L, 'flower', 11, 30, 550, 462, 508, 0.55, 0.9, ['#ef6f9c', '#e63946', '#ffb703']);
  scatter(r, L, 'crate', 7, 40, 540, 478, 508, 0.5, 0.75, ['#b5651d']);
  return L;
}

const BUILDERS = { beach, reef, peak, oasis, rocket: rocketBay, market };

// The golden-hour guest: one extra large character or animal per destination
// joins cards 4-6, so the second printing is a new scene, not a recolour.
function goldenGuest(destId, v, r) {
  const at = [[128, 496], [452, 492], [289, 504]][v - 3];
  switch (destId) {
    case 'beach':  return [person(r, at[0], at[1], 1.05, 'grandma'), o('dog', 492, 498, 1.0, { c: '#ffffff' })];
    case 'reef':   return [o('turtle', 452, 330, 1.05, { c: '#12a594', c2: '#ef6f9c', flip: -1 }), o('pearl', 120, 504, 1.0)];
    case 'peak':   return [o('penguin', at[0], 500, 1.15), person(r, 470, 494, 1.0, 'grandma')];
    case 'oasis':  return [o('camel', 452, 492, 1.05, { c: '#c98d54', flip: -1 }), o('gift', 128, 502, 1.0, { c: '#7b5ea7', c2: '#ffd23f' })];
    case 'rocket': return [o('dog', at[0], 498, 1.05, { c: '#ffffff' }), o('planet', 470, 150, 0.9, { c: '#12a594', c2: '#ffb703' })];
    default:       return [o('cat', at[0], 498, 1.1, { c: '#26324a' }), person(r, 470, 492, 1.0, 'grandma')];
  }
}

export function buildScene(destId, variant, r) {
  const v = variant % 6;
  let list = BUILDERS[destId](r, v % 3);
  if (v >= 3) {
    // golden-hour printing: mirror the composition, then add the guest
    list = list.map((ob) => ({ ...ob, x: 578 - ob.x, flip: -(ob.flip || 1) }));
    list.push(...goldenGuest(destId, v, r));
  }
  // Declutter: keep two of every three scattered props so the large cast
  // reads first, and lift the bunting to a festival border along the top
  // instead of a stripe across everybody's faces.
  let scatterSeen = 0;
  list = list.filter((ob) => {
    if (ob.e) return true;
    scatterSeen++;
    return scatterSeen % 3 !== 0;
  });
  for (const ob of list) if (ob.k === 'bunting') ob.y = 72;
  return list;
}

// Hit radius (panel px at scale 1) per kind — generous so finds feel fair.
export const RADII = {
  sun: 46, cloud: 52, bird: 30, kite: 40, balloon: 34, pine: 52, palm: 56,
  tree: 58, bush: 40, flower: 26, rock: 34, house: 72, tent: 54, umbrella: 62,
  boat: 58, surfboard: 40, bucket: 30, crab: 40, starfish: 30, shell: 28,
  snowman: 46, cablecar: 48, pumpkin: 36, tractor: 66, barn: 78, pig: 42,
  cow: 54, scarecrow: 46, rocket: 62, planet: 44, giraffe: 60, elephant: 68,
  lion: 52, jeep: 60, lantern: 36, stall: 78, cat: 36, dog: 40, pigeon: 34,
  sign: 44, lamp: 34, barrel: 34, crate: 36, person: 56, bunting: 60,
  penguin: 38, gift: 34, snowflake: 26, grass: 28, flag: 38, bowl: 44,
  telescope: 42, mushroom: 30, turtle: 66, fish: 40, coral: 48,
  octopus: 56, chest: 50, bubble: 28, seaweed: 40, camel: 66,
  cactus: 48, pyramid: 80, pearl: 30,
};
