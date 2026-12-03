// The game itself, with no DOM in it: a state machine a page (or a test) drives. A round
// lasts ROUND_SECONDS; the player climbs word ladders, changing one letter at a time, until
// the clock runs out, the lives run out, or every ladder is cleared.
//
// The twist is the spark letter: each ladder has one golden letter, and any step whose word
// contains it scores double. Steps build a combo, so a clean climb pays more and more; a
// wrong word costs a life and breaks the combo. Hints cost points, skipping costs the combo.

import {
  HINT_COST,
  LADDER_BONUS,
  LADDERS,
  LIVES,
  CLEAR_BONUS,
  ROUND_SECONDS,
  STEP_BASE_POINTS,
  STEP_COMBO_POINTS,
  TIME_BONUS_SECONDS,
} from './config.js';
import { WORD_SET, isOneLetterStep, shortestPath } from './words.js';
import { createRandom, shuffled } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

export const END_TIME = 'time';
export const END_LIVES = 'lives';
export const END_CLEARED = 'cleared';

const TIERS = [8, 8, 8];

/** Pick the ladder's spark letter: a letter of the target word, drawn from the seeded rng. */
function pickSpark(target, random) {
  const letters = [...new Set(target.split(''))];
  return letters[Math.floor(random() * letters.length)];
}

export function createGame(seed) {
  const random = createRandom(seed);
  // Easy ladders first, then medium, then hard; shuffled inside each tier.
  const order = [];
  let at = 0;
  for (const size of TIERS) {
    order.push(...shuffled(LADDERS.slice(at, at + size), random));
    at += size;
  }

  const state = {
    screen: SCREEN_TITLE,
    seed,
    score: 0,
    combo: 0,
    bestCombo: 0,
    lives: LIVES,
    timeLeft: ROUND_SECONDS,
    ladderIndex: 0,
    ladder: null,
    spark: '',
    current: '',
    chain: [],
    used: new Set(),
    message: '',
    messageKind: '',
    hintWord: '',
    wordsFound: 0,
    laddersDone: 0,
    hintsUsed: 0,
    skips: 0,
    endReason: '',
    newBest: false,
    best: 0,
  };

  function beginLadder(index) {
    const ladder = order[index];
    state.ladder = ladder;
    state.spark = pickSpark(ladder.target, random);
    state.current = ladder.start;
    state.chain = [ladder.start];
    state.used = new Set([ladder.start]);
    state.hintWord = '';
  }

  function startRound() {
    state.screen = SCREEN_PLAY;
    state.score = 0;
    state.combo = 0;
    state.bestCombo = 0;
    state.lives = LIVES;
    state.timeLeft = ROUND_SECONDS;
    state.ladderIndex = 0;
    state.wordsFound = 0;
    state.laddersDone = 0;
    state.hintsUsed = 0;
    state.skips = 0;
    state.endReason = '';
    state.newBest = false;
    state.message = 'Change one letter at a time. Reach the target word!';
    state.messageKind = 'info';
    beginLadder(0);
  }

  function endRound(reason) {
    state.screen = SCREEN_OVER;
    state.endReason = reason;
    state.newBest = state.score > state.best;
    if (state.newBest) state.best = state.score;
  }

  function loseLife(message) {
    state.lives -= 1;
    state.combo = 0;
    state.message = message;
    state.messageKind = 'bad';
    if (state.lives <= 0) endRound(END_LIVES);
  }

  /** Submit a word. Returns nothing; the outcome is in state.message and the score. */
  function submitWord(raw) {
    if (state.screen !== SCREEN_PLAY) return;
    const word = String(raw ?? '').toLowerCase().replace(/[^a-z]/g, '');
    if (word.length !== 4) {
      state.message = 'Type a 4-letter word, then press Enter.';
      state.messageKind = 'info';
      return;
    }
    if (!WORD_SET.has(word)) {
      loseLife(`"${word.toUpperCase()}" is not in the word list. -1 life!`);
      return;
    }
    if (word === state.current) {
      loseLife('That is the word you are already on. -1 life!');
      return;
    }
    if (state.used.has(word)) {
      loseLife(`"${word.toUpperCase()}" is already on this ladder. -1 life!`);
      return;
    }
    if (!isOneLetterStep(state.current, word)) {
      loseLife(`"${word.toUpperCase()}" changes more than one letter. -1 life!`);
      return;
    }
    const sparked = word.includes(state.spark);
    let points = STEP_BASE_POINTS + STEP_COMBO_POINTS * state.combo;
    if (sparked) points *= 2;
    state.score += points;
    state.combo += 1;
    if (state.combo > state.bestCombo) state.bestCombo = state.combo;
    state.wordsFound += 1;
    state.current = word;
    state.chain.push(word);
    state.used.add(word);
    state.hintWord = '';
    if (word === state.ladder.target) {
      state.score += LADDER_BONUS;
      state.timeLeft = Math.min(ROUND_SECONDS, state.timeLeft + TIME_BONUS_SECONDS);
      state.laddersDone += 1;
      state.message = `LADDER DONE! ${word.toUpperCase()} reached: +${LADDER_BONUS} and +${TIME_BONUS_SECONDS}s.`;
      state.messageKind = 'good';
      state.ladderIndex += 1;
      if (state.ladderIndex >= order.length) {
        state.score += CLEAR_BONUS;
        endRound(END_CLEARED);
      } else {
        beginLadder(state.ladderIndex);
      }
      return;
    }
    state.message = sparked
      ? `${word.toUpperCase()}! Spark letter ${state.spark.toUpperCase()} — double points! +${points}`
      : `${word.toUpperCase()}! +${points}`;
    state.messageKind = 'good';
  }

  /** Reveal the next word on a shortest path to the target. Costs HINT_COST points. */
  function useHint() {
    if (state.screen !== SCREEN_PLAY) return;
    const path = shortestPath(state.current, state.ladder.target);
    if (!path || path.length < 2) return;
    state.score = Math.max(0, state.score - HINT_COST);
    state.hintWord = path[1];
    state.hintsUsed += 1;
    state.message = `Hint (-${HINT_COST}): try ${path[1].toUpperCase()}.`;
    state.messageKind = 'info';
  }

  /** Give up this ladder and move to the next one. Costs the combo, nothing else. */
  function skipLadder() {
    if (state.screen !== SCREEN_PLAY) return;
    state.combo = 0;
    state.skips += 1;
    state.message = `Skipped ${state.ladder.start.toUpperCase()} to ${state.ladder.target.toUpperCase()}. Combo reset.`;
    state.messageKind = 'info';
    state.ladderIndex += 1;
    if (state.ladderIndex >= order.length) endRound(END_CLEARED);
    else beginLadder(state.ladderIndex);
  }

  /** Advance the clock by dt seconds. Only runs while playing. */
  function tick(dt) {
    if (state.screen !== SCREEN_PLAY) return;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      endRound(END_TIME);
    }
  }

  function pause() {
    if (state.screen === SCREEN_PLAY) state.screen = SCREEN_PAUSED;
  }

  function resume() {
    if (state.screen === SCREEN_PAUSED) state.screen = SCREEN_PLAY;
  }

  /** The shortest route from the current word to the target, for hints and screenshots. */
  function solutionPath() {
    return shortestPath(state.current, state.ladder.target);
  }

  return {
    state,
    order,
    startRound,
    submitWord,
    useHint,
    skipLadder,
    tick,
    pause,
    resume,
    endRound,
    solutionPath,
  };
}
