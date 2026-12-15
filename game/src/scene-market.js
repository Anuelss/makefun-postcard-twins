// Postcard 2 — Lantern Market. Twelve differences hide in a busier scene:
// colours swap, goods change, and small creatures come and go.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, strokeLine,
  label, speckles, seeded,
} from './draw-helpers.js';

export const MARKET_DIFFERENCES = [
  { x: 280, y: 30, r: 44, name: 'the banner names a different fair' },
  { x: 280, y: 84, r: 32, name: 'the clock tells another time' },
  { x: 66, y: 96, r: 28, name: 'the window flowers changed colour' },
  { x: 392, y: 58, r: 24, name: 'one string-light bulb turned pink' },
  { x: 105, y: 152, r: 40, name: 'the fruit stall awning changed colour' },
  { x: 468, y: 134, r: 30, name: 'an extra lantern appeared' },
  { x: 280, y: 156, r: 40, name: 'the baker parasol changed colour' },
  { x: 105, y: 234, r: 34, name: 'the apples turned green' },
  { x: 452, y: 216, r: 30, name: 'the arrow sign points the other way' },
  { x: 356, y: 264, r: 32, name: 'a flour sack vanished' },
  { x: 512, y: 262, r: 30, name: 'the barrel cat wandered off' },
  { x: 190, y: 294, r: 28, name: 'one more pigeon arrived' },
];

function building(ctx, x, y, w, h, wall, roof) {
  rect(ctx, x, y, w, h, wall);
  poly(ctx, [[x - 5, y], [x + w + 5, y], [x + w / 2, y - 24]], roof);
}

function litWindow(ctx, x, y, w = 16, h = 22) {
  rect(ctx, x, y, w, h, '#ffd76e');
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, '#7a5a44', 2);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, '#7a5a44', 2);
}

function drawBuildings(ctx, twin) {
  building(ctx, 8, 74, 116, 150, '#c97e5e', '#6e3a4a');
  building(ctx, 436, 70, 116, 154, '#b46a7a', '#54304e');
  building(ctx, 128, 96, 84, 128, '#d9a05e', '#7a4632');
  building(ctx, 348, 96, 84, 128, '#a86a8a', '#4e3050');
  litWindow(ctx, 26, 96);
  litWindow(ctx, 92, 96);
  litWindow(ctx, 26, 140);
  litWindow(ctx, 92, 140);
  litWindow(ctx, 146, 118);
  litWindow(ctx, 180, 118);
  litWindow(ctx, 366, 118);
  litWindow(ctx, 400, 118);
  litWindow(ctx, 456, 94);
  litWindow(ctx, 514, 94);
  litWindow(ctx, 456, 140);
  litWindow(ctx, 514, 140);
  // Flower box under the top-left window: pink blooms, yellow in the twin
  rect(ctx, 52, 112, 30, 9, '#6e4630');
  const bloom = twin ? '#ffd23e' : '#ff7eb0';
  for (const dx of [57, 65, 73]) {
    circle(ctx, dx, 109, 5, bloom);
    circle(ctx, dx, 109, 2, '#fff3d6');
  }
  litWindow(ctx, 58, 84, 18, 26);
  // Clock tower in the middle
  rect(ctx, 246, 52, 68, 172, '#e0b184');
  poly(ctx, [[240, 52], [320, 52], [280, 16]], '#54304e');
  circle(ctx, 280, 84, 27, '#fff6e0');
  ctx.strokeStyle = '#54304e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(280, 84, 27, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 280 + Math.sin(a) * 21, 84 - Math.cos(a) * 21, 1.8, '#54304e');
  }
  const hourA = twin ? (4.66 / 12) * Math.PI * 2 : (10.16 / 12) * Math.PI * 2;
  const minA = twin ? (40 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
  strokeLine(ctx, 280, 84, 280 + Math.sin(hourA) * 13, 84 - Math.cos(hourA) * 13, '#33203e', 4.5);
  strokeLine(ctx, 280, 84, 280 + Math.sin(minA) * 19, 84 - Math.cos(minA) * 19, '#33203e', 3);
  circle(ctx, 280, 84, 3.4, '#e14b5a');
  litWindow(ctx, 272, 130, 16, 24);
  roundRect(ctx, 264, 188, 32, 36, 14, '#5e3a2e');
}

function drawStringLights(ctx, twin) {
  const swag = (x1, y1, x2, y2, sag, seed, pinkAt) => {
    const rnd = seeded(seed);
    ctx.strokeStyle = 'rgba(40,26,48,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
    ctx.stroke();
    const bulbs = 9;
    for (let i = 1; i < bulbs; i++) {
      const t = i / bulbs;
      const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
      const colors = ['#ffd76e', '#ffb340', '#ffe9b0', '#ff9e5e'];
      const color = i === pinkAt && twin ? '#ff5da2' : colors[Math.floor(rnd() * colors.length)];
      strokeLine(ctx, x, y, x, y + 6, '#33203e', 2);
      circle(ctx, x, y + 11, 6.5, color);
      circle(ctx, x - 2, y + 9, 2, 'rgba(255,255,255,0.8)');
    }
  };
  swag(4, 34, 246, 44, 34, 5, -1);
  swag(314, 44, 556, 34, 34, 9, 4); // 4th bulb sits near (392,58) and turns pink
  swag(120, 96, 440, 96, 26, 14, -1);
}

