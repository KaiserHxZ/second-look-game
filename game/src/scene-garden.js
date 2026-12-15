// scene-garden.js — Level 3: "Botanical Garden".
import { W, H, rng, sky, rect, rrect, circle, ellipse, poly, line, text, glow, bird } from './paint.js';

export const garden = {
  id: 'garden',
  name: 'Botanical Garden',
  tagline: 'Level 3 · count the petals',
  time: 130,
  hints: 2,
  diffs: [
    { id: 'butterfly', x: 452, y: 150, r: 30, label: 'A butterfly fluttered off' },
    { id: 'sunflower', x: 96, y: 238, r: 32, label: 'A sunflower changed color' },
    { id: 'fountain', x: 320, y: 262, r: 38, label: 'One fountain arc dried up' },
    { id: 'cushion', x: 520, y: 392, r: 34, label: 'Bench cushion changed color' },
    { id: 'sign', x: 150, y: 372, r: 36, label: 'The orchid sign lost a letter' },
    { id: 'can', x: 238, y: 420, r: 32, label: 'Watering can moved' },
    { id: 'apple', x: 560, y: 196, r: 30, label: 'An apple was picked' },
    { id: 'bee', x: 196, y: 168, r: 28, label: 'The bee buzzed away' },
    { id: 'pot', x: 420, y: 428, r: 30, label: 'Flowerpot stripe changed' },
    { id: 'birdhouse', x: 64, y: 120, r: 30, label: 'Bird left the birdhouse' },
  ],
  draw(ctx, mut) {
    sky(ctx, [[0, '#aee3f5'], [0.5, '#d8f3dc'], [1, '#eaf7d8']]);
    glow(ctx, 580, 56, 90, 'rgba(255,240,180,0.9)');
    circle(ctx, 580, 56, 28, '#fff3b0');
    const cloud = (x, y, s) => {
      ellipse(ctx, x, y, 44 * s, 15 * s, 'rgba(255,255,255,0.95)');
      ellipse(ctx, x - 28 * s, y + 6 * s, 28 * s, 11 * s, 'rgba(255,255,255,0.95)');
      ellipse(ctx, x + 30 * s, y + 6 * s, 30 * s, 12 * s, 'rgba(255,255,255,0.95)');
    };
    cloud(180, 58, 1);
    cloud(400, 40, 0.75);
    bird(ctx, 300, 92, 12, '#4a7a8c');
    bird(ctx, 336, 76, 10, '#4a7a8c');

    // glasshouse behind
    poly(ctx, [[196, 300], [196, 190], [320, 118], [444, 190], [444, 300]], 'rgba(190,230,240,0.55)');
    ctx.strokeStyle = '#5e8c61'; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(196, 300); ctx.lineTo(196, 190); ctx.lineTo(320, 118);
    ctx.lineTo(444, 190); ctx.lineTo(444, 300); ctx.stroke();
    for (const gx of [258, 320, 382]) line(ctx, gx, gx === 320 ? 118 : 154, gx, 300, '#5e8c61', 3.5);
    line(ctx, 196, 232, 444, 232, '#5e8c61', 3.5);
    circle(ctx, 320, 108, 9, '#5e8c61');
    // palm silhouettes inside
    const palm = (x, y, s) => {
      line(ctx, x, y, x + 6 * s, y - 62 * s, '#3e7a4a', 6 * s);
      for (let i = 0; i < 6; i++) {
        const a = Math.PI * (0.08 + i * 0.17);
        ctx.beginPath();
        ctx.moveTo(x + 6 * s, y - 62 * s);
        ctx.quadraticCurveTo(x + 6 * s + Math.cos(a) * 44 * s, y - 62 * s - Math.sin(a) * 40 * s,
          x + 6 * s + Math.cos(a) * 62 * s, y - 62 * s - Math.sin(a) * 22 * s + 18 * s);
        ctx.strokeStyle = '#4c9959'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.stroke();
      }
    };
    palm(262, 300, 1);
    palm(388, 300, 0.8);

    // lawn + path
    rect(ctx, 0, 300, W, 180, '#7fbf5f');
    rect(ctx, 0, 300, W, 16, '#93cf72');
    poly(ctx, [[272, 480], [306, 336], [334, 336], [380, 480]], '#e8d3a8');
    const r = rng(31);
    for (let i = 0; i < 130; i++) {
      const x = r() * W, y = 316 + r() * 156;
      line(ctx, x, y, x + 2, y - 7, `rgba(46,110,52,${0.35 + r() * 0.4})`, 2);
    }
    for (let i = 0; i < 26; i++) ellipse(ctx, 292 + r() * 70, 350 + r() * 122, 9, 4, 'rgba(180,150,100,0.5)');

    // flower beds
    const flower = (x, y, petal, center, s = 1) => {
      line(ctx, x, y + 16 * s, x, y, '#3e7a4a', 3);
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        circle(ctx, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 8 * s, 6.5 * s, petal);
      }
      circle(ctx, x, y, 5 * s, center);
    };
    const bed = (x0, y0, seed, palette) => {
      ellipse(ctx, x0 + 80, y0 + 26, 92, 30, '#5d9c4e');
      const rr = rng(seed);
      for (let i = 0; i < 22; i++) {
        const x = x0 + 8 + rr() * 150, y = y0 + rr() * 34;
        flower(x, y, palette[Math.floor(rr() * palette.length)], '#fff3b0', 0.8 + rr() * 0.5);
      }
    };
    bed(24, 322, 11, ['#e4572e', '#f2b134', '#ef7aa0']);
    bed(452, 322, 17, ['#7d5ba6', '#ef7aa0', '#fff3da']);
    bed(180, 404, 29, ['#ef7aa0', '#e4572e', '#f2b134']);

    // sunflowers (diff: sunflower — one head turns pink)
    const sunflower = (x, y, head) => {
      line(ctx, x, y + 74, x, y, '#3e7a4a', 6);
      ellipse(ctx, x - 16, y + 44, 16, 7, '#4c9959');
      ellipse(ctx, x + 16, y + 58, 16, 7, '#4c9959');
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ellipse(ctx, x + Math.cos(a) * 19, y + Math.sin(a) * 19, 11, 6, head);
      }
      circle(ctx, x, y, 15, '#7a4a21');
      const rr = rng(x);
      for (let i = 0; i < 14; i++) circle(ctx, x - 9 + rr() * 18, y - 9 + rr() * 18, 2, '#5b3a1a');
    };
    sunflower(96, 238, mut.has('sunflower') ? '#ef7aa0' : '#f6c445');
    sunflower(146, 262, '#f6c445');
    sunflower(52, 272, '#f2b134');

    // apple tree (diff: apple — one fewer)
    rect(ctx, 548, 252, 16, 74, '#7a4a21');
    circle(ctx, 556, 206, 58, '#4c9959');
    circle(ctx, 512, 232, 40, '#5daa68');
    circle(ctx, 600, 232, 40, '#5daa68');
    circle(ctx, 556, 168, 40, '#6cbb77');
    const apples = [[522, 196], [560, 176], [592, 210], [540, 232], [578, 244], [508, 238]];
    apples.forEach(([x, y], i) => {
      if (mut.has('apple') && i === 1) return;
      circle(ctx, x, y, 8, '#d64541');
      ellipse(ctx, x + 4, y - 8, 5, 3, '#3e7a4a');
    });

    // birdhouse on a post (diff: birdhouse — bird gone)
    rect(ctx, 60, 140, 8, 110, '#8a5a33');
    rrect(ctx, 38, 96, 52, 48, 5, '#e8a87c');
    poly(ctx, [[30, 98], [64, 70], [98, 98]], '#a44a3f');
    circle(ctx, 64, 116, 11, '#5b3a24');
    rect(ctx, 56, 132, 16, 5, '#5b3a24');
    if (!mut.has('birdhouse')) {
      circle(ctx, 64, 114, 8.5, '#4a90c2');
      circle(ctx, 64, 106, 6, '#7db8dd');
      poly(ctx, [[70, 106], [79, 109], [70, 112]], '#f2b134');
      circle(ctx, 66, 105, 1.8, '#20303c');
    }

    // fountain (diff: fountain — left arc missing)
    ellipse(ctx, 320, 356, 78, 18, '#b8cdd4');
    ellipse(ctx, 320, 350, 78, 18, '#d7e8ee');
    ellipse(ctx, 320, 350, 62, 13, '#8fd0e8');
    rect(ctx, 312, 296, 16, 52, '#b8cdd4');
    ellipse(ctx, 320, 298, 30, 9, '#d7e8ee');
    circle(ctx, 320, 282, 8, '#b8cdd4');
    ctx.strokeStyle = 'rgba(120,200,235,0.9)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const arc = (dir) => {
      ctx.beginPath();
      ctx.moveTo(320, 278);
      ctx.quadraticCurveTo(320 + dir * 42, 252, 320 + dir * 56, 344);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(320, 286);
      ctx.quadraticCurveTo(320 + dir * 26, 300, 320 + dir * 30, 348);
      ctx.stroke();
    };
    if (!mut.has('fountain')) arc(-1);
    arc(1);
    for (const dx of [-52, -30, 30, 52]) circle(ctx, 320 + dx, 346, 3, 'rgba(255,255,255,0.9)');

    // bench (diff: cushion)
    rect(ctx, 470, 398, 108, 10, '#8a5a33');
    rect(ctx, 470, 372, 108, 9, '#8a5a33');
    rect(ctx, 470, 384, 108, 7, '#a06a3d');
    rect(ctx, 476, 408, 9, 30, '#5b3a24');
    rect(ctx, 564, 408, 9, 30, '#5b3a24');
    rrect(ctx, 492, 380, 62, 20, 8, mut.has('cushion') ? '#1b998b' : '#e4572e');
    rrect(ctx, 492, 380, 62, 7, 4, 'rgba(255,255,255,0.3)');

    // orchid sign (diff: sign)
    rect(ctx, 146, 380, 7, 42, '#5b3a24');
    rrect(ctx, 96, 352, 108, 34, 7, '#fff6e8');
    rrect(ctx, 100, 356, 100, 26, 5, '#3e7a4a');
    text(ctx, mut.has('sign') ? 'ORCHID' : 'ORCHIDS', 150, 370, 19, '#eaf7d8');

    // watering can (diff: can — shifted right)
    const canX = mut.has('can') ? 268 : 238;
    rrect(ctx, canX - 24, 406, 48, 34, 8, '#1b998b');
    poly(ctx, [[canX - 24, 414], [canX - 48, 398], [canX - 40, 390], [canX - 20, 404]], '#157f73');
    circle(ctx, canX - 46, 392, 8, '#157f73');
    ctx.beginPath(); ctx.arc(canX + 26, 420, 14, -1.2, 1.2);
    ctx.strokeStyle = '#157f73'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(canX, 404, 16, Math.PI, 0);
    ctx.strokeStyle = '#157f73'; ctx.lineWidth = 5; ctx.stroke();
    for (let i = 0; i < 5; i++) circle(ctx, canX - 56 - i * 4, 404 + i * 7, 2.4, 'rgba(120,200,235,0.9)');

    // flowerpot (diff: pot — stripe color)
    poly(ctx, [[396, 412], [444, 412], [436, 452], [404, 452]], '#c96f4a');
    rect(ctx, 392, 402, 56, 13, '#b85c38');
    rect(ctx, 400, 426, 40, 8, mut.has('pot') ? '#f2b134' : '#fff3da');
    flower(406, 384, '#ef7aa0', '#fff3b0', 1.15);
    flower(434, 378, '#e4572e', '#fff3b0', 1.3);
    flower(420, 392, '#7d5ba6', '#fff3b0', 1);

    // butterflies (diff: butterfly — the blue one leaves)
    const butterfly = (x, y, c) => {
      ellipse(ctx, x - 11, y - 6, 12, 8, c);
      ellipse(ctx, x + 11, y - 6, 12, 8, c);
      ellipse(ctx, x - 9, y + 7, 9, 6, c);
      ellipse(ctx, x + 9, y + 7, 9, 6, c);
      ellipse(ctx, x, y, 3.5, 11, '#3a2a1e');
      line(ctx, x, y - 10, x - 8, y - 20, '#3a2a1e', 2);
      line(ctx, x, y - 10, x + 8, y - 20, '#3a2a1e', 2);
    };
    if (!mut.has('butterfly')) butterfly(452, 150, '#4a90c2');
    butterfly(486, 186, '#ef7aa0');
    butterfly(150, 120, '#f2b134');

    // bee (diff: bee)
    if (!mut.has('bee')) {
      ellipse(ctx, 196, 168, 13, 10, '#f6c445');
      rect(ctx, 192, 159, 5, 18, '#3a2a1e');
      rect(ctx, 201, 160, 5, 16, '#3a2a1e');
      ellipse(ctx, 192, 154, 10, 6, 'rgba(255,255,255,0.85)');
      ctx.beginPath();
      ctx.moveTo(150, 190);
      ctx.bezierCurveTo(168, 176, 176, 192, 184, 176);
      ctx.strokeStyle = 'rgba(58,42,30,0.4)'; ctx.lineWidth = 2.5;
      ctx.setLineDash([4, 5]); ctx.stroke(); ctx.setLineDash([]);
    }
  },
};
