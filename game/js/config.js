// POSTCARD PANIC! — shared constants, palette, destinations, modes, medals.
// STAMP DESK frame: two framed postcards (airmail border, perforations,
// caption strip with postage stamp + postmark) either side of a wide navy
// stamp-desk spine — Pip, the huge remaining counter, the Perfect Stamp
// meter and the tool buttons all live on the desk, never on the artwork.
export const W = 1280, H = 720;
// Outer postcard frames; the spine between them is 156px wide.
export const PANEL = { w: 538, h: 530, y: 66, lx: 12, rx: 730 };
export const SPINE = { x: 562, w: 156, y: 66, h: 530 };
export const SCENE_W = 578, SCENE_H = 522;
// The scene sits inside the frame's photo window with breathing room on
// every side, scaled uniformly so characters stay whole and undistorted.
export const WIN = { dx: 12, dy: 12, w: 514, h: 464 }; // photo window in panel px
export const SX = 0.86, SY = 0.86;
export const SCENE_OX = 9, SCENE_OY = 7; // scene origin inside the window, panel px
export const CARD_COUNT = 36;

export const PAL = {
  ink: '#26324a', paper: '#fff7e6', cream: '#ffedb8', gold: '#ffb703',
  red: '#e63946', blue: '#1d6fb8', teal: '#12a594', green: '#43aa4e',
  orange: '#fb8500', pink: '#ef6f9c', purple: '#7b5ea7', brown: '#8a5a33',
  navy: '#173a5e', skyTop: '#7ec8f7', skyBot: '#dff4ff',
};

// Six destinations, six postcards each: morning, midday and golden-hour
// printings of every place, so the tour keeps changing light and layout.
export const DESTINATIONS = [
  { id: 'beach',  name: 'Sunny Beach',   icon: '☀', sky: ['#6ec6f5', '#fff3d6'], ground: '#f7dc9a', accent: '#e63946',
    cards: ['Seashell Cove', 'The Big Umbrella', 'Crab Parade', 'Sunset Sail', 'Sandcastle Day', 'Golden Lifeguard'] },
  { id: 'reef',   name: 'Coral Reef',    icon: '≈', sky: ['#19b8d6', '#d8fbff'], ground: '#ffe3a3', accent: '#ef6f9c',
    cards: ['Turtle Cove', 'Pearl Diver', 'Octopus Garden', 'Coral Carnival', 'The Pearl Reef', "Diver's Treasure"] },
  { id: 'peak',   name: 'Pine Peak',     icon: '▲', sky: ['#8fd0f7', '#fff6e8'], ground: '#ffffff', accent: '#1d6fb8',
    cards: ['Cable Car Morning', 'Snowman Contest', 'The Ski Lodge', 'Penguin Parade', 'Frozen Lake', 'Golden Pines'] },
  { id: 'oasis',  name: 'Desert Oasis',  icon: '☼', sky: ['#ffb37a', '#ffe9c9'], ground: '#f7dc9a', accent: '#fb8500',
    cards: ['Pyramid Post', 'Camel Caravan', 'The Big Dune', 'Oasis Market', 'Palm Shade', 'The Treasure Map'] },
  { id: 'rocket', name: 'Rocket Bay',    icon: '★', sky: ['#a8dcff', '#fff3d6'], ground: '#cfd8dc', accent: '#e63946',
    cards: ['Launch Morning', 'Astronaut Picnic', 'Countdown Party', 'Moon Dog Day', 'Rocket Parade', 'Star Picnic'] },
  { id: 'market', name: 'Noodle Market', icon: '✿', sky: ['#ffb37a', '#ffe9c9'], ground: '#d98e5f', accent: '#e63946',
    cards: ['Lantern Lane', 'The Noodle Stall', 'Cat on the Roof', 'Dumpling Day', 'Lantern Festival', 'Tea House Cat'] },
];

// Golden-hour skies for the second printing (cards 4-6) of each destination:
// warm, never dark, so the frame stays readable at phone size.
export const GOLDEN_SKY = {
  beach: ['#ff9e6b', '#ffe9c9'], reef: ['#12a5c4', '#ffe3a3'],
  peak: ['#f7a8b8', '#fff3d6'], oasis: ['#ff8c5a', '#ffedb8'],
  rocket: ['#f7a8b8', '#ffe9c9'], market: ['#ff8c5a', '#ffedb8'],
};

