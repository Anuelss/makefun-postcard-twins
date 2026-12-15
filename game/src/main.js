// Postcard Twins — game state, rendering, input and HUD.
// Two canvases paint the same scene; the twin (variant 1) carries the
// differences. Markers, hints and the loupe are drawn over both panels.
import { LEVELS, WRONG_CLICK_SECONDS, HINT_SECONDS, FIND_POINTS, STREAK_BONUS, TIME_BONUS_PER_SECOND, starsFor } from './levels.js';
import { PANEL_W, PANEL_H } from './draw-helpers.js';
import { playFind, playWrong, playHint, playWin, playLose, playTick, toggleMute } from './audio.js';

const $ = (id) => document.getElementById(id);
const canvasA = $('panel-left');
const canvasB = $('panel-right');
const ctxA = canvasA.getContext('2d');
const ctxB = canvasB.getContext('2d');

const state = {
  levelIndex: 0,
  found: new Map(), // difference index -> performance.now() when found
  mistakes: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  timeLeft: LEVELS[0].seconds,
  running: true,
  paused: false,
  finished: false,
  hintIndex: -1,
  hintUntil: 0,
  wrongMarks: [], // {x, y, at}
  popups: [], // {x, y, text, at, color}
  particles: [], // {x, y, vx, vy, at, color}
  loupe: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  completed: new Set(),
  frozen: false, // screenshot/demo mode: the clock holds still
  lastTickSecond: -1,
};

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().differences.length - state.found.size;

function setMessage(text, kind = '') {
  const el = $('message');
  el.textContent = text;
  el.className = kind;
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  const lv = level();
  $('level-label').textContent = `LEVEL ${state.levelIndex + 1} · ${lv.title.toUpperCase()}`;
  $('remain-count').textContent = String(remaining());
  $('found-count').textContent = `found ${state.found.size} of ${lv.differences.length}`;
  $('time-count').textContent = formatTime(state.timeLeft);
  const fill = $('time-fill');
  fill.style.width = `${Math.max(0, (state.timeLeft / lv.seconds) * 100)}%`;
  fill.className = state.timeLeft <= 30 ? 'low' : '';
  $('score-count').textContent = String(state.score);
  $('streak-count').textContent = state.streak > 1 ? `streak ×${state.streak} 🔥` : `streak ×${state.streak}`;
  document.querySelectorAll('#level-dots button').forEach((btn, i) => {
    btn.classList.toggle('active', i === state.levelIndex);
    btn.classList.toggle('done', state.completed.has(i));
  });
  $('pause-btn').textContent = state.paused ? 'Resume' : 'Pause';
}

function startLevel(index, keepScore = false) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.found = new Map();
  state.mistakes = 0;
  state.streak = 0;
  if (!keepScore) state.score = 0;
  state.timeLeft = level().seconds;
  state.running = true;
  state.paused = false;
  state.finished = false;
  state.hintIndex = -1;
  state.wrongMarks = [];
  state.popups = [];
  state.particles = [];
  state.lastTickSecond = -1;
  $('overlay').hidden = true;
  setMessage(level().intro);
  refreshHud();
}

function burst(x, y, colors) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 40 + Math.random() * 90;
    state.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 34,
      at: performance.now(),
      color: colors[i % colors.length],
    });
  }
}

function showOverlay(title, text, stars, buttonText, onClick) {
  $('overlay-title').textContent = title;
  $('overlay-text').textContent = text;
  $('overlay-stars').textContent = stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '';
  const btn = $('overlay-btn');
  btn.textContent = buttonText;
  btn.onclick = onClick;
  $('overlay').hidden = false;
}

function finishLevel(won) {
  state.finished = true;
  state.running = false;
  state.hintIndex = -1;
  if (won) {
    const bonus = Math.ceil(state.timeLeft) * TIME_BONUS_PER_SECOND;
    state.score += bonus;
    state.completed.add(state.levelIndex);
    saveProgress();
    playWin();
    burst(PANEL_W / 2, PANEL_H / 2, ['#ffb340', '#2ee6a8', '#ff5d73', '#fff3d6']);
    const stars = starsFor(state.mistakes, state.timeLeft, level().seconds);
    const last = state.levelIndex === LEVELS.length - 1;
    setMessage(`Every difference found on ${level().title}!`, 'good');
    showOverlay(
      last ? 'All postcards solved!' : 'Postcard complete!',
      `${level().differences.length} differences · ${state.mistakes} wrong clicks · time bonus +${bonus} · score ${state.score}`,
      stars,
      last ? 'Play again from Harbor Dusk' : `Next: ${LEVELS[state.levelIndex + 1].title} →`,
      () => startLevel(last ? 0 : state.levelIndex + 1, !last),
    );
  } else {
    playLose();
    setMessage(`Out of time — ${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden.`, 'bad');
    showOverlay(
      'The postman left…',
      `${remaining()} of ${level().differences.length} differences were still hidden on ${level().title}. Score ${state.score}.`,
      0,
      'Try this postcard again',
      () => startLevel(state.levelIndex),
    );
  }
  refreshHud();
}

