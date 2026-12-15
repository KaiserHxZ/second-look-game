// scene-harbor.js — Level 1: "Harbor at Dusk".
// draw(ctx, mut) paints the scene; `mut` holds the ids of differences
// that are switched ON for the right-hand panel.
import { W, H, rng, sky, rect, rrect, circle, ellipse, poly, line, text, glow, bird } from './paint.js';

export const harbor = {
  id: 'harbor',
  name: 'Harbor at Dusk',
  tagline: 'Level 1 · warm-up waters',
  time: 150,
  hints: 3,
  diffs: [
    { id: 'sun', x: 128, y: 150, r: 44, label: 'The sun sank lower' },
    { id: 'gulls', x: 478, y: 84, r: 34, label: 'A gull flew away' },
    { id: 'lighthouse', x: 566, y: 196, r: 36, label: 'Lighthouse stripe changed color' },
    { id: 'flag', x: 300, y: 238, r: 30, label: 'The mast flag is gone' },
    { id: 'window', x: 497, y: 291, r: 28, label: 'A cottage window went dark' },
    { id: 'crate', x: 103, y: 360, r: 34, label: 'Top crate missing' },
    { id: 'sign', x: 206, y: 352, r: 36, label: 'Pier number changed' },
    { id: 'buoy', x: 402, y: 428, r: 30, label: 'The buoy changed color' },
  ],
  draw(ctx, mut) {
    sky(ctx, [[0, '#3d5a80'], [0.42, '#ee9b6d'], [0.62, '#f6c177'], [1, '#f6c177']]);

    // sun + halo (diff: sun)
    const sunY = mut.has('sun') ? 176 : 150;
    glow(ctx, 128, sunY, 110, 'rgba(255,214,140,0.85)');
    circle(ctx, 128, sunY, 34, '#ffd98a');
    circle(ctx, 128, sunY, 27, '#ffe9b0');

    // clouds
    const cloud = (x, y, s, c) => {
      ellipse(ctx, x, y, 46 * s, 15 * s, c);
      ellipse(ctx, x - 30 * s, y + 5 * s, 30 * s, 11 * s, c);
      ellipse(ctx, x + 32 * s, y + 5 * s, 32 * s, 12 * s, c);
    };
    cloud(300, 74, 1, 'rgba(255,226,196,0.9)');
    cloud(508, 128, 0.8, 'rgba(255,214,182,0.85)');
    cloud(88, 60, 0.7, 'rgba(244,205,190,0.8)');
    cloud(420, 44, 0.6, 'rgba(255,232,205,0.75)');

    // gulls (diff: gulls — one fewer on the right)
    bird(ctx, 420, 96, 15, '#31435c');
    bird(ctx, 452, 74, 12, '#31435c');
    if (!mut.has('gulls')) bird(ctx, 478, 84, 14, '#31435c');
    bird(ctx, 512, 66, 11, '#31435c');
    bird(ctx, 238, 118, 12, '#40536e');

    // distant headland + lighthouse (diff: lighthouse stripe)
    poly(ctx, [[470, 318], [560, 252], [640, 286], [640, 340], [470, 340]], '#5b4a68');
    const stripe = mut.has('lighthouse') ? '#1b998b' : '#d64541';
    poly(ctx, [[548, 268], [584, 268], [578, 168], [554, 168]], '#fff6e8');
    poly(ctx, [[551, 238], [581, 238], [579, 206], [553, 206]], stripe);
    poly(ctx, [[554, 186], [578, 186], [577, 168], [555, 168]], stripe);
    rect(ctx, 550, 150, 32, 20, '#31435c');
    circle(ctx, 566, 160, 7, '#ffe9a8');
    glow(ctx, 566, 160, 46, 'rgba(255,233,168,0.8)');
    poly(ctx, [[544, 150], [588, 150], [566, 128]], '#31435c');
    rect(ctx, 560, 248, 12, 20, '#31435c');

    // sea
    const sea = ctx.createLinearGradient(0, 318, 0, H);
    sea.addColorStop(0, '#e8906f');
    sea.addColorStop(0.25, '#7d7ba8');
    sea.addColorStop(1, '#33526e');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 318, W, H - 318);
    // sun glitter path
    const r = rng(41);
    for (let i = 0; i < 90; i++) {
      const y = 326 + r() * 140;
      const spread = 14 + (y - 318) * 0.55;
      const x = 128 + (r() - 0.5) * 2 * spread;
      rect(ctx, x, y, 8 + r() * 22, 2.6, `rgba(255,${205 + Math.floor(r() * 40)},140,${0.35 + r() * 0.45})`);
    }
    // wave dashes elsewhere
    for (let i = 0; i < 70; i++) {
      const x = r() * W, y = 330 + r() * 140;
      rect(ctx, x, y, 10 + r() * 18, 2.2, `rgba(230,240,255,${0.12 + r() * 0.2})`);
    }

    // cottages on the quay (diff: window)
    const cottage = (x, wall, roof, litWindows) => {
      rect(ctx, x, 272, 74, 52, wall);
      poly(ctx, [[x - 8, 274], [x + 37, 240], [x + 82, 274]], roof);
      rect(ctx, x + 30, 296, 15, 28, '#5b3a24');
      litWindows.forEach(([wx, lit]) => {
        rect(ctx, x + wx, 284, 14, 14, lit ? '#ffd98a' : '#31435c');
        rect(ctx, x + wx + 6, 284, 2, 14, '#5b3a24');
      });
    };
    cottage(356, '#f4e3c8', '#a44a3f', [[8, true], [52, true]]);
    cottage(438, '#e8d8f0', '#5b4a68', [[8, true], [52, !mut.has('window')]]);
    // chimney smoke
    circle(ctx, 408, 232, 8, 'rgba(255,246,232,0.75)');
    circle(ctx, 416, 218, 11, 'rgba(255,246,232,0.55)');
    circle(ctx, 428, 202, 14, 'rgba(255,246,232,0.4)');
    rect(ctx, 402, 240, 11, 18, '#8a5a4a');

    // quay + dock planks
    rect(ctx, 0, 324, 540, 14, '#7a5a3d');
    const r2 = rng(7);
    for (let x = 4; x < 536; x += 26) rect(ctx, x, 326, 3, 10, 'rgba(58,42,30,0.35)');
    for (let i = 0; i < 26; i++) rect(ctx, r2() * 530, 328 + r2() * 6, 12, 2, 'rgba(255,233,196,0.25)');

    // sailboat (diff: flag)
    const boat = (x, y, hull, sail) => {
      line(ctx, x, y - 108, x, y + 4, '#5b3a24', 5);
      poly(ctx, [[x + 5, y - 104], [x + 5, y - 8], [x + 58, y - 8]], sail);
      poly(ctx, [[x - 5, y - 92], [x - 5, y - 8], [x - 44, y - 8]], '#fff6e8');
      poly(ctx, [[x - 56, y], [x + 66, y], [x + 48, y + 26], [x - 38, y + 26]], hull);
      rect(ctx, x - 50, y + 4, 108, 5, 'rgba(255,246,232,0.85)');
    };
    boat(300, 352, '#a44a3f', '#f2b134');
    if (!mut.has('flag')) poly(ctx, [[300, 238], [326, 246], [300, 254]], '#e4572e');
    boat(150, 386, '#33526e', '#fff6e8');
    // reflections
    ellipse(ctx, 300, 392, 62, 7, 'rgba(164,74,63,0.35)');
    ellipse(ctx, 150, 424, 54, 6, 'rgba(51,82,110,0.4)');

    // crates + barrels (diff: crate)
    const crate = (x, y, s) => {
      rect(ctx, x, y, s, s, '#b9834f');
      rect(ctx, x, y, s, 5, '#96683a');
      line(ctx, x + 3, y + 3, x + s - 3, y + s - 3, '#96683a', 4);
      line(ctx, x + s - 3, y + 3, x + 3, y + s - 3, '#96683a', 4);
    };
    crate(58, 380, 44);
    crate(104, 380, 44);
    if (!mut.has('crate')) crate(81, 338, 44);
    const barrel = (x, y) => {
      ellipse(ctx, x, y + 20, 17, 21, '#8a5a33');
      rect(ctx, x - 17, y + 8, 34, 4, '#5b3a24');
      rect(ctx, x - 17, y + 28, 34, 4, '#5b3a24');
    };
    barrel(176, 384);
    barrel(212, 388);

    // pier sign (diff: sign)
    rect(ctx, 200, 336, 7, 44, '#5b3a24');
    rrect(ctx, 168, 330, 76, 34, 6, '#fff6e8');
    rrect(ctx, 172, 334, 68, 26, 4, '#33526e');
    text(ctx, mut.has('sign') ? 'PIER 6' : 'PIER 9', 206, 348, 19, '#ffe9c4');

    // lamp posts along the quay
    const lamp = (x) => {
      line(ctx, x, 324, x, 272, '#31435c', 5);
      glow(ctx, x, 264, 34, 'rgba(255,220,150,0.75)');
      circle(ctx, x, 264, 8, '#ffe9a8');
      poly(ctx, [[x - 11, 260], [x + 11, 260], [x, 248]], '#31435c');
    };
    lamp(258);
    lamp(528);

    // buoy (diff: buoy)
    ellipse(ctx, 402, 446, 30, 6, 'rgba(20,40,60,0.35)');
    poly(ctx, [[384, 444], [420, 444], [410, 414], [394, 414]], mut.has('buoy') ? '#f2b134' : '#d64541');
    rect(ctx, 390, 428, 24, 6, '#fff6e8');
    circle(ctx, 402, 408, 6, '#ffe9a8');

    // foreground water sparkle
    const r3 = rng(99);
    for (let i = 0; i < 40; i++) rect(ctx, r3() * W, 420 + r3() * 54, 12 + r3() * 20, 2.4, 'rgba(255,233,196,0.28)');
  },
};
