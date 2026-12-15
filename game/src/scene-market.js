// scene-market.js — Level 2: "Night Market".
import { W, H, rng, sky, rect, rrect, circle, ellipse, poly, line, text, glow, star } from './paint.js';

export const market = {
  id: 'market',
  name: 'Night Market',
  tagline: 'Level 2 · lantern light',
  time: 140,
  hints: 3,
  diffs: [
    { id: 'moon', x: 566, y: 64, r: 36, label: 'The moon filled in' },
    { id: 'lantern', x: 318, y: 118, r: 30, label: 'A lantern changed color' },
    { id: 'bulb', x: 452, y: 158, r: 28, label: 'A string bulb went dark' },
    { id: 'price', x: 500, y: 252, r: 32, label: 'Tea price changed' },
    { id: 'steamers', x: 168, y: 262, r: 34, label: 'A steamer basket is missing' },
    { id: 'cat', x: 84, y: 192, r: 32, label: 'The roof cat wandered off' },
    { id: 'awning', x: 432, y: 224, r: 38, label: 'Awning stripes changed color' },
    { id: 'jars', x: 548, y: 356, r: 32, label: 'One jar fewer on the counter' },
    { id: 'fish', x: 236, y: 196, r: 30, label: 'The hanging fish is gone' },
  ],
  draw(ctx, mut) {
    sky(ctx, [[0, '#1d2440'], [0.55, '#37355e'], [1, '#5c4460']]);

    // stars
    const r = rng(23);
    for (let i = 0; i < 90; i++) {
      const x = r() * W, y = r() * 210, s = 0.8 + r() * 1.8;
      circle(ctx, x, y, s, `rgba(255,244,214,${0.35 + r() * 0.6})`);
    }
    star(ctx, 120, 52, 7, '#ffe9a8');
    star(ctx, 330, 34, 6, '#ffe9a8');

    // moon (diff: moon — crescent becomes full)
    glow(ctx, 566, 64, 70, 'rgba(255,238,190,0.7)');
    circle(ctx, 566, 64, 27, '#ffeec2');
    if (!mut.has('moon')) circle(ctx, 580, 56, 23, '#232a4a');
    circle(ctx, 556, 74, 5, 'rgba(214,188,140,0.7)');
    circle(ctx, 574, 50, 4, 'rgba(214,188,140,0.6)');

    // rooftops silhouette
    poly(ctx, [[0, 210], [90, 168], [190, 210], [190, 480], [0, 480]], '#2b2547');
    poly(ctx, [[430, 196], [540, 150], [640, 196], [640, 480], [430, 480]], '#2b2547');
    // lit windows in the back buildings
    const win = (x, y, lit) => rect(ctx, x, y, 15, 19, lit ? '#ffd98a' : '#1d2440');
    win(36, 238, true); win(120, 228, true); win(76, 286, false);
    win(478, 224, true); win(566, 212, false); win(600, 262, true);
    rect(ctx, 40, 180, 12, 26, '#241f3d');
    rect(ctx, 588, 166, 12, 24, '#241f3d');

    // awning cat (diff: cat)
    if (!mut.has('cat')) {
      ellipse(ctx, 84, 198, 20, 11, '#241f3d');
      circle(ctx, 68, 188, 10, '#241f3d');
      poly(ctx, [[60, 182], [64, 170], [70, 180]], '#241f3d');
      poly(ctx, [[70, 180], [76, 170], [78, 182]], '#241f3d');
      ctx.beginPath();
      ctx.arc(104, 188, 13, Math.PI * 0.9, Math.PI * 1.9);
      ctx.strokeStyle = '#241f3d'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
      circle(ctx, 65, 188, 1.8, '#ffd98a');
      circle(ctx, 72, 188, 1.8, '#ffd98a');
    }

    // ground
    rect(ctx, 0, 416, W, 64, '#3a2c4a');
    const r2 = rng(5);
    for (let i = 0; i < 60; i++) ellipse(ctx, r2() * W, 424 + r2() * 50, 14 + r2() * 18, 4, 'rgba(255,220,170,0.10)');

    // ---- left stall: dumplings ----
    const stall = (x, awningA, awningB) => {
      rect(ctx, x, 300, 196, 118, '#6e4525');
      rect(ctx, x, 300, 196, 14, '#8a5a33');
      for (let i = 0; i < 6; i++) rect(ctx, x + 8 + i * 32, 322, 4, 88, 'rgba(0,0,0,0.18)');
      rect(ctx, x + 6, 238, 8, 66, '#5b3a24');
      rect(ctx, x + 182, 238, 8, 66, '#5b3a24');
      // striped awning
      for (let i = 0; i < 8; i++) {
        poly(ctx, [[x - 14 + i * 28, 244], [x + 14 + i * 28, 244], [x + 6 + i * 28, 206], [x - 6 + i * 28, 206]],
          i % 2 ? awningA : awningB);
      }
      for (let i = 0; i < 8; i++) circle(ctx, x + i * 28, 246, 13, i % 2 ? awningA : awningB);
    };
    stall(52, '#d64541', '#fff3da');

    // steamer baskets (diff: steamers — stack of 3 becomes 2)
    const steamer = (x, y) => {
      ellipse(ctx, x, y, 34, 10, '#d9b078');
      rect(ctx, x - 34, y - 14, 68, 14, '#c69a5b');
      ellipse(ctx, x, y - 14, 34, 10, '#e8c88f');
      rect(ctx, x - 34, y - 8, 68, 3, 'rgba(120,80,40,0.5)');
    };
    steamer(168, 298);
    steamer(168, 276);
    if (!mut.has('steamers')) steamer(168, 254);
    // steam curls
    ctx.strokeStyle = 'rgba(255,246,232,0.65)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const dx of [-16, 2, 18]) {
      ctx.beginPath();
      ctx.moveTo(168 + dx, 232);
      ctx.bezierCurveTo(160 + dx, 216, 178 + dx, 206, 168 + dx, 190);
      ctx.stroke();
    }
    // bowls + chopsticks on the counter
    const bowl = (x, y, c) => {
      poly(ctx, [[x - 20, y], [x + 20, y], [x + 12, y + 15], [x - 12, y + 15]], c);
      ellipse(ctx, x, y, 20, 5, '#fff3da');
      line(ctx, x + 4, y - 2, x + 22, y - 18, '#5b3a24', 3);
      line(ctx, x + 10, y - 2, x + 28, y - 15, '#5b3a24', 3);
    };
    bowl(92, 296, '#1b998b');
    bowl(238, 296, '#e4572e');
    // hanging sign
    rrect(ctx, 84, 322, 104, 30, 6, '#fff3da');
    text(ctx, 'DUMPLINGS', 136, 338, 17, '#a44a3f');

    // hanging fish sign (diff: fish)
    line(ctx, 236, 206, 236, 182, '#d9b078', 3);
    if (!mut.has('fish')) {
      ellipse(ctx, 236, 196, 22, 11, '#f2b134');
      poly(ctx, [[254, 196], [270, 184], [270, 208]], '#e4572e');
      circle(ctx, 224, 193, 3, '#3a2a1e');
      ctx.beginPath(); ctx.arc(232, 196, 8, -1.1, 1.1);
      ctx.strokeStyle = '#c47f17'; ctx.lineWidth = 3; ctx.stroke();
    }

    // ---- right stall: tea ----
    stall(392, mut.has('awning') ? '#1b998b' : '#7d5ba6', '#fff3da');
    rrect(ctx, 452, 256, 96, 30, 6, '#fff3da');
    text(ctx, 'HOT TEA', 500, 272, 18, '#5c4460');
    // price board (diff: price) — hangs below the sign
    rrect(ctx, 466, 236, 68, 26, 5, '#31435c');
    text(ctx, mut.has('price') ? 'TEA 9' : 'TEA 5', 500, 250, 17, '#ffe9a8');
    // teapot
    ellipse(ctx, 448, 292, 24, 17, '#31435c');
    poly(ctx, [[468, 288], [488, 278], [470, 298]], '#31435c');
    ctx.beginPath(); ctx.arc(448, 276, 12, Math.PI, 0);
    ctx.strokeStyle = '#31435c'; ctx.lineWidth = 5; ctx.stroke();
    circle(ctx, 448, 272, 5, '#f2b134');
    // cups
    for (const cx of [500, 528]) {
      poly(ctx, [[cx - 11, 292], [cx + 11, 292], [cx + 8, 306], [cx - 8, 306]], '#fff3da');
      ellipse(ctx, cx, 292, 11, 3.5, '#c47f17');
    }
    // jars (diff: jars — four become three)
    const jar = (x, c) => {
      rrect(ctx, x - 12, 330, 24, 34, 6, c);
      rect(ctx, x - 13, 324, 26, 8, '#5b3a24');
      ellipse(ctx, x - 4, 344, 4, 10, 'rgba(255,255,255,0.35)');
    };
    jar(492, '#d64541');
    jar(524, '#f2b134');
    if (!mut.has('jars')) jar(556, '#1b998b');
    jar(588, '#7d5ba6');
    rect(ctx, 470, 364, 140, 8, '#8a5a33');
    // stools
    for (const sx of [120, 196, 470, 548]) {
      ellipse(ctx, sx, 436, 24, 8, '#a44a3f');
      rect(ctx, sx - 4, 438, 8, 24, '#5b3a24');
    }

    // ---- lantern strings across the top ----
    const string = (y0, sag, lanterns) => {
      ctx.beginPath();
      ctx.moveTo(-10, y0);
      ctx.quadraticCurveTo(W / 2, y0 + sag * 2, W + 10, y0);
      ctx.strokeStyle = 'rgba(20,17,38,0.9)'; ctx.lineWidth = 3; ctx.stroke();
      lanterns.forEach(([t, color, id]) => {
        const x = -10 + t * (W + 20);
        const y = y0 + sag * 2 * 2 * t * (1 - t);
        line(ctx, x, y, x, y + 12, '#141126', 3);
        glow(ctx, x, y + 30, 44, 'rgba(255,205,120,0.55)');
        ellipse(ctx, x, y + 30, 17, 20, color);
        ellipse(ctx, x, y + 30, 8, 19, 'rgba(255,255,255,0.28)');
        rect(ctx, x - 7, y + 9, 14, 5, '#5b3a24');
        rect(ctx, x - 7, y + 47, 14, 5, '#5b3a24');
        line(ctx, x, y + 52, x, y + 64, '#f2b134', 3);
        void id;
      });
    };
    string(58, 34, [
      [0.10, '#e4572e'], [0.26, '#f2b134'],
      [0.50, mut.has('lantern') ? '#d64541' : '#1b998b'],
      [0.74, '#f2b134'], [0.90, '#e4572e'],
    ]);
    // second string: small round bulbs (diff: bulb — one dark)
    ctx.beginPath();
    ctx.moveTo(-10, 138);
    ctx.quadraticCurveTo(W / 2, 196, W + 10, 138);
    ctx.strokeStyle = 'rgba(20,17,38,0.9)'; ctx.lineWidth = 2.5; ctx.stroke();
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const x = -10 + t * (W + 20);
      const y = 138 + 58 * 2 * t * (1 - t);
      const dark = mut.has('bulb') && i === 7;
      if (!dark) glow(ctx, x, y + 9, 22, 'rgba(255,220,150,0.6)');
      circle(ctx, x, y + 9, 6, dark ? '#4a4468' : '#ffe9a8');
    }

    // warm light pools on the ground
    ellipse(ctx, 150, 448, 130, 20, 'rgba(255,190,110,0.16)');
    ellipse(ctx, 490, 448, 130, 20, 'rgba(255,190,110,0.16)');
  },
};