function markAt(x, y, canvas) {
  if (!state.running || state.paused || state.finished) return;
  const diffs = level().differences;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 8 && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0 && !state.found.has(best)) {
    state.found.set(best, performance.now());
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = FIND_POINTS + (state.streak - 1) * STREAK_BONUS;
    state.score += gained;
    if (state.hintIndex === best) state.hintIndex = -1;
    playFind(state.streak);
    burst(diffs[best].x, diffs[best].y, ['#2ee6a8', '#ffb340', '#fff3d6']);
    state.popups.push({ x: diffs[best].x, y: diffs[best].y - diffs[best].r - 6, text: `+${gained}`, at: performance.now(), color: '#2ee6a8' });
    if (remaining() === 0) {
      finishLevel(true);
    } else {
      setMessage(`Found — ${diffs[best].name}. ${remaining()} left!`, 'good');
    }
  } else if (best >= 0) {
    setMessage('That one is already ringed. Keep hunting!', '');
  } else {
    state.mistakes += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_CLICK_SECONDS);
    state.wrongMarks.push({ x, y, at: performance.now() });
    state.popups.push({ x, y: y - 16, text: `−${WRONG_CLICK_SECONDS}s`, at: performance.now(), color: '#ff5d73' });
    playWrong();
    canvas.classList.remove('shake');
    void canvas.offsetWidth;
    canvas.classList.add('shake');
    setMessage(`Nothing changed there — minus ${WRONG_CLICK_SECONDS} seconds. ${remaining()} left.`, 'bad');
    if (state.timeLeft <= 0) finishLevel(false);
  }
  refreshHud();
}

function useHint() {
  if (!state.running || state.paused || state.finished) return;
  const unfound = level().differences.map((d, i) => i).filter((i) => !state.found.has(i));
  if (unfound.length === 0) return;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 2600;
  state.timeLeft = Math.max(0, state.timeLeft - HINT_SECONDS);
  state.streak = 0;
  playHint();
  setMessage(`Hint: watch the pulsing ring (−${HINT_SECONDS}s). ${remaining()} left.`, '');
  if (state.timeLeft <= 0) finishLevel(false);
  refreshHud();
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  if (state.paused) {
    showOverlay('Paused', `${level().title} · ${remaining()} differences left · ${formatTime(state.timeLeft)} on the clock.`, 0, 'Resume', togglePause);
  } else {
    $('overlay').hidden = true;
  }
  refreshHud();
}

function drawMarker(ctx, d, foundAt, now) {
  const age = Math.min(1, (now - foundAt) / 380);
  const pop = 1 + Math.sin(age * Math.PI) * 0.22;
  const r = Math.max(16, Math.min(29, d.r * 0.82)) * pop;
  ctx.save();
  ctx.strokeStyle = 'rgba(20,40,30,0.55)';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#2ee6a8';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(d.x, d.y, r - 3.4, 0, Math.PI * 2); ctx.stroke();
  // Check badge
  const bx = d.x + r * 0.72;
  const by = d.y - r * 0.72;
  ctx.fillStyle = '#2ee6a8';
  ctx.beginPath(); ctx.arc(bx, by, 10.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#04382a';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.5, by + 4);
  ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.stroke();
  ctx.restore();
}

function drawPanel(ctx, variant, now) {
  level().draw(ctx, variant);
  // Hint pulse
  if (state.hintIndex >= 0 && now < state.hintUntil) {
    const d = level().differences[state.hintIndex];
    const pulse = 0.5 + 0.5 * Math.sin(now / 150);
    ctx.save();
    ctx.strokeStyle = `rgba(255,179,64,${0.55 + pulse * 0.45})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r + 20 + pulse * 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  for (const [i, at] of state.found) drawMarker(ctx, level().differences[i], at, now);
  // Wrong-click crosses fade out
  state.wrongMarks = state.wrongMarks.filter((m) => now - m.at < 900);
  for (const m of state.wrongMarks) {
    const alpha = 1 - (now - m.at) / 900;
    ctx.save();
    ctx.strokeStyle = `rgba(255,93,115,${alpha})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - 11, m.y - 11); ctx.lineTo(m.x + 11, m.y + 11);
    ctx.moveTo(m.x + 11, m.y - 11); ctx.lineTo(m.x - 11, m.y + 11);
    ctx.stroke();
    ctx.restore();
  }
  // Particles
  for (const p of state.particles) {
    const t = (now - p.at) / 1000;
    if (t > 0.85) continue;
    ctx.save();
    ctx.globalAlpha = 1 - t / 0.85;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x + p.vx * t, p.y + p.vy * t + 130 * t * t, 3.6 - t * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Score popups
  state.popups = state.popups.filter((p) => now - p.at < 1200);
  for (const p of state.popups) {
    const t = (now - p.at) / 1200;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    ctx.font = '800 21px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(20,12,34,0.8)';
    const y = p.y - t * 34;
    ctx.strokeText(p.text, p.x, y);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, p.x, y);
    ctx.restore();
  }
  // Keyboard loupe, mirrored on both postcards
  if (state.loupe.visible && !state.finished) {
    const { x, y } = state.loupe;
    ctx.save();
    ctx.strokeStyle = '#ffb340';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 29, y); ctx.lineTo(x - 13, y);
    ctx.moveTo(x + 13, y); ctx.lineTo(x + 29, y);
    ctx.moveTo(x, y - 29); ctx.lineTo(x, y - 13);
    ctx.moveTo(x, y + 13); ctx.lineTo(x, y + 29);
    ctx.stroke();
    ctx.restore();
  }
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.running && !state.paused && !state.finished && !state.frozen) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishLevel(false);
    }
    refreshHud();
  }
  if (state.hintIndex >= 0 && now >= state.hintUntil) state.hintIndex = -1;
  state.particles = state.particles.filter((p) => now - p.at < 900);
  drawPanel(ctxA, 0, now);
  drawPanel(ctxB, 1, now);
  requestAnimationFrame(frame);
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

