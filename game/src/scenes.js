// scenes.js — the five pictures of Twinlight Atelier. Each scene paints
// itself twice: once plain (left panel) and once with a set of named
// differences switched on (right panel). Every difference is a real
// rendered change — a colour swapped, a gull gone, a lamp unlit — placed
// where a careful eye, not luck, finds it.

import {
  PANEL_W, PANEL_H, hash, sky, rect, rrect, circ, ellipse, tri, poly,
  line, ring, cloud, gull, pine, star, flower, cat, lantern, bunting,
  speckle, text,
} from './paint.js';

// ---------------------------------------------------------------- harbor
function paintHarbor(ctx, d) {
  sky(ctx, [[0, '#ffe3b3'], [0.45, '#ffb98a'], [0.72, '#ff9e7d'], [1, '#f78d7a']]);
  // sun with rays (diff: rays vanish, disc turns rose)
  const sunX = 448, sunY = 96;
  if (!d.has('sunrays')) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      line(ctx, sunX + Math.cos(a) * 44, sunY + Math.sin(a) * 44,
        sunX + Math.cos(a) * 60, sunY + Math.sin(a) * 60, 5, '#ffd166');
    }
  }
  circ(ctx, sunX, sunY, 38, d.has('sunrays') ? '#f2789f' : '#ffcf5c');
  circ(ctx, sunX, sunY, 30, d.has('sunrays') ? '#f79ec0' : '#ffe29a');
  cloud(ctx, 110, 70, 1.1, 'rgba(255,240,220,0.9)');
  cloud(ctx, 300, 48, 0.8, 'rgba(255,240,220,0.75)');
  cloud(ctx, 520, 170, 0.7, 'rgba(255,228,205,0.8)');
  // gulls (diff: the highest gull is missing)
  gull(ctx, 150, 120, 1, '#5b4a52');
  gull(ctx, 205, 96, 0.8, '#5b4a52');
  if (!d.has('gull')) gull(ctx, 262, 132, 0.9, '#5b4a52');
  gull(ctx, 96, 160, 0.7, '#6d5963');
  // distant headland + sea
  poly(ctx, [[0, 268], [120, 232], [250, 258], [250, 300], [0, 300]], '#c97b6d');
  rect(ctx, 0, 288, PANEL_W, PANEL_H - 288, '#2e7f96');
  rect(ctx, 0, 288, PANEL_W, 10, '#57b6c4');
  for (let i = 0; i < 26; i++) {
    const y = 306 + hash(i * 7) * 130;
    const x = hash(i * 7 + 1) * 520;
    line(ctx, x, y, x + 18 + hash(i * 7 + 2) * 26, y, 3, 'rgba(255,220,170,0.5)');
  }
  // sun glitter path
  for (let i = 0; i < 14; i++) {
    const y = 300 + i * 11;
    const w = 16 + i * 4;
    line(ctx, sunX - w / 2 + (hash(i * 13) - 0.5) * 22, y, sunX + w / 2, y, 4, 'rgba(255,205,110,0.65)');
  }
  // lighthouse rock + tower (diff: stripes turn teal)
  poly(ctx, [[52, 330], [150, 330], [172, 392], [34, 392]], '#7a5a63');
  poly(ctx, [[52, 330], [150, 330], [158, 356], [44, 356]], '#8f6d75');
  const stripe = d.has('stripes') ? '#1f9e8f' : '#e2483d';
  for (let i = 0; i < 4; i++) {
    const y = 196 + i * 34;
    const wTop = 34 - i * 2, wBot = 36 - i * 2;
    poly(ctx, [[100 - wTop, y], [100 + wTop, y], [100 + wBot, y + 34], [100 - wBot, y + 34]],
      i % 2 ? '#fff6ea' : stripe);
  }
  rrect(ctx, 78, 172, 44, 26, 4, '#3c3a4d');
  circ(ctx, 100, 185, 9, '#ffe9a3');
  tri(ctx, 72, 174, 128, 174, 100, 146, '#3c3a4d');
  // flag on the lighthouse (diff: flag gone)
  line(ctx, 100, 146, 100, 118, 3, '#3c3a4d');
  if (!d.has('flag')) tri(ctx, 100, 118, 128, 125, 100, 133, '#e2483d');
  // keeper's cottage (diff: window goes dark)
  rect(ctx, 168, 316, 76, 52, '#fff1dc');
  tri(ctx, 160, 318, 252, 318, 206, 288, '#b5533c');
  rect(ctx, 196, 336, 18, 32, '#7a4a35');
  rrect(ctx, 176, 328, 16, 16, 2, d.has('window') ? '#4a5568' : '#ffd166');
  rrect(ctx, 222, 328, 14, 14, 2, '#ffd166');
  // sailboat (diff: sail turns gold)
  const bx = 330, by = 356;
  poly(ctx, [[bx - 52, by], [bx + 56, by], [bx + 38, by + 26], [bx - 34, by + 26]], '#8a4b38');
  rect(ctx, bx - 52, by - 6, 108, 8, '#a85f45');
  line(ctx, bx, by - 4, bx, by - 96, 4, '#5d3a28');
  tri(ctx, bx + 4, by - 94, bx + 4, by - 10, bx + 48, by - 10, d.has('sail') ? '#f4b942' : '#fff6ea');
  tri(ctx, bx - 4, by - 84, bx - 4, by - 10, bx - 40, by - 10, '#f2d8b3');
  circ(ctx, bx - 22, by + 12, 5, '#fff6ea');
  circ(ctx, bx + 2, by + 12, 5, '#fff6ea');
  circ(ctx, bx + 26, by + 12, 5, '#fff6ea');
  // little rowboat + buoy (diff: buoy loses its stripe)
  poly(ctx, [[448, 402], [516, 402], [500, 422], [462, 422]], '#38618c');
  line(ctx, 470, 400, 446, 384, 4, '#7a4a35');
  circ(ctx, 268, 416, 13, '#e2483d');
  if (!d.has('buoy')) rect(ctx, 255, 411, 26, 9, '#fff6ea');
  circ(ctx, 268, 400, 5, '#e2483d');
  // dock posts + barrels (diff: one barrel missing)
  for (const px of [36, 96, 156]) rect(ctx, px, 392, 10, 52, '#6b4a2f');
  rect(ctx, 20, 388, 180, 10, '#8a6242');
  rrect(ctx, 118, 356, 26, 34, 5, '#a85f45');
  line(ctx, 118, 366, 144, 366, 3, '#7a4a35');
  line(ctx, 118, 380, 144, 380, 3, '#7a4a35');
  if (!d.has('barrel')) {
    rrect(ctx, 148, 356, 26, 34, 5, '#96603f');
    line(ctx, 148, 366, 174, 366, 3, '#6e4630');
    line(ctx, 148, 380, 174, 380, 3, '#6e4630');
  }
  // jumping fish (diff: present only in the twin)
  if (d.has('fish')) {
    ellipse(ctx, 408, 432, 17, 8, '#ffd166', -0.5);
    tri(ctx, 392, 438, 380, 428, 382, 446, '#f4a259');
    circ(ctx, 418, 428, 2.4, '#22303c');
    ring(ctx, 408, 444, 16, 2.5, 'rgba(255,255,255,0.7)');
  }
}

