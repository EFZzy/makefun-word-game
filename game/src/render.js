// Drawing only, for the DOM: the game's state in, the page's text and tiles out. Screens are
// whole sections shown or hidden; the HUD, the ladder card, the chain and the messages are
// updated only when their value actually changes, so the frame loop is cheap.
import { LIVES, ROUND_SECONDS } from './config.js';
import { shortestPath } from './words.js';
import { SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './game.js';

const END_TITLES = {
  time: ['TIME’S UP!', 'The clock hit zero with ladders still to climb.'],
  lives: ['OUT OF LIVES!', 'Three wrong words ended the climb.'],
  cleared: ['EVERY LADDER CLEARED!', 'All 24 ladders, climbed one letter at a time.'],
};

function tilesHtml(word, spark) {
  return word
    .split('')
    .map((letter) => `<span class="tile${letter === spark ? ' spark' : ''}">${letter}</span>`)
    .join('');
}

export function createRenderer(game, els) {
  const state = game.state;
  let inputText = '';
  let lastScreen = '';
  let lastLadder = null;
  let totalSteps = 0;
  const cache = {};

  function setText(key, element, value) {
    if (cache[key] !== value) {
      cache[key] = value;
      element.textContent = value;
    }
  }

  function setHtml(key, element, value) {
    if (cache[key] !== value) {
      cache[key] = value;
      element.innerHTML = value;
    }
  }

  function renderTitle() {
    setText('best', els.best, String(state.best));
  }

  function renderPlay() {
    const seconds = Math.ceil(state.timeLeft);
    setText('time', els.timeText, String(seconds));
    setText('score', els.score, String(state.score));
    setText('combo', els.combo, `×${state.combo}`);
    setText('lives', els.lives, '♥'.repeat(state.lives) + '♡'.repeat(LIVES - state.lives));
    setText('best', els.best, String(state.best));
    const pct = Math.max(0, Math.min(100, (state.timeLeft / ROUND_SECONDS) * 100));
    if (cache.timePct !== pct) {
      cache.timePct = pct;
      els.timeFill.style.width = `${pct}%`;
      els.timeFill.classList.toggle('low', state.timeLeft <= 15);
    }
    if (state.ladder !== lastLadder) {
      lastLadder = state.ladder;
      const path = shortestPath(state.ladder.start, state.ladder.target);
      totalSteps = path ? path.length - 1 : 0;
      setHtml('startWord', els.startWord, tilesHtml(state.ladder.start, ''));
      setHtml('targetWord', els.targetWord, tilesHtml(state.ladder.target, state.spark));
      setText('spark', els.sparkLetter, state.spark.toUpperCase());
    }
    setText('progress', els.progress, `Step ${state.chain.length - 1} of ${totalSteps}  ·  Ladder ${state.ladderIndex + 1} of 24`);
    setHtml('currentWord', els.currentWord, tilesHtml(state.current, state.spark));
    const chainKey = state.chain.join('|');
    if (cache.chain !== chainKey) {
      cache.chain = chainKey;
      els.chain.innerHTML = state.chain
        .map((word, i) => `<span class="chain-word${i === state.chain.length - 1 ? ' latest' : ''}">${word}</span>`)
        .join('<span class="chain-word">›</span>');
    }
    if (cache.message !== state.message || cache.messageKind !== state.messageKind) {
      cache.message = state.message;
      cache.messageKind = state.messageKind;
      els.message.textContent = state.message;
      els.message.className = state.messageKind;
      els.status.textContent = state.message;
    }
    if (els.input.value !== inputText) els.input.value = inputText;
  }

  function renderOver() {
    const [title, sub] = END_TITLES[state.endReason] ?? END_TITLES.time;
    setText('endTitle', els.endTitle, title);
    setText('endSub', els.endSub, sub);
    setText('finalScore', els.finalScore, String(state.score));
    setText('best', els.best, String(state.best));
    els.newBest.hidden = !state.newBest;
    setText('statLadders', els.statLadders, String(state.laddersDone));
    setText('statWords', els.statWords, String(state.wordsFound));
    setText('statCombo', els.statCombo, String(state.bestCombo));
    setText('statHints', els.statHints, String(state.hintsUsed));
  }

  /** Paint one frame for whatever screen the game is on. */
  function render() {
    if (state.screen !== lastScreen) {
      lastScreen = state.screen;
      els.screenTitle.hidden = state.screen !== SCREEN_TITLE;
      els.screenPlay.hidden = state.screen !== SCREEN_PLAY;
      els.screenPaused.hidden = state.screen !== SCREEN_PAUSED;
      els.screenOver.hidden = state.screen !== SCREEN_OVER;
      if (state.screen === SCREEN_TITLE) els.status.textContent = 'Spark Ladder. Press Enter or Start to play.';
      if (state.screen === SCREEN_OVER) els.status.textContent = `Game over. Final score ${state.score}.`;
    }
    if (state.screen === SCREEN_TITLE) renderTitle();
    else if (state.screen === SCREEN_PLAY || state.screen === SCREEN_PAUSED) renderPlay();
    else if (state.screen === SCREEN_OVER) renderOver();
  }

  return {
    render,
    setInput(text) {
      inputText = String(text ?? '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 4);
    },
    getInput() {
      return inputText;
    },
  };
}
