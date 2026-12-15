// scenes-b.js — paintings 4-6. Each draw(ctx, twin) paints the scene;
// twin=true quietly changes exactly the spots listed in levels.js.
import { sky, circle, ellipse, rect, roundRect, poly, line, cloud, bird, star, sparkleField, vignette, label, seeded, windowGrid } from "./paint.js";

export function drawGarden(ctx, twin) {
  sky(ctx, "#a8d8ea", "#d8f0e8", "#fdf3d8");
  circle(ctx, 96, 84, 36, "#ffd166"); circle(ctx, 96, 84, 27, "#ffe29a");
  cloud(ctx, 330, 66, 0.8, "rgba(255,255,255,0.95)");
  cloud(ctx, 690, 92, 0.9, "rgba(255,255,255,0.92)");
  // Diff 1: the rainbow's bands swap in the twin.
  const bands = twin
    ? ["#7b5ea7", "#4a90d9", "#39b8a6", "#ffd166", "#e4573d"]
    : ["#e4573d", "#f2994a", "#ffd166", "#39b8a6", "#4a90d9"];
  bands.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(560, 392, 238 - i * 17, Math.PI, Math.PI * 2);
    ctx.strokeStyle = c; ctx.lineWidth = 15; ctx.stroke();
  });
  // Hills and lawn.
  poly(ctx, [[0, 360], [260, 300], [540, 356], [800, 318], [800, 600], [0, 600]], "#8fce7a");
  poly(ctx, [[0, 452], [800, 420], [800, 600], [0, 600]], "#5da85c");
  // Greenhouse (left).
  rect(ctx, 64, 330, 220, 140, "rgba(200,235,240,0.75)");
  poly(ctx, [[52, 332], [174, 238], [296, 332]], "rgba(168,216,234,0.8)");
  ctx.strokeStyle = "#3d6b5a"; ctx.lineWidth = 6;
  ctx.strokeRect(64, 330, 220, 140);
  ctx.beginPath(); ctx.moveTo(52, 332); ctx.lineTo(174, 238); ctx.lineTo(296, 332); ctx.stroke();
  for (const x of [118, 174, 230]) line(ctx, x, 330, x, 470, "rgba(61,107,90,0.7)", 4);
  line(ctx, 64, 400, 284, 400, "rgba(61,107,90,0.7)", 4);
  line(ctx, 118, 290, 230, 290, "rgba(61,107,90,0.55)", 4);
  // Plants inside the glass.
  for (const [x, h] of [[96, 66], [146, 92], [206, 74], [254, 58]]) {
    line(ctx, x, 466, x, 466 - h, "#2d7a52", 6);
    ellipse(ctx, x - 14, 466 - h, 18, 9, "#3d9c6a", -0.6);
    ellipse(ctx, x + 14, 466 - h - 8, 18, 9, "#359162", 0.6);
    circle(ctx, x, 458 - h, 9, "#ff8fab");
  }
  // Diff 6: one greenhouse pane is tinted rose in the twin.
  if (twin) rect(ctx, 176, 332, 52, 66, "rgba(255,143,171,0.55)");
  rect(ctx, 152, 404, 44, 66, "rgba(61,107,90,0.35)");
  circle(ctx, 188, 438, 4, "#f2cd85");
  // Fountain (centre).
  ellipse(ctx, 452, 508, 128, 30, "#8ecae6");
  ellipse(ctx, 452, 500, 128, 30, "#b8e2f2");
  ellipse(ctx, 452, 500, 104, 22, "#7fc4de");
  rect(ctx, 438, 420, 28, 76, "#b8c4ce");
  ellipse(ctx, 452, 424, 58, 15, "#d8dee6");
  rect(ctx, 444, 372, 16, 44, "#b8c4ce");
  circle(ctx, 452, 362, 15, "#d8dee6");
  for (const dx of [-52, -28, 28, 52]) {
    ctx.beginPath(); ctx.arc(452 + dx / 2, 424, Math.abs(dx), Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = "rgba(140,205,235,0.85)"; ctx.lineWidth = 5; ctx.stroke();
  }
  for (const dx of [-84, -40, 0, 44, 88]) circle(ctx, 452 + dx, 496 + (dx % 3) * 4, 4, "rgba(255,255,255,0.8)");
  // Diff 2: a stone bird perches on the fountain in one painting only.
  if (!twin) {
    ellipse(ctx, 452, 338, 17, 12, "#8fa3b0");
    circle(ctx, 466, 330, 9, "#a8bcc8");
    poly(ctx, [[473, 330], [486, 334], [473, 338]], "#f2994a");
    poly(ctx, [[436, 340], [420, 350], [438, 348]], "#7d94ad");
    circle(ctx, 468, 328, 2.4, "#22303c");
  }
  // Pond with lily pads (right). Diff 5: the frog is missing in the twin.
  ellipse(ctx, 676, 522, 108, 40, "#6fb7d6");
  ellipse(ctx, 676, 516, 92, 32, "#8ecae6");
  ellipse(ctx, 622, 518, 30, 11, "#3d9c6a");
  ellipse(ctx, 724, 532, 34, 12, "#359162");
  ellipse(ctx, 682, 502, 24, 9, "#47b075");
  circle(ctx, 724, 524, 8, "#ff8fab"); circle(ctx, 724, 524, 3.5, "#ffd166");
  if (!twin) {
    ellipse(ctx, 622, 506, 17, 12, "#5dbb63");
    circle(ctx, 614, 494, 7, "#5dbb63"); circle(ctx, 630, 494, 7, "#5dbb63");
    circle(ctx, 614, 493, 3, "#ffffff"); circle(ctx, 630, 493, 3, "#ffffff");
    circle(ctx, 614, 493, 1.6, "#22303c"); circle(ctx, 630, 493, 1.6, "#22303c");
    ctx.beginPath(); ctx.arc(622, 506, 8, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = "#2d7a52"; ctx.lineWidth = 2.5; ctx.stroke();
  }
  // Tulip beds. Diff 7: the front bed changes colour.
  function tulips(x, y, n, color, seed) {
    const rnd = seeded(seed);
    for (let i = 0; i < n; i++) {
      const tx = x + i * 26 + rnd() * 8, ty = y + rnd() * 16;
      line(ctx, tx, ty + 30, tx, ty, "#2d7a52", 4);
      poly(ctx, [[tx - 8, ty - 12], [tx - 3, ty + 2], [tx, ty - 8], [tx + 3, ty + 2], [tx + 8, ty - 12], [tx + 6, ty + 4], [tx - 6, ty + 4]], color);
    }
  }
  tulips(330, 448, 5, "#ff8fab", 21);
  tulips(596, 420, 6, "#c39bd3", 33);
  tulips(96, 516, 8, twin ? "#4a90d9" : "#e4573d", 47);
  // Gardener's umbrella by the path. Diff 4: its colour changes.
  line(ctx, 356, 540, 356, 452, "#5a3d24", 5);
  ctx.beginPath(); ctx.arc(356, 456, 62, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = twin ? "#7b5ea7" : "#e4573d"; ctx.fill();
  for (const dx of [-40, -14, 14, 40]) line(ctx, 356, 400, 356 + dx, 456, "rgba(255,255,255,0.5)", 3);
  circle(ctx, 356, 392, 6, "#f2cd85");
  // Path stones and a snail. Diff 8: the snail is gone in the twin.
  for (let i = 0; i < 5; i++) ellipse(ctx, 356 + (i % 2) * 26 - 12, 556 - i * 4, 30, 10, "#cfc4ae");
  if (!twin) {
    ellipse(ctx, 520, 562, 26, 11, "#f2cd85");
    circle(ctx, 508, 548, 17, "#c97a4e");
    ctx.beginPath(); ctx.arc(508, 548, 10, 0, Math.PI * 2); ctx.strokeStyle = "#8a5f3a"; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.arc(508, 548, 4.5, 0, Math.PI * 2); ctx.stroke();
    line(ctx, 542, 556, 552, 540, "#f2cd85", 4); line(ctx, 536, 556, 542, 538, "#f2cd85", 4);
    circle(ctx, 553, 538, 4, "#5a3d24"); circle(ctx, 543, 536, 4, "#5a3d24");
  }
  // Butterflies. Diff 3: the big one's wings change colour.
  function butterfly(x, y, wing) {
    ellipse(ctx, x - 14, y - 6, 15, 10, wing, -0.6);
    ellipse(ctx, x + 14, y - 6, 15, 10, wing, 0.6);
    ellipse(ctx, x - 11, y + 8, 11, 8, wing, 0.5);
    ellipse(ctx, x + 11, y + 8, 11, 8, wing, -0.5);
    ellipse(ctx, x, y, 4, 13, "#33424f");
  }
  butterfly(640, 268, twin ? "#39b8a6" : "#f2994a");
  butterfly(252, 168, "#c39bd3");
  butterfly(430, 210, "#ff8fab");
  bird(ctx, 150, 150, 13, "#41677d"); bird(ctx, 196, 132, 11, "#41677d");
  vignette(ctx);
}

export function drawMarket(ctx, twin) {
  sky(ctx, "#1d2440", "#3a2d55", "#7a4a5e");
  sparkleField(ctx, 777, 110, 240, "rgba(255,255,255,0.85)");
  // Diff 6: the crescent moon faces the other way.
  circle(ctx, 96, 84, 34, "#f7ead0");
  circle(ctx, twin ? 78 : 114, 74, 30, "#232a4a");
  // Rooftops behind the stalls.
  poly(ctx, [[0, 300], [0, 210], [120, 160], [250, 210], [250, 300]], "#2c2440");
  poly(ctx, [[250, 300], [250, 190], [390, 140], [530, 190], [530, 300]], "#332a4a");
  poly(ctx, [[530, 300], [530, 205], [665, 155], [800, 205], [800, 300]], "#2c2440");
  windowGrid(ctx, 40, 226, 4, 2, 46, 36, 20, 24, "#ffd98a", "#1d2440", 12);
  windowGrid(ctx, 300, 206, 4, 2, 48, 36, 20, 24, "#ffd98a", "#1d2440", 34);
  windowGrid(ctx, 580, 222, 4, 2, 46, 36, 20, 24, "#ffd98a", "#1d2440", 56);
  // String lights across the square.
  function stringLights(y, sag, seed) {
    const rnd = seeded(seed);
    ctx.beginPath(); ctx.moveTo(-10, y);
    ctx.quadraticCurveTo(400, y + sag * 2, 810, y);
    ctx.strokeStyle = "rgba(20,16,30,0.8)"; ctx.lineWidth = 3; ctx.stroke();
    const cols = ["#ffd166", "#ff8fab", "#7fd8c8", "#f2994a"];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = -10 + t * 820;
      const yy = y + 2 * sag * 2 * t * (1 - t) * 0.5 + sag * Math.sin(t * Math.PI) * 0.4;
      line(ctx, x, yy, x, yy + 10, "rgba(20,16,30,0.8)", 2);
      circle(ctx, x, yy + 17, 7, cols[(i + seed) % 4]);
      circle(ctx, x, yy + 17, 12, "rgba(255,217,138,0.18)");
      void rnd;
    }
  }
  stringLights(120, 46, 1);
  stringLights(196, 38, 2);
  // Diff 1: one lantern in the top string changes colour.
  circle(ctx, 400, 120 + 46 + 17, 15, "rgba(255,217,138,0.25)");
  circle(ctx, 400, 183, 9, twin ? "#4a90d9" : "#e4573d");
  // Stalls.
  function stall(x, awningA, awningB, sign, signColor) {
    rect(ctx, x, 392, 196, 128, "#5a4230");
    rect(ctx, x - 8, 380, 212, 18, "#7a5a3a");
    for (let i = 0; i < 7; i++) {
      poly(ctx, [[x - 14 + i * 32, 330], [x + 18 + i * 32, 330], [x + 26 + i * 32, 384], [x - 6 + i * 32, 384]], i % 2 ? awningA : awningB);
    }
    line(ctx, x + 6, 384, x + 6, 520, "#3d2c1c", 8);
    line(ctx, x + 190, 384, x + 190, 520, "#3d2c1c", 8);
    roundRect(ctx, x + 48, 288, 100, 36, 8, "#2e2118");
    label(ctx, sign, x + 98, 307, 21, signColor);
  }
  // Diff 2: the left awning changes colour. Diff 3: the middle sign changes word.
  stall(36, twin ? "#39b8a6" : "#e4573d", "#fdf6e3", "SPICE", "#f2994a");
  stall(302, "#7b5ea7", "#fdf6e3", twin ? "PIES" : "TEAS", "#7fd8c8");
  stall(568, "#f2b33d", "#fdf6e3", "SILKS", "#ff8fab");
  // Goods: spice bowls, teapots, silk bolts.
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 78 + i * 44, 428, 20, 9, "#8a5f3a");
    ellipse(ctx, 78 + i * 44, 422, 17, 10, ["#e4573d", "#f2b33d", "#7fb069", "#c94f7c"][i]);
  }
  for (let i = 0; i < 3; i++) {
    ellipse(ctx, 356 + i * 52, 430, 20, 16, ["#39b8a6", "#e4573d", "#f2b33d"][i]);
    circle(ctx, 356 + i * 52, 412, 6, "#2e3d4a");
    poly(ctx, [[372 + i * 52, 424], [390 + i * 52, 414], [374 + i * 52, 436]], ["#39b8a6", "#e4573d", "#f2b33d"][i]);
  }
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 600 + i * 42, 404, 30, 58, 8, ["#c94f7c", "#39b8a6", "#7b5ea7", "#f2994a"][i]);
    line(ctx, 600 + i * 42, 424, 630 + i * 42, 424, "rgba(255,255,255,0.45)", 3);
  }
  // Vendor with a hat. Diff 9: the hat changes colour.
  circle(ctx, 400, 486, 17, "#e8b48c");
  poly(ctx, [[372, 520], [382, 500], [418, 500], [428, 520]], "#47655a");
  ellipse(ctx, 400, 472, 30, 8, twin ? "#e4573d" : "#f2b33d");
  roundRect(ctx, 382, 446, 36, 26, 8, twin ? "#e4573d" : "#f2b33d");
  // Fruit crates in front. Diff 5: oranges become apples in the twin.
  rect(ctx, 92, 520, 104, 46, "#8a5f3a");
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++)
    circle(ctx, 116 + i * 24 + r * 10, 516 - r * 18, 13, twin ? "#c0392b" : "#f2994a");
  rect(ctx, 596, 520, 104, 46, "#8a5f3a");
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++)
    circle(ctx, 620 + i * 24 + r * 10, 516 - r * 18, 13, "#a8d86e");
  // Diff 4: a cat naps on the right crate in one painting only.
  if (!twin) {
    ellipse(ctx, 648, 476, 36, 16, "#5a5a72");
    circle(ctx, 680, 468, 15, "#5a5a72");
    poly(ctx, [[670, 458], [666, 442], [678, 452]], "#5a5a72");
    poly(ctx, [[684, 456], [686, 440], [695, 452]], "#5a5a72");
    ctx.beginPath(); ctx.arc(612, 484, 16, Math.PI * 0.6, Math.PI * 1.5);
    ctx.strokeStyle = "#5a5a72"; ctx.lineWidth = 7; ctx.stroke();
    circle(ctx, 676, 466, 2.4, "#f2cd85");
    label(ctx, "z z", 700, 440, 17, "#a8d8ea");
  }
  // Diff 10: a balloon floats above the square in one painting only.
  if (!twin) {
    line(ctx, 712, 330, 700, 262, "rgba(255,255,255,0.65)", 2);
    ellipse(ctx, 698, 226, 27, 34, "#e4573d");
    ellipse(ctx, 688, 212, 9, 15, "rgba(255,255,255,0.5)", -0.4);
    poly(ctx, [[692, 258], [704, 258], [698, 268]], "#b03a28");
  }
  // Diff 7: one bulb in the lower string is dark in the twin.
  // (drawn over the string at its middle-left bulb)
  circle(ctx, 186, 196 + 30 + 17, 13, "rgba(29,36,64,0.0)");
  if (twin) circle(ctx, 186, 243, 8, "#4a4a5e");
  // Diff 8: the bunting between stalls changes shape colour.
  for (let i = 0; i < 6; i++) {
    const x = 248 + i * 12;
    poly(ctx, [[x, 352], [x + 11, 352], [x + 5.5, 372]], twin ? "#39b8a6" : ["#e4573d", "#ffd166", "#7fd8c8"][i % 3]);
  }
  // Cobbles.
  rect(ctx, 0, 566, 800, 34, "#241c33");
  const cr = seeded(31);
  for (let i = 0; i < 36; i++) ellipse(ctx, cr() * 800, 572 + cr() * 24, 18 + cr() * 16, 6, "rgba(255,255,255,0.07)");
  vignette(ctx);
}