// ---------------------------------------------------------------- bakery
function paintBakery(ctx, d) {
  sky(ctx, [[0, '#bfe6f5'], [0.6, '#e8f6ee'], [1, '#fdf3d8']]);
  circ(ctx, 66, 62, 30, '#ffd166');
  cloud(ctx, 190, 58, 0.95, 'rgba(255,255,255,0.95)');
  cloud(ctx, 430, 44, 0.8, 'rgba(255,255,255,0.9)');
  cloud(ctx, 520, 110, 0.65, 'rgba(255,255,255,0.85)');
  // back row rooftops
  poly(ctx, [[0, 150], [90, 104], [180, 150], [180, 210], [0, 210]], '#e8b4a0');
  poly(ctx, [[380, 148], [470, 100], [560, 148], [560, 214], [380, 214]], '#dfa08e');
  // main bakery building
  rect(ctx, 120, 150, 320, 238, '#fdf0dd');
  rect(ctx, 120, 150, 320, 14, '#e8cfae');
  tri(ctx, 104, 152, 456, 152, 280, 92, '#b5533c');
  rect(ctx, 356, 104, 26, 44, '#c97b6d');
  ellipse(ctx, 372, 92, 12, 8, 'rgba(255,255,255,0.8)');
  ellipse(ctx, 384, 76, 16, 10, 'rgba(255,255,255,0.65)');
  // sign board with a croissant (diff: it becomes a pretzel ring)
  rrect(ctx, 196, 168, 168, 46, 10, '#7a4a35');
  rrect(ctx, 202, 174, 156, 34, 7, '#96603f');
  text(ctx, 'MIRA & CRUMB', 280, 191, 21, '#ffe9c4', 'center', 800);
  line(ctx, 158, 168, 158, 182, 3, '#7a4a35');
  circ(ctx, 158, 200, 19, '#7a4a35');
  circ(ctx, 158, 200, 15, '#96603f');
  if (d.has('sign')) {
    ring(ctx, 158, 200, 8, 5, '#f4c06a');
  } else {
    ctx.strokeStyle = '#f4c06a';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(158, 200, 9, Math.PI * 0.9, Math.PI * 2.1);
    ctx.stroke();
  }
  // awning (diff: stripes turn mint)
  const awn = d.has('awning') ? '#3fae8a' : '#e2483d';
  for (let i = 0; i < 8; i++) {
    const c = i % 2 ? '#fff6ea' : awn;
    rect(ctx, 138 + i * 36, 230, 36, 24, c);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(156 + i * 36, 254, 18, 0, Math.PI);
    ctx.fill();
  }
  rect(ctx, 134, 224, 296, 8, '#7a4a35');
  // shop window with bread (diff: one loaf missing from the shelf)
  rrect(ctx, 146, 278, 170, 96, 6, '#8a5a3b');
  rrect(ctx, 154, 286, 154, 80, 4, '#cfeef2');
  line(ctx, 154, 330, 308, 330, 5, '#8a5a3b');
  const loaves = d.has('loaf') ? [176, 216, 276] : [176, 216, 248, 276];
  for (const lx of loaves) {
    ellipse(ctx, lx, 318, 15, 10, '#e0a458');
    line(ctx, lx - 7, 312, lx - 2, 318, 2.5, '#b97c3c');
    line(ctx, lx + 1, 311, lx + 6, 317, 2.5, '#b97c3c');
  }
  for (const lx of [182, 222, 262]) {
    circ(ctx, lx, 354, 11, '#f2c078');
    circ(ctx, lx, 354, 5, '#e2483d');
  }
  // door (diff: door turns blue) + round window
  rrect(ctx, 348, 282, 62, 106, 8, d.has('door') ? '#38618c' : '#2e7f6e');
  circ(ctx, 379, 310, 15, '#cfeef2');
  ring(ctx, 379, 310, 15, 4, '#7a4a35');
  circ(ctx, 398, 344, 4, '#ffd166');
  // clock on the wall (diff: hands move two hours)
  circ(ctx, 482, 196, 26, '#fff6ea');
  ring(ctx, 482, 196, 26, 5, '#7a4a35');
  const hourA = d.has('clock') ? Math.PI * 0.5 : -Math.PI / 2;
  line(ctx, 482, 196, 482 + Math.cos(hourA) * 13, 196 + Math.sin(hourA) * 13, 4, '#3c3a4d');
  line(ctx, 482, 196, 482 + 17, 196 + 6, 3, '#3c3a4d');
  circ(ctx, 482, 196, 3.5, '#e2483d');
  // side houses
  rect(ctx, 0, 214, 120, 174, '#f7dcc0');
  tri(ctx, -6, 216, 126, 216, 60, 172, '#96603f');
  rrect(ctx, 26, 244, 34, 44, 4, '#a8d8e8');
  line(ctx, 43, 244, 43, 288, 3, '#fff6ea');
  rrect(ctx, 72, 244, 34, 44, 4, '#a8d8e8');
  rect(ctx, 440, 214, 120, 174, '#f3e2c8');
  tri(ctx, 434, 216, 566, 216, 500, 172, '#8a5a3b');
  rrect(ctx, 466, 300, 52, 88, 6, '#7a4a35');
  rrect(ctx, 452, 238, 36, 42, 4, '#a8d8e8');
  // bunting across the street (diff: a flag drops out)
  bunting(ctx, 8, 196, 552, 186, 44, ['#e2483d', '#ffd166', '#3fae8a', '#5b8dd9'],
    d.has('bunting') ? 6 : -1);
  // street + pavement
  rect(ctx, 0, 388, PANEL_W, 72, '#cbb79b');
  rect(ctx, 0, 388, PANEL_W, 8, '#b39a78');
  speckle(ctx, 40, 51, 0, 400, 560, 52, 'rgba(120,95,65,0.35)', 2.4);
  // bicycle (diff: basket flowers change colour)
  const wheel = (x) => { ring(ctx, x, 416, 21, 4, '#3c3a4d'); circ(ctx, x, 416, 4, '#8a8f98'); };
  wheel(452); wheel(512);
  line(ctx, 452, 416, 480, 386, 4, '#c0392b');
  line(ctx, 480, 386, 512, 416, 4, '#c0392b');
  line(ctx, 480, 386, 486, 416, 4, '#c0392b');
  line(ctx, 486, 416, 452, 416, 4, '#c0392b');
  line(ctx, 470, 382, 492, 382, 5, '#5d3a28');
  rrect(ctx, 516, 384, 26, 20, 3, '#b98a56');
  flower(ctx, 524, 382, 0.8, d.has('basket') ? '#5b8dd9' : '#f2789f', '#ffd166');
  flower(ctx, 536, 380, 0.8, d.has('basket') ? '#5b8dd9' : '#f2789f', '#fff6ea');
  // cat on the pavement (diff: cat is gone)
  if (!d.has('cat')) cat(ctx, 96, 420, 1.05, '#e8913a', '#c46a24');
  // flower pots by the door
  for (const px of [330, 424]) {
    poly(ctx, [[px - 13, 388], [px + 13, 388], [px + 9, 368], [px - 9, 368]], '#b5533c');
    flower(ctx, px - 6, 360, 0.9, '#f2789f', '#ffd166');
    flower(ctx, px + 7, 356, 0.9, '#ffd166', '#e2483d');
    ellipse(ctx, px, 366, 13, 6, '#3fae8a');
  }
  // chalkboard menu
  poly(ctx, [[196, 392], [238, 392], [244, 440], [190, 440]], '#3c4a44');
  line(ctx, 204, 404, 232, 404, 3, 'rgba(255,255,255,0.75)');
  line(ctx, 204, 416, 226, 416, 3, 'rgba(255,255,255,0.6)');
  line(ctx, 204, 428, 230, 428, 3, 'rgba(255,255,255,0.6)');
}

