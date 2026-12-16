// POSTCARD PANIC! — Name It! quiz. Every misprint you stamp in Name It mode
// asks what the press did wrong: three choices, +200 for the right name,
// the clock still running. Naming the change is the second hunt.
import { DIFF_TYPES, rng } from './config.js';

export const QUIZ_LABELS = {
  colour: '🎨 Colour changed',
  vanish: '👻 It vanished',
  appear: '✨ It appeared',
  move:   '🚶 It wandered off',
  swap:   '🔀 They swapped',
  flip:   '↩️ It turned around',
  face:   '😜 Face changed',
  sign:   '🪧 Sign tells lies',
  size:   '🔎 It grew bigger',
  shrink: '🔍 It shrank smaller',
};

// Three choices for one misprint type, shuffled deterministically from the
// card seed so a replay asks the same fair question in the same order.
export function makeQuiz(type, seed) {
  const r = rng(seed);
  const wrong = DIFF_TYPES.filter((t) => t !== type);
  for (let i = wrong.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [wrong[i], wrong[j]] = [wrong[j], wrong[i]];
  }
  const choices = [type, wrong[0], wrong[1]];
  for (let i = choices.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return { type, choices, answer: choices.indexOf(type) };
}
