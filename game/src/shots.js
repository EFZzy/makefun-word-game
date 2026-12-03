// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh game for a fixed script, so the frame is what a short game really looks like
// and the same seed always gives the same frame. Returns the word to show typed in the box.
import { SCREEN_OVER } from './game.js';

export function stageShot(name, game) {
  const state = game.state;
  if (name !== 'play' && name !== 'end') {
    return { inputValue: '' };
  }

  game.startRound();
  if (name === 'play') {
    // Climb two steps up the first ladder, stopping before the last step, so the shot shows
    // a climb in progress: the chain, the combo, a live spark letter and a word half typed.
    let climbed = 0;
    while (climbed < 2) {
      const path = game.solutionPath();
      if (!path || path.length <= 2) break;
      game.submitWord(path[1]);
      climbed += 1;
    }
    state.timeLeft = 73.4;
    return { inputValue: state.ladder.target.slice(0, 2) };
  }

  // End scene: finish two whole ladders, then spend all three lives on nonsense words, so
  // the shot shows the real game-over screen with a real final score.
  let guard = 0;
  while (state.laddersDone < 2 && guard < 60) {
    guard += 1;
    const path = game.solutionPath();
    if (!path || path.length < 2) break;
    game.submitWord(path[1]);
    if (state.screen === SCREEN_OVER) break;
  }
  guard = 0;
  while (state.screen !== SCREEN_OVER && guard < 5) {
    guard += 1;
    game.submitWord('zzzz');
  }
  return { inputValue: '' };
}