// ---------------------------------------------------------------- garden
function paintGarden(ctx, d) {
  sky(ctx, [[0, '#141c3f'], [0.55, '#26336b'], [1, '#3a4a7d']]);
  // stars (diff: a bright star joins the sky)
  for (let i = 0; i < 70; i++) {
    const x = hash(i * 11) * 560;
    const y = hash(i * 11 + 1) * 240;
    circ(ctx, x, y, 0.8 + hash(i * 11 + 2) * 1.6, 'rgba(255,246,220,0.85)');
  }
  if (d.has('star')) star(ctx, 402, 66, 13, '#ffe9a3');
  // moon (diff: crescent flips to the other side)
  circ(ctx, 92, 84, 36, '#fdf3c8');
  circ(ctx, d.has('moon') ? 74 : 110, 74, 30, '#1b2450');
  circ(ctx, 84, 96, 5, 'rgba(220,205,160,0.6)');
  // hills + ground
  poly(ctx, [[0, 300], [140, 252], [300, 292], [440, 258], [560, 296], [560, 460], [0, 460]], '#1d3a34');
  poly(ctx, [[0, 344], [180, 318], [380, 340], [560, 322], [560, 460], [0, 460]], '#26503f');
  // winding path
  poly(ctx, [[252, 460], [292, 460], [286, 396], [300, 352], [282, 352], [268, 398]], '#8a7a5c');
  speckle(ctx, 26, 77, 250, 356, 56, 100, 'rgba(255,240,200,0.35)', 2.6);
  // big tree with owl (diff: owl's eyes close / owl turns away)
  poly(ctx, [[452, 360], [478, 360], [470, 250], [460, 250]], '#4a3626');
  line(ctx, 464, 286, 410, 240, 9, '#4a3626');
  line(ctx, 466, 270, 516, 226, 8, '#4a3626');
  for (const [cx, cy, r] of [[464, 196, 62], [412, 226, 42], [518, 222, 44], [464, 158, 44]]) {
    circ(ctx, cx, cy, r, '#1f4d3a');
  }
  for (const [cx, cy, r] of [[440, 186, 34], [492, 180, 30], [464, 224, 30]]) {
    circ(ctx, cx, cy, r, '#2a6350');
  }
  speckle(ctx, 30, 91, 400, 130, 140, 130, 'rgba(140,220,170,0.25)', 3);
  // owl on the branch
  const ox = 418, oy = 222;
  ellipse(ctx, ox, oy, 17, 21, '#8a6242');
  ellipse(ctx, ox, oy + 6, 11, 13, '#e8d3ae');
  circ(ctx, ox - 7, oy - 9, 7.5, '#fdf3c8');
  circ(ctx, ox + 7, oy - 9, 7.5, '#fdf3c8');
  if (d.has('owl')) {
    line(ctx, ox - 12, oy - 9, ox - 2, oy - 9, 3, '#3c2c1c');
    line(ctx, ox + 2, oy - 9, ox + 12, oy - 9, 3, '#3c2c1c');
  } else {
    circ(ctx, ox - 7, oy - 9, 3.4, '#22303c');
    circ(ctx, ox + 7, oy - 9, 3.4, '#22303c');
  }
  tri(ctx, ox - 4, oy - 2, ox + 4, oy - 2, ox, oy + 4, '#f4a259');
  tri(ctx, ox - 15, oy - 22, ox - 8, oy - 30, ox - 4, oy - 20, '#8a6242');
  tri(ctx, ox + 15, oy - 22, ox + 8, oy - 30, ox + 4, oy - 20, '#8a6242');
  // fence (diff: one picket missing)
  for (let i = 0; i < 9; i++) {
    if (d.has('fence') && i === 3) continue;
    const x = 24 + i * 30;
    poly(ctx, [[x, 330], [x + 16, 330], [x + 16, 378], [x, 378]], '#e8dcc4');
    tri(ctx, x, 330, x + 16, 330, x + 8, 318, '#e8dcc4');
  }
  rect(ctx, 16, 342, 268, 7, '#d8c8a8');
  rect(ctx, 16, 362, 268, 7, '#d8c8a8');
  // lanterns on posts (diff: the middle lantern is unlit)
  for (const [lx, id] of [[70, null], [210, 'lantern'], [352, null]]) {
    rect(ctx, lx - 3, 330, 6, 66, '#3a2c20');
    lantern(ctx, lx, 318, 1.15, !(id && d.has(id)));
  }
  // flower beds (diff: the pink patch turns violet)
  const bed = (cx, cy, petal, center = '#ffd166') => {
    ellipse(ctx, cx, cy + 12, 62, 16, '#17352b');
    for (let i = 0; i < 9; i++) {
      const x = cx - 48 + hash(i * 17 + cx) * 96;
      const y = cy - 4 + hash(i * 17 + 1 + cx) * 18;
      line(ctx, x, y + 12, x, y + 2, 2.5, '#2f7d5a');
      flower(ctx, x, y, 0.95, petal, center);
    }
  };
  bed(120, 420, d.has('flowers') ? '#9b7ede' : '#f2789f');
  bed(452, 424, '#f7d774', '#e8843a');
  // mushrooms (diff: spots vanish)
  for (const [mx, my, s] of [[316, 428, 1], [340, 436, 0.7]]) {
    rect(ctx, mx - 5 * s, my, 10 * s, 14 * s, '#f3e2c8');
    ctx.fillStyle = '#e2483d';
    ctx.beginPath();
    ctx.arc(mx, my + 2 * s, 16 * s, Math.PI, 0);
    ctx.fill();
    if (!d.has('mushroom')) {
      circ(ctx, mx - 7 * s, my - 7 * s, 3 * s, '#fff6ea');
      circ(ctx, mx + 5 * s, my - 10 * s, 2.4 * s, '#fff6ea');
      circ(ctx, mx + 1 * s, my - 3 * s, 2 * s, '#fff6ea');
    }
  }
  // watering can (diff: colour swaps) + bucket
  rrect(ctx, 196, 404, 34, 26, 5, d.has('can') ? '#e2483d' : '#3fae8a');
  line(ctx, 196, 414, 176, 398, 6, d.has('can') ? '#e2483d' : '#3fae8a');
  ring(ctx, 238, 410, 10, 4, d.has('can') ? '#b53a30' : '#2e7f6e');
  // fireflies (diff: an extra cluster glows by the fence)
  const flies = [[150, 300], [330, 282], [500, 320], [96, 262], [262, 238]];
  if (d.has('fireflies')) flies.push([176, 330], [196, 312], [160, 348]);
  for (const [fx, fy] of flies) {
    const g = ctx.createRadialGradient(fx, fy, 1, fx, fy, 14);
    g.addColorStop(0, 'rgba(255,240,150,0.9)');
    g.addColorStop(1, 'rgba(255,240,150,0)');
    ctx.fillStyle = g;
    ctx.fillRect(fx - 14, fy - 14, 28, 28);
    circ(ctx, fx, fy, 2.6, '#fff6b0');
  }
  // sleeping cat under the tree (diff: cat curls on the other side)
  const catX = d.has('cat') ? 512 : 404;
  ellipse(ctx, catX, 404, 24, 13, '#5b6b7d');
  circ(ctx, catX + 18, 398, 10, '#5b6b7d');
  tri(ctx, catX + 12, 392, catX + 15, 382, catX + 19, 391, '#5b6b7d');
  tri(ctx, catX + 21, 391, catX + 26, 382, catX + 28, 392, '#5b6b7d');
  line(ctx, catX + 14, 398, catX + 20, 398, 2.4, '#22303c');
  text(ctx, 'z', catX + 34, 380, 15, 'rgba(200,220,255,0.8)');
  text(ctx, 'z', catX + 44, 364, 19, 'rgba(200,220,255,0.6)');
}

