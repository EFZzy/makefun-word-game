// Every tuning number, colour and ladder in one place. Ladders are grouped by difficulty:
// easy ladders need 3-4 steps, medium 5, hard 6. Each ladder's shortest path was found by
// breadth-first search over the word list in words.js, so every ladder is solvable and its
// length is exact. The game plays them easy first, shuffled inside each tier.

export const ROUND_SECONDS = 120;
export const LIVES = 3;
export const TIME_BONUS_SECONDS = 6;
export const LADDER_BONUS = 100;
export const CLEAR_BONUS = 500;
export const HINT_COST = 15;
export const STEP_BASE_POINTS = 20;
export const STEP_COMBO_POINTS = 10;

export const LADDERS = [
  // Easy: 3-4 steps.
  { start: 'east', target: 'west' },
  { start: 'milk', target: 'wine' },
  { start: 'fire', target: 'warm' },
  { start: 'fire', target: 'cold' },
  { start: 'gold', target: 'coin' },
  { start: 'book', target: 'moon' },
  { start: 'cake', target: 'cook' },
  { start: 'word', target: 'book' },
  // Medium: 5 steps.
  { start: 'cold', target: 'warm' },
  { start: 'head', target: 'tail' },
  { start: 'love', target: 'hate' },
  { start: 'word', target: 'game' },
  { start: 'ship', target: 'boat' },
  { start: 'seed', target: 'tree' },
  { start: 'hand', target: 'foot' },
  { start: 'rice', target: 'corn' },
  // Hard: 6 steps.
  { start: 'slow', target: 'fast' },
  { start: 'book', target: 'read' },
  { start: 'hard', target: 'soft' },
  { start: 'dust', target: 'gold' },
  { start: 'hope', target: 'fear' },
  { start: 'fall', target: 'rise' },
  { start: 'door', target: 'room' },
  { start: 'ship', target: 'sail' },
];

export const PALETTE = {
  paper: '#faf3e3',
  paperDeep: '#f3e7cf',
  ink: '#2b2118',
  muted: '#7a6a55',
  teal: '#0f766e',
  tealDeep: '#0b5a54',
  gold: '#d97706',
  goldSoft: '#fde9c8',
  red: '#b91c1c',
  redSoft: '#fbe3e3',
  green: '#15803d',
  greenSoft: '#dcf2e3',
  panel: '#fffdf6',
  line: '#e3d5b8',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'spark-ladder.best';
