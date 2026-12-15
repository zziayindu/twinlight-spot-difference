// main.js — Twinlight Atelier game state, input and marker rendering.
import { LEVELS } from "./levels.js";
import { soundFound, soundMiss, soundHint, soundWin, soundClick, toggleMute, isMuted } from "./audio.js";

const $ = (id) => document.getElementById(id);
const left = $("leftCanvas"), right = $("rightCanvas");
const lctx = left.getContext("2d"), rctx = right.getContext("2d");

const state = {
  level: 0,
  found: new Set(),
  completed: new Set(),
  misses: 0,
  hints: 3,
  score: 0,
  streak: 0,
  seconds: 0,
  paused: false,
  won: false,
  cursor: { x: 400, y: 300, visible: false },
  hintMark: null,      // {x, y, until}
  wrongMark: null,     // {x, y, until}
  foundFlash: null,    // {x, y, until}
  shotMode: false,
};

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;

function fmtTime(s) {
  const m = Math.floor(s / 60), sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function setMessage(text, kind = "") {
  const el = $("message");
  el.textContent = text;
  el.className = kind;
}

function renderTabs() {
  const nav = $("levelTabs");
  nav.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab" + (i === state.level ? " active" : "") + (state.completed.has(i) ? " done" : "");
    b.innerHTML = `<b>${i + 1}</b>${lv.name} · ${lv.diffs.length}${state.completed.has(i) ? '<span class="tick">✓</span>' : ""}`;
    b.addEventListener("click", () => { soundClick(); startLevel(i); });
    nav.appendChild(b);
  });
}

function renderHud() {
  $("remainCount").textContent = remaining();
  $("foundCount").textContent = `${state.found.size} / ${level().diffs.length}`;
  $("clock").textContent = fmtTime(state.seconds);
  $("score").textContent = state.score;
  $("misses").textContent = state.misses;
  $("hints").textContent = state.hints;
  $("sceneName").textContent = `${state.level + 1}. ${level().name}`;
  $("sceneSub").textContent = level().sub;
  $("progressFill").style.width = `${(state.found.size / level().diffs.length) * 100}%`;
  const dots = $("dots");
  dots.innerHTML = "";
  level().diffs.forEach((_, i) => {
    const d = document.createElement("i");
    if (state.found.has(i)) d.className = "on";
    dots.appendChild(d);
  });
  $("pauseBtn").innerHTML = state.paused ? "▶ Resume <kbd>P</kbd>" : "❚❚ Pause <kbd>P</kbd>";
  $("soundBtn").innerHTML = isMuted() ? "♪ Muted <kbd>M</kbd>" : "♪ Sound <kbd>M</kbd>";
}

function drawMarker(ctx, x, y, r, now) {
  // Found: a brass ring with a teal core and a small tick flag.
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(20,16,12,0.55)"; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r - 7, 0, Math.PI * 2);
  ctx.strokeStyle = "#39b8a6"; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath(); ctx.arc(x + r * 0.72, y - r * 0.72, 13, 0, Math.PI * 2);
  ctx.fillStyle = "#1d9e8f"; ctx.fill();
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 6, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1.5, y - r * 0.72 + 5);
  ctx.lineTo(x + r * 0.72 + 7, y - r * 0.72 - 6);
  ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke();
  void now;
}

