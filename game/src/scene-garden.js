// Postcard 3 — Observatory Garden. Fourteen differences, several of them
// small: a missing star, a sleeping owl, one picket gone from the fence.
import {
  skyGradient, circle, ellipse, rect, roundRect, poly, strokeLine,
  label, speckles, sparkle, pineTree, roundTree, seeded,
} from './draw-helpers.js';

export const GARDEN_DIFFERENCES = [
  { x: 150, y: 58, r: 30, name: 'a star fell out of the constellation' },
  { x: 500, y: 48, r: 32, name: 'the moon filled in' },
  { x: 86, y: 118, r: 28, name: 'the owl fell asleep' },
  { x: 150, y: 142, r: 30, name: 'the chimney smoke stopped' },
  { x: 410, y: 148, r: 38, name: 'the telescope changed colour' },
  { x: 170, y: 198, r: 26, name: 'the cottage curtains changed colour' },
  { x: 452, y: 246, r: 28, name: 'the door wreath is gone' },
  { x: 250, y: 258, r: 36, name: 'the garden sign was repainted' },
  { x: 300, y: 232, r: 32, name: 'more fireflies came out' },
  { x: 330, y: 268, r: 28, name: 'a fence picket is missing' },
  { x: 120, y: 284, r: 30, name: 'an extra mushroom sprouted' },
  { x: 52, y: 306, r: 30, name: 'the tulips changed colour' },
  { x: 210, y: 302, r: 30, name: 'the pond lily changed colour' },
  { x: 520, y: 300, r: 28, name: 'the watering can changed colour' },
];

