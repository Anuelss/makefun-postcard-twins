// Postcard 1 — Harbor Dusk. drawHarbor(ctx, variant) paints the scene;
// variant 1 is the twin, with exactly the ten listed differences changed.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, strokeLine,
  label, cloud, bird, speckles, pineTree,
} from './draw-helpers.js';

export const HARBOR_DIFFERENCES = [
  { x: 472, y: 50, r: 32, name: 'the moon lost a bite' },
  { x: 205, y: 46, r: 36, name: 'a cloud drifted away' },
  { x: 338, y: 76, r: 30, name: 'one more gull joined' },
  { x: 86, y: 92, r: 26, name: 'the lighthouse lamp changed colour' },
  { x: 114, y: 50, r: 24, name: 'the lighthouse flag changed colour' },
  { x: 282, y: 196, r: 34, name: 'the sail lost its stripe' },
  { x: 452, y: 178, r: 24, name: 'a cottage window went dark' },
  { x: 372, y: 262, r: 34, name: 'the dock sign says something else' },
  { x: 150, y: 288, r: 34, name: 'a crate vanished from the stack' },
  { x: 508, y: 292, r: 26, name: 'the buoy changed colour' },
];

function drawMoon(ctx, twin) {
  circle(ctx, 472, 50, 30, 'rgba(255, 236, 180, 0.25)');
  circle(ctx, 472, 50, 24, '#ffe9b0');
  circle(ctx, 464, 43, 4.5, '#f2d68c');
  circle(ctx, 480, 58, 3.4, '#f2d68c');
  circle(ctx, 477, 40, 2.6, '#f2d68c');
  if (twin) circle(ctx, 488, 42, 20, '#5b3a7d'); // the bite
}

function drawLighthouse(ctx, twin) {
  // Rocky point
  poly(ctx, [[18, 252], [58, 218], [118, 218], [150, 252], [150, 268], [18, 268]], '#4a3a5e');
  poly(ctx, [[40, 240], [78, 224], [104, 240], [70, 252]], '#5d4a75');
  // Tower with stripes
  poly(ctx, [[66, 222], [72, 118], [100, 118], [106, 222]], '#f6ead2');
  poly(ctx, [[69, 192], [103, 192], [105, 222], [67, 222]], '#e14b5a');
  poly(ctx, [[71, 146], [101, 146], [102, 168], [70, 168]], '#e14b5a');
  rect(ctx, 80, 196, 12, 20, '#3a2a4d');
  circle(ctx, 86, 178, 6, '#ffd76e');
  // Gallery + lamp room
  rect(ctx, 64, 110, 44, 8, '#3a2a4d');
  roundRect(ctx, 72, 80, 28, 30, 3, twin ? '#37e0c8' : '#ffd76e');
  circle(ctx, 86, 95, 8, '#fff6d8');
  strokeLine(ctx, 72, 80, 72, 110, '#3a2a4d', 3);
  strokeLine(ctx, 100, 80, 100, 110, '#3a2a4d', 3);
  // Light beams
  ctx.fillStyle = twin ? 'rgba(55, 224, 200, 0.16)' : 'rgba(255, 215, 110, 0.20)';
  poly(ctx, [[100, 88], [238, 58], [238, 104], [100, 102]], ctx.fillStyle);
  poly(ctx, [[72, 88], [4, 66], [4, 108], [72, 102]], ctx.fillStyle);
  // Roof + flag
  poly(ctx, [[66, 80], [106, 80], [86, 58]], '#3a2a4d');
  strokeLine(ctx, 86, 58, 86, 36, '#2c1f3e', 3);
  poly(ctx, [[86, 36], [116, 43], [86, 52]], twin ? '#3d8bff' : '#e14b5a');
}