export const MODES = [
  { id: 'campaign', name: 'CAMPAIGN',    desc: '36 postcards, stamp them all' },
  { id: 'rush',     name: 'RUSH HOUR',   desc: '90 seconds per postcard' },
  { id: 'zen',      name: 'ZEN POST',    desc: 'No timer, endless hints' },
  { id: 'mirror',   name: 'MIRROR MAIL', desc: 'Postcards swap sides!' },
  { id: 'duel',     name: 'DUEL 2P',     desc: 'Mouse vs keyboard cursor' },
  { id: 'rival',    name: 'RIVAL RACE',  desc: 'Beat Pip the Pigeon' },
  { id: 'nameit',   name: 'NAME IT!',    desc: 'Name every misprint for +200' },
];

export const MEDALS = [
  'First Stamp', 'Sharp Eyes', 'Combo x5', 'No Hints', 'Flawless', 'Speed Post',
  'Beach Ace', 'Reef Ranger', 'Peak Pro', 'Oasis Ace', 'Rocket Star',
  'Market Master', 'Pip Beater', 'Postcard Legend',
  'Golden Postmark', 'Name Spotter', 'Mirror Master', 'Duel Winner',
  'Zen Master', 'World Tour',
];

// Misprints per postcard: 36 cards, 342 total, difficulty climbs inside
// each destination from a gentle 7 to a fiendish 12.
export const DIFF_COUNTS = Array.from({ length: 36 }, (_, i) => 7 + (i % 6));
export const TOTAL_DIFFS = DIFF_COUNTS.reduce((a, b) => a + b, 0); // 342

// Ten misprint types: the press can do ten different wrong things.
export const DIFF_TYPES = ['colour', 'vanish', 'appear', 'move', 'swap',
  'flip', 'face', 'sign', 'size', 'shrink'];

export const KIND_NAMES = {
  sun: 'sun', cloud: 'cloud', bird: 'bird', kite: 'kite', balloon: 'balloon',
  pine: 'pine tree', palm: 'palm tree', tree: 'tree', bush: 'bush', flower: 'flower',
  rock: 'rock', house: 'house', tent: 'tent', umbrella: 'umbrella', boat: 'boat',
  surfboard: 'surfboard', bucket: 'bucket', crab: 'crab', starfish: 'starfish',
  shell: 'shell', snowman: 'snowman', cablecar: 'cable car', pumpkin: 'pumpkin',
  tractor: 'tractor', barn: 'barn', pig: 'pig', cow: 'cow', scarecrow: 'scarecrow',
  rocket: 'rocket', planet: 'planet', giraffe: 'giraffe', elephant: 'elephant',
  lion: 'lion', jeep: 'jeep', lantern: 'lantern', stall: 'stall', cat: 'cat',
  dog: 'dog', pigeon: 'pigeon', sign: 'sign', lamp: 'lamp', barrel: 'barrel',
  crate: 'crate', person: 'friend', bunting: 'bunting', penguin: 'penguin',
  gift: 'parcel', snowflake: 'snowflake', grass: 'grass tuft', flag: 'flag',
  bowl: 'noodle bowl', telescope: 'telescope', mushroom: 'mushroom',
  turtle: 'turtle', fish: 'fish', coral: 'coral', octopus: 'octopus',
  chest: 'treasure chest', bubble: 'bubble', seaweed: 'seaweed',
  camel: 'camel', cactus: 'cactus', pyramid: 'pyramid', pearl: 'pearl',
};

export function storyFor(type, kind) {
  const n = KIND_NAMES[kind] || kind;
  switch (type) {
    case 'colour': return `The ${n} changed colour!`;
    case 'vanish': return `The ${n} vanished!`;
    case 'appear': return `A ${n} appeared!`;
    case 'move':   return `The ${n} wandered off!`;
    case 'swap':   return `Two neighbours swapped places!`;
    case 'flip':   return `The ${n} turned around!`;
    case 'face':   return `The ${n} pulled a face!`;
    case 'sign':   return `The sign tells lies!`;
    case 'size':   return `The ${n} grew bigger!`;
    case 'shrink': return `The ${n} shrank smaller!`;
    default:       return `Something changed!`;
  }
}

// Deterministic RNG so every postcard is the same fair puzzle on every machine.
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
