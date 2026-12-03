// Input only: buttons, the word box and the keyboard. Every action goes through the game's
// own methods, so a click and a keypress can never disagree about the rules.
import { SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './game.js';

export function createInput(game, renderer, els) {
  const state = game.state;

  function focusWord() {
    els.input.focus();
  }

  function start() {
    game.startRound();
    renderer.setInput('');
    focusWord();
  }

  function submitInput() {
    const word = renderer.getInput();
    if (!word) return;
    game.submitWord(word);
    renderer.setInput('');
    if (state.screen === SCREEN_PLAY) focusWord();
  }

  els.btnStart.addEventListener('click', start);
  els.btnAgain.addEventListener('click', start);
  els.btnSubmit.addEventListener('click', submitInput);
  els.btnHint.addEventListener('click', () => {
    game.useHint();
    if (state.hintWord) renderer.setInput(state.hintWord);
    focusWord();
  });
  els.btnSkip.addEventListener('click', () => {
    game.skipLadder();
    renderer.setInput('');
    focusWord();
  });
  els.btnPause.addEventListener('click', () => game.pause());
  els.btnResume.addEventListener('click', () => {
    game.resume();
    focusWord();
  });

  els.input.addEventListener('input', () => {
    renderer.setInput(els.input.value);
  });
  els.input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      submitInput();
    }
  });

  document.addEventListener('keydown', (event) => {
    const onWordBox = event.target === els.input;
    if (event.key === 'Escape' || event.key === 'p' || event.key === 'P') {
      if (state.screen === SCREEN_PLAY) game.pause();
      else if (state.screen === SCREEN_PAUSED) game.resume();
      return;
    }
    if (onWordBox) return;
    if (event.key === 'Enter' || event.key === ' ') {
      if (state.screen === SCREEN_TITLE || state.screen === SCREEN_OVER) {
        event.preventDefault();
        start();
      } else if (state.screen === SCREEN_PAUSED) {
        game.resume();
      }
    }
  });
}
