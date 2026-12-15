// scenes-a.js — paintings 1-3. Each draw(ctx, twin) paints the scene;
// twin=true quietly changes exactly the spots listed in levels.js.
import { sky, circle, ellipse, rect, roundRect, poly, line, cloud, bird, pine, windowGrid, sparkleField, vignette, label, seeded, star } from "./paint.js";

export function drawHarbour(ctx, twin) {
  sky(ctx, "#7fb2d9", "#f6c177", "#f9e2b8");
  // Diff 1: the sun itself.
  circle(ctx, 640, 105, twin ? 62 : 44, twin ? "#ffe9a8" : "#ffd166");
  circle(ctx, 640, 105, twin ? 48 : 34, twin ? "#fff3c4" : "#ffe29a");
  cloud(ctx, 215, 78, 1.0, "rgba(255,244,224,0.92)");
  cloud(ctx, 455, 58, 0.75, "rgba(255,238,214,0.85)");
  cloud(ctx, 720, 185, 0.65, "rgba(255,240,220,0.8)");
  // Diff 4: two extra gulls join the flock in the twin.
  bird(ctx, 262, 98, 17, "#33566b");
  bird(ctx, 312, 82, 14, "#33566b");
  bird(ctx, 348, 112, 12, "#41677d");
  if (twin) { bird(ctx, 292, 128, 13, "#33566b"); bird(ctx, 330, 140, 11, "#41677d"); }
  // Distant headland and sea.
  poly(ctx, [[0, 300], [170, 238], [330, 292], [470, 262], [800, 310], [800, 600], [0, 600]], "#5d8aa8");
  rect(ctx, 0, 330, 800, 270, "#2a7f8f");
  const sea = ctx.createLinearGradient(0, 330, 0, 600);
  sea.addColorStop(0, "rgba(246,193,119,0.55)");
  sea.addColorStop(0.35, "rgba(42,127,143,0.25)");
  sea.addColorStop(1, "rgba(16,74,96,0.65)");
  ctx.fillStyle = sea; ctx.fillRect(0, 330, 800, 270);
  const rnd = seeded(41);
  for (let i = 0; i < 90; i++) {
    const y = 345 + rnd() * 235;
    line(ctx, rnd() * 780, y, 18 + rnd() * 46 + rnd() * 700, y, "rgba(255,240,205,0.35)", 2);
  }
  // Sun path on the water.
  for (let i = 0; i < 16; i++) {
    const y = 348 + i * 15;
    const w = 26 + i * 7;
    line(ctx, 640 - w / 2 + (i % 3 - 1) * 9, y, 640 + w / 2, y, "rgba(255,209,102,0.55)", 4);
  }
  // Lighthouse on its rock (left).
  poly(ctx, [[28, 470], [82, 392], [168, 392], [205, 470], [190, 540], [45, 540]], "#4c4238");
  poly(ctx, [[52, 470], [95, 410], [150, 410], [178, 470]], "#66584a");
  poly(ctx, [[92, 398], [102, 218], [140, 218], [150, 398]], "#f7f0df");
  // Diff 2: the middle band changes colour.
  poly(ctx, [[97, 330], [100, 272], [142, 272], [145, 330]], twin ? "#1d9e8f" : "#d64533");
  poly(ctx, [[101, 238], [140, 238], [139, 218], [102, 218]], "#d64533");
  rect(ctx, 96, 196, 50, 24, "#2e3d4a");
  circle(ctx, 121, 208, 9, "#ffe9a8");
  poly(ctx, [[90, 196], [121, 168], [152, 196]], "#22303c");
  rect(ctx, 113, 352, 16, 28, "#33424f");
  ellipse(ctx, 121, 545, 105, 16, "rgba(255,255,255,0.35)");
  // Harbour houses (right).
  const houses = [
    [560, 282, 74, 92, "#e8b4a0", "#8c4a3a"], [638, 262, 84, 112, "#f2dfba", "#6e4a2f"],
    [724, 292, 68, 82, "#bcd3c0", "#47655a"],
  ];
  for (const [x, y, w, h, wall, roof] of houses) {
    rect(ctx, x, y, w, h, wall);
    poly(ctx, [[x - 8, y], [x + w / 2, y - 38], [x + w + 8, y]], roof);
    windowGrid(ctx, x + 12, y + 16, 2, 2, 30, 34, 16, 20, "#ffd98a", "#40566b", x);
    rect(ctx, x + w / 2 - 10, y + h - 34, 20, 34, "#5a3d24");
  }
  // Diff 5: one upstairs window goes dark in the twin.
  rect(ctx, 678, 278, 16, 20, twin ? "#40566b" : "#ffe9a8");
  // Main fishing boat (centre).
  line(ctx, 405, 252, 405, 448, "#4a3421", 6);
  // Diff 3: the great sail changes colour.
  poly(ctx, [[412, 262], [412, 430], [512, 430]], twin ? "#e4573d" : "#fdf6e3");
  poly(ctx, [[398, 282], [398, 430], [318, 430]], "#f2cd85");
  line(ctx, 405, 252, 512, 430, "rgba(60,40,20,0.55)", 2);
  line(ctx, 405, 252, 318, 430, "rgba(60,40,20,0.55)", 2);
  // Diff 6: the mast pennant changes colour.
  poly(ctx, [[405, 252], [448, 262], [405, 274]], twin ? "#7b5ea7" : "#1d9e8f");
  poly(ctx, [[292, 438], [528, 438], [488, 486], [332, 486]], "#7a3b2e");
  rect(ctx, 292, 430, 236, 14, "#9a5638");
  circle(ctx, 360, 462, 10, "#f2cd85"); circle(ctx, 410, 462, 10, "#f2cd85"); circle(ctx, 460, 462, 10, "#f2cd85");
  ellipse(ctx, 410, 498, 140, 13, "rgba(255,255,255,0.4)");
  // Small rowing boat (left-centre).
  poly(ctx, [[218, 452], [322, 452], [298, 480], [240, 480]], "#33566b");
  rect(ctx, 218, 444, 104, 10, "#476b82");
  line(ctx, 268, 444, 268, 398, "#4a3421", 4);
  poly(ctx, [[272, 404], [272, 442], [306, 442]], "#fdf6e3");
  // Diff 7: the buoy changes colour.
  circle(ctx, 205, 512, 17, twin ? "#39b8a6" : "#e4573d");
  rect(ctx, 198, 486, 14, 16, twin ? "#2a8f80" : "#b03a28");
  ellipse(ctx, 205, 534, 34, 7, "rgba(255,255,255,0.45)");
  // Pier, crates and lamp (foreground right).
  poly(ctx, [[560, 600], [640, 486], [800, 486], [800, 600]], "#5a4230");
  for (let i = 0; i < 6; i++) line(ctx, 612 + i * 34, 600, 668 + i * 24, 488, "rgba(0,0,0,0.3)", 3);
  rect(ctx, 668, 448, 44, 38, "#a9743f"); rect(ctx, 676, 416, 36, 34, "#c08a4e");
  line(ctx, 668, 448, 712, 486, "#7a5327", 3); line(ctx, 712, 448, 668, 486, "#7a5327", 3);
  line(ctx, 752, 486, 752, 404, "#2e3d4a", 6);
  // Diff 8: the pier lamp is lit in one painting only.
  if (!twin) circle(ctx, 752, 392, 26, "rgba(255,217,138,0.45)");
  circle(ctx, 752, 392, 12, twin ? "#8fa3b0" : "#ffd98a");
  poly(ctx, [[736, 382], [752, 364], [768, 382]], "#2e3d4a");
  vignette(ctx);
}

