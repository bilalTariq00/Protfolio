// Cross-fades two same-size pictures through drifting smoke on a canvas.
const LIFE = 1300;
const layer = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

// One ragged puff: layered value noise, fading out from the centre.
function puffSprite(size = 192) {
  const grid = Array.from({ length: 1024 }, Math.random);
  const at = (x, y) => grid[((y & 31) << 5) | (x & 31)];
  const ease = (t) => t * t * (3 - 2 * t);
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), u = ease(x - xi), v = ease(y - yi);
    const top = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * u;
    const low = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * u;
    return top + (low - top) * v;
  };
  const sprite = layer(size, size);
  const ctx = sprite.getContext("2d");
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x / size, py = y / size;
      const n = noise(px * 4, py * 4) * 0.55 + noise(px * 9, py * 9) * 0.3 + noise(px * 20, py * 20) * 0.15;
      const edge = 1 - Math.hypot(px - 0.5, py - 0.5) * 2;
      const a = Math.min(1, Math.max(0, (edge + (n - 0.5) * 1.3 - 0.12) * 2.2)) * Math.min(1, Math.max(0, edge * 5));
      img.data[(y * size + x) * 4 + 3] = a * 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return sprite;
}

export function createSmoke(canvas, cover, hidden) {
  const { width: W, height: H } = canvas;
  const out = canvas.getContext("2d");
  const smoke = layer(W, H), shown = layer(W, H);
  const sctx = smoke.getContext("2d"), fctx = shown.getContext("2d");
  const sprites = [puffSprite(), puffSprite(), puffSprite()];
  let puffs = [], pointer = null, all = 0, goal = 0, frame = 0, last = 0, due = 0;

  const add = (x, y, r) => {
    const turn = Math.random() * 6.28;
    puffs.push({ x, y, r, turn, born: last, spin: (Math.random() - 0.5) * 0.9, dx: (Math.random() - 0.5) * 70, dy: -20 - Math.random() * 70, wide: 0.75 + Math.random() * 0.6, sprite: sprites[Math.floor(Math.random() * 3)] });
  };

  const draw = (now) => {
    const dt = Math.min(50, now - last);
    last = now;
    all += Math.sign(goal - all) * Math.min(Math.abs(goal - all), dt / 900);
    if (pointer && !goal && now > due) {
      due = now + 45;
      add(pointer.x + (Math.random() - 0.5) * 190, pointer.y + (Math.random() - 0.5) * 210, 150 + Math.random() * 90);
    }
    puffs = puffs.filter((p) => now - p.born < LIFE);

    sctx.clearRect(0, 0, W, H);
    for (const p of puffs) {
      const t = Math.max(0, (now - p.born) / LIFE);
      sctx.save();
      sctx.globalAlpha = Math.min(1, t * 5) * Math.min(1, (1 - t) * 2);
      sctx.translate(p.x + p.dx * t, p.y + p.dy * t);
      sctx.rotate(p.turn + p.spin * t);
      const r = p.r * (0.55 + 0.75 * Math.sqrt(t));
      sctx.drawImage(p.sprite, -r * p.wide, -r, r * 2 * p.wide, r * 2);
      sctx.restore();
    }
    if (all) {
      sctx.globalAlpha = all * all;
      sctx.fillRect(0, 0, W, H);
      sctx.globalAlpha = 1;
    }

    fctx.globalCompositeOperation = "copy";
    fctx.drawImage(smoke, 0, 0);
    fctx.globalCompositeOperation = "source-in";
    fctx.drawImage(hidden, 0, 0, W, H);

    out.globalCompositeOperation = "copy";
    out.drawImage(cover, 0, 0, W, H);
    out.globalCompositeOperation = "destination-out";
    out.drawImage(smoke, 0, 0);
    out.globalCompositeOperation = "lighter";
    out.drawImage(shown, 0, 0);

    // Sleep once nothing is left to move.
    frame = puffs.length || pointer || all !== goal ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  return {
    move(x, y) { pointer = { x, y }; wake(); },
    leave() { pointer = null; },
    reveal(on, instant) {
      goal = on ? 1 : 0;
      wake();
      if (instant) all = goal;
      else for (let i = 0; i < 16; i++) add(Math.random() * W, H * 0.15 + Math.random() * H * 0.85, 170 + Math.random() * 110);
    },
    stop() { cancelAnimationFrame(frame); frame = 0; },
  };
}
