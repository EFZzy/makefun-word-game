// Boot and the one loop: the clock advances in real time, the renderer paints what is there.
// The game moves between four screens: title, play, paused and game over.
//
// ?seed=N fixes the ladder order and the spark letters. ?shot=start|play|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice and sets window.__shotReady
// for a screenshot.
import { BEST_KEY } from './config.js';
import { createGame } from './game.js';
import { createRenderer } from './render.js';
import { createInput } from './input.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const els = {};
for (const id of [
  'best', 'screen-title', 'screen-play', 'screen-paused', 'screen-over',
  'time-text', 'time-fill', 'score', 'combo', 'lives',
  'start-word', 'target-word', 'spark-letter', 'progress', 'current-word',
  'message', 'chain', 'status',
  'end-title', 'end-sub', 'final-score', 'new-best',
  'stat-ladders', 'stat-words', 'stat-combo', 'stat-hints',
  'btn-start', 'btn-submit', 'btn-hint', 'btn-skip', 'btn-pause', 'btn-resume', 'btn-again',
]) {
  const key = id.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  els[key] = document.getElementById(id);
}
// The input's id is word-input; the renderer calls it `input`.
els.input = document.getElementById('word-input');

const game = createGame(seed);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

game.state.best = readBest();
const renderer = createRenderer(game, els);
createInput(game, renderer, els);

function runShot(name) {
  const staged = stageShot(name, game);
  renderer.setInput(staged.inputValue);
  let painted = 0;
  function paint() {
    renderer.render();
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  let last = performance.now();
  let wasOver = false;
  function frame(now) {
    const dt = Math.min(0.25, Math.max(0, (now - last) / 1000));
    last = now;
    game.tick(dt);
    renderer.render();
    if (game.state.screen === 'over' && !wasOver && game.state.newBest) saveBest(game.state.score);
    wasOver = game.state.screen === 'over';
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