// ---------------------------------------------------------------- camp
function paintCamp(ctx, d) {
  sky(ctx, [[0, '#1c2a52'], [0.5, '#33507e'], [0.78, '#7d6a8a'], [1, '#c98a6d']]);
  for (let i = 0; i < 80; i++) {
    circ(ctx, hash(i * 19) * 560, hash(i * 19 + 1) * 210,
      0.8 + hash(i * 19 + 2) * 1.5, 'rgba(255,246,220,0.8)');
  }
  // constellation (diff: one star of the dipper is missing)
  const dipper = [[392, 58], [424, 72], [452, 62], [478, 84], [472, 112], [440, 118], [416, 98]];
  ctx.strokeStyle = 'rgba(200,220,255,0.4)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  dipper.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  dipper.forEach(([x, y], i) => {
    if (d.has('dipper') && i === 5) return;
    star(ctx, x, y, 6, '#ffe9a3');
  });
  circ(ctx, 84, 70, 26, '#fdf3c8');
  circ(ctx, 98, 62, 21, '#22325c');
  // mountains with snow caps (diff: the middle cap melts away)
  poly(ctx, [[-20, 300], [110, 150], [240, 300]], '#3d4f73');
  poly(ctx, [[150, 300], [300, 118], [450, 300]], '#46598a');
  poly(ctx, [[360, 300], [480, 168], [580, 300]], '#3d4f73');
  poly(ctx, [[86, 182], [110, 150], [134, 182], [120, 172], [110, 184], [98, 172]], '#eef4fb');
  if (!d.has('snow')) {
    poly(ctx, [[268, 158], [300, 118], [332, 158], [316, 146], [300, 160], [284, 146]], '#eef4fb');
  }
  poly(ctx, [[458, 196], [480, 168], [502, 196], [490, 186], [480, 198], [468, 186]], '#eef4fb');
  // lake + moon glitter
  rect(ctx, 0, 300, PANEL_W, 62, '#274b6e');
  for (let i = 0; i < 12; i++) {
    const y = 308 + i * 4.6;
    line(ctx, 60 + (hash(i * 23) - 0.5) * 30, y, 108 + (hash(i * 23 + 1) - 0.5) * 30, y, 3,
      'rgba(253,243,200,0.55)');
  }
  for (let i = 0; i < 16; i++) {
    const x = hash(i * 29) * 540;
    line(ctx, x, 306 + hash(i * 29 + 1) * 48, x + 16 + hash(i * 29 + 2) * 22,
      306 + hash(i * 29 + 1) * 48, 2.6, 'rgba(160,200,235,0.4)');
  }
  // shore + meadow
  poly(ctx, [[0, 362], [560, 352], [560, 460], [0, 460]], '#2c5d43');
  speckle(ctx, 50, 131, 0, 380, 560, 74, 'rgba(140,220,170,0.3)', 2.2);
  // pines (diff: the tall pine by the tent is shorter)
  pine(ctx, 44, 392, 1.15, '#1f4d3a', '#2a6350');
  pine(ctx, 512, 398, 1.25, '#1f4d3a', '#2a6350');
  pine(ctx, 470, 384, 0.85, '#26503f', '#32755c');
  pine(ctx, 150, 380, d.has('pine') ? 0.62 : 1.0, '#1f4d3a', '#2a6350');
  // tent (diff: canvas turns violet)
  const tent = d.has('tent') ? '#8a6fc9' : '#e8843a';
  poly(ctx, [[196, 432], [300, 432], [248, 336]], tent);
  poly(ctx, [[248, 336], [300, 432], [276, 432]], d.has('tent') ? '#7558b0' : '#c96a28');
  poly(ctx, [[228, 432], [268, 432], [248, 372]], '#5d3a28');
  poly(ctx, [[248, 372], [268, 432], [256, 432]], '#7a4a35');
  line(ctx, 248, 336, 248, 320, 3, '#3c2c1c');
  tri(ctx, 248, 320, 270, 326, 248, 333, '#ffd166');
  // campfire (diff: flames shrink to embers)
  const fx = 372, fy = 428;
  for (const a of [-0.5, 0.15, 0.7]) {
    line(ctx, fx - 22, fy + 8, fx + 22 * Math.cos(a), fy + 8 - 10 * Math.sin(a), 8, '#6b4a2f');
  }
  const glow = ctx.createRadialGradient(fx, fy - 16, 4, fx, fy - 16, 74);
  glow.addColorStop(0, 'rgba(255,170,80,0.5)');
  glow.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(fx - 74, fy - 90, 148, 148);
  const fh = d.has('fire') ? 0.45 : 1;
  poly(ctx, [[fx - 20, fy + 4], [fx + 20, fy + 4], [fx + 4, fy - 52 * fh], [fx - 6, fy - 34 * fh]], '#f2782e');
  poly(ctx, [[fx - 12, fy + 4], [fx + 13, fy + 4], [fx + 2, fy - 38 * fh]], '#f7b733');
  poly(ctx, [[fx - 6, fy + 4], [fx + 7, fy + 4], [fx, fy - 24 * fh]], '#ffe9a3');
  for (let i = 0; i < 7; i++) {
    circ(ctx, fx - 16 + hash(i * 31) * 34, fy - 30 - hash(i * 31 + 1) * 42, 2.2, '#ffd166');
  }
  // log seat + mug (diff: mug colour swaps) + kettle
  rrect(ctx, 300, 436, 62, 15, 7, '#7a4a35');
  circ(ctx, 306, 443, 7, '#c9a06a');
  rrect(ctx, 322, 420, 14, 16, 3, d.has('mug') ? '#5b8dd9' : '#e2483d');
  ring(ctx, 340, 428, 6, 3, d.has('mug') ? '#5b8dd9' : '#e2483d');
  ellipse(ctx, 420, 440, 15, 11, '#8a8f98');
  line(ctx, 420, 428, 420, 420, 4, '#5d646e');
  // backpack (diff: the patch star is gone)
  rrect(ctx, 96, 398, 44, 52, 12, '#38618c');
  rrect(ctx, 106, 422, 24, 22, 6, '#2c4d70');
  line(ctx, 106, 410, 130, 410, 5, '#f4a259');
  if (!d.has('patch')) star(ctx, 118, 433, 8, '#ffd166');
  // guitar leaning on a stump (diff: guitar missing)
  if (!d.has('guitar')) {
    circ(ctx, 492, 424, 19, '#c98a4b');
    circ(ctx, 486, 404, 14, '#d69c58');
    circ(ctx, 488, 412, 7, '#5d3a28');
    line(ctx, 494, 396, 520, 362, 8, '#8a5a3b');
    rrect(ctx, 514, 350, 12, 18, 3, '#6b4a2f');
  }
  rrect(ctx, 462, 438, 34, 14, 4, '#6b4a2f');
}