function awning(ctx, x, y, w, colorA, colorB) {
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i;
    poly(ctx, [[sx, y], [sx + w / stripes, y], [sx + w / stripes - 4, y + 26], [sx - 4, y + 26]],
      i % 2 === 0 ? colorA : colorB);
  }
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w / stripes) * i + w / stripes / 2 - 4;
    ellipse(ctx, sx, y + 27, w / stripes / 2, 6, i % 2 === 0 ? colorA : colorB);
  }
}

function stallFrame(ctx, x, w) {
  rect(ctx, x + 4, 168, 7, 74, '#6e4630');
  rect(ctx, x + w - 11, 168, 7, 74, '#6e4630');
  rect(ctx, x - 4, 238, w + 8, 12, '#8a5a3a');
  rect(ctx, x, 250, w, 34, '#a06a42');
  for (let i = 1; i < 5; i++) strokeLine(ctx, x + (w / 5) * i, 252, x + (w / 5) * i, 282, '#8a5a3a', 2.5);
}

function fruitPile(ctx, cx, cy, color, leaf) {
  const spots = [[-26, 0], [-13, -3], [0, 0], [13, -3], [26, 0], [-19, -13], [-6, -15], [7, -15], [19, -13], [0, -25]];
  for (const [dx, dy] of spots) {
    circle(ctx, cx + dx, cy + dy, 10, color);
    circle(ctx, cx + dx - 3, cy + dy - 3, 3, 'rgba(255,255,255,0.45)');
    ellipse(ctx, cx + dx + 4, cy + dy - 10, 5, 2.6, leaf);
  }
}

