// engine.js — one level in play: two framed panels, click hunting,
// countdown, scoring, hints, mistakes. Rendering of the paintings is
// delegated to each scene's draw(); overlays live in effects.js.
import { W, H } from './paint.js';
import { addMarker, showHintGlow, showMiss, showFloater } from './effects.js';
import { buildHud, updateHud } from './hud.js';
import { sound } from './audio.js';

export const FIND_POINTS = 100;
export const MISS_TIME_PENALTY = 5;
export const HINT_COST = 50;

export class LevelGame {
  constructor(level, levelIndex, totalLevels, callbacks) {
    this.level = level;
    this.levelIndex = levelIndex;
    this.callbacks = callbacks; // { onComplete(result), onTimeout(), onPause(), onMute() }
    this.found = new Set();
    this.score = 0;
    this.mistakes = 0;
    this.hintsUsed = 0;
    this.hintsLeft = level.hints;
    this.timeLeft = level.time;
    this.combo = 0;
    this.paused = false;
    this.over = false;
    this.lastTickSecond = Math.ceil(level.time);
    this.raf = null;
    this.lastFrame = null;
  }

  mount(app) {
    this.hudRoot = buildHud(this.level, this.levelIndex, this.callbacks.totalLevels, {
      onHint: () => this.useHint(),
      onPause: () => this.callbacks.onPause(),
      onMute: () => this.callbacks.onMute(this.hudRoot.querySelector('#mute-btn')),
    });
    app.appendChild(this.hudRoot);

    const stage = document.createElement('div');
    stage.id = 'stage';
    this.panels = [this.makePanel('Original'), this.makePanel('Second look')];
    this.panels.forEach((p) => stage.appendChild(p.frame));
    app.appendChild(stage);

    const foot = document.createElement('div');
    foot.id = 'footbar';
    foot.innerHTML = `
      <div>Click a difference on <b>either</b> painting · a miss costs ${MISS_TIME_PENALTY}s</div>
      <div><kbd>H</kbd> hint &nbsp;<kbd>R</kbd> restart &nbsp;<kbd>Esc</kbd> pause</div>`;
    app.appendChild(foot);

    this.paintPanels();
    this.refresh();
    this.startClock();
  }

  makePanel(plateText) {
    const frame = document.createElement('div');
    frame.className = 'frame';
    frame.innerHTML = `<div class="mat"><div class="panel"></div></div>
      <div class="plate">${plateText}</div>`;
    const panel = frame.querySelector('.panel');
    const canvas = document.createElement('canvas');
    canvas.width = W * 2;
    canvas.height = H * 2;
    panel.appendChild(canvas);
    panel.addEventListener('click', (ev) => this.onPanelClick(panel, ev));
    return { frame, panel, canvas };
  }

  paintPanels() {
    const muts = [new Set(), new Set(this.level.diffs.map((d) => d.id))];
    this.panels.forEach(({ canvas }, i) => {
      const ctx = canvas.getContext('2d');
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      this.level.draw(ctx, muts[i]);
    });
  }

  refresh() {
    updateHud(this.hudRoot, this);
  }

  startClock() {
    const step = (now) => {
      if (this.over) return;
      if (this.lastFrame != null && !this.paused) {
        this.timeLeft -= (now - this.lastFrame) / 1000;
        const whole = Math.ceil(this.timeLeft);
        if (whole !== this.lastTickSecond) {
          this.lastTickSecond = whole;
          if (whole <= 10 && whole > 0) sound.tick();
        }
        if (this.timeLeft <= 0) {
          this.timeLeft = 0;
          this.refresh();
          this.finish(false);
          return;
        }
        this.refresh();
      }
      this.lastFrame = now;
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  destroy() {
    this.over = true;
    if (this.raf) cancelAnimationFrame(this.raf);
  }

  setPaused(paused) {
    this.paused = paused;
    this.lastFrame = null;
  }

  onPanelClick(panel, ev) {
    if (this.over || this.paused) return;
    sound.unlock();
    const box = panel.getBoundingClientRect();
    const x = ((ev.clientX - box.left) / box.width) * W;
    const y = ((ev.clientY - box.top) / box.height) * H;

    const hit = this.level.diffs.find((d) =>
      !this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (hit) {
      this.registerFind(hit);
      return;
    }
    // Clicking an already-found ring is forgiven; anything else is a miss.
    const already = this.level.diffs.some((d) =>
      this.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 6);
    if (already) return;
    this.mistakes += 1;
    this.combo = 0;
    this.timeLeft = Math.max(0, this.timeLeft - MISS_TIME_PENALTY);
    sound.miss();
    showMiss(panel, x, y);
    showFloater(panel, x, y - 26, `-${MISS_TIME_PENALTY}s`, true);
    this.refresh();
    if (this.timeLeft <= 0) this.finish(false);
  }

  registerFind(diff, silent = false) {
    this.found.add(diff.id);
    const gained = FIND_POINTS + this.combo * 10;
    this.score += gained;
    this.combo += 1;
    this.panels.forEach(({ panel }) => addMarker(panel, diff));
    if (!silent) {
      sound.find(this.combo);
      showFloater(this.panels[1].panel, diff.x, diff.y - diff.r - 8, `+${gained}`);
    }
    this.refresh();
    if (this.found.size === this.level.diffs.length) this.finish(true);
  }

  useHint() {
    if (this.over || this.paused || this.hintsLeft <= 0) return;
    const remaining = this.level.diffs.filter((d) => !this.found.has(d.id));
    if (!remaining.length) return;
    const pick = remaining[Math.floor(Math.random() * remaining.length)];
    this.hintAt(pick);
  }

  hintAt(diff) {
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.score = Math.max(0, this.score - HINT_COST);
    sound.hint();
    showHintGlow(this.panels.map((p) => p.panel), diff);
    this.refresh();
  }

  finish(won) {
    if (this.over) return;
    this.over = true;
    if (this.raf) cancelAnimationFrame(this.raf);
    if (!won) {
      sound.lose();
      this.callbacks.onTimeout(this);
      return;
    }
    const timeBonus = Math.round(this.timeLeft) * 2;
    this.score += timeBonus;
    sound.win();
    const stars =
      1 +
      (this.mistakes <= 2 && this.hintsUsed <= 1 ? 1 : 0) +
      (this.mistakes === 0 && this.hintsUsed === 0 && this.timeLeft > this.level.time * 0.25 ? 1 : 0);
    this.callbacks.onComplete({
      level: this.level,
      score: this.score,
      timeBonus,
      timeLeft: this.timeLeft,
      mistakes: this.mistakes,
      hintsUsed: this.hintsUsed,
      stars,
    });
  }
}
