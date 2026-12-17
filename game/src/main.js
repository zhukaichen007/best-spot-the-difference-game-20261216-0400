// main.js — Twinlight Atelier: a spot-the-difference game of five
// hand-painted twin pictures. Click either panel where the twins
// disagree; a mirrored lens rings the same spot on both. Find every
// difference before the light runs out — wrong clicks cost a heart
// and five seconds, hints cost points, quick finds build a combo.

import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { SoundBank } from './audio.js';
import { setupShot } from './shots.js';

const W = 1280;
const H = 720;
const LEFT = { x: 32, y: 104 };
const RIGHT = { x: 688, y: 104 };
const EMPTY = new Set();

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const sound = new SoundBank();

const game = {
  screen: 'title', // title | playing | paused | clear | over | win
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  sceneScore: 0,
  hearts: 3,
  hints: 3,
  timeLeft: 0,
  combo: 0,
  comboTimer: 0,
  mistakes: 0,
  totalMistakes: 0,
  message: '',
  messageUntil: 0,
  lens: { x: PANEL_W / 2, y: PANEL_H / 2, panel: 0, visible: false },
  markers: [], // {x, y, born} pop animations
  crosses: [], // wrong-click X marks {panel, x, y, born}
  sparks: [], // particles {x, y, vx, vy, born, life, color}
  hintPulse: null, // {x, y, born}
  shakeUntil: 0,
  lastTickSecond: -1,
  stars: 0,
  timeBonus: 0,
  shot: null,
  now: 0,
};

let leftArt = null;
let rightArt = null;

function paintPanel(scene, diffSet) {
  const c = document.createElement('canvas');
  c.width = PANEL_W;
  c.height = PANEL_H;
  const g = c.getContext('2d');
  scene.paint(g, diffSet);
  return c;
}

function scene() {
  return SCENES[game.sceneIndex];
}

function remaining() {
  return scene().diffs.length - game.found.size;
}

function loadScene(index, keepScore = true) {
  game.sceneIndex = index;
  game.found = new Set();
  game.hearts = 3;
  game.hints = 3;
  game.timeLeft = scene().time;
  game.combo = 0;
  game.comboTimer = 0;
  game.mistakes = 0;
  game.sceneScore = 0;
  game.markers = [];
  game.crosses = [];
  game.sparks = [];
  game.hintPulse = null;
  game.lastTickSecond = -1;
  if (!keepScore) game.score = 0;
  leftArt = paintPanel(scene(), EMPTY);
  rightArt = paintPanel(scene(), new Set(scene().diffs.map((d) => d.id)));
  say(`Scene ${index + 1} of ${SCENES.length}: ${scene().name} — ${scene().diffs.length} differences hide here.`, 4.5);
}

function say(text, seconds = 3) {
  game.message = text;
  game.messageUntil = game.now + seconds;
  statusEl.textContent = text;
}

function burst(panelX, x, y) {
  const colors = ['#ffd166', '#f2789f', '#7ee0c2', '#fff6ea'];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const sp = 40 + Math.random() * 110;
    game.sparks.push({
      x: panelX + x, y: LEFT.y + y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30,
      born: game.now, life: 0.7 + Math.random() * 0.4,
      color: colors[i % colors.length],
    });
  }
}

function markAt(panel, x, y) {
  if (game.screen !== 'playing') return;
  const hit = scene().diffs.find((d) =>
    !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r);
  if (hit) {
    game.found.add(hit.id);
    game.combo = game.comboTimer > 0 ? game.combo + 1 : 1;
    game.comboTimer = 6;
    const gained = 100 + (game.combo - 1) * 25;
    game.score += gained;
    game.sceneScore += gained;
    game.markers.push({ x: hit.x, y: hit.y, born: game.now });
    burst(LEFT.x, hit.x, hit.y);
    burst(RIGHT.x, hit.x, hit.y);
    sound.find(game.found.size - 1);
    if (remaining() === 0) {
      clearScene();
    } else {
      say(`✓ ${hit.label}  +${gained}${game.combo > 1 ? `  (combo ×${game.combo})` : ''} — ${remaining()} to go`, 3.2);
    }
    return;
  }
  // Already-found spot: gentle nudge, no penalty.
  if (scene().diffs.some((d) => game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r)) {
    say('That one is already ringed — keep hunting.', 2);
    return;
  }
  game.mistakes += 1;
  game.totalMistakes += 1;
  game.hearts -= 1;
  game.combo = 0;
  game.comboTimer = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.crosses.push({ panel, x, y, born: game.now });
  game.shakeUntil = game.now + 0.35;
  sound.wrong();
  if (game.hearts <= 0) {
    game.screen = 'over';
    sound.lose();
    say('Out of hearts — the twins keep their secrets this time.', 6);
  } else {
    say(`✗ Not a difference. −5s, ${game.hearts} ${game.hearts === 1 ? 'heart' : 'hearts'} left.`, 2.6);
  }
}

