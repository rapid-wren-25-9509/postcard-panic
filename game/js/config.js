// POSTCARD PANIC! — shared constants, palette, destinations, modes, medals.
export const W = 1280, H = 720;
export const PANEL = { w: 578, h: 522, y: 68, lx: 12, rx: 690 };
export const SPINE_X = 640;

export const PAL = {
  ink: '#26324a', paper: '#fff7e6', cream: '#ffedb8', gold: '#ffb703',
  red: '#e63946', blue: '#1d6fb8', teal: '#12a594', green: '#43aa4e',
  orange: '#fb8500', pink: '#ef6f9c', purple: '#7b5ea7', brown: '#8a5a33',
  navy: '#173a5e', skyTop: '#7ec8f7', skyBot: '#dff4ff',
};

export const DESTINATIONS = [
  { id: 'beach',  name: 'Sunny Beach',   icon: '☀', sky: ['#6ec6f5', '#e8fbff'], ground: '#f7dc9a', accent: '#e63946',
    cards: ['Seashell Cove', 'The Big Umbrella', 'Crab Parade'] },
  { id: 'reef',   name: 'Coral Reef',    icon: '≈', sky: ['#19b8d6', '#b8f4ff'], ground: '#ffe3a3', accent: '#ef6f9c',
    cards: ['Turtle Cove', 'Pearl Diver', 'Octopus Garden'] },
  { id: 'peak',   name: 'Pine Peak',     icon: '▲', sky: ['#8fd0f7', '#ffffff'], ground: '#ffffff', accent: '#1d6fb8',
    cards: ['Cable Car Morning', 'Snowman Contest', 'The Ski Lodge'] },
  { id: 'oasis',  name: 'Desert Oasis',  icon: '☼', sky: ['#ffb37a', '#ffe9c9'], ground: '#f7dc9a', accent: '#fb8500',
    cards: ['Pyramid Post', 'Camel Caravan', 'The Big Dune'] },
  { id: 'rocket', name: 'Rocket Bay',    icon: '★', sky: ['#a8dcff', '#eafcff'], ground: '#cfd8dc', accent: '#e63946',
    cards: ['Launch Morning', 'Astronaut Picnic', 'Countdown Party'] },
  { id: 'market', name: 'Noodle Market', icon: '✿', sky: ['#ffb37a', '#ffe9c9'], ground: '#d98e5f', accent: '#e63946',
    cards: ['Lantern Lane', 'The Noodle Stall', 'Cat on the Roof'] },
];

export const MODES = [
  { id: 'campaign', name: 'CAMPAIGN',    desc: '18 postcards, stamp them all' },
  { id: 'rush',     name: 'RUSH HOUR',   desc: '90 seconds per postcard' },
  { id: 'zen',      name: 'ZEN POST',    desc: 'No timer, endless hints' },
  { id: 'mirror',   name: 'MIRROR MAIL', desc: 'Postcards swap sides!' },
  { id: 'duel',     name: 'DUEL 2P',     desc: 'Mouse vs keyboard cursor' },
  { id: 'rival',    name: 'RIVAL RACE',  desc: 'Beat Pip the Pigeon' },
];

export const MEDALS = [
  'First Stamp', 'Sharp Eyes', 'Combo x5', 'No Hints', 'Flawless', 'Speed Post',
  'Beach Ace', 'Reef Ranger', 'Peak Pro', 'Oasis Ace', 'Rocket Star',
  'Market Master', 'Pip Beater', 'Postcard Legend',
];

// Misprints per postcard: 18 cards, 177 total, difficulty climbs inside each destination.
export const DIFF_COUNTS = [7, 8, 9, 8, 9, 10, 9, 10, 11, 9, 10, 11, 10, 11, 12, 10, 11, 12];
export const TOTAL_DIFFS = DIFF_COUNTS.reduce((a, b) => a + b, 0); // 177

export const DIFF_TYPES = ['colour', 'vanish', 'appear', 'move', 'face', 'sign', 'size'];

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
    case 'face':   return `The ${n} pulled a face!`;
    case 'sign':   return `The sign tells lies!`;
    case 'size':   return `The ${n} grew bigger!`;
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
