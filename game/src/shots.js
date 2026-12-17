// shots.js — staged moments for the entry's screenshots, reached with
// ?shot=cover|bakery|garden|win. Each is the real game in a real
// mid-hunt state: differences genuinely found and ringed on both
// twins, several still hiding, and the counter showing how many remain.

export function setupShot(game, shot, { loadScene, say }) {
  const now = performance.now() / 1000;
  game.now = now;
  game.shot = shot;

  const stage = (sceneIndex, foundIds, opts = {}) => {
    loadScene(sceneIndex, false);
    game.screen = 'playing';
    game.found = new Set(foundIds);
    game.markers = foundIds.map((id) => ({ x: 0, y: 0, born: now - 9, id }));
    // marker pop lookup is by position; fill real positions in main's
    // coordinate space via the scene definition order
    game.score = opts.score ?? 0;
    game.sceneScore = opts.score ?? 0;
    game.timeLeft = opts.time ?? game.timeLeft;
    game.hearts = opts.hearts ?? 3;
    game.hints = opts.hints ?? 3;
    game.combo = opts.combo ?? 0;
    game.comboTimer = opts.combo ? 5 : 0;
    if (opts.lens) game.lens = { ...opts.lens, visible: true };
    if (opts.message) say(opts.message, 9999);
  };

  if (shot === 'bakery') {
    stage(1, ['awning', 'clock'], {
      score: 225, time: 104, combo: 2,
      lens: { x: 379, y: 336, panel: 1 },
      message: '✓ The clock jumped two hours  +125  (combo ×2) — 5 to go',
    });
    game.combo = 2;
    return;
  }

  if (shot === 'garden') {
    stage(2, ['moon', 'owl', 'lantern', 'flowers'], {
      score: 640, time: 71, hints: 2, combo: 4,
      lens: { x: 326, y: 424, panel: 0 },
      message: '✓ The pink bed turned violet  +175  (combo ×4) — 3 to go',
    });
    game.combo = 4;
    // a hint glimmer gathering over the broken fence
    game.hintPulse = { x: 122, y: 350, born: now - 0.55 };
    return;
  }

  if (shot === 'win') {
    stage(4, ['fruit', 'price', 'jar', 'canopy', 'cheese', 'scale', 'balloon'], {
      score: 4380, time: 38,
    });
    game.screen = 'win';
    game.totalMistakes = 2;
    game.lens.visible = false;
    say('Every twin in the atelier is solved!', 9999);
    return;
  }

  // cover: Harbor at Dawn, three ringed, four still hiding
  stage(0, ['sunrays', 'stripes', 'sail'], {
    score: 375, time: 97, combo: 3,
    lens: { x: 262, y: 132, panel: 0 },
    message: '✓ The sail turned gold  +150  (combo ×3) — 4 to go',
  });
  game.combo = 3;
}