function drawCottages(ctx, twin) {
  // Shore
  poly(ctx, [[392, 228], [560, 214], [560, 252], [392, 252]], '#54406e');
  const house = (x, y, w, h, wall, roof) => {
    rect(ctx, x, y, w, h, wall);
    poly(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - 26]], roof);
  };
  house(402, 182, 52, 44, '#f2d8a7', '#8a4b6e');
  house(462, 170, 62, 56, '#e8b4a0', '#6e3a5e');
  house(516, 190, 40, 36, '#cfe0ea', '#4a5e8a');
  // Windows
  const win = (x, y, lit) => {
    rect(ctx, x, y, 13, 16, lit ? '#ffd76e' : '#3a3350');
    strokeLine(ctx, x + 6.5, y, x + 6.5, y + 16, '#5e4a3a', 2);
    strokeLine(ctx, x, y + 8, x + 13, y + 8, '#5e4a3a', 2);
  };
  win(412, 194, true);
  win(432, 194, false);
  win(446, 170, true); // the window that goes dark in the twin (452,178)
  if (twin) rect(ctx, 446, 170, 13, 16, '#3a3350');
  win(492, 186, true);
  win(528, 200, true);
  rect(ctx, 478, 200, 14, 26, '#5e3a2e');
  // Chimney smoke
  rect(ctx, 500, 138, 10, 20, '#7a5a6e');
  ellipse(ctx, 508, 128, 9, 6, 'rgba(240,230,245,0.75)');
  ellipse(ctx, 516, 116, 12, 7, 'rgba(240,230,245,0.55)');
  ellipse(ctx, 527, 103, 15, 8, 'rgba(240,230,245,0.38)');
  pineTree(ctx, 392, 232, 62, '#4a3428', '#2e5e52');
  pineTree(ctx, 548, 226, 52, '#4a3428', '#35705e');
}

function drawBoat(ctx, twin) {
  // Hull
  poly(ctx, [[228, 252], [338, 252], [322, 276], [246, 276]], '#a03d4e');
  rect(ctx, 228, 246, 110, 8, '#7c2d3c');
  circle(ctx, 262, 262, 6, '#f6ead2');
  circle(ctx, 290, 262, 6, '#f6ead2');
  circle(ctx, 318, 262, 6, '#f6ead2');
  // Mast + sails
  strokeLine(ctx, 282, 248, 282, 150, '#5e4030', 5);
  poly(ctx, [[288, 156], [288, 240], [334, 240]], '#f6ead2'); // jib
  poly(ctx, [[276, 156], [276, 240], [234, 240]], '#fdf6e3'); // mainsail
  if (!twin) {
    // The stripe that vanishes in the twin, clipped to the mainsail.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(276, 156); ctx.lineTo(276, 240); ctx.lineTo(234, 240); ctx.closePath();
    ctx.clip();
    rect(ctx, 230, 188, 50, 17, '#e14b5a');
    ctx.restore();
  }
  poly(ctx, [[282, 150], [304, 156], [282, 163]], '#ffb340');
  // Lantern on the stern + fisher silhouette
  strokeLine(ctx, 336, 246, 336, 224, '#5e4030', 3);
  circle(ctx, 336, 220, 6, '#ffd76e');
  circle(ctx, 252, 226, 7, '#2c1f3e');
  poly(ctx, [[244, 248], [260, 248], [256, 232], [248, 232]], '#2c1f3e');
  strokeLine(ctx, 258, 236, 292, 214, '#2c1f3e', 3); // fishing rod
  strokeLine(ctx, 292, 214, 292, 244, 'rgba(255,255,255,0.65)', 1.4);
}

function drawDock(ctx, twin) {
  // Planks
  rect(ctx, 0, 300, 560, 30, '#6e4a33');
  for (let x = 0; x < 560; x += 46) strokeLine(ctx, x, 300, x - 8, 330, '#573a28', 3);
  rect(ctx, 0, 296, 560, 6, '#845c40');
  for (const x of [70, 210, 420]) rect(ctx, x, 288, 10, 16, '#573a28');
  // Crate stack: three crates, two in the twin
  const crate = (x, y) => {
    rect(ctx, x, y, 34, 30, '#b07a45');
    rect(ctx, x, y, 34, 5, '#96653a');
    strokeLine(ctx, x, y, x + 34, y + 30, '#96653a', 3);
    strokeLine(ctx, x + 34, y, x, y + 30, '#96653a', 3);
  };
  crate(116, 266);
  crate(154, 266);
  if (!twin) crate(135, 236);
  // Barrels + coiled rope
  roundRect(ctx, 196, 268, 26, 30, 7, '#8a5a3a');
  rect(ctx, 196, 276, 26, 4, '#6e4630');
  rect(ctx, 196, 288, 26, 4, '#6e4630');
  ellipse(ctx, 248, 292, 20, 7, '#d8b988');
  ellipse(ctx, 248, 290, 13, 4.5, '#c4a26e');
  // Sign post
  rect(ctx, 366, 252, 7, 46, '#573a28');
  roundRect(ctx, 330, 240, 84, 30, 5, twin ? '#2e7d6e' : '#a03d4e');
  label(ctx, twin ? 'CAFÉ' : 'FISH', 372, 256, 19, '#fff3d6');
  // Cat sitting on the dock (same in both twins)
  ellipse(ctx, 462, 290, 15, 10, '#2c1f3e');
  circle(ctx, 474, 279, 8, '#2c1f3e');
  poly(ctx, [[468, 274], [470, 265], [474, 272]], '#2c1f3e');
  poly(ctx, [[476, 272], [480, 265], [482, 274]], '#2c1f3e');
  ctx.strokeStyle = '#2c1f3e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(448, 292);
  ctx.quadraticCurveTo(436, 282, 442, 268);
  ctx.stroke();
  circle(ctx, 471, 278, 1.6, '#ffd76e');
  circle(ctx, 477, 278, 1.6, '#ffd76e');
}

