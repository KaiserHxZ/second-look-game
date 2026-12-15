// main.js — boot, screens (menu / play / pause / complete / victory),
// progression, keyboard, and deterministic ?shot= states for screenshots.
import { LEVELS, rankTitle } from './levels.js';
import { LevelGame } from './engine.js';
import { sound } from './audio.js';
import { W, H } from './paint.js';

const app = document.getElementById('app');
const progress = {
  unlocked: 1,
  stars: LEVELS.map(() => 0),
  best: LEVELS.map(() => 0),
};
let game = null;
let currentLevel = 0;

function clearApp() {
  if (game) { game.destroy(); game = null; }
  app.innerHTML = '';
  document.querySelectorAll('.overlay').forEach((o) => o.remove());
}

function starRow(n, cls = 'stars') {
  let html = `<div class="${cls}">`;
  for (let i = 0; i < 3; i++) {
    html += `<span class="${i < n ? 'on' : 'off'}" style="animation-delay:${0.15 + i * 0.18}s">★</span>`;
  }
  return html + '</div>';
}

// ---------- menu ----------
function showMenu() {
  clearApp();
  const menu = document.createElement('div');
  menu.id = 'menu';
  menu.innerHTML = `
    <div class="title">Second <span class="eye">Look</span></div>
    <div class="tagline">Four paintings, each hung twice. One of them is lying.</div>
    <div class="levels"></div>
    <div class="howto">
      Spot every difference between the two panels before the clock runs out.<br>
      Click either painting to mark a find · a miss costs 5 seconds · hints cost 50 points.<br>
      <kbd>H</kbd> hint &nbsp;<kbd>R</kbd> restart &nbsp;<kbd>Esc</kbd> pause &nbsp;·&nbsp; fewer misses, more stars ★
    </div>`;
  const levelsEl = menu.querySelector('.levels');
  LEVELS.forEach((level, i) => {
    const locked = i >= progress.unlocked;
    const card = document.createElement('button');
    card.className = 'level-card';
    card.disabled = locked;
    const thumb = document.createElement('canvas');
    thumb.width = W;
    thumb.height = H;
    level.draw(thumb.getContext('2d'), new Set());
    card.appendChild(thumb);
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.innerHTML = `
      <div class="name">${locked ? '🔒 ' : ''}${level.name}</div>
      <div class="desc">${level.tagline} · ${level.diffs.length} differences · ${Math.floor(level.time / 60)}:${String(level.time % 60).padStart(2, '0')}</div>
      ${starRow(progress.stars[i], 'cardstars')}`;
    card.appendChild(meta);
    card.addEventListener('click', () => { sound.unlock(); sound.click(); startLevel(i); });
    levelsEl.appendChild(card);
  });
  app.appendChild(menu);
}

// ---------- play ----------
function startLevel(index) {
  clearApp();
  currentLevel = index;
  game = new LevelGame(LEVELS[index], index, LEVELS.length, {
    totalLevels: LEVELS.length,
    onComplete: showComplete,
    onTimeout: showTimeout,
    onPause: togglePause,
    onMute: (btn) => { btn.textContent = sound.toggleMute() ? '✕' : '♪'; },
  });
  game.mount(app);
}

function overlay(html) {
  document.querySelectorAll('.overlay').forEach((o) => o.remove());
  const el = document.createElement('div');
  el.className = 'overlay';
  el.innerHTML = `<div class="card">${html}</div>`;
  document.body.appendChild(el);
  return el;
}

function togglePause() {
  if (!game || game.over) return;
  if (document.querySelector('.overlay')) {
    document.querySelector('.overlay').remove();
    game.setPaused(false);
    return;
  }
  game.setPaused(true);
  const el = overlay(`
    <h2>Paused</h2>
    <div class="sub">The paintings aren't going anywhere.</div>
    <div class="row">
      <button class="btn big teal" id="resume-btn">Resume</button>
      <button class="btn big ghost" id="restart-btn">Restart</button>
      <button class="btn big ghost" id="quit-btn">Gallery</button>
    </div>`);
  el.querySelector('#resume-btn').onclick = togglePause;
  el.querySelector('#restart-btn').onclick = () => startLevel(currentLevel);
  el.querySelector('#quit-btn').onclick = showMenu;
}