function drawBoard(ctx, twin, now) {
  ctx.clearRect(0, 0, 800, 600);
  level().draw(ctx, twin);
  if (state.paused && !state.shotMode) {
    ctx.fillStyle = "rgba(18,14,11,0.72)";
    ctx.fillRect(0, 0, 800, 600);
    ctx.fillStyle = "#f2cd85";
    ctx.font = "700 44px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Paused — the paintings wait.", 400, 300);
    return;
  }
  for (const i of state.found) {
    const d = level().diffs[i];
    drawMarker(ctx, d.x, d.y, Math.min(d.r, 52), now);
  }
  if (state.foundFlash && now < state.foundFlash.until) {
    const t = 1 - (state.foundFlash.until - now) / 650;
    ctx.beginPath(); ctx.arc(state.foundFlash.x, state.foundFlash.y, 30 + t * 46, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,209,102,${0.85 * (1 - t)})`; ctx.lineWidth = 5; ctx.stroke();
  }
  if (state.hintMark && now < state.hintMark.until) {
    const pulse = 44 + Math.sin(now / 160) * 10;
    ctx.beginPath(); ctx.arc(state.hintMark.x, state.hintMark.y, pulse, 0, Math.PI * 2);
    ctx.strokeStyle = "#ff8fab"; ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.arc(state.hintMark.x, state.hintMark.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#ff8fab"; ctx.fill();
  }
  if (state.wrongMark && now < state.wrongMark.until) {
    const { x, y } = state.wrongMark;
    ctx.strokeStyle = "#e4573d"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18);
    ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(228,87,61,0.6)"; ctx.lineWidth = 3; ctx.stroke();
  }
  if (state.cursor.visible) {
    const { x, y } = state.cursor;
    ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(20,16,12,0.6)"; ctx.lineWidth = 8; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.strokeStyle = "#f2cd85"; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 48, y); ctx.lineTo(x - 22, y);
    ctx.moveTo(x + 22, y); ctx.lineTo(x + 48, y);
    ctx.moveTo(x, y - 48); ctx.lineTo(x, y - 22);
    ctx.moveTo(x, y + 22); ctx.lineTo(x, y + 48);
    ctx.strokeStyle = "#f2cd85"; ctx.lineWidth = 3.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#e4573d"; ctx.fill();
  }
}

function draw(now = performance.now()) {
  drawBoard(lctx, false, now);
  drawBoard(rctx, true, now);
}

function startLevel(i, keepScore = false) {
  state.level = i;
  state.found = new Set();
  state.misses = 0;
  state.hints = 3;
  state.streak = 0;
  state.seconds = 0;
  state.paused = false;
  state.won = false;
  state.hintMark = null;
  state.wrongMark = null;
  state.foundFlash = null;
  if (!keepScore) { /* score is a running atelier total across paintings */ }
  $("overlay").hidden = true;
  setMessage(`Find ${level().diffs.length} differences in “${level().name}”. Click either painting, or steer the brass ring with the arrow keys and press Enter.`);
  renderTabs();
  renderHud();
  draw();
}

function winLevel() {
  state.won = true;
  state.completed.add(state.level);
  const timeBonus = Math.max(0, 300 - state.seconds * 2);
  const cleanBonus = state.misses === 0 ? 150 : 0;
  state.score += 200 + timeBonus + cleanBonus;
  const stars = state.misses <= 1 && state.seconds <= 150 ? 3 : state.misses <= 4 ? 2 : 1;
  $("overlayStars").textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
  const allDone = state.completed.size === LEVELS.length;
  $("overlayKicker").textContent = allDone ? "THE WHOLE ATELIER, RESTORED" : "PAINTING RESTORED";
  $("overlayTitle").textContent = allDone ? "Every lie in every painting — found." : `“${level().name}” tells the truth again.`;
  $("overlayBody").textContent =
    `${level().diffs.length} differences in ${fmtTime(state.seconds)} · ${state.misses} miss${state.misses === 1 ? "" : "es"} · ` +
    `completion +200, speed +${timeBonus}${cleanBonus ? `, flawless +${cleanBonus}` : ""}. Atelier score: ${state.score}.`;
  $("overlayNext").textContent = allDone ? "Back to the first painting →" : "Next painting →";
  $("overlay").hidden = false;
  setMessage(`All ${level().diffs.length} differences found — 0 remaining.`, "good");
  soundWin();
  renderTabs();
  renderHud();
  draw();
}

function mark(x, y) {
  if (state.paused || state.won) return;
  let best = -1, bestDist = Infinity;
  level().diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  const now = performance.now();
  if (best >= 0) {
    state.found.add(best);
    state.streak += 1;
    const gained = 100 + (state.streak - 1) * 15;
    state.score += gained;
    state.foundFlash = { x: level().diffs[best].x, y: level().diffs[best].y, until: now + 650 };
    if (state.hintMark && Math.hypot(state.hintMark.x - x, state.hintMark.y - y) < 90) state.hintMark = null;
    soundFound(state.streak);
    if (remaining() === 0) { winLevel(); return; }
    setMessage(`Found: ${level().diffs[best].label}. +${gained} — ${remaining()} still hiding.`, "good");
  } else {
    state.misses += 1;
    state.streak = 0;
    state.score = Math.max(0, state.score - 25);
    state.wrongMark = { x, y, until: now + 900 };
    soundMiss();
    setMessage(`Those two agree there. −25 — ${remaining()} still hiding.`, "bad");
  }
  renderHud();
  draw(now);
}

function useHint() {
  if (state.paused || state.won) return;
  if (state.hints <= 0) { setMessage("No hints left in this painting — trust your eyes.", "bad"); return; }
  const open = level().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  const d = level().diffs[pick];
  state.hints -= 1;
  state.score = Math.max(0, state.score - 50);
  state.hintMark = { x: d.x, y: d.y, until: performance.now() + 3000 };
  soundHint();
  setMessage(`The pink ring circles one lie. −50 — ${remaining()} still hiding.`);
  renderHud();
  draw();
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 800,
    y: ((event.clientY - rect.top) / rect.height) * 600,
  };
}

for (const canvas of [left, right]) {
  canvas.addEventListener("pointerdown", (event) => {
    const p = canvasPoint(canvas, event);
    state.cursor = { x: p.x, y: p.y, visible: false };
    mark(p.x, p.y);
  });
}

$("hintBtn").addEventListener("click", useHint);
$("restartBtn").addEventListener("click", () => { soundClick(); startLevel(state.level); });
$("pauseBtn").addEventListener("click", () => togglePause());
$("soundBtn").addEventListener("click", () => { toggleMute(); renderHud(); });
$("overlayNext").addEventListener("click", () => { soundClick(); startLevel((state.level + 1) % LEVELS.length); });
$("overlayAgain").addEventListener("click", () => { soundClick(); startLevel(state.level); });

function togglePause() {
  if (state.won) return;
  state.paused = !state.paused;
  setMessage(state.paused ? "Paused. The twins are not going anywhere." : `${remaining()} still hiding.`);
  renderHud();
  draw();
}

window.addEventListener("keydown", (event) => {
  const key = event.key;
  const step = event.shiftKey ? 42 : 18;
  if (key.startsWith("Arrow") || ["w", "a", "s", "d"].includes(key.toLowerCase())) {
    event.preventDefault();
    state.cursor.visible = true;
    if (key === "ArrowLeft" || key.toLowerCase() === "a") state.cursor.x -= step;
    if (key === "ArrowRight" || key.toLowerCase() === "d") state.cursor.x += step;
    if (key === "ArrowUp" || key.toLowerCase() === "w") state.cursor.y -= step;
    if (key === "ArrowDown" || key.toLowerCase() === "s") state.cursor.y += step;
    state.cursor.x = Math.max(10, Math.min(790, state.cursor.x));
    state.cursor.y = Math.max(10, Math.min(590, state.cursor.y));
    draw();
  } else if (key === "Enter" || key === " ") {
    event.preventDefault();
    state.cursor.visible = true;
    mark(state.cursor.x, state.cursor.y);
  } else if (key.toLowerCase() === "h") useHint();
  else if (key.toLowerCase() === "p") togglePause();
  else if (key.toLowerCase() === "r") startLevel(state.level);
  else if (key.toLowerCase() === "m") { toggleMute(); renderHud(); }
  else if (key.toLowerCase() === "n" && state.won) startLevel((state.level + 1) % LEVELS.length);
  else if (/^[1-6]$/.test(key)) startLevel(Number(key) - 1);
});

// Clock + animation for pulses and flashes.
setInterval(() => {
  if (!state.paused && !state.won && !state.shotMode) {
    state.seconds += 1;
    $("clock").textContent = fmtTime(state.seconds);
  }
}, 1000);
(function animate(now) {
  if (state.hintMark || state.wrongMark || state.foundFlash) draw(now);
  requestAnimationFrame(animate);
})(performance.now());

// Screenshot staging: ?shot=harbour|market|garden|cove shows a real game
// mid-hunt — markers on the found lies, several still hiding, counter live.
function stageShot(name) {
  const plan = {
    harbour: { level: 0, found: [0, 2, 6], seconds: 84, score: 340, misses: 1, hints: 2, cursor: [462, 350] },
    market: { level: 4, found: [1, 2, 4, 8], seconds: 132, score: 520, misses: 2, hints: 1, cursor: [698, 226] },
    garden: { level: 3, found: [3, 6], seconds: 57, score: 215, misses: 0, hints: 3, cursor: [640, 268] },
    cove: { level: 5, found: [0, 2, 3, 5, 7], seconds: 168, score: 690, misses: 1, hints: 2, cursor: [624, 326] },
    alpine: { level: 1, found: [0, 4, 8], seconds: 96, score: 330, misses: 1, hints: 2, cursor: [674, 362] },
    observatory: { level: 2, found: [0, 4, 8], seconds: 141, score: 355, misses: 2, hints: 1, cursor: [125, 388] },
  }[name];
  if (!plan) return false;
  state.shotMode = true;
  startLevel(plan.level);
  state.found = new Set(plan.found);
  state.seconds = plan.seconds;
  state.score = plan.score;
  state.misses = plan.misses;
  state.hints = plan.hints;
  state.cursor = { x: plan.cursor[0], y: plan.cursor[1], visible: true };
  const last = level().diffs[plan.found[plan.found.length - 1]];
  setMessage(`Found: ${last.label}. ${remaining()} still hiding.`, "good");
  renderTabs();
  renderHud();
  draw();
  return true;
}

const shot = new URLSearchParams(location.search).get("shot");
if (!shot || !stageShot(shot)) startLevel(0);
