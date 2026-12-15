// scene-station.js — Level 4: "Mountain Train Station" (the finale).
import { W, H, rng, sky, rect, rrect, circle, ellipse, poly, line, text, glow, bird } from './paint.js';

export const station = {
  id: 'station',
  name: 'Mountain Train Station',
  tagline: 'Level 4 · last train up',
  time: 120,
  hints: 2,
  diffs: [
    { id: 'clock', x: 320, y: 196, r: 34, label: 'Station clock shows a new time' },
    { id: 'sign', x: 320, y: 256, r: 38, label: 'Station name lost a letter' },
    { id: 'passenger', x: 469, y: 326, r: 30, label: 'A passenger vanished' },
    { id: 'suitcase', x: 150, y: 416, r: 32, label: 'Suitcase changed color' },
    { id: 'pine', x: 84, y: 300, r: 34, label: 'A young pine is missing' },
    { id: 'snowcap', x: 140, y: 104, r: 38, label: 'Snowcap shrank' },
    { id: 'lamp', x: 566, y: 272, r: 30, label: 'Platform lamp went out' },
    { id: 'flag', x: 336, y: 112, r: 30, label: 'Roof flag changed color' },
    { id: 'poster', x: 516, y: 392, r: 32, label: 'Poster peak changed color' },
    { id: 'newspaper', x: 238, y: 400, r: 30, label: 'Newspaper left the bench' },
    { id: 'smoke', x: 268, y: 218, r: 32, label: 'A smoke puff is missing' },
    { id: 'wheel', x: 362, y: 382, r: 30, label: 'Wheel hub changed color' },
  ],
  draw(ctx, mut) {
    sky(ctx, [[0, '#8ec9e8'], [0.55, '#cdeef5'], [1, '#fdeed3']]);
    glow(ctx, 64, 52, 80, 'rgba(255,240,180,0.9)');
    circle(ctx, 64, 52, 24, '#fff3b0');
    bird(ctx, 470, 70, 12, '#4a6a7a');
    bird(ctx, 508, 92, 10, '#4a6a7a');
    bird(ctx, 436, 96, 9, '#4a6a7a');

    // mountains (diff: snowcap)
    poly(ctx, [[-20, 320], [140, 84], [300, 320]], '#7d93ad');
    poly(ctx, [[60, 320], [140, 190], [220, 320]], 'rgba(90,115,145,0.55)');
    const cap = mut.has('snowcap') ? 26 : 44;
    poly(ctx, [[140 - cap, 84 + cap * 1.35], [140, 84], [140 + cap, 84 + cap * 1.35],
      [140 + cap * 0.45, 84 + cap * 1.05], [140, 84 + cap * 1.5], [140 - cap * 0.45, 84 + cap * 1.05]], '#ffffff');
    poly(ctx, [[330, 320], [520, 120], [660, 320]], '#8fa8c0');
    poly(ctx, [[476, 168], [520, 120], [564, 168], [540, 154], [520, 176], [498, 154]], '#ffffff');
    poly(ctx, [[210, 320], [360, 176], [500, 320]], '#a8bfd4');

    // pine forest band
    const pine = (x, y, s, c = '#2e6b4f') => {
      rect(ctx, x - 3 * s, y - 14 * s, 6 * s, 14 * s, '#5b3a24');
      poly(ctx, [[x - 22 * s, y - 10 * s], [x + 22 * s, y - 10 * s], [x, y - 52 * s]], c);
      poly(ctx, [[x - 17 * s, y - 34 * s], [x + 17 * s, y - 34 * s], [x, y - 72 * s]], c);
      poly(ctx, [[x - 12 * s, y - 56 * s], [x + 12 * s, y - 56 * s], [x, y - 90 * s]], c);
    };
    const r = rng(53);
    for (let i = 0; i < 16; i++) pine(16 + i * 42 + r() * 14, 330, 0.55 + r() * 0.4, i % 3 ? '#2e6b4f' : '#35785a');
    // the young pine that can vanish (diff: pine)
    if (!mut.has('pine')) pine(84, 352, 0.85, '#2e6b4f');
    pine(610, 356, 0.95);
    pine(36, 360, 1.05);

    // station building
    rect(ctx, 196, 216, 248, 128, '#f4e3c8');
    for (let i = 0; i < 7; i++) rect(ctx, 196, 232 + i * 16, 248, 2, 'rgba(160,120,80,0.35)');
    poly(ctx, [[182, 220], [320, 150], [458, 220]], '#a44a3f');
    poly(ctx, [[182, 220], [320, 150], [458, 220], [446, 220], [320, 162], [194, 220]], '#8c3d33');
    // roof flag (diff: flag)
    line(ctx, 320, 150, 320, 104, '#5b3a24', 4);
    poly(ctx, [[320, 104], [352, 112], [320, 122]], mut.has('flag') ? '#1b998b' : '#e4572e');
    // clock (diff: clock — hands move)
    circle(ctx, 320, 196, 30, '#fffdf6');
    ctx.beginPath(); ctx.arc(320, 196, 30, 0, Math.PI * 2);
    ctx.strokeStyle = '#5b3a24'; ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      circle(ctx, 320 + Math.cos(a) * 23, 196 + Math.sin(a) * 23, 2.2, '#5b3a24');
    }
    const hourA = mut.has('clock') ? -0.5 : -2.2;
    const minA = mut.has('clock') ? 2.4 : 0.5;
    line(ctx, 320, 196, 320 + Math.cos(hourA) * 14, 196 + Math.sin(hourA) * 14, '#3a2a1e', 5);
    line(ctx, 320, 196, 320 + Math.cos(minA) * 21, 196 + Math.sin(minA) * 21, '#3a2a1e', 3.5);
    circle(ctx, 320, 196, 3.5, '#e4572e');
    // station name sign (diff: sign) — hung under the eaves, left of clock tower
    rrect(ctx, 216, 238, 208, 34, 7, '#31435c');
    text(ctx, mut.has('sign') ? 'SUMIT' : 'SUMMIT', 320, 256, 24, '#ffe9c4');
    // door + windows
    rrect(ctx, 298, 290, 44, 54, 16, '#5b3a24');
    circle(ctx, 334, 318, 3.5, '#f2b134');
    const win = (x) => {
      rrect(ctx, x, 288, 40, 40, 5, '#ffe9a8');
      rect(ctx, x + 18, 288, 4, 40, '#5b3a24');
      rect(ctx, x, 306, 40, 4, '#5b3a24');
      rrect(ctx, x - 3, 285, 46, 46, 6, 'rgba(0,0,0,0)');
      ctx.strokeStyle = '#5b3a24'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(x, 288, 40, 40, 5); ctx.stroke();
    };
    win(222);
    win(378);
    // flower boxes
    for (const fx of [222, 378]) {
      rect(ctx, fx - 2, 330, 44, 10, '#a44a3f');
      for (let i = 0; i < 5; i++) circle(ctx, fx + 4 + i * 9, 328, 4.5, i % 2 ? '#ef7aa0' : '#e4572e');
    }

    // platform + tracks
    rect(ctx, 0, 344, W, 62, '#cbb59a');
    rect(ctx, 0, 344, W, 8, '#e2d0b4');
    const r2 = rng(9);
    for (let i = 0; i < 40; i++) rect(ctx, r2() * W, 358 + r2() * 40, 16, 2.5, 'rgba(120,95,70,0.3)');
    rect(ctx, 0, 406, W, 74, '#8a7a68');
    for (let x = 6; x < W; x += 34) rect(ctx, x, 424, 22, 9, '#5b4632');
    rect(ctx, 0, 420, W, 5, '#d8dde2');
    rect(ctx, 0, 438, W, 5, '#d8dde2');

    // train: locomotive + carriage on the right
    const wheel = (x, y, rad, hub) => {
      circle(ctx, x, y, rad, '#31435c');
      circle(ctx, x, y, rad - 5, '#5a6b7d');
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4 + 0.4;
        line(ctx, x - Math.cos(a) * (rad - 6), y - Math.sin(a) * (rad - 6),
          x + Math.cos(a) * (rad - 6), y + Math.sin(a) * (rad - 6), '#31435c', 4);
      }
      circle(ctx, x, y, 6, hub);
    };
    // carriage
    rrect(ctx, 396, 286, 150, 78, 10, '#7d5ba6');
    rect(ctx, 396, 286, 150, 16, '#654a8a');
    rect(ctx, 396, 346, 150, 8, '#f2b134');
    const carriageWin = (x, passenger) => {
      rrect(ctx, x, 310, 34, 32, 6, '#ffe9a8');
      if (passenger) {
        circle(ctx, x + 17, 326, 8, '#f2c49b');
        poly(ctx, [[x + 6, 342], [x + 28, 342], [x + 24, 332], [x + 10, 332]], '#31435c');
        poly(ctx, [[x + 8, 320], [x + 26, 320], [x + 17, 310]], '#e4572e');
      }
      ctx.strokeStyle = '#4a3670'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.roundRect(x, 310, 34, 32, 6); ctx.stroke();
    };
    carriageWin(408, true);
    carriageWin(452, !mut.has('passenger'));
    carriageWin(496, true);
    wheel(428, 382, 17, '#f2b134');
    wheel(514, 382, 17, '#f2b134');
    // locomotive front (left of carriage, partly behind platform props)
    rrect(ctx, 268, 300, 124, 64, 10, '#a44a3f');
    rect(ctx, 268, 300, 124, 14, '#8c3d33');
    rrect(ctx, 336, 262, 56, 44, 7, '#a44a3f');
    rrect(ctx, 346, 270, 36, 28, 5, '#ffe9a8');
    rect(ctx, 282, 268, 20, 36, '#31435c');
    rect(ctx, 276, 260, 32, 12, '#31435c');
    circle(ctx, 278, 330, 10, '#ffe9a8');
    glow(ctx, 278, 330, 30, 'rgba(255,233,168,0.7)');
    wheel(306, 382, 19, '#f2b134');
    wheel(362, 382, 19, mut.has('wheel') ? '#e4572e' : '#f2b134');
    line(ctx, 306, 382, 362, 382, '#d8dde2', 5);
    // smoke puffs (diff: smoke — middle puff missing)
    circle(ctx, 292, 240, 13, 'rgba(255,255,255,0.92)');
    if (!mut.has('smoke')) circle(ctx, 268, 218, 17, 'rgba(255,255,255,0.85)');
    circle(ctx, 238, 192, 21, 'rgba(255,255,255,0.7)');
    circle(ctx, 204, 164, 25, 'rgba(255,255,255,0.5)');

    // platform lamp (diff: lamp)
    line(ctx, 566, 406, 566, 292, '#31435c', 6);
    if (!mut.has('lamp')) glow(ctx, 566, 280, 42, 'rgba(255,220,150,0.8)');
    circle(ctx, 566, 280, 11, mut.has('lamp') ? '#8a97a5' : '#ffe9a8');
    poly(ctx, [[550, 274], [582, 274], [566, 256]], '#31435c');
    line(ctx, 566, 292, 566, 406, '#31435c', 6);

    // bench + newspaper (diff: newspaper)
    rect(ctx, 196, 392, 96, 9, '#8a5a33');
    rect(ctx, 196, 368, 96, 8, '#8a5a33');
    rect(ctx, 202, 401, 8, 26, '#5b3a24');
    rect(ctx, 278, 401, 8, 26, '#5b3a24');
    if (!mut.has('newspaper')) {
      poly(ctx, [[222, 392], [254, 392], [250, 378], [226, 378]], '#fffdf6');
      line(ctx, 228, 384, 248, 384, '#8a97a5', 2.5);
      line(ctx, 228, 389, 244, 389, '#8a97a5', 2.5);
    }
    // suitcase (diff: suitcase)
    rrect(ctx, 118, 392, 64, 48, 9, mut.has('suitcase') ? '#1b998b' : '#b85c38');
    rect(ctx, 118, 410, 64, 7, 'rgba(58,42,30,0.45)');
    rect(ctx, 142, 392, 8, 48, 'rgba(58,42,30,0.35)');
    ctx.beginPath(); ctx.arc(150, 392, 14, Math.PI, 0);
    ctx.strokeStyle = '#5b3a24'; ctx.lineWidth = 5; ctx.stroke();
    circle(ctx, 132, 402, 6, '#ffe9a8');
    // poster board (diff: poster — peak color)
    rect(ctx, 490, 360, 8, 66, '#5b3a24');
    rrect(ctx, 486, 356, 62, 76, 6, '#fff6e8');
    rect(ctx, 492, 362, 50, 44, '#aee3f5');
    poly(ctx, [[494, 404], [517, 372], [540, 404]], mut.has('poster') ? '#e4572e' : '#7d93ad');
    poly(ctx, [[508, 386], [517, 372], [526, 386], [517, 381]], '#ffffff');
    text(ctx, 'SKI!', 517, 420, 16, '#a44a3f');
  },
};