// ---------------------------------------------------------------- market
function paintMarket(ctx, d) {
  sky(ctx, [[0, '#ffe9c4'], [0.5, '#fff3da'], [1, '#fdeeda']]);
  circ(ctx, 508, 58, 30, '#ffb84d');
  cloud(ctx, 120, 54, 0.9, 'rgba(255,255,255,0.9)');
  cloud(ctx, 330, 40, 0.7, 'rgba(255,255,255,0.85)');
  // rooftops behind
  poly(ctx, [[0, 170], [80, 116], [170, 170], [170, 250], [0, 250]], '#e8c39a');
  poly(ctx, [[400, 168], [482, 112], [560, 168], [560, 250], [400, 250]], '#dfb28c');
  rect(ctx, 180, 140, 210, 110, '#f3d9b4');
  tri(ctx, 168, 142, 402, 142, 285, 92, '#b5533c');
  rrect(ctx, 258, 168, 54, 54, 27, '#a8d8e8');
  ring(ctx, 285, 195, 27, 5, '#8a5a3b');
  line(ctx, 258, 195, 312, 195, 4, '#8a5a3b');
  line(ctx, 285, 168, 285, 222, 4, '#8a5a3b');
  // bunting (diff: colours shift / one flag changes)
  bunting(ctx, 4, 150, 556, 142, 40,
    d.has('bunting') ? ['#5b8dd9', '#ffd166', '#e2483d', '#3fae8a']
      : ['#e2483d', '#ffd166', '#3fae8a', '#5b8dd9']);
  // ground
  rect(ctx, 0, 376, PANEL_W, 84, '#d9bd93');
  rect(ctx, 0, 376, PANEL_W, 7, '#c2a274');
  speckle(ctx, 44, 149, 0, 390, 560, 62, 'rgba(140,110,70,0.35)', 2.6);
  // left stall: fruit (diff: oranges become green apples)
  const stall = (x, canopyA, canopyB) => {
    rect(ctx, x, 252, 8, 140, '#7a4a35');
    rect(ctx, x + 192, 252, 8, 140, '#7a4a35');
    for (let i = 0; i < 6; i++) {
      poly(ctx, [[x - 14 + i * 38, 252], [x + 24 + i * 38, 252],
        [x + 16 + i * 38, 214], [x - 6 + i * 38, 214]], i % 2 ? canopyB : canopyA);
    }
    rect(ctx, x - 6, 330, 212, 14, '#8a5a3b');
    rect(ctx, x + 2, 344, 196, 44, '#a06a42');
  };
  stall(28, '#e2483d', '#fff6ea');
  const fruit = d.has('fruit') ? '#7ec850' : '#f28c28';
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 6 - row; i++) {
      const x = 62 + i * 27 + row * 13;
      const y = 322 - row * 19;
      circ(ctx, x, y, 13, fruit);
      ellipse(ctx, x + 4, y - 12, 6, 3.4, '#3fae8a', -0.6);
    }
  }
  // price sign (diff: the number changes)
  rrect(ctx, 176, 286, 44, 34, 4, '#fff6ea');
  ring(ctx, 198, 303, 0.1, 1, '#fff6ea');
  text(ctx, d.has('price') ? '9' : '6', 198, 304, 24, '#b5533c', 'center', 800);
  // jars on the left counter (diff: middle jar turns blue)
  const jarCols = ['#e2483d', d.has('jar') ? '#5b8dd9' : '#f4b942', '#9b5de5'];
  jarCols.forEach((c, i) => {
    const x = 52 + i * 34;
    rrect(ctx, x, 356, 24, 30, 5, c);
    rect(ctx, x + 3, 350, 18, 8, '#7a4a35');
    rrect(ctx, x + 4, 362, 6, 16, 3, 'rgba(255,255,255,0.45)');
  });
  // right stall: flowers + cheese (diff: canopy stripes turn teal)
  stall(332, d.has('canopy') ? '#1f9e8f' : '#5b8dd9', '#fff6ea');
  for (let i = 0; i < 4; i++) {
    const x = 362 + i * 44;
    poly(ctx, [[x - 13, 330], [x + 13, 330], [x + 9, 300], [x - 9, 300]], '#8a8f98');
    flower(ctx, x - 7, 288, 1.05, ['#f2789f', '#ffd166', '#9b7ede', '#e2483d'][i], '#fff6ea');
    flower(ctx, x + 8, 282, 1.05, ['#ffd166', '#f2789f', '#e2483d', '#9b7ede'][i], '#ffd166');
    flower(ctx, x, 272, 1.05, ['#9b7ede', '#e2483d', '#f2789f', '#ffd166'][i], '#fff6ea');
  }
  // cheese wheels (diff: a wedge is cut out)
  circ(ctx, 386, 368, 21, '#f4c542');
  circ(ctx, 386, 368, 21, '#f4c542');
  ring(ctx, 386, 368, 21, 3, '#d9a62e');
  circ(ctx, 378, 362, 4, '#d9a62e');
  circ(ctx, 394, 374, 3.4, '#d9a62e');
  if (d.has('cheese')) {
    poly(ctx, [[386, 368], [408, 356], [408, 382]], '#a06a42');
  }
  circ(ctx, 440, 372, 16, '#f7d774');
  ring(ctx, 440, 372, 16, 3, '#d9a62e');
  circ(ctx, 436, 368, 3, '#d9a62e');
  // scale with needle (diff: needle swings)
  rect(ctx, 486, 352, 8, 38, '#5d646e');
  circ(ctx, 490, 340, 17, '#fff6ea');
  ring(ctx, 490, 340, 17, 4, '#5d646e');
  const na = d.has('scale') ? -0.4 : -2.2;
  line(ctx, 490, 340, 490 + Math.cos(na) * 12, 340 + Math.sin(na) * 12, 3, '#e2483d');
  ellipse(ctx, 490, 322, 22, 6, '#8a8f98');
  circ(ctx, 490, 314, 9, '#f28c28');
  // balloons tied to the stall (diff: one balloon pops away)
  line(ctx, 540, 392, 528, 300, 2, '#8a7a5c');
  ellipse(ctx, 528, 278, 17, 21, '#e2483d');
  if (!d.has('balloon')) {
    line(ctx, 540, 392, 552, 316, 2, '#8a7a5c');
    ellipse(ctx, 552, 296, 15, 19, '#5b8dd9');
  }
  ellipse(ctx, 522, 270, 6, 9, 'rgba(255,255,255,0.5)', -0.4);
  // cat asleep in a crate (diff: crate cat missing)
  rrect(ctx, 238, 398, 74, 40, 5, '#b98a56');
  line(ctx, 238, 412, 312, 412, 4, '#96603f');
  line(ctx, 238, 426, 312, 426, 4, '#96603f');
  if (!d.has('cat')) {
    ellipse(ctx, 275, 400, 26, 13, '#3c3a4d');
    circ(ctx, 296, 394, 11, '#3c3a4d');
    tri(ctx, 289, 387, 292, 377, 297, 386, '#3c3a4d');
    tri(ctx, 299, 386, 304, 377, 306, 387, '#3c3a4d');
    line(ctx, 292, 394, 299, 394, 2.4, '#f2d8b3');
  }
  // sacks of grain
  ellipse(ctx, 150, 420, 24, 20, '#c9a86a');
  ellipse(ctx, 196, 426, 20, 16, '#b9955a');
  line(ctx, 138, 406, 162, 406, 4, '#8a6a3c');
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor at Dawn', time: 150,
    blurb: 'Gulls, gold light and one very tidy lighthouse.',
    paint: paintHarbor,
    diffs: [
      { id: 'sunrays', x: 448, y: 96, r: 52, label: 'The sun lost its rays' },
      { id: 'gull', x: 262, y: 132, r: 30, label: 'A gull flew off' },
      { id: 'stripes', x: 100, y: 262, r: 46, label: 'Lighthouse stripes turned teal' },
      { id: 'flag', x: 114, y: 126, r: 30, label: 'The flag is missing' },
      { id: 'window', x: 184, y: 336, r: 28, label: 'A cottage window went dark' },
      { id: 'sail', x: 352, y: 316, r: 44, label: 'The sail turned gold' },
      { id: 'barrel', x: 161, y: 373, r: 30, label: 'A barrel rolled away' },
    ],
  },
  {
    id: 'bakery', name: 'Mira & Crumb Bakery', time: 140,
    blurb: 'Warm bread, bunting, and a cat who owns the pavement.',
    paint: paintBakery,
    diffs: [
      { id: 'sign', x: 158, y: 200, r: 30, label: 'The sign icon changed' },
      { id: 'awning', x: 280, y: 246, r: 52, label: 'The awning turned mint' },
      { id: 'loaf', x: 248, y: 318, r: 30, label: 'A loaf left the shelf' },
      { id: 'door', x: 379, y: 336, r: 44, label: 'The door turned blue' },
      { id: 'clock', x: 482, y: 196, r: 34, label: 'The clock jumped two hours' },
      { id: 'bunting', x: 398, y: 214, r: 34, label: 'A bunting flag dropped' },
      { id: 'cat', x: 100, y: 414, r: 38, label: 'The pavement cat wandered off' },
    ],
  },
  {
    id: 'garden', name: 'The Moonlit Garden', time: 130,
    blurb: 'An owl on duty, fireflies, and lanterns to check.',
    paint: paintGarden,
    diffs: [
      { id: 'moon', x: 92, y: 84, r: 44, label: 'The crescent flipped sides' },
      { id: 'owl', x: 418, y: 216, r: 36, label: 'The owl closed its eyes' },
      { id: 'lantern', x: 210, y: 318, r: 34, label: 'A lantern went out' },
      { id: 'fence', x: 122, y: 350, r: 36, label: 'A fence picket is missing' },
      { id: 'flowers', x: 120, y: 422, r: 52, label: 'The pink bed turned violet' },
      { id: 'mushroom', x: 326, y: 424, r: 34, label: 'The mushroom lost its spots' },
      { id: 'can', x: 206, y: 410, r: 36, label: 'The watering can changed colour' },
    ],
  },
  {
    id: 'camp', name: 'Pine Camp', time: 120,
    blurb: 'Tent, firelight and a dipper full of stars.',
    paint: paintCamp,
    diffs: [
      { id: 'dipper', x: 440, y: 118, r: 34, label: 'A dipper star went missing' },
      { id: 'snow', x: 300, y: 138, r: 42, label: 'The snow cap melted' },
      { id: 'tent', x: 248, y: 386, r: 52, label: 'The tent turned violet' },
      { id: 'fire', x: 372, y: 404, r: 44, label: 'The fire sank to embers' },
      { id: 'mug', x: 330, y: 428, r: 30, label: 'The mug changed colour' },
      { id: 'patch', x: 118, y: 426, r: 36, label: 'The backpack patch is gone' },
      { id: 'guitar', x: 496, y: 398, r: 44, label: 'The guitar was packed away' },
    ],
  },
  {
    id: 'market', name: 'Market Morning', time: 110,
    blurb: 'Fruit, flowers, cheese — and prices worth reading.',
    paint: paintMarket,
    diffs: [
      { id: 'fruit', x: 110, y: 306, r: 52, label: 'Oranges became green apples' },
      { id: 'price', x: 198, y: 303, r: 32, label: 'The price changed' },
      { id: 'jar', x: 98, y: 368, r: 32, label: 'A jam jar turned blue' },
      { id: 'canopy', x: 432, y: 233, r: 52, label: 'The flower canopy turned teal' },
      { id: 'cheese', x: 392, y: 368, r: 36, label: 'A wedge was cut from the cheese' },
      { id: 'scale', x: 490, y: 338, r: 36, label: 'The scale needle swung' },
      { id: 'balloon', x: 545, y: 292, r: 36, label: 'A balloon floated away' },
    ],
  },
];

export { PANEL_W, PANEL_H };