function showComplete(result) {
  const i = currentLevel;
  progress.stars[i] = Math.max(progress.stars[i], result.stars);
  progress.best[i] = Math.max(progress.best[i], result.score);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, i + 2));
  const last = i === LEVELS.length - 1;
  const el = overlay(`
    <h2>${result.level.name} — solved!</h2>
    ${starRow(result.stars)}
    <div class="breakdown">
      <div><span>Differences found</span><b>${result.level.diffs.length} / ${result.level.diffs.length}</b></div>
      <div><span>Time bonus (${Math.ceil(result.timeLeft)}s left)</span><b>+${result.timeBonus}</b></div>
      <div><span>Misses</span><b>${result.mistakes}</b></div>
      <div><span>Hints used</span><b>${result.hintsUsed}</b></div>
      <div class="total"><span>Score</span><b>${result.score}</b></div>
    </div>
    <div class="row">
      ${last
        ? '<button class="btn big teal" id="next-btn">See your rank</button>'
        : '<button class="btn big teal" id="next-btn">Next painting →</button>'}
      <button class="btn big ghost" id="replay-btn">Replay</button>
      <button class="btn big ghost" id="menu-btn">Gallery</button>
    </div>`);
  el.querySelector('#next-btn').onclick = () => (last ? showVictory() : startLevel(i + 1));
  el.querySelector('#replay-btn').onclick = () => startLevel(i);
  el.querySelector('#menu-btn').onclick = showMenu;
}

function showTimeout(g) {
  const left = g.level.diffs.length - g.found.size;
  const el = overlay(`
    <h2>Time's up!</h2>
    <div class="sub">${left} difference${left === 1 ? '' : 's'} still hiding in
      <b>${g.level.name}</b>. The second look is the charm.</div>
    <div class="row">
      <button class="btn big teal" id="retry-btn">Try again</button>
      <button class="btn big ghost" id="menu-btn">Gallery</button>
    </div>`);
  el.querySelector('#retry-btn').onclick = () => startLevel(currentLevel);
  el.querySelector('#menu-btn').onclick = showMenu;
}

function showVictory() {
  clearApp();
  const totalScore = progress.best.reduce((a, b) => a + b, 0);
  const totalStars = progress.stars.reduce((a, b) => a + b, 0);
  const menu = document.createElement('div');
  menu.id = 'menu';
  menu.innerHTML = `
    <div class="title">Gallery <span class="eye">Complete</span></div>
    <div class="tagline">Every lying painting, caught.</div>
    ${starRow(Math.min(3, Math.round(totalStars / 4)))}
    <div class="breakdown">
      ${LEVELS.map((l, i) => `<div><span>${l.name}</span><b>${'★'.repeat(progress.stars[i])}${'☆'.repeat(3 - progress.stars[i])} · ${progress.best[i]}</b></div>`).join('')}
      <div class="total"><span>Total score</span><b>${totalScore}</b></div>
    </div>
    <div class="tagline">Rank: <b>${rankTitle(totalScore, totalStars)}</b></div>
    <div class="row"><button class="btn big teal" id="again-btn">Back to the gallery</button></div>`;
  menu.querySelector('#again-btn').onclick = showMenu;
  app.appendChild(menu);
}

// ---------- keyboard ----------
document.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (!game) return;
  if (key === 'h') game.useHint();
  else if (key === 'r') startLevel(currentLevel);
  else if (key === 'escape' || key === 'p') togglePause();
});

// ---------- deterministic screenshot states (?shot=...) ----------
function shotState(name) {
  if (name === 'menu') {
    progress.unlocked = 3;
    progress.stars = [3, 2, 0, 0];
    showMenu();
    return true;
  }
  if (name === 'cover') {
    startLevel(1); // Night Market, the richest scene
    game.setPaused(true);
    game.timeLeft = 96;
    game.score = 40;
    ['lantern', 'steamers', 'awning', 'cat', 'fish'].forEach((id) =>
      game.registerFind(game.level.diffs.find((d) => d.id === id), true));
    game.score = 540;
    game.refresh();
    return true;
  }
  if (name === 'hint') {
    startLevel(3); // Mountain Train Station, timer critical
    game.setPaused(true);
    game.timeLeft = 24;
    ['flag', 'pine', 'suitcase'].forEach((id) =>
      game.registerFind(game.level.diffs.find((d) => d.id === id), true));
    game.mistakes = 2;
    game.score = 310;
    game.hintAt(game.level.diffs.find((d) => d.id === 'clock'));
    game.refresh();
    return true;
  }
  if (name === 'complete') {
    startLevel(2); // Botanical Garden solved with three stars
    game.setPaused(true);
    game.timeLeft = 47;
    const diffs = game.level.diffs;
    diffs.slice(0, -1).forEach((d) => game.registerFind(d, true));
    game.score = 900;
    game.setPaused(false);
    game.registerFind(diffs[diffs.length - 1], true);
    return true;
  }
  return false;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!shot || !shotState(shot)) showMenu();
