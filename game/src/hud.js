// hud.js — builds and updates the top bar: pips, remaining counter,
// score, mistakes, hint button, mute, and the countdown timer bar.

export function buildHud(level, levelIndex, totalLevels, handlers) {
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div id="hud">
      <div class="brand">Second <span class="eye">Look</span></div>
      <div class="level-tag">${levelIndex + 1}/${totalLevels} · ${level.name}</div>
      <div class="pips" id="pips"></div>
      <div class="remaining"><b id="remaining-num"></b> <span id="remaining-word"></span></div>
      <div class="spacer"></div>
      <div class="stat"><div class="v" id="score-v">0</div><div class="k">Score</div></div>
      <div class="stat bad"><div class="v" id="miss-v">0</div><div class="k">Misses</div></div>
      <button class="btn teal" id="hint-btn">Hint</button>
      <button class="btn ghost icon-btn" id="pause-btn" title="Pause (Esc)">❚❚</button>
      <button class="btn ghost icon-btn" id="mute-btn" title="Sound on/off">♪</button>
    </div>
    <div id="timer-wrap">
      <div id="timer-track"><div id="timer-fill"></div></div>
      <div id="timer-text"></div>
    </div>`;
  const pips = wrap.querySelector('#pips');
  for (let i = 0; i < level.diffs.length; i++) {
    const p = document.createElement('div');
    p.className = 'pip';
    pips.appendChild(p);
  }
  wrap.querySelector('#hint-btn').addEventListener('click', handlers.onHint);
  wrap.querySelector('#pause-btn').addEventListener('click', handlers.onPause);
  wrap.querySelector('#mute-btn').addEventListener('click', handlers.onMute);
  return wrap;
}

export function updateHud(root, state) {
  const found = state.found.size;
  const total = state.level.diffs.length;
  const left = total - found;
  root.querySelectorAll('.pip').forEach((p, i) => p.classList.toggle('found', i < found));
  root.querySelector('#remaining-num').textContent = left;
  root.querySelector('#remaining-word').textContent =
    left === 1 ? 'difference left' : 'differences left';
  root.querySelector('#score-v').textContent = state.score;
  root.querySelector('#miss-v').textContent = state.mistakes;
  const hintBtn = root.querySelector('#hint-btn');
  hintBtn.textContent = `Hint ×${state.hintsLeft}`;
  hintBtn.disabled = state.hintsLeft <= 0 || left === 0;

  const secs = Math.max(0, Math.ceil(state.timeLeft));
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, '0');
  const timerText = root.querySelector('#timer-text');
  timerText.textContent = `${mm}:${ss}`;
  const frac = Math.max(0, Math.min(1, state.timeLeft / state.level.time));
  const fill = root.querySelector('#timer-fill');
  fill.style.width = `${frac * 100}%`;
  const critical = state.timeLeft <= 30;
  const low = !critical && state.timeLeft <= 60;
  fill.className = critical ? 'critical' : low ? 'low' : '';
  fill.id = 'timer-fill';
  timerText.classList.toggle('critical', critical);
}