export function drawAlpine(ctx, twin) {
  sky(ctx, "#a8cdea", "#dceefb", "#fdf3d8");
  circle(ctx, 712, 82, 38, "#ffd166"); circle(ctx, 712, 82, 28, "#ffe29a");
  cloud(ctx, 150, 70, 0.8, "rgba(255,255,255,0.95)");
  cloud(ctx, 480, 52, 0.65, "rgba(255,255,255,0.9)");
  // Peaks.
  poly(ctx, [[-20, 360], [190, 92], [400, 360]], "#7d94ad");
  poly(ctx, [[250, 360], [470, 130], [680, 360]], "#8fa8c0");
  poly(ctx, [[540, 360], [700, 180], [830, 360]], "#7d94ad");
  // Diff 2: the left peak loses its snow cap in the twin.
  if (!twin) poly(ctx, [[190, 92], [142, 168], [172, 150], [196, 178], [220, 148], [240, 170]], "#ffffff");
  poly(ctx, [[470, 130], [428, 196], [456, 182], [478, 204], [500, 180], [516, 198]], "#ffffff");
  poly(ctx, [[700, 180], [668, 232], [692, 220], [708, 238], [728, 218]], "#ffffff");
  // Cable-car line across the valley.
  line(ctx, 60, 150, 760, 250, "rgba(40,55,70,0.7)", 3);
  line(ctx, 60, 162, 760, 262, "rgba(40,55,70,0.45)", 2);
  // Diff 1: the cable car changes colour.
  line(ctx, 600, 226, 600, 252, "#2e3d4a", 4);
  roundRect(ctx, 562, 252, 76, 52, 10, twin ? "#f2b33d" : "#d64533");
  rect(ctx, 572, 262, 24, 22, "#dceefb"); rect(ctx, 604, 262, 24, 22, "#dceefb");
  rect(ctx, 562, 292, 76, 8, "#2e3d4a");
  // Meadow and lake.
  poly(ctx, [[0, 360], [800, 330], [800, 600], [0, 600]], "#7fb069");
  poly(ctx, [[0, 430], [800, 400], [800, 600], [0, 600]], "#5d9c59");
  ellipse(ctx, 245, 528, 215, 52, "#8ecae6");
  ellipse(ctx, 245, 520, 190, 40, "#a8d8ea");
  const rnd = seeded(7);
  for (let i = 0; i < 26; i++) line(ctx, 90 + rnd() * 320, 500 + rnd() * 48, 130 + rnd() * 320, 500 + rnd() * 48, "rgba(255,255,255,0.5)", 2);
  // Diff 9: a swan glides on the lake in one painting only.
  if (!twin) {
    ellipse(ctx, 250, 522, 30, 14, "#ffffff");
    ctx.beginPath(); ctx.arc(276, 508, 13, Math.PI * 0.9, Math.PI * 1.9);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 9; ctx.stroke();
    circle(ctx, 286, 496, 8, "#ffffff");
    poly(ctx, [[292, 496], [306, 500], [292, 504]], "#f2994a");
  }
  // Chalets.
  function chalet(x, y, w, wall) {
    rect(ctx, x, y, w, 74, wall);
    poly(ctx, [[x - 16, y + 6], [x + w / 2, y - 46], [x + w + 16, y + 6]], "#6e4a2f");
    poly(ctx, [[x - 16, y + 6], [x + w / 2, y - 46], [x + w + 16, y + 6], [x + w + 4, y + 6], [x + w / 2, y - 34], [x - 4, y + 6]], "#8a5f3a");
    windowGrid(ctx, x + 14, y + 16, 2, 1, 38, 30, 20, 22, "#ffd98a", "#40566b", x + 3);
    rect(ctx, x + w / 2 - 11, y + 38, 22, 36, "#4a3421");
  }
  chalet(330, 356, 120, "#a9743f");
  chalet(486, 382, 104, "#c08a4e");
  chalet(120, 392, 96, "#b5834d");
  // Diff 3: chimney smoke curls in one painting only.
  rect(ctx, 418, 318, 16, 30, "#7a6a5a");
  if (!twin) {
    circle(ctx, 428, 302, 11, "rgba(255,255,255,0.85)");
    circle(ctx, 442, 282, 15, "rgba(255,255,255,0.75)");
    circle(ctx, 462, 258, 19, "rgba(255,255,255,0.6)");
  }
  // Diff 4: a heart glows in the middle chalet window (twin only).
  rect(ctx, 382, 372, 20, 22, twin ? "#5a2d3a" : "#ffd98a");
  if (twin) label(ctx, "♥", 392, 384, 17, "#ff8fab");
  // Clock tower.
  rect(ctx, 648, 330, 52, 128, "#e8dcc0");
  poly(ctx, [[640, 332], [674, 282], [708, 332]], "#47655a");
  circle(ctx, 674, 362, 21, "#fdf6e3");
  ctx.beginPath(); ctx.arc(674, 362, 21, 0, Math.PI * 2); ctx.strokeStyle = "#6e4a2f"; ctx.lineWidth = 4; ctx.stroke();
  // Diff 7: the clock tells a different hour.
  line(ctx, 674, 362, 674, 348, "#2e3d4a", 4);
  line(ctx, 674, 362, twin ? 660 : 686, twin ? 370 : 368, "#2e3d4a", 4);
  rect(ctx, 664, 414, 20, 44, "#4a3421");
  // Pines. Diff 5: the great foreground pine is missing in the twin.
  if (!twin) pine(ctx, 92, 560, 190, "#2d5a3d", "#3d7a52");
  pine(ctx, 292, 470, 96, "#2d5a3d", "#3d7a52");
  pine(ctx, 632, 486, 110, "#2d5a3d", "#3d7a52");
  pine(ctx, 742, 520, 140, "#2d5a3d", "#3d7a52");
  pine(ctx, 40, 452, 90, "#35684a", "#47855f");
  // Flower boxes. Diff 8: the blooms change colour.
  rect(ctx, 496, 424, 84, 12, "#6e4a2f");
  for (let i = 0; i < 7; i++) circle(ctx, 506 + i * 12, 420, 7, twin ? "#7b5ea7" : "#e4573d");
  // Trail sign. Diff 6: the village name changes.
  line(ctx, 150, 470, 150, 410, "#5a3d24", 7);
  roundRect(ctx, 104, 378, 94, 34, 6, "#8a5f3a");
  label(ctx, twin ? "ELM →" : "ALP →", 151, 396, 19, "#fdf6e3");
  // Wildflowers.
  const fr = seeded(99);
  for (let i = 0; i < 70; i++) {
    const x = fr() * 800, y = 452 + fr() * 140;
    if (y > 478 && x > 40 && x < 460) continue;
    circle(ctx, x, y, 3.2, ["#ffd166", "#ff8fab", "#ffffff", "#c39bd3"][i % 4]);
  }
  vignette(ctx);
}

