// Small canvas drawing helpers shared by every postcard scene.
// All coordinates are in the panel's logical space: 560 x 330.

export const PANEL_W = 560;
export const PANEL_H = 330;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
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

export function strokeLine(ctx, x1, y1, x2, y2, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, color, align = 'center', weight = 800) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 34 * scale, 13 * scale, color);
  ellipse(ctx, x - 22 * scale, y + 4 * scale, 22 * scale, 10 * scale, color);
  ellipse(ctx, x + 24 * scale, y + 4 * scale, 24 * scale, 11 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 9 * scale, 22 * scale, 12 * scale, color);
}

export function bird(ctx, x, y, scale, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11 * scale, y);
  ctx.quadraticCurveTo(x - 5 * scale, y - 7 * scale, x, y);
  ctx.quadraticCurveTo(x + 5 * scale, y - 7 * scale, x + 11 * scale, y);
  ctx.stroke();
}

export function star(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, color) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], color);
}

// Deterministic pseudo-random from a seed, so both twins share every
// decorative speck and only the listed differences ever change.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function speckles(ctx, seed, count, area, color, maxR = 1.8) {
  const rnd = seeded(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = area.x + rnd() * area.w;
    const y = area.y + rnd() * area.h;
    const r = 0.7 + rnd() * maxR;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function pineTree(ctx, x, y, h, trunk, leaf) {
  rect(ctx, x - 3, y - h * 0.18, 6, h * 0.18, trunk);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.52 - i * 0.13);
    const baseY = y - h * (0.14 + i * 0.26);
    poly(ctx, [[x - w / 2, baseY], [x + w / 2, baseY], [x, baseY - h * 0.42]], leaf);
  }
}

export function roundTree(ctx, x, y, r, trunk, leaf, leafDark) {
  rect(ctx, x - 4, y - r * 0.9, 8, r * 0.9, trunk);
  circle(ctx, x, y - r * 1.35, r, leaf);
  circle(ctx, x - r * 0.62, y - r * 1.02, r * 0.62, leafDark);
  circle(ctx, x + r * 0.62, y - r * 1.05, r * 0.66, leaf);
  circle(ctx, x - r * 0.25, y - r * 1.62, r * 0.3, 'rgba(255,255,255,0.18)');
}
