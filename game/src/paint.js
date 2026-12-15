// paint.js — tiny canvas painting helpers shared by every scene.
// All scene coordinates live in an 800 x 600 painting space.

export function seeded(seed) {
  let s = seed >>> 0;
  return function next() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, top, middle, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 600);
  g.addColorStop(0, top);
  g.addColorStop(0.55, middle);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 800, 600);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 3) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, fill) {
  ellipse(ctx, x, y, 52 * scale, 20 * scale, fill);
  ellipse(ctx, x - 34 * scale, y + 6 * scale, 34 * scale, 15 * scale, fill);
  ellipse(ctx, x + 36 * scale, y + 7 * scale, 38 * scale, 16 * scale, fill);
  ellipse(ctx, x + 4 * scale, y - 13 * scale, 32 * scale, 17 * scale, fill);
}

export function bird(ctx, x, y, size, stroke) {
  ctx.beginPath();
  ctx.arc(x - size * 0.55, y, size * 0.55, Math.PI * 1.15, Math.PI * 1.95);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = Math.max(2, size * 0.16);
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + size * 0.55, y, size * 0.55, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function pine(ctx, x, y, h, dark, light) {
  rect(ctx, x - 4, y - h * 0.16, 8, h * 0.16, "#5a3d24");
  poly(ctx, [[x, y - h], [x - h * 0.30, y - h * 0.42], [x + h * 0.30, y - h * 0.42]], dark);
  poly(ctx, [[x, y - h * 0.82], [x - h * 0.36, y - h * 0.18], [x + h * 0.36, y - h * 0.18]], light);
  poly(ctx, [[x, y - h * 0.62], [x - h * 0.40, y - h * 0.02], [x + h * 0.40, y - h * 0.02]], dark);
}

export function windowGrid(ctx, x, y, cols, rows, dx, dy, w, h, lit, dark, seed) {
  const rnd = seeded(seed);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      rect(ctx, x + c * dx, y + r * dy, w, h, rnd() > 0.45 ? lit : dark);
    }
  }
}

export function sparkleField(ctx, seed, count, yMax, fill, maxR = 2.4) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 800;
    const y = rnd() * yMax;
    circle(ctx, x, y, 0.8 + rnd() * maxR, fill);
  }
}

export function vignette(ctx) {
  const g = ctx.createRadialGradient(400, 290, 300, 400, 300, 560);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(20,10,4,0.28)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 800, 600);
}

export function label(ctx, text, x, y, size, fill, align = "center", font = "Georgia") {
  ctx.fillStyle = fill;
  ctx.font = `700 ${size}px ${font}, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}