function clearScene() {
  game.timeBonus = Math.round(game.timeLeft) * 10;
  game.score += game.timeBonus;
  game.stars = game.mistakes === 0 && game.timeLeft > scene().time * 0.35 ? 3
    : game.mistakes <= 1 ? 2 : 1;
  sound.clear();
  if (game.sceneIndex === SCENES.length - 1) {
    game.screen = 'win';
    say('Every twin in the atelier is solved!', 8);
  } else {
    game.screen = 'clear';
    say(`${scene().name} solved!`, 8);
  }
}

function useHint() {
  if (game.screen !== 'playing') return;
  const open = scene().diffs.filter((d) => !game.found.has(d.id));
  if (!open.length) return;
  if (game.hints <= 0) {
    say('No hints left in this scene.', 2.2);
    return;
  }
  game.hints -= 1;
  game.score = Math.max(0, game.score - 150);
  const pick = open[Math.floor(Math.random() * open.length)];
  game.hintPulse = { x: pick.x, y: pick.y, born: game.now };
  sound.hint();
  say(`A glimmer gathers somewhere… (−150, ${game.hints} hints left)`, 2.6);
}

// ------------------------------------------------------------- rendering
function rr(x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function txt(str, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawPanel(art, origin, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  rr(origin.x - 6, origin.y - 6, PANEL_W + 12, PANEL_H + 12, 14, '#f7ead2');
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(origin.x, origin.y, PANEL_W, PANEL_H, 8);
  ctx.clip();
  ctx.drawImage(art, origin.x, origin.y);
  // found markers ring both twins
  for (const d of scene().diffs) {
    if (!game.found.has(d.id)) continue;
    const pop = game.markers.find((m) => m.x === d.x && m.y === d.y);
    const age = pop ? game.now - pop.born : 9;
    const scale = age < 0.35 ? 1 + Math.sin((age / 0.35) * Math.PI) * 0.45 : 1;
    const r = Math.max(24, d.r * 0.78) * scale;
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(origin.x + d.x, origin.y + d.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(60,40,10,0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(origin.x + d.x, origin.y + d.y, r + 3.4, 0, Math.PI * 2);
    ctx.stroke();
    const bx = origin.x + d.x + r * 0.72;
    const by = origin.y + d.y - r * 0.72;
    ctx.fillStyle = '#2e9e6b';
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fill();
    txt('✓', bx, by + 1, 14, '#ffffff');
  }
  // hint pulse
  if (game.hintPulse && game.now - game.hintPulse.born < 1.8) {
    const age = game.now - game.hintPulse.born;
    const r = 26 + Math.sin(age * 9) * 8 + age * 14;
    ctx.strokeStyle = `rgba(255,209,102,${Math.max(0, 0.95 - age * 0.45)})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.arc(origin.x + game.hintPulse.x, origin.y + game.hintPulse.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();
  txt(label, origin.x + PANEL_W / 2, origin.y + PANEL_H + 26, 15, 'rgba(247,234,210,0.75)', 'center', 600);
}

function drawLens() {
  if (!game.lens.visible || game.screen !== 'playing') return;
  for (const origin of [LEFT, RIGHT]) {
    const x = origin.x + game.lens.x;
    const y = origin.y + game.lens.y;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(x, y, 21, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(30,30,50,0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.stroke();
    for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) {
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.78, y + dy * 0.78);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCrosses() {
  for (const c of game.crosses) {
    const age = game.now - c.born;
    if (age > 0.9) continue;
    const origin = c.panel === 0 ? LEFT : RIGHT;
    const x = origin.x + c.x;
    const y = origin.y + c.y;
    const s = 13 + age * 8;
    ctx.strokeStyle = `rgba(226,72,61,${1 - age / 0.9})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
    ctx.stroke();
  }
}

function drawHud() {
  // top bar
  txt('TWINLIGHT ATELIER', 36, 30, 19, '#ffd166', 'left', 800);
  txt(`Scene ${game.sceneIndex + 1} of ${SCENES.length} · ${scene().name}`,
    36, 60, 21, '#f7ead2', 'left', 700);
  txt(scene().blurb, 36, 84, 14.5, 'rgba(247,234,210,0.62)', 'left', 500);

  // centre counter — the number the whole game hangs on
  rr(500, 14, 280, 76, 16, 'rgba(255,209,102,0.14)');
  ctx.strokeStyle = 'rgba(255,209,102,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(500, 14, 280, 76, 16);
  ctx.stroke();
  txt(`${remaining()} TO GO`, 640, 42, 40, '#ffd166', 'center', 800);
  txt(`found ${game.found.size} of ${scene().diffs.length}`, 640, 74, 16, '#f7ead2', 'center', 600);

  // score, hearts, timer
  txt(`SCORE ${game.score}`, 1244, 30, 21, '#f7ead2', 'right', 800);
  let hearts = '';
  for (let i = 0; i < 3; i++) hearts += i < game.hearts ? '♥' : '♡';
  txt(hearts, 1244, 58, 24, '#f2789f', 'right', 700);
  const frac = Math.max(0, game.timeLeft / scene().time);
  rr(984, 76, 260, 12, 6, 'rgba(255,255,255,0.16)');
  rr(984, 76, 260 * frac, 12, 6, game.timeLeft < 20 ? '#e2483d' : '#7ee0c2');
  txt(`${Math.ceil(game.timeLeft)}s`, 974, 82, 17,
    game.timeLeft < 20 ? '#ff9a8a' : '#f7ead2', 'right', 700);

  // centre strip between panels: remaining pips
  txt('⇄', 640, 150, 34, 'rgba(255,209,102,0.85)');
  const total = scene().diffs.length;
  for (let i = 0; i < total; i++) {
    const y = 216 + i * 44;
    const done = i < game.found.size;
    ctx.fillStyle = done ? '#2e9e6b' : 'rgba(255,255,255,0.14)';
    ctx.beginPath();
    ctx.arc(640, y, 15, 0, Math.PI * 2);
    ctx.fill();
    txt(done ? '✓' : '?', 640, y + 1, 16, done ? '#ffffff' : 'rgba(247,234,210,0.65)');
  }
  if (game.combo > 1 && game.comboTimer > 0) {
    rr(584, 512, 112, 32, 16, 'rgba(35,38,74,0.92)');
    ctx.strokeStyle = 'rgba(255,209,102,0.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(584, 512, 112, 32, 16);
    ctx.stroke();
    txt(`COMBO ×${game.combo}`, 640, 529, 16, '#ffd166', 'center', 800);
  }
}

const BUTTONS = [
  { id: 'hint', label: () => `💡 Hint ×${game.hints} (H)`, x: 736, w: 168 },
  { id: 'pause', label: () => (game.screen === 'paused' ? '▶ Resume (P)' : '⏸ Pause (P)'), x: 916, w: 168 },
  { id: 'restart', label: () => '↺ Restart (R)', x: 1096, w: 152 },
];

function drawBottom() {
  if (game.message && game.now < game.messageUntil) {
    txt(game.message, 36, 648, 20, '#ffe9c4', 'left', 600);
  }
  txt('Click either picture where the twins disagree · arrows + Enter also mark · M sound',
    36, 684, 15, 'rgba(247,234,210,0.55)', 'left', 500);
  for (const b of BUTTONS) {
    rr(b.x, 622, b.w, 46, 12, 'rgba(255,255,255,0.10)');
    ctx.strokeStyle = 'rgba(255,209,102,0.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(b.x, 622, b.w, 46, 12);
    ctx.stroke();
    txt(b.label(), b.x + b.w / 2, 646, 17, '#f7ead2');
  }
}

function overlay(title, lines, buttonLabel) {
  ctx.fillStyle = 'rgba(16,18,38,0.72)';
  ctx.fillRect(0, 0, W, H);
  rr(340, 150, 600, 420, 24, '#23264a');
  ctx.strokeStyle = 'rgba(255,209,102,0.6)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(340, 150, 600, 420, 24);
  ctx.stroke();
  txt(title, 640, 222, 46, '#ffd166', 'center', 800);
  lines.forEach((line, i) => txt(line, 640, 282 + i * 34, 20, '#f7ead2', 'center', 550));
  rr(500, 478, 280, 58, 16, '#e8a13a');
  txt(buttonLabel, 640, 508, 23, '#2a1c08', 'center', 800);
  return { x: 500, y: 478, w: 280, h: 58 };
}

let overlayButton = null;

function draw() {
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1b1e3d');
  bg.addColorStop(1, '#2c2350');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  // faint stars in the atelier wall
  for (let i = 0; i < 46; i++) {
    const x = ((i * 173) % 1280);
    const y = ((i * 97) % 720);
    ctx.fillStyle = 'rgba(255,240,200,0.16)';
    ctx.beginPath();
    ctx.arc(x, y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.save();
  if (game.now < game.shakeUntil) {
    const s = (game.shakeUntil - game.now) * 14;
    ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
  }
  drawPanel(leftArt, LEFT, '◀ the original');
  drawPanel(rightArt, RIGHT, 'the twin ▶');
  drawCrosses();
  drawLens();
  for (const p of game.sparks) {
    const age = game.now - p.born;
    if (age > p.life) continue;
    ctx.globalAlpha = 1 - age / p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * age, p.y + p.vy * age + 90 * age * age, 3.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  drawHud();
  drawBottom();
  overlayButton = null;

  if (game.screen === 'title') {
    overlayButton = overlay('Twinlight Atelier', [
      'Five pairs of twin pictures hang in the atelier —',
      'and every twin hides seven quiet differences.',
      '',
      'Click either picture where they disagree.',
      'Wrong clicks cost a heart and 5 seconds.',
      'Quick finds build a combo; hints cost 150.',
      'Clear all five scenes before the light runs out!',
    ], '▶  Start hunting');
  } else if (game.screen === 'paused') {
    overlayButton = overlay('Paused', [
      `${scene().name} waits, ${remaining()} differences still hiding.`,
      'The light holds still while you breathe.',
    ], '▶  Resume');
  } else if (game.screen === 'clear') {
    const stars = '★★★'.slice(0, game.stars) + '☆☆☆'.slice(0, 3 - game.stars);
    overlayButton = overlay(`${scene().name} solved!`, [
      stars,
      `All ${scene().diffs.length} differences found`,
      `Scene points ${game.sceneScore}  ·  time bonus +${game.timeBonus}`,
      `Mistakes ${game.mistakes}  ·  score so far ${game.score}`,
      '',
      `Next: ${SCENES[game.sceneIndex + 1].name}`,
    ], '▶  Next picture');
  } else if (game.screen === 'over') {
    overlayButton = overlay(game.hearts <= 0 ? 'Out of hearts' : 'The light ran out', [
      `${scene().name} still hides ${remaining()} differences.`,
      'Study the twins once more — they reward patience.',
      `Score so far ${game.score}`,
    ], '↺  Try this scene again');
  } else if (game.screen === 'win') {
    const grade = game.totalMistakes === 0 ? 'Master of Twins'
      : game.totalMistakes <= 4 ? 'Sharp-Eyed Keeper'
        : game.totalMistakes <= 9 ? 'Atelier Apprentice' : 'Cheerful Wanderer';
    overlayButton = overlay('The atelier is solved! 🏆', [
      '★★★  All five twin pictures, every difference ringed  ★★★',
      '',
      `Final score ${game.score}`,
      `Total mistakes ${game.totalMistakes}`,
      `Title earned: ${grade}`,
    ], '↺  Play again');
  }
}

// ----------------------------------------------------------------- input
function toGame(evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((evt.clientX - rect.left) / rect.width) * W,
    y: ((evt.clientY - rect.top) / rect.height) * H,
  };
}

function panelAt(p) {
  for (const [i, origin] of [LEFT, RIGHT].entries()) {
    if (p.x >= origin.x && p.x <= origin.x + PANEL_W &&
        p.y >= origin.y && p.y <= origin.y + PANEL_H) {
      return { panel: i, x: p.x - origin.x, y: p.y - origin.y };
    }
  }
  return null;
}

function advance() {
  sound.wake();
  sound.click();
  if (game.screen === 'title') {
    loadScene(0, false);
    game.screen = 'playing';
  } else if (game.screen === 'paused') {
    game.screen = 'playing';
  } else if (game.screen === 'clear') {
    loadScene(game.sceneIndex + 1);
    game.screen = 'playing';
  } else if (game.screen === 'over') {
    game.score = Math.max(0, game.score - game.sceneScore);
    loadScene(game.sceneIndex);
    game.screen = 'playing';
  } else if (game.screen === 'win') {
    game.totalMistakes = 0;
    loadScene(0, false);
    game.screen = 'playing';
  }
}

canvas.addEventListener('pointermove', (evt) => {
  const p = toGame(evt);
  const hit = panelAt(p);
  if (hit) {
    game.lens = { x: hit.x, y: hit.y, panel: hit.panel, visible: true };
  } else {
    game.lens.visible = false;
  }
});

canvas.addEventListener('pointerdown', (evt) => {
  sound.wake();
  const p = toGame(evt);
  if (overlayButton && p.x >= overlayButton.x && p.x <= overlayButton.x + overlayButton.w &&
      p.y >= overlayButton.y && p.y <= overlayButton.y + overlayButton.h) {
    advance();
    return;
  }
  if (game.screen === 'playing' || game.screen === 'paused') {
    for (const b of BUTTONS) {
      if (p.x >= b.x && p.x <= b.x + b.w && p.y >= 622 && p.y <= 668) {
        if (b.id === 'hint') useHint();
        if (b.id === 'pause') game.screen = game.screen === 'paused' ? 'playing' : 'paused';
        if (b.id === 'restart' && game.screen === 'playing') {
          game.score = Math.max(0, game.score - game.sceneScore);
          loadScene(game.sceneIndex);
        }
        return;
      }
    }
  }
  const hit = panelAt(p);
  if (hit && game.screen === 'playing') markAt(hit.panel, hit.x, hit.y);
});

window.addEventListener('keydown', (evt) => {
  const key = evt.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) evt.preventDefault();
  sound.wake();
  if (key === 'm') {
    sound.muted = !sound.muted;
    say(sound.muted ? 'Sound off.' : 'Sound on.', 1.6);
    return;
  }
  if (game.screen !== 'playing') {
    if (key === 'enter' || key === ' ') advance();
    if (key === 'p' && game.screen === 'paused') game.screen = 'playing';
    return;
  }
  const step = evt.shiftKey ? 42 : 16;
  if (key === 'arrowleft') game.lens.x = Math.max(0, game.lens.x - step);
  if (key === 'arrowright') game.lens.x = Math.min(PANEL_W, game.lens.x + step);
  if (key === 'arrowup') game.lens.y = Math.max(0, game.lens.y - step);
  if (key === 'arrowdown') game.lens.y = Math.min(PANEL_H, game.lens.y + step);
  if (key.startsWith('arrow')) game.lens.visible = true;
  if (key === 'enter' || key === ' ') markAt(game.lens.panel, game.lens.x, game.lens.y);
  if (key === 'h') useHint();
  if (key === 'p' || key === 'escape') game.screen = 'paused';
  if (key === 'r') {
    game.score = Math.max(0, game.score - game.sceneScore);
    loadScene(game.sceneIndex);
  }
});

// ------------------------------------------------------------------ loop
function resize() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.width = Math.round(W * scale * window.devicePixelRatio);
  canvas.height = Math.round(H * scale * window.devicePixelRatio);
  canvas.style.width = `${Math.round(W * scale)}px`;
  canvas.style.height = `${Math.round(H * scale)}px`;
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
}
window.addEventListener('resize', resize);
resize();

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  if (!game.shot) game.now = t / 1000; // screenshots freeze the clock
  if (game.screen === 'playing' && !game.shot) {
    game.timeLeft -= dt;
    if (game.comboTimer > 0) game.comboTimer -= dt;
    const sec = Math.ceil(game.timeLeft);
    if (sec <= 10 && sec !== game.lastTickSecond && sec > 0) {
      game.lastTickSecond = sec;
      sound.tick();
    }
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      game.screen = 'over';
      sound.lose();
      say('The light ran out — the twins keep their secrets this time.', 6);
    }
  }
  game.sparks = game.sparks.filter((p) => game.now - p.born < p.life);
  game.crosses = game.crosses.filter((c) => game.now - c.born < 0.9);
  draw();
  requestAnimationFrame(frame);
}

loadScene(0, false);
game.screen = 'title';
const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) setupShot(game, shotParam, { loadScene, say });
window.__twinlight = game;
requestAnimationFrame(frame);
