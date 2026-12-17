// paint.js — tiny canvas painting helpers shared by every scene.
// All coordinates are in panel space: a picture is 560 x 460 units.

export const PANEL_W = 560;
export const PANEL_H = 460;

// Deterministic pseudo-random in [0,1) from an integer seed, so both
// panels (and every screenshot) paint exactly the same speckle.
export function hash(n) {
  let x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function rrect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function circ(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ring(ctx, x, y, r, width, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function cloud(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

export function gull(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 8 * s, y, 8 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 8 * s, y, 8 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function pine(ctx, x, y, s, dark, light) {
  rect(ctx, x - 4 * s, y - 26 * s, 8 * s, 28 * s, '#6b4a2f');
  for (let i = 0; i < 3; i++) {
    const w = (44 - i * 10) * s;
    const top = y - (118 - i * 30) * s;
    tri(ctx, x - w / 2, top + 52 * s, x + w / 2, top + 52 * s, x, top, i % 2 ? light : dark);
  }
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function flower(ctx, x, y, s, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    circ(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circ(ctx, x, y, 3.6 * s, center);
}

export function cat(ctx, x, y, s, fur, stripe) {
  // Sitting cat, side-ish view: body, head, ears, tail, stripes.
  ellipse(ctx, x, y, 17 * s, 14 * s, fur);
  circ(ctx, x + 13 * s, y - 13 * s, 10 * s, fur);
  tri(ctx, x + 5 * s, y - 20 * s, x + 9 * s, y - 30 * s, x + 13 * s, y - 21 * s, fur);
  tri(ctx, x + 15 * s, y - 21 * s, x + 20 * s, y - 30 * s, x + 23 * s, y - 19 * s, fur);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 16 * s, y + 2 * s, 12 * s, Math.PI * 0.4, Math.PI * 1.5);
  ctx.stroke();
  line(ctx, x - 6 * s, y - 12 * s, x - 4 * s, y - 2 * s, 2.4 * s, stripe);
  line(ctx, x + 2 * s, y - 13 * s, x + 4 * s, y - 3 * s, 2.4 * s, stripe);
  circ(ctx, x + 17 * s, y - 14 * s, 1.7 * s, '#22303c');
  circ(ctx, x + 21 * s, y - 10 * s, 1.4 * s, '#e58aa5');
}

export function lantern(ctx, x, y, s, lit) {
  line(ctx, x, y - 16 * s, x, y - 8 * s, 2 * s, '#3a2c20');
  rrect(ctx, x - 8 * s, y - 8 * s, 16 * s, 20 * s, 4 * s, '#4a3626');
  if (lit) {
    const g = ctx.createRadialGradient(x, y + 2 * s, 1, x, y + 2 * s, 34 * s);
    g.addColorStop(0, 'rgba(255,214,120,0.55)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 34 * s, y - 32 * s, 68 * s, 68 * s);
    rrect(ctx, x - 5 * s, y - 5 * s, 10 * s, 14 * s, 3 * s, '#ffd678');
    circ(ctx, x, y + 2 * s, 3 * s, '#fff3c4');
  } else {
    rrect(ctx, x - 5 * s, y - 5 * s, 10 * s, 14 * s, 3 * s, '#5d6b74');
  }
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, skipIndex = -1) {
  ctx.strokeStyle = 'rgba(40,30,20,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    if (i === skipIndex) continue;
    const t = (i + 0.5) / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    tri(ctx, px - 9, py, px + 9, py, px, py + 20, colors[i % colors.length]);
  }
}

export function speckle(ctx, count, seed, x, y, w, h, color, rMax = 2) {
  for (let i = 0; i < count; i++) {
    const px = x + hash(seed + i * 3) * w;
    const py = y + hash(seed + i * 3 + 1) * h;
    circ(ctx, px, py, 0.7 + hash(seed + i * 3 + 2) * rMax, color);
  }
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