export function drawCove(ctx, twin) {
  // Above the waterline.
  sky(ctx, "#8ecae6", "#cdeffb", "#fdf3d8");
  circle(ctx, 110, 76, 34, "#ffd166"); circle(ctx, 110, 76, 26, "#ffe29a");
  cloud(ctx, 420, 62, 0.8, "rgba(255,255,255,0.95)");
  cloud(ctx, 700, 104, 0.65, "rgba(255,255,255,0.9)");
  bird(ctx, 300, 96, 14, "#33566b"); bird(ctx, 348, 78, 11, "#33566b");
  // Little ship. Diff 6: its flag changes colour.
  poly(ctx, [[560, 196], [716, 196], [686, 232], [588, 232]], "#7a3b2e");
  rect(ctx, 560, 188, 156, 12, "#9a5638");
  line(ctx, 638, 188, 638, 92, "#4a3421", 6);
  poly(ctx, [[646, 100], [646, 182], [706, 182]], "#fdf6e3");
  poly(ctx, [[630, 112], [630, 182], [580, 182]], "#f2cd85");
  poly(ctx, [[638, 92], [678, 101], [638, 112]], twin ? "#39b8a6" : "#e4573d");
  circle(ctx, 606, 212, 8, "#f2cd85"); circle(ctx, 640, 212, 8, "#f2cd85"); circle(ctx, 674, 212, 8, "#f2cd85");
  // Waterline and the sea below.
  const sea = ctx.createLinearGradient(0, 238, 0, 600);
  sea.addColorStop(0, "#39b8c9"); sea.addColorStop(0.4, "#1d7a9e"); sea.addColorStop(1, "#0d4a6e");
  ctx.fillStyle = sea; ctx.fillRect(0, 238, 800, 362);
  for (let i = 0; i < 22; i++) {
    const x = (i * 67) % 800;
    ctx.beginPath(); ctx.arc(x, 242, 26, Math.PI, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 4; ctx.stroke();
  }
  // Light rays.
  for (const x of [120, 300, 500, 680]) {
    poly(ctx, [[x, 246], [x + 52, 246], [x + 130, 600], [x + 30, 600]], "rgba(255,243,196,0.10)");
  }
  sparkleField(ctx, 4242, 60, 560, "rgba(255,255,255,0.35)", 1.8);
  // Sandy floor, rocks and coral.
  poly(ctx, [[0, 540], [240, 512], [520, 542], [800, 516], [800, 600], [0, 600]], "#e8d2a0");
  ellipse(ctx, 120, 548, 110, 34, "#7d94ad");
  ellipse(ctx, 700, 552, 120, 36, "#6e86a0");
  function coral(x, y, color, s = 1) {
    ctx.strokeStyle = color; ctx.lineCap = "round";
    for (const [dx, h, w] of [[0, 74, 13], [-26, 52, 10], [26, 58, 10], [-44, 34, 8], [46, 38, 8]]) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dx * 0.6 * s, y - h * 0.6 * s, x + dx * s, y - h * s);
      ctx.lineWidth = w * s; ctx.stroke();
      circle(ctx, x + dx * s, y - h * s, w * 0.55 * s, color);
    }
  }
  // Diff 4: the great coral changes colour.
  coral(112, 556, twin ? "#7b5ea7" : "#ff7f6e", 1.15);
  coral(706, 560, "#ff9e8a", 0.95);
  coral(452, 572, "#c94f7c", 0.7);
  for (const [x, y] of [[210, 566], [330, 578], [590, 570]]) {
    for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 9, y - 44 - Math.abs(i) * -6, "#2d9c7a", 5);
  }
  // Turtle. Diff 1: a spot is missing from its shell in the twin.
  ellipse(ctx, 300, 356, 86, 52, "#3d9c6a");
  ellipse(ctx, 300, 348, 72, 42, "#57b87e");
  ellipse(ctx, 262, 338, 20, 14, "#2d7a52");
  ellipse(ctx, 306, 330, 22, 15, "#2d7a52");
  if (!twin) ellipse(ctx, 342, 344, 18, 13, "#2d7a52");
  ellipse(ctx, 292, 366, 20, 13, "#2d7a52");
  circle(ctx, 398, 344, 21, "#7fc98f");
  circle(ctx, 404, 338, 3.4, "#22303c");
  ctx.beginPath(); ctx.arc(406, 350, 7, Math.PI * 0.1, Math.PI * 0.7);
  ctx.strokeStyle = "#2d7a52"; ctx.lineWidth = 2.5; ctx.stroke();
  ellipse(ctx, 238, 398, 30, 13, "#57b87e", 0.7);
  ellipse(ctx, 356, 402, 30, 13, "#57b87e", -0.7);
  ellipse(ctx, 228, 330, 24, 11, "#57b87e", -0.8);
  // Fish school. Diff 2: one fish turns gold in the twin.
  function fish(x, y, s, color) {
    ellipse(ctx, x, y, 22 * s, 11 * s, color);
    poly(ctx, [[x - 20 * s, y], [x - 36 * s, y - 12 * s], [x - 36 * s, y + 12 * s]], color);
    circle(ctx, x + 12 * s, y - 2 * s, 2.6 * s, "#22303c");
    line(ctx, x + 2 * s, y - 9 * s, x + 2 * s, y + 9 * s, "rgba(255,255,255,0.55)", 3 * s);
  }
  const school = [[520, 322], [572, 300], [624, 326], [548, 356], [606, 362], [664, 346]];
  school.forEach(([x, y], i) => fish(x, y, 0.95, twin && i === 2 ? "#ffd166" : "#4a90d9"));
  fish(150, 300, 1.15, "#f2994a");
  fish(196, 340, 0.9, "#ff8fab");
  // Jellyfish. Diff 8: its bell changes colour.
  const jelly = twin ? "#7fd8c8" : "#c39bd3";
  ctx.beginPath(); ctx.arc(660, 438, 34, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = jelly; ctx.fill();
  ellipse(ctx, 660, 438, 34, 9, jelly);
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(660 + i * 13, 444);
    ctx.quadraticCurveTo(660 + i * 13 + 10, 478, 660 + i * 13 - 4, 512);
    ctx.strokeStyle = jelly; ctx.lineWidth = 5; ctx.stroke();
  }
  circle(ctx, 648, 424, 3, "#22303c"); circle(ctx, 672, 424, 3, "#22303c");
  // Treasure chest. Diff 3: the lid stands open, gold showing, in one painting.
  rect(ctx, 250, 512, 104, 52, "#7a4a26");
  rect(ctx, 250, 512, 104, 14, "#5f3a1e");
  if (twin) {
    poly(ctx, [[250, 512], [268, 466], [360, 478], [354, 512]], "#8a5a30");
    for (let i = 0; i < 9; i++) circle(ctx, 268 + i * 10, 506 - (i % 3) * 6, 9, "#ffd166");
    star(ctx, 302, 492, 10, "#ffe9a8");
  } else {
    ctx.beginPath(); ctx.arc(302, 512, 52, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "#8a5a30"; ctx.fill();
    rect(ctx, 250, 500, 104, 12, "#5f3a1e");
  }
  roundRect(ctx, 290, 508, 24, 30, 5, "#f2b33d");
  circle(ctx, 302, 522, 5, "#5f3a1e");
  // Diver with bubbles. Diff 5: the bubble trail is longer in the twin.
  circle(ctx, 96, 404, 17, "#f2cd85");
  circle(ctx, 96, 404, 17, "rgba(200,235,240,0.35)");
  roundRect(ctx, 84, 420, 26, 58, 12, "#e4573d");
  line(ctx, 108, 436, 140, 458, "#e4573d", 11);
  line(ctx, 92, 476, 76, 516, "#33424f", 12);
  line(ctx, 104, 476, 122, 512, "#33424f", 12);
  poly(ctx, [[66, 516], [88, 522], [64, 534]], "#ffd166");
  poly(ctx, [[116, 512], [138, 510], [128, 528]], "#ffd166");
  const bubbles = twin ? 7 : 3;
  for (let i = 0; i < bubbles; i++) {
    ctx.beginPath(); ctx.arc(112 + (i % 2) * 14, 384 - i * 22, 5 + i * 1.1, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2; ctx.stroke();
  }
  // Diff 7: an anchor rests on the sand in one painting only.
  if (!twin) {
    line(ctx, 520, 492, 520, 556, "#4a5568", 8);
    circle(ctx, 520, 484, 10, "rgba(0,0,0,0)");
    ctx.beginPath(); ctx.arc(520, 484, 10, 0, Math.PI * 2); ctx.strokeStyle = "#4a5568"; ctx.lineWidth = 6; ctx.stroke();
    line(ctx, 492, 508, 548, 508, "#4a5568", 7);
    ctx.beginPath(); ctx.arc(520, 528, 34, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = "#4a5568"; ctx.lineWidth = 8; ctx.stroke();
    poly(ctx, [[486, 540], [472, 518], [500, 522]], "#4a5568");
    poly(ctx, [[554, 540], [568, 518], [540, 522]], "#4a5568");
  }
  // Giant clam. Diff 9: the pearl shows in one painting only.
  ellipse(ctx, 420, 556, 46, 20, "#c9a8d8");
  if (!twin) {
    poly(ctx, [[376, 552], [420, 508], [464, 552]], "#e3c8ee");
    circle(ctx, 420, 544, 13, "#ffffff");
    circle(ctx, 415, 538, 4.5, "#ffe9f4");
  } else {
    ellipse(ctx, 420, 548, 46, 18, "#b894cc");
    for (let i = -2; i <= 2; i++) line(ctx, 420, 556, 420 + i * 18, 536, "rgba(90,60,110,0.5)", 3);
  }
  // Diff 10: a starfish is missing from the sand in the twin.
  if (!twin) star(ctx, 612, 556, 22, "#f2994a");
  star(ctx, 180, 580, 15, "#ff8fab");
  vignette(ctx);
}