export function drawObservatory(ctx, twin) {
  sky(ctx, "#141b3d", "#2b2a5e", "#6b4a7a");
  sparkleField(ctx, 1234, 170, 330, "rgba(255,255,255,0.9)");
  // Diff 6: one bright star joins the constellation in the twin.
  const stars = [[120, 90], [185, 64], [250, 104], [318, 72], [382, 118]];
  for (let i = 0; i < stars.length - 1; i++) line(ctx, stars[i][0], stars[i][1], stars[i + 1][0], stars[i + 1][1], "rgba(168,216,234,0.5)", 2);
  for (const [x, y] of stars) star(ctx, x, y, 9, "#ffe9a8");
  if (twin) { line(ctx, 382, 118, 448, 84, "rgba(168,216,234,0.5)", 2); star(ctx, 448, 84, 11, "#ffe9a8"); }
  // Diff 9: the moon changes phase.
  circle(ctx, 688, 92, 40, "#f7ead0");
  if (twin) circle(ctx, 668, 80, 36, "#232257");
  else { circle(ctx, 676, 82, 7, "#e3d2ae"); circle(ctx, 700, 106, 9, "#e3d2ae"); circle(ctx, 706, 76, 5, "#e3d2ae"); }
  // Diff 1: the ringed planet loses its ring in the twin.
  circle(ctx, 540, 150, 34, "#e8a87c");
  ellipse(ctx, 540, 142, 30, 9, "#d98d5f");
  ellipse(ctx, 532, 164, 22, 7, "#c97a4e");
  if (!twin) {
    ctx.beginPath(); ctx.ellipse(540, 152, 66, 16, -0.28, 0, Math.PI * 2);
    ctx.strokeStyle = "#f2cd85"; ctx.lineWidth = 8; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(540, 152, 78, 20, -0.28, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(242,205,133,0.45)"; ctx.lineWidth = 4; ctx.stroke();
  }
  // Dunes.
  poly(ctx, [[0, 420], [220, 356], [470, 414], [800, 368], [800, 600], [0, 600]], "#c98a4e");
  poly(ctx, [[0, 492], [280, 432], [560, 486], [800, 448], [800, 600], [0, 600]], "#e0aa63");
  poly(ctx, [[0, 560], [340, 508], [800, 548], [800, 600], [0, 600]], "#edbe7d");
  const dr = seeded(55);
  for (let i = 0; i < 26; i++) { const x = dr() * 720, y = 478 + dr() * 100; line(ctx, x, y, x + 34 + dr() * 60, y, "rgba(146,94,44,0.28)", 2); }
  // Observatory dome on its hill.
  poly(ctx, [[250, 470], [330, 392], [520, 392], [600, 470]], "#8a5f3a");
  rect(ctx, 330, 392, 190, 82, "#e8dcc0");
  windowGrid(ctx, 352, 416, 4, 1, 42, 30, 22, 26, "#ffd98a", "#40566b", 77);
  rect(ctx, 408, 432, 34, 42, "#5a3d24");
  ctx.beginPath(); ctx.arc(425, 392, 104, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = "#b8c4ce"; ctx.fill();
  ctx.beginPath(); ctx.arc(425, 392, 104, Math.PI, 0);
  ctx.strokeStyle = "#7d94ad"; ctx.lineWidth = 5; ctx.stroke();
  // Diff 3: the dome slit stands open in one painting, shut in the other.
  if (twin) poly(ctx, [[408, 392], [430, 296], [462, 300], [448, 392]], "#2b2a5e");
  else poly(ctx, [[408, 392], [430, 296], [446, 298], [432, 392]], "#93a7b8");
  // Diff 2: the telescope points the other way / changes trim.
  ctx.save();
  ctx.translate(452, 330);
  ctx.rotate(twin ? -0.32 : -0.72);
  roundRect(ctx, -16, -92, 34, 104, 10, twin ? "#7b5ea7" : "#d64533");
  rect(ctx, -20, -104, 42, 18, "#f2cd85");
  rect(ctx, -8, 8, 18, 26, "#2e3d4a");
  ctx.restore();
  circle(ctx, 452, 338, 13, "#2e3d4a");
  line(ctx, 452, 350, 428, 392, "#2e3d4a", 7); line(ctx, 452, 350, 478, 392, "#2e3d4a", 7);
  // Cactus with a flower. Diff 4: the bloom changes colour.
  roundRect(ctx, 108, 398, 34, 118, 16, "#2d7a52");
  roundRect(ctx, 74, 440, 22, 58, 11, "#2d7a52"); rect(ctx, 74, 478, 40, 18, "#2d7a52");
  roundRect(ctx, 152, 424, 22, 66, 11, "#359162"); rect(ctx, 132, 470, 42, 18, "#359162");
  for (let i = 0; i < 6; i++) circle(ctx, 125, 416 + i * 18, 2.4, "#b8f2dd");
  star(ctx, 125, 388, 15, twin ? "#ff8fab" : "#ffd166");
  circle(ctx, 125, 388, 5, "#fff3c4");
  // Camel caravan (right). Diff 5: the lead saddle changes colour.
  function camel(x, y, s, saddle) {
    ellipse(ctx, x, y, 44 * s, 24 * s, "#c9975a");
    ellipse(ctx, x - 12 * s, y - 24 * s, 17 * s, 15 * s, "#c9975a");
    ellipse(ctx, x + 16 * s, y - 24 * s, 17 * s, 15 * s, "#c9975a");
    roundRect(ctx, x - 20 * s, y - 38 * s, 40 * s, 22 * s, 6, saddle);
    ctx.beginPath(); ctx.arc(x + 52 * s, y - 22 * s, 26 * s, Math.PI * 0.95, Math.PI * 1.75);
    ctx.strokeStyle = "#c9975a"; ctx.lineWidth = 13 * s; ctx.stroke();
    ellipse(ctx, x + 74 * s, y - 44 * s, 15 * s, 9 * s, "#d9ab72");
    circle(ctx, x + 70 * s, y - 47 * s, 2.6 * s, "#2e2118");
    for (const dx of [-30, -14, 18, 34]) line(ctx, x + dx * s, y + 18 * s, x + dx * s, y + 58 * s, "#b98a4e", 8 * s);
    line(ctx, x - 44 * s, y - 6 * s, x - 56 * s, y + 26 * s, "#b98a4e", 5 * s);
  }
  camel(618, 452, 0.95, twin ? "#1d9e8f" : "#d64533");
  camel(716, 506, 0.66, "#7b5ea7");
  // Little rover. Diff 7: its beacon light is on in one painting only.
  roundRect(ctx, 196, 512, 74, 34, 8, "#d8dee6");
  rect(ctx, 212, 492, 40, 22, "#93a7b8");
  line(ctx, 232, 492, 232, 462, "#d8dee6", 4);
  if (!twin) circle(ctx, 232, 456, 15, "rgba(255,107,107,0.4)");
  circle(ctx, 232, 456, 7, twin ? "#8fa3b0" : "#ff6b6b");
  circle(ctx, 212, 552, 14, "#2e3d4a"); circle(ctx, 254, 552, 14, "#2e3d4a");
  circle(ctx, 212, 552, 6, "#93a7b8"); circle(ctx, 254, 552, 6, "#93a7b8");
  rect(ctx, 204, 522, 58, 8, "#f2b33d");
  // Diff 8: a survey flag is planted in one painting only.
  if (!twin) {
    line(ctx, 560, 548, 560, 492, "#f7f0df", 4);
    poly(ctx, [[560, 492], [596, 502], [560, 514]], "#39b8a6");
  } else {
    circle(ctx, 566, 546, 9, "#c98a4e"); circle(ctx, 584, 552, 7, "#b98a4e");
  }
  vignette(ctx);
}
