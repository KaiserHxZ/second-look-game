// effects.js — DOM overlays on the panels: found rings, hint glow,
// miss crosses and score floaters. Positions are percentages of the
// 640x480 scene space so they track any panel size.
import { W, H } from './paint.js';

const pct = (v, total) => `${(v / total) * 100}%`;

export function addMarker(panel, diff) {
  const el = document.createElement('div');
  el.className = 'marker';
  el.dataset.diff = diff.id;
  const d = diff.r * 2;
  el.style.left = pct(diff.x, W);
  el.style.top = pct(diff.y, H);
  el.style.width = pct(d, W);
  el.style.aspectRatio = '1';
  el.innerHTML = '<div class="ring"></div><div class="tick">✓</div>';
  panel.appendChild(el);
  return el;
}

export function showHintGlow(panels, diff, ms = 1600) {
  const glows = panels.map((panel) => {
    const el = document.createElement('div');
    el.className = 'hint-glow';
    const d = diff.r * 3.4;
    el.style.left = pct(diff.x, W);
    el.style.top = pct(diff.y, H);
    el.style.width = pct(d, W);
    el.style.aspectRatio = '1';
    panel.appendChild(el);
    return el;
  });
  setTimeout(() => glows.forEach((g) => g.remove()), ms);
}

export function showMiss(panel, x, y) {
  const el = document.createElement('div');
  el.className = 'miss-x';
  el.textContent = '✕';
  el.style.left = pct(x, W);
  el.style.top = pct(y, H);
  panel.appendChild(el);
  panel.classList.remove('shake');
  void panel.offsetWidth;
  panel.classList.add('shake');
  setTimeout(() => el.remove(), 700);
}

export function showFloater(panel, x, y, text, penalty = false) {
  const el = document.createElement('div');
  el.className = 'floater' + (penalty ? ' penalty' : '');
  el.textContent = text;
  el.style.left = pct(x, W);
  el.style.top = pct(y, H);
  panel.appendChild(el);
  setTimeout(() => el.remove(), 1050);
}