function drawConstellation(ctx, twin) {
  const stars = [[96, 84], [124, 58], [150, 72], [178, 44], [206, 62], [150, 58]];
  ctx.strokeStyle = 'rgba(190,220,255,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  const path = twin ? [0, 1, 3, 4] : [0, 1, 5, 3, 4];
  path.forEach((i, k) => {
    const [x, y] = stars[i];
    if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
  stars.forEach(([x, y], i) => {
    if (twin && i === 5) return; // the star that fell out (150,58)
    sparkle(ctx, x, y, i === 5 ? 11 : 8, '#fff6d8');
  });
  sparkle(ctx, 262, 38, 7, '#ffe9b0');
  sparkle(ctx, 330, 70, 6, '#fff6d8');
  sparkle(ctx, 44, 40, 6, '#ffe9b0');
}

function drawMoon(ctx, twin) {
  circle(ctx, 500, 48, 32, 'rgba(255,236,180,0.20)');
  circle(ctx, 500, 48, 25, '#ffe9b0');
  if (!twin) circle(ctx, 513, 40, 21, '#16264d'); // crescent; full in the twin
  else {
    circle(ctx, 492, 40, 4.5, '#f2d68c');
    circle(ctx, 508, 58, 3.4, '#f2d68c');
  }
}

function drawOwlTree(ctx, twin) {
  roundTree(ctx, 78, 236, 52, '#4a3428', '#1f5e4a', '#17493a');
  // Branch + owl
  strokeLine(ctx, 78, 168, 118, 152, '#4a3428', 7);
  ellipse(ctx, 86, 132, 17, 21, '#8a6a4a');
  ellipse(ctx, 86, 140, 11, 13, '#e8d8bc');
  poly(ctx, [[72, 116], [76, 104], [82, 114]], '#8a6a4a');
  poly(ctx, [[90, 114], [96, 104], [100, 116]], '#8a6a4a');
  if (twin) {
    // Asleep: closed crescent eyes
    ctx.strokeStyle = '#33241a';
    ctx.lineWidth = 2.6;
    for (const dx of [-7, 7]) {
      ctx.beginPath();
      ctx.arc(86 + dx, 126, 5, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
    label(ctx, 'z', 112, 108, 17, '#cfe0ff');
    label(ctx, 'z', 122, 94, 13, '#cfe0ff');
  } else {
    circle(ctx, 79, 126, 6.5, '#fff6e0');
    circle(ctx, 93, 126, 6.5, '#fff6e0');
    circle(ctx, 79, 126, 3.2, '#33241a');
    circle(ctx, 93, 126, 3.2, '#33241a');
  }
  poly(ctx, [[82, 133], [90, 133], [86, 138]], '#ffb340');
  strokeLine(ctx, 78, 152, 78, 158, '#ffb340', 3);
  strokeLine(ctx, 94, 152, 94, 158, '#ffb340', 3);
}

function drawCottage(ctx, twin) {
  rect(ctx, 122, 186, 104, 62, '#e8d8bc');
  poly(ctx, [[114, 186], [234, 186], [174, 146]], '#7a3a4e');
  rect(ctx, 140, 150, 14, 26, '#9a7a6a');
  if (!twin) {
    ellipse(ctx, 150, 138, 10, 7, 'rgba(230,235,250,0.8)');
    ellipse(ctx, 160, 124, 13, 8, 'rgba(230,235,250,0.6)');
    ellipse(ctx, 173, 109, 16, 9, 'rgba(230,235,250,0.42)');
  }
  // Window with curtains: rose, teal in the twin
  rect(ctx, 156, 184, 28, 30, '#ffd76e');
  const curtain = twin ? '#1f9e8f' : '#e14b7a';
  poly(ctx, [[156, 184], [168, 184], [162, 214], [156, 214]], curtain);
  poly(ctx, [[184, 184], [172, 184], [178, 214], [184, 214]], curtain);
  strokeLine(ctx, 170, 184, 170, 214, '#7a5a44', 2.5);
  rect(ctx, 152, 180, 36, 6, '#7a5a44');
  // Door + step + lantern
  roundRect(ctx, 196, 202, 24, 46, 10, '#5e7d4a');
  circle(ctx, 214, 226, 3, '#ffd76e');
  rect(ctx, 192, 248, 32, 6, '#8a7a6a');
  strokeLine(ctx, 132, 196, 132, 206, '#33241a', 2.5);
  roundRect(ctx, 125, 206, 14, 18, 3, '#ffd76e');
  circle(ctx, 132, 215, 4, '#fff6d8');
  // Ivy dots
  speckles(ctx, 55, 26, { x: 122, y: 196, w: 26, h: 48 }, '#2e7d4f', 3);
}

function drawObservatory(ctx, twin) {
  // Round tower + dome
  rect(ctx, 396, 176, 118, 78, '#d8c8e0');
  rect(ctx, 396, 176, 118, 10, '#b8a4cc');
  ctx.fillStyle = '#5e4a8a';
  ctx.beginPath();
  ctx.arc(455, 178, 62, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.arc(438, 168, 44, Math.PI, Math.PI * 1.55);
  ctx.fill();
  // Dome slit
  poly(ctx, [[446, 118], [466, 118], [472, 178], [440, 178]], '#241a3e');
  // Telescope poking out: brass, teal in the twin
  const tube = twin ? '#1f9e8f' : '#d99a2e';
  ctx.save();
  ctx.translate(430, 168);
  ctx.rotate(-0.62);
  roundRect(ctx, -6, -64, 17, 66, 7, tube);
  rect(ctx, -9, -70, 23, 12, twin ? '#177a6e' : '#b57734');
  rect(ctx, -6, -34, 17, 7, 'rgba(255,255,255,0.35)');
  ctx.restore();
  strokeLine(ctx, 430, 172, 412, 196, '#4a3a5e', 5);
  strokeLine(ctx, 430, 172, 448, 196, '#4a3a5e', 5);
  // Windows + door with wreath (gone in the twin)
  for (const x of [412, 488]) {
    circle(ctx, x, 206, 11, '#ffd76e');
    strokeLine(ctx, x - 11, 206, x + 11, 206, '#7a5a44', 2.5);
    strokeLine(ctx, x, 195, x, 217, '#7a5a44', 2.5);
  }
  roundRect(ctx, 438, 214, 30, 40, 13, '#4a3a6e');
  if (!twin) {
    ctx.strokeStyle = '#2e7d4f';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(453, 232, 11, 0, Math.PI * 2); ctx.stroke();
    for (const [dx, dy] of [[-11, -4], [11, -4], [0, -12], [-8, 9], [8, 9]]) {
      circle(ctx, 453 + dx, 232 + dy, 3.4, '#ff7eb0');
    }
    circle(ctx, 453, 245, 4, '#e14b5a');
  } else {
    circle(ctx, 462, 236, 3, '#ffd76e');
  }
  // Stone path
  for (const [x, y, w] of [[452, 262, 34], [446, 280, 40], [440, 300, 46], [434, 320, 52]]) {
    ellipse(ctx, x, y, w / 2, 7, '#8a84a0');
  }
}

function drawFenceAndSign(ctx, twin) {
  // Picket fence across the middle garden; one picket missing in the twin
  const picket = (x) => {
    poly(ctx, [[x, 258], [x + 11, 258], [x + 11, 288], [x, 288]], '#e8dcc2');
    poly(ctx, [[x, 258], [x + 5.5, 248], [x + 11, 258]], '#e8dcc2');
  };
  for (let x = 238; x <= 392; x += 22) {
    if (twin && x === 326) continue; // the missing picket near (330,268)
    picket(x);
  }
  rect(ctx, 234, 264, 176, 6, '#d8c8a6');
  rect(ctx, 234, 278, 176, 6, '#d8c8a6');
  // Garden sign
  rect(ctx, 246, 262, 8, 34, '#6e4630');
  roundRect(ctx, 196, 240, 108, 30, 6, '#2e5e4a');
  label(ctx, twin ? 'MOON GARDEN' : 'STAR GARDEN', 250, 256, 15.5, '#fff3d6');
  sparkle(ctx, 206, 248, 5, '#ffd76e');
  sparkle(ctx, 294, 248, 5, '#ffd76e');
}

function drawForeground(ctx, twin) {
  // Lawn
  const g = ctx.createLinearGradient(0, 238, 0, 330);
  g.addColorStop(0, '#245e46');
  g.addColorStop(1, '#173d2e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 238, 560, 92);
  speckles(ctx, 63, 120, { x: 0, y: 244, w: 560, h: 82 }, 'rgba(140,230,180,0.28)', 1.6);
  // Pond with lily: pink bloom, white in the twin
  ellipse(ctx, 196, 304, 86, 24, '#2a5e8a');
  ellipse(ctx, 196, 301, 78, 20, '#35719e');
  speckles(ctx, 71, 30, { x: 140, y: 290, w: 110, h: 22 }, 'rgba(255,233,176,0.6)', 1.4);
  ellipse(ctx, 168, 306, 17, 7, '#2e8a5e');
  ellipse(ctx, 232, 312, 14, 6, '#2e8a5e');
  ellipse(ctx, 210, 308, 15, 6.5, '#35a06a');
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ellipse(ctx, 210 + Math.cos(a) * 7, 300 + Math.sin(a) * 4, 6, 4, twin ? '#fdf6e3' : '#ff7eb0');
  }
  circle(ctx, 210, 300, 4, '#ffd76e');
  // Tulip bed bottom-left: red, purple in the twin
  const tulip = (x, y, color) => {
    strokeLine(ctx, x, y, x, y - 16, '#2e8a5e', 3);
    poly(ctx, [[x - 7, y - 16], [x - 7, y - 28], [x - 2, y - 21], [x, y - 30],
      [x + 2, y - 21], [x + 7, y - 28], [x + 7, y - 16]], color);
  };
  const bed = twin ? '#9a5fd0' : '#e83a4a';
  tulip(26, 324, bed); tulip(46, 318, bed); tulip(66, 324, bed);
  tulip(36, 310, twin ? '#b57fe0' : '#ff6a5e'); tulip(58, 308, twin ? '#b57fe0' : '#ff6a5e');
  tulip(84, 320, '#ffb340'); tulip(98, 326, '#ffb340');
  // Mushrooms by the tree: two, three in the twin
  const mushroom = (x, y, s) => {
    rect(ctx, x - 4 * s, y - 12 * s, 8 * s, 12 * s, '#f2e4c8');
    ctx.fillStyle = '#e14b5a';
    ctx.beginPath(); ctx.arc(x, y - 12 * s, 13 * s, Math.PI, 0); ctx.fill();
    circle(ctx, x - 5 * s, y - 18 * s, 2.6 * s, '#fff3d6');
    circle(ctx, x + 4 * s, y - 21 * s, 2 * s, '#fff3d6');
  };
  mushroom(104, 296, 1);
  mushroom(134, 300, 0.75);
  if (twin) mushroom(120, 282, 0.9);
  // Fireflies: a few always, a swarm in the twin
  const rnd = seeded(88);
  const count = twin ? 26 : 8;
  for (let i = 0; i < count; i++) {
    const x = 252 + rnd() * 110;
    const y = 206 + rnd() * 58;
    circle(ctx, x, y, 5.5, 'rgba(255,233,140,0.28)');
    circle(ctx, x, y, 2.2, '#ffe98c');
  }
  // Watering can by the path: red, blue in the twin
  const can = twin ? '#3d8bff' : '#e14b5a';
  roundRect(ctx, 502, 288, 36, 26, 6, can);
  poly(ctx, [[502, 296], [484, 282], [490, 276], [504, 288]], can);
  ellipse(ctx, 487, 278, 7, 5, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(520, 288, 13, Math.PI, 0); ctx.stroke();
  circle(ctx, 520, 300, 5, 'rgba(255,255,255,0.4)');
  // Stepping stones to the cottage
  for (const [x, y] of [[208, 264], [196, 280], [186, 296]]) ellipse(ctx, x, y, 15, 6, '#8a84a0');
}

export function drawGarden(ctx, twin) {
  skyGradient(ctx, [[0, '#0e1c3e'], [0.5, '#1d3462'], [0.78, '#2e4a72']]);
  speckles(ctx, 17, 130, { x: 0, y: 0, w: 560, h: 170 }, 'rgba(255,246,216,0.85)', 1.3);
  drawConstellation(ctx, twin);
  drawMoon(ctx, twin);
  // Hills + pines
  poly(ctx, [[0, 244], [120, 206], [260, 232], [400, 204], [560, 230], [560, 260], [0, 260]], '#1c4636');
  pineTree(ctx, 250, 246, 84, '#3a2a20', '#17493a');
  pineTree(ctx, 292, 250, 66, '#3a2a20', '#1f5e4a');
  pineTree(ctx, 532, 252, 76, '#3a2a20', '#17493a');
  drawForeground(ctx, twin);
  drawOwlTree(ctx, twin);
  drawCottage(ctx, twin);
  drawObservatory(ctx, twin);
  drawFenceAndSign(ctx, twin);
}
