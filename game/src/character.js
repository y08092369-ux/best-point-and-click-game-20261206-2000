// Characters: Wren the lantern-lighter, Bram the keeper, and Marmalade the
// cat. Each reads by silhouette — Wren's red cloak and tall hat, Bram's wide
// brim and beard, the cat's curled tail.
const GROUND_Y = 620;

function shadow(ctx, x, y, w) {
  ctx.fillStyle = 'rgba(10,6,20,0.35)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, w, 7, 0, 0, Math.PI * 2); ctx.fill();
}

// Wren walks with a little bob and a swinging cloak. `facing` is 1 or -1,
// `walking` drives the leg swing, `lit` warms her rim light.
export function drawWren(ctx, state, time) {
  const x = state.wrenX;
  const y = state.scene === 'shed' ? 640 : GROUND_Y + 20;
  const walking = state.walkTarget !== null;
  const bob = walking ? Math.abs(Math.sin(time / 90)) * 4 : Math.sin(time / 700) * 1.5;
  const legSwing = walking ? Math.sin(time / 90) * 10 : 0;
  const dir = state.facing || 1;
  shadow(ctx, x, y, 34);
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir, 1);
  // Cloak: a red bell shape.
  ctx.fillStyle = '#b03a3a';
  ctx.beginPath();
  ctx.moveTo(0, -96);
  ctx.quadraticCurveTo(26, -70, 24, -34);
  ctx.quadraticCurveTo(26, -8, 14, 0);
  ctx.lineTo(-14, 0);
  ctx.quadraticCurveTo(-26, -8, -24, -34);
  ctx.quadraticCurveTo(-26, -70, 0, -96);
  ctx.closePath(); ctx.fill();
  // Cloak trim and clasp.
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-22, -20); ctx.quadraticCurveTo(0, -12, 22, -20); ctx.stroke();
  ctx.fillStyle = '#ffd24d';
  ctx.beginPath(); ctx.arc(0, -88, 4, 0, Math.PI * 2); ctx.fill();
  // Boots stepping.
  ctx.fillStyle = '#3a2418';
  rr(ctx, -12 + legSwing * 0.4, -8, 11, 9, 3); ctx.fill();
  rr(ctx, 2 - legSwing * 0.4, -8, 11, 9, 3); ctx.fill();
  // Head and hair.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(0, -108, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath(); ctx.arc(-2, -112, 13, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
  ctx.fillRect(-14, -112, 6, 18);
  // The tall pointed hat, bent at the tip.
  ctx.fillStyle = '#7a3a8a';
  ctx.beginPath();
  ctx.moveTo(-16, -116); ctx.lineTo(16, -116); ctx.lineTo(8, -152); ctx.lineTo(22, -158);
  ctx.lineTo(2, -136); ctx.lineTo(-4, -158); ctx.lineTo(-10, -140);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd24d';
  ctx.fillRect(-16, -120, 32, 5);
  // Her lighting pole, carried over one shoulder.
  ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, -70); ctx.lineTo(34, -96); ctx.stroke();
  ctx.fillStyle = state.lanternLit ? '#ffd76a' : '#cfc0a0';
  ctx.beginPath(); ctx.arc(36, -97, 5, 0, Math.PI * 2); ctx.fill();
  // Warm rim light when the lantern burns.
  if (state.lanternLit) {
    ctx.strokeStyle = 'rgba(255,200,90,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, -70, 30, -1.2, 1.2); ctx.stroke();
  }
  ctx.restore();
}

// Bram: broad, bearded, apron over his shoulders, leaning on his stick.
export function drawBram(ctx, state, time) {
  const x = 215;
  const y = GROUND_Y + 20;
  const sway = Math.sin(time / 800) * 1.5;
  shadow(ctx, x, y, 40);
  ctx.save();
  ctx.translate(x + sway, y);
  // Long coat.
  ctx.fillStyle = '#4a3a5a';
  ctx.beginPath();
  ctx.moveTo(0, -118);
  ctx.quadraticCurveTo(30, -90, 28, -40);
  ctx.lineTo(26, 0); ctx.lineTo(-26, 0); ctx.lineTo(-28, -40);
  ctx.quadraticCurveTo(-30, -90, 0, -118);
  ctx.closePath(); ctx.fill();
  // Apron.
  ctx.fillStyle = '#8a6a4a';
  ctx.beginPath();
  ctx.moveTo(-16, -96); ctx.lineTo(16, -96); ctx.lineTo(18, -10); ctx.lineTo(-18, -10);
  ctx.closePath(); ctx.fill();
  // Walking stick.
  ctx.strokeStyle = '#6a4a26'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(34, -110); ctx.lineTo(38, 0); ctx.stroke();
  // Head, beard and wide-brimmed hat.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath(); ctx.arc(0, -132, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(-13, -128); ctx.quadraticCurveTo(0, -96, 13, -128);
  ctx.quadraticCurveTo(8, -118, 0, -120); ctx.quadraticCurveTo(-8, -118, -13, -128);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.ellipse(0, -142, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-15, -144); ctx.lineTo(15, -144); ctx.lineTo(10, -164); ctx.lineTo(-10, -164); ctx.closePath(); ctx.fill();
  // Eyes that follow Wren.
  ctx.fillStyle = '#1c1426';
  ctx.beginPath(); ctx.arc(-5, -134, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(5, -134, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// Marmalade: a marmalade cat, curled by the lantern post, tail wrapped neat.
export function drawCat(ctx, state, time) {
  const x = 800;
  const y = GROUND_Y + 26;
  const purr = state.catPetted ? Math.sin(time / 120) * 1.5 : 0;
  shadow(ctx, x, y, 30);
  ctx.save();
  ctx.translate(x, y + purr);
  // Curled body.
  ctx.fillStyle = '#d88a3a';
  ctx.beginPath(); ctx.ellipse(0, -16, 26, 18, 0, 0, Math.PI * 2); ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#a8641e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-18, -26); ctx.lineTo(-14, -10); ctx.moveTo(-6, -32); ctx.lineTo(-2, -12); ctx.moveTo(8, -32); ctx.lineTo(10, -12); ctx.stroke();
  // Head.
  ctx.fillStyle = '#e89a4a';
  ctx.beginPath(); ctx.arc(20, -30, 12, 0, Math.PI * 2); ctx.fill();
  // Ears.
  ctx.beginPath(); ctx.moveTo(10, -38); ctx.lineTo(13, -50); ctx.lineTo(19, -39); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(24, -40); ctx.lineTo(29, -51); ctx.lineTo(32, -39); ctx.closePath(); ctx.fill();
  // Face: closed happy eyes, pink nose.
  ctx.strokeStyle = '#4a2a10'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(16, -31, 3, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(25, -31, 3, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.fillStyle = '#d86a7a';
  ctx.beginPath(); ctx.moveTo(18, -25); ctx.lineTo(23, -25); ctx.lineTo(20.5, -22); ctx.closePath(); ctx.fill();
  // Tail curled around the paws.
  ctx.strokeStyle = '#d88a3a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-24, -6); ctx.quadraticCurveTo(-38, 4, -18, 4); ctx.stroke();
  ctx.restore();
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