function drawSea(ctx, twin) {
  const g = ctx.createLinearGradient(0, 216, 0, 330);
  g.addColorStop(0, '#3d6e9e');
  g.addColorStop(1, '#274b73');
  ctx.fillStyle = g;
  ctx.fillRect(0, 216, 560, 114);
  // Moon glitter path
  speckles(ctx, 77, 60, { x: 428, y: 222, w: 84, h: 66 }, 'rgba(255,233,176,0.55)', 1.5);
  speckles(ctx, 31, 46, { x: 8, y: 224, w: 540, h: 62 }, 'rgba(190,220,245,0.4)', 1.4);
  // Wavelets
  ctx.strokeStyle = 'rgba(210,235,255,0.5)';
  ctx.lineWidth = 2;
  for (const [x, y, w] of [[60, 282, 34], [180, 292, 40], [352, 284, 36], [452, 268, 30], [120, 262, 28]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 6, x + w, y);
    ctx.stroke();
  }
  // Buoy: red, green in the twin
  poly(ctx, [[496, 306], [520, 306], [514, 282], [502, 282]], twin ? '#2eaa6e' : '#e14b5a');
  rect(ctx, 499, 292, 18, 6, '#f6ead2');
  circle(ctx, 508, 278, 5, '#ffd76e');
  ellipse(ctx, 508, 310, 20, 4, 'rgba(255,255,255,0.35)');
  // Small rowboat far off
  poly(ctx, [[150, 238], [186, 238], [178, 248], [158, 248]], '#5e4a75');
  strokeLine(ctx, 168, 238, 168, 220, '#5e4030', 3);
  poly(ctx, [[170, 222], [170, 236], [182, 236]], '#e8dcc2');
}

export function drawHarbor(ctx, twin) {
  skyGradient(ctx, [[0, '#3b2760'], [0.42, '#7a4478'], [0.68, '#d97a5e'], [0.8, '#f2a65e']]);
  speckles(ctx, 12, 70, { x: 0, y: 0, w: 560, h: 120 }, 'rgba(255,246,216,0.8)', 1.3);
  drawMoon(ctx, twin);
  cloud(ctx, 96, 34, 0.8, 'rgba(90,58,110,0.85)');
  if (!twin) cloud(ctx, 205, 46, 1, 'rgba(122,74,120,0.9)');
  cloud(ctx, 388, 30, 0.7, 'rgba(90,58,110,0.8)');
  cloud(ctx, 300, 96, 0.62, 'rgba(217,122,94,0.55)');
  bird(ctx, 300, 66, 1, '#2c1f3e');
  bird(ctx, 326, 56, 0.8, '#2c1f3e');
  if (twin) bird(ctx, 350, 84, 0.9, '#2c1f3e');
  // Distant hills
  poly(ctx, [[0, 216], [90, 176], [190, 204], [300, 168], [420, 202], [560, 180], [560, 216]], '#54406e');
  poly(ctx, [[0, 216], [140, 192], [280, 212], [430, 190], [560, 206], [560, 216]], '#46345e');
  drawSea(ctx, twin);
  drawCottages(ctx, twin);
  drawLighthouse(ctx, twin);
  drawBoat(ctx, twin);
  drawDock(ctx, twin);
}