function drawStalls(ctx, twin) {
  // Left: fruit stall, red awning (teal in the twin), apples red (green)
  stallFrame(ctx, 34, 142);
  awning(ctx, 28, 140, 154, twin ? '#1f9e8f' : '#e14b5a', '#fdf6e3');
  fruitPile(ctx, 74, 232, twin ? '#7ec850' : '#e83a4a', '#2e7d4f');
  fruitPile(ctx, 140, 232, '#ffb340', '#2e7d4f');
  label(ctx, 'FRUIT', 105, 267, 15, '#fff3d6');
  // Middle: bakery with a parasol, purple (orange in the twin)
  stallFrame(ctx, 212, 136);
  strokeLine(ctx, 280, 238, 280, 150, '#6e4630', 5);
  for (let i = 0; i < 8; i++) {
    const a1 = Math.PI + (i * Math.PI) / 8;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 8;
    poly(ctx, [[280, 152],
      [280 + Math.cos(a1) * 76, 152 + Math.sin(a1) * 34],
      [280 + Math.cos(a2) * 76, 152 + Math.sin(a2) * 34]],
      i % 2 === 0 ? (twin ? '#ff8c2e' : '#7a4fd0') : '#fdf6e3');
  }
  circle(ctx, 280, 128, 6, '#ffd76e');
  // Bread loaves + pretzels
  for (const [x, y] of [[238, 230], [266, 228], [294, 230], [322, 228]]) {
    ellipse(ctx, x, y, 15, 9, '#d99a4e');
    strokeLine(ctx, x - 7, y - 4, x - 2, y + 1, '#b57734', 2.4);
    strokeLine(ctx, x + 1, y - 5, x + 6, y, '#b57734', 2.4);
  }
  label(ctx, 'BAKERY', 280, 267, 15, '#fff3d6');
  // Baker peeking over the counter
  circle(ctx, 280, 196, 13, '#f2c49b');
  ellipse(ctx, 280, 182, 15, 9, '#fdf6e3');
  rect(ctx, 268, 182, 24, 8, '#fdf6e3');
  circle(ctx, 275, 196, 1.8, '#33203e');
  circle(ctx, 285, 196, 1.8, '#33203e');
  ctx.strokeStyle = '#33203e';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(280, 200, 5, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // Right: lantern stall
  stallFrame(ctx, 384, 142);
  awning(ctx, 378, 140, 154, '#2e7d6e', '#fdf6e3');
  const lantern = (x, y, color) => {
    strokeLine(ctx, x, y - 16, x, y - 8, '#33203e', 2);
    ellipse(ctx, x, y, 11, 14, color);
    ellipse(ctx, x, y, 5.5, 14, 'rgba(255,255,255,0.28)');
    rect(ctx, x - 5, y - 16, 10, 4, '#33203e');
    rect(ctx, x - 5, y + 12, 10, 4, '#33203e');
  };
  lantern(408, 196, '#ff5d73');
  lantern(442, 202, '#ffb340');
  lantern(476, 196, '#2ee6a8');
  lantern(508, 204, '#7a4fd0');
  if (twin) lantern(468, 140, '#ff5da2'); // the extra lantern, up by the awning
  for (const [x, c] of [[408, '#ffd76e'], [442, '#ff9e5e'], [476, '#ffe9b0'], [508, '#ffd76e']]) {
    roundRect(ctx, x - 10, 220, 20, 18, 4, c);
  }
  label(ctx, 'LANTERNS', 455, 267, 15, '#fff3d6');
}

function drawStreet(ctx, twin) {
  rect(ctx, 0, 284, 560, 46, '#5e4460');
  speckles(ctx, 41, 90, { x: 0, y: 288, w: 560, h: 38 }, 'rgba(255,220,190,0.20)', 2.6);
  for (let x = 20; x < 560; x += 54) {
    ellipse(ctx, x, 306, 22, 7, 'rgba(255,255,255,0.07)');
    ellipse(ctx, x + 27, 322, 22, 7, 'rgba(255,255,255,0.05)');
  }
  // Flour sacks beside the bakery: three, two in the twin
  const sack = (x, y) => {
    ellipse(ctx, x, y, 17, 15, '#e8dcc2');
    poly(ctx, [[x - 7, y - 13], [x + 7, y - 13], [x + 3, y - 21], [x - 3, y - 21]], '#d8c8a6');
    label(ctx, '✿', x, y + 1, 13, '#b57734');
  };
  sack(340, 270);
  sack(372, 270);
  if (!twin) sack(356, 244);
  // Arrow sign by the lantern stall
  rect(ctx, 448, 222, 7, 62, '#6e4630');
  const dir = twin ? -1 : 1;
  poly(ctx, [[452 - 26 * dir, 204], [452 + 14 * dir, 204], [452 + 14 * dir, 196],
    [452 + 34 * dir, 211], [452 + 14 * dir, 226], [452 + 14 * dir, 218], [452 - 26 * dir, 218]], '#ffb340');
  label(ctx, '→', 452, 212, 0.1, 'rgba(0,0,0,0)');
  // Barrel + cat (the cat is gone in the twin)
  roundRect(ctx, 496, 268, 34, 36, 9, '#8a5a3a');
  rect(ctx, 496, 278, 34, 5, '#6e4630');
  rect(ctx, 496, 292, 34, 5, '#6e4630');
  if (!twin) {
    ellipse(ctx, 513, 262, 14, 9, '#33203e');
    circle(ctx, 524, 252, 7.5, '#33203e');
    poly(ctx, [[518, 247], [520, 239], [524, 245]], '#33203e');
    poly(ctx, [[526, 245], [530, 239], [531, 248]], '#33203e');
    circle(ctx, 521, 251, 1.5, '#ffd76e');
    circle(ctx, 527, 251, 1.5, '#ffd76e');
  }
  // Pigeons pecking in the street; a third joins in the twin
  const pigeon = (x, y, flip) => {
    ellipse(ctx, x, y, 11, 7.5, '#9aa7bd');
    circle(ctx, x + 10 * flip, y - 7, 5, '#6e7f9e');
    poly(ctx, [[x + 14 * flip, y - 7], [x + 20 * flip, y - 5], [x + 14 * flip, y - 4]], '#ffb340');
    poly(ctx, [[x - 10 * flip, y - 2], [x - 19 * flip, y - 8], [x - 17 * flip, y + 2]], '#7d8ca8');
    strokeLine(ctx, x - 2, y + 7, x - 2, y + 12, '#e14b5a', 2);
    strokeLine(ctx, x + 3, y + 7, x + 3, y + 12, '#e14b5a', 2);
  };
  pigeon(160, 302, 1);
  pigeon(216, 310, -1);
  if (twin) pigeon(190, 292, 1);
  // Crates of bottles at the far left
  rect(ctx, 6, 268, 40, 30, '#7a4a2e');
  for (const dx of [14, 26, 38]) {
    rect(ctx, dx, 248, 8, 22, '#2e7d6e');
    rect(ctx, dx + 2, 242, 4, 8, '#2e7d6e');
  }
}

export function drawMarket(ctx, twin) {
  skyGradient(ctx, [[0, '#2c1f4e'], [0.45, '#5e3260'], [0.75, '#a04a5e']]);
  speckles(ctx, 23, 56, { x: 0, y: 0, w: 560, h: 90 }, 'rgba(255,246,216,0.75)', 1.2);
  drawBuildings(ctx, twin);
  drawStringLights(ctx, twin);
  // Banner across the top
  ctx.strokeStyle = '#33203e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(120, 8);
  ctx.quadraticCurveTo(280, 30, 440, 8);
  ctx.stroke();
  roundRect(ctx, 168, 12, 224, 34, 8, '#e14b5a');
  roundRect(ctx, 168, 12, 224, 34, 8, 'rgba(0,0,0,0)');
  label(ctx, twin ? 'LANTERN BAZAAR' : 'LANTERN MARKET', 280, 30, 21, '#fff3d6');
  for (const x of [182, 378]) circle(ctx, x, 29, 4, '#ffd76e');
  drawStalls(ctx, twin);
  drawStreet(ctx, twin);
}