for (const canvas of [canvasA, canvasB]) {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(canvas, event);
    state.loupe.x = p.x;
    state.loupe.y = p.y;
    markAt(p.x, p.y, canvas);
  });
}

$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', () => startLevel(state.levelIndex));
document.querySelectorAll('#level-dots button').forEach((btn) => {
  btn.addEventListener('click', () => startLevel(Number(btn.dataset.level)));
});

window.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 36 : 14;
  const move = (dx, dy) => {
    state.loupe.visible = true;
    state.loupe.x = Math.max(8, Math.min(PANEL_W - 8, state.loupe.x + dx));
    state.loupe.y = Math.max(8, Math.min(PANEL_H - 8, state.loupe.y + dy));
    event.preventDefault();
  };
  switch (event.key) {
    case 'ArrowLeft': move(-step, 0); break;
    case 'ArrowRight': move(step, 0); break;
    case 'ArrowUp': move(0, -step); break;
    case 'ArrowDown': move(0, step); break;
    case 'Enter':
    case ' ':
      if (state.loupe.visible) {
        event.preventDefault();
        markAt(state.loupe.x, state.loupe.y, canvasA);
      }
      break;
    case 'h': case 'H': useHint(); break;
    case 'p': case 'P': togglePause(); break;
    case 'r': case 'R': startLevel(state.levelIndex); break;
    case 'm': case 'M': setMessage(toggleMute() ? 'Sound off.' : 'Sound on.'); break;
    case '1': startLevel(0); break;
    case '2': startLevel(1); break;
    case '3': startLevel(2); break;
    default: break;
  }
});

function saveProgress() {
  try {
    localStorage.setItem('postcard-twins-completed', JSON.stringify([...state.completed]));
  } catch { /* private mode: progress simply does not persist */ }
}

function loadProgress() {
  try {
    const raw = localStorage.getItem('postcard-twins-completed');
    if (raw) state.completed = new Set(JSON.parse(raw).filter((n) => n >= 0 && n < LEVELS.length));
  } catch { /* ignore */ }
}

// Demo/screenshot mode: ?level=1&found=4&time=132&hint=1 freezes the clock
// and pre-rings some differences, so screenshots show a hunt mid-flight.
function applyDemoParams() {
  const params = new URLSearchParams(location.search);
  if (!params.has('level') && !params.has('found')) return false;
  const index = Math.max(0, Math.min(LEVELS.length - 1, Number(params.get('level') || 0)));
  startLevel(index);
  const foundCount = Math.max(0, Math.min(level().differences.length, Number(params.get('found') || 0)));
  const now = performance.now() - 2000; // markers settled, no pop mid-shot
  for (let i = 0; i < foundCount; i++) state.found.set(i, now);
  state.score = Number(params.get('score') || foundCount * FIND_POINTS);
  state.streak = Number(params.get('streak') || Math.min(foundCount, 4));
  if (params.has('time')) state.timeLeft = Number(params.get('time'));
  if (params.get('hint') === '1' && foundCount < level().differences.length) {
    state.hintIndex = foundCount;
    state.hintUntil = performance.now() + 60000;
  }
  if (params.get('loupe') === '1') state.loupe.visible = true;
  state.frozen = true;
  if (params.get('overlay') === 'win') {
    for (let i = 0; i < level().differences.length; i++) state.found.set(i, now);
    finishLevel(true);
    refreshHud();
    return true;
  }
  setMessage(`Found — ${foundCount > 0 ? level().differences[foundCount - 1].name : 'the hunt begins'}. ${remaining()} left!`, 'good');
  refreshHud();
  return true;
}

loadProgress();
if (!applyDemoParams()) startLevel(0);
refreshHud();
requestAnimationFrame(frame);
