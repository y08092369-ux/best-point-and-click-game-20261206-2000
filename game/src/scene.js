// Scene painting: every pixel of Emberwick is drawn here on the canvas —
// a dusk sky, cottages with lit windows, the great lantern post, and the
// shed interior. No image files: the art is code.
import { drawBram, drawCat, drawWren } from './character.js';

const W = 1280;
const H = 800;
const GROUND_Y = 620;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function sky(ctx, lit) {
  const g = ctx.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, '#241a4e');
  g.addColorStop(0.45, '#5b2d5e');
  g.addColorStop(0.75, '#b35a4a');
  g.addColorStop(1, '#e08a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 660);
  // Stars, fading near the horizon.
  ctx.fillStyle = '#fff8d6';
  const stars = [[90, 60], [210, 110], [330, 45], [470, 90], [620, 40], [760, 80], [900, 50], [1040, 100], [1160, 55], [150, 180], [420, 160], [700, 150], [980, 170], [1200, 190], [260, 220], [860, 210]];
  for (const [x, y] of stars) {
    ctx.globalAlpha = 0.5 + ((x * 7 + y * 13) % 50) / 100;
    ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // A low, fat harvest moon.
  const mg = ctx.createRadialGradient(1080, 130, 10, 1080, 130, 90);
  mg.addColorStop(0, 'rgba(255,244,200,0.95)');
  mg.addColorStop(0.35, 'rgba(255,226,150,0.55)');
  mg.addColorStop(1, 'rgba(255,226,150,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(980, 30, 200, 200);
  ctx.fillStyle = '#ffedbb';
  ctx.beginPath(); ctx.arc(1080, 130, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(214,178,110,0.7)';
  ctx.beginPath(); ctx.arc(1070, 122, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1092, 140, 5, 0, Math.PI * 2); ctx.fill();
  // Distant rooftops.
  ctx.fillStyle = '#2c1d45';
  ctx.beginPath();
  ctx.moveTo(0, 340); ctx.lineTo(120, 260); ctx.lineTo(240, 340); ctx.lineTo(360, 270);
  ctx.lineTo(480, 340); ctx.lineTo(620, 285); ctx.lineTo(760, 340); ctx.lineTo(900, 275);
  ctx.lineTo(1040, 340); ctx.lineTo(1180, 290); ctx.lineTo(1280, 340); ctx.lineTo(1280, 380);
  ctx.lineTo(0, 380); ctx.closePath(); ctx.fill();
}

function cottages(ctx, lit) {
  // Two cottages on the left, warm windows glowing against the dusk.
  const houses = [
    { x: 60, y: 380, w: 190, h: 170, roof: '#4a2c4e', wall: '#c98d5f' },
    { x: 270, y: 400, w: 170, h: 150, roof: '#3e2a4a', wall: '#b57a52' },
  ];
  for (const hs of houses) {
    ctx.fillStyle = hs.wall;
    ctx.fillRect(hs.x, hs.y, hs.w, hs.h);
    ctx.fillStyle = hs.roof;
    ctx.beginPath();
    ctx.moveTo(hs.x - 14, hs.y); ctx.lineTo(hs.x + hs.w / 2, hs.y - 62); ctx.lineTo(hs.x + hs.w + 14, hs.y);
    ctx.closePath(); ctx.fill();
    // Timber framing.
    ctx.strokeStyle = 'rgba(60,30,20,0.55)'; ctx.lineWidth = 5;
    ctx.strokeRect(hs.x + 8, hs.y + 8, hs.w - 16, hs.h - 8);
    ctx.beginPath(); ctx.moveTo(hs.x + hs.w / 2, hs.y); ctx.lineTo(hs.x + hs.w / 2, hs.y + hs.h); ctx.stroke();
    // Lit windows.
    for (const wx of [hs.x + 26, hs.x + hs.w - 62]) {
      ctx.fillStyle = lit ? '#ffd76a' : '#ffca55';
      ctx.fillRect(wx, hs.y + 42, 36, 44);
      ctx.strokeStyle = '#3a2418'; ctx.lineWidth = 3;
      ctx.strokeRect(wx, hs.y + 42, 36, 44);
      ctx.beginPath();
      ctx.moveTo(wx + 18, hs.y + 42); ctx.lineTo(wx + 18, hs.y + 86);
      ctx.moveTo(wx, hs.y + 64); ctx.lineTo(wx + 36, hs.y + 64);
      ctx.stroke();
    }
    // Door.
    ctx.fillStyle = '#4a2c22';
    rr(ctx, hs.x + hs.w / 2 - 20, hs.y + hs.h - 62, 40, 62, 6); ctx.fill();
  }
  // Chimney smoke curling up.
  ctx.strokeStyle = 'rgba(230,220,240,0.35)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(300, 330); ctx.quadraticCurveTo(320, 300, 305, 275);
  ctx.quadraticCurveTo(295, 255, 310, 235); ctx.stroke();
}

function cobbles(ctx) {
  const g = ctx.createLinearGradient(0, GROUND_Y, 0, H);
  g.addColorStop(0, '#6b543a');
  g.addColorStop(1, '#3a2c22');
  ctx.fillStyle = g;
  ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
  // Cobble rows, shrinking toward the horizon.
  ctx.strokeStyle = 'rgba(20,12,8,0.4)'; ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const y = GROUND_Y + 14 + row * 34;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    for (let x = (row % 2) * 40; x < W; x += 84) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 8, y + 30); ctx.stroke();
    }
  }
  // A worn path to the lantern.
  ctx.fillStyle = 'rgba(214,178,120,0.25)';
  ctx.beginPath();
  ctx.moveTo(560, H); ctx.lineTo(620, GROUND_Y); ctx.lineTo(700, GROUND_Y); ctx.lineTo(780, H);
  ctx.closePath(); ctx.fill();
}

function lanternPost(ctx, state, time) {
  const x = 645;
  const lit = state.lanternLit;
  // Iron post.
  ctx.fillStyle = '#241a2e';
  ctx.fillRect(x - 9, 300, 18, 320);
  ctx.fillStyle = '#33254a';
  ctx.fillRect(x - 26, 296, 52, 12);
  ctx.fillRect(x - 20, 606, 40, 14);
  // Curled bracket.
  ctx.strokeStyle = '#241a2e'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, 310); ctx.quadraticCurveTo(x + 60, 300, x + 66, 250); ctx.stroke();
  // The glass lantern head, hanging from the bracket.
  const lx = x + 66;
  const ly = 250;
  ctx.fillStyle = '#1c1426';
  ctx.beginPath(); ctx.moveTo(lx - 42, ly - 18); ctx.lineTo(lx + 42, ly - 18); ctx.lineTo(lx + 30, ly - 44); ctx.lineTo(lx - 30, ly - 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a0' : '#8a7a8a';
  ctx.beginPath();
  ctx.moveTo(lx - 40, ly - 16); ctx.lineTo(lx + 40, ly - 16);
  ctx.lineTo(lx + 30, ly + 78); ctx.lineTo(lx - 30, ly + 78);
  ctx.closePath(); ctx.fill();
  if (lit) {
    // A living flame, flickering.
    const fl = Math.sin(time / 130) * 4;
    const fg = ctx.createRadialGradient(lx, ly + 40, 4, lx, ly + 40, 46);
    fg.addColorStop(0, 'rgba(255,240,170,0.98)');
    fg.addColorStop(0.5, 'rgba(255,180,60,0.85)');
    fg.addColorStop(1, 'rgba(255,120,20,0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.ellipse(lx, ly + 42 + fl, 26, 34 + fl, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c0';
    ctx.beginPath(); ctx.ellipse(lx, ly + 48, 10, 16, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    // The dead wick stub, visible through cold glass.
    ctx.fillStyle = '#3a2e2e';
    ctx.fillRect(lx - 4, ly + 52, 8, 26);
  }
  // Glass frame bars.
  ctx.strokeStyle = '#1c1426'; ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(lx - 40, ly - 16); ctx.lineTo(lx - 30, ly + 78);
  ctx.moveTo(lx + 40, ly - 16); ctx.lineTo(lx + 30, ly + 78);
  ctx.moveTo(lx, ly - 16); ctx.lineTo(lx, ly + 78);
  ctx.stroke();
  ctx.fillStyle = '#1c1426';
  ctx.beginPath(); ctx.moveTo(lx - 34, ly + 78); ctx.lineTo(lx + 34, ly + 78); ctx.lineTo(lx + 22, ly + 92); ctx.lineTo(lx - 22, ly + 92); ctx.closePath(); ctx.fill();
  // A plaque on the post: the lantern's name.
  ctx.fillStyle = '#3a2b1e';
  rr(ctx, x - 44, 470, 88, 34, 6); ctx.fill();
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 2; rr(ctx, x - 44, 470, 88, 34, 6); ctx.stroke();
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('EMBERWICK', x, 492);
  // Pool of light on the cobbles when lit.
  if (lit) {
    const pg = ctx.createRadialGradient(lx, 640, 10, lx, 640, 260);
    pg.addColorStop(0, 'rgba(255,200,90,0.5)');
    pg.addColorStop(1, 'rgba(255,200,90,0)');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.ellipse(lx, 650, 260, 70, 0, 0, Math.PI * 2); ctx.fill();
  }
}

function workbench(ctx, state) {
  const x = 920;
  ctx.fillStyle = '#5a3a24';
  ctx.fillRect(x, 500, 190, 16);
  ctx.fillStyle = '#4a2e1c';
  ctx.fillRect(x + 12, 516, 14, 100);
  ctx.fillRect(x + 164, 516, 14, 100);
  // Tools on the bench.
  ctx.strokeStyle = '#2e2118'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 20, 500); ctx.lineTo(x + 70, 478); ctx.stroke();
  ctx.fillStyle = '#8a8f96';
  ctx.beginPath(); ctx.arc(x + 72, 476, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7a4a2a';
  ctx.beginPath(); ctx.arc(x + 150, 492, 12, 0, Math.PI * 2); ctx.fill();
  // The dry wick, if Wren hasn't taken it yet.
  if (!state.hasWick) {
    ctx.strokeStyle = '#f5e9c8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x + 105, 484, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x + 105, 484, 5, 0, Math.PI * 2); ctx.stroke();
  }
  // A cold mug.
  ctx.fillStyle = '#7a5a8a';
  rr(ctx, x + 40, 470, 22, 26, 4); ctx.fill();
}

function shedExterior(ctx, state) {
  const x = 1120;
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(x, 330, 160, 290);
  ctx.fillStyle = '#3a2618';
  ctx.beginPath(); ctx.moveTo(x - 12, 330); ctx.lineTo(x + 80, 268); ctx.lineTo(x + 172, 330); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,10,6,0.6)'; ctx.lineWidth = 3;
  for (let i = 1; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(x + i * 32, 330); ctx.lineTo(x + i * 32, 620); ctx.stroke();
  }
  // Door, with a padlock while shut.
  ctx.fillStyle = state.shedOpen ? '#241408' : '#5a3a22';
  ctx.fillRect(x + 52, 420, 56, 200);
  ctx.strokeStyle = '#2e1c10'; ctx.lineWidth = 4;
  ctx.strokeRect(x + 52, 420, 56, 200);
  if (!state.shedOpen) {
    ctx.fillStyle = '#c9a24d';
    ctx.beginPath(); ctx.arc(x + 80, 520, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x + 73, 520, 14, 16);
  }
  // A small round window.
  ctx.fillStyle = '#ffca55';
  ctx.beginPath(); ctx.arc(x + 80, 370, 16, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e1c10'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x + 80, 370, 16, 0, Math.PI * 2); ctx.stroke();
}

function shedInterior(ctx, state, time) {
  // Wooden walls and floor.
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#4a3220');
  g.addColorStop(1, '#2e1e12');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3;
  for (let x = 0; x < W; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 640); ctx.stroke();
  }
  ctx.fillStyle = '#5a4028';
  ctx.fillRect(0, 620, W, 180);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
  for (let y = 640; y < H; y += 30) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  // A round window with dusk outside.
  ctx.fillStyle = '#e08a4e';
  ctx.beginPath(); ctx.arc(640, 180, 70, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a4e';
  ctx.beginPath(); ctx.arc(640, 180, 70, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2e1e12'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(640, 180, 70, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(570, 180); ctx.lineTo(710, 180); ctx.moveTo(640, 110); ctx.lineTo(640, 250); ctx.stroke();
  // Shelves with jars.
  ctx.fillStyle = '#3a2616';
  ctx.fillRect(180, 300, 260, 14);
  ctx.fillRect(180, 430, 260, 14);
  const jars = ['#7a8a5a', '#a07a4a', '#5a7a8a', '#8a5a6a', '#6a8a5a'];
  jars.forEach((c, i) => {
    ctx.fillStyle = c;
    rr(ctx, 195 + i * 46, 258 - (i % 2) * 8, 30, 42, 6); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(199 + i * 46, 262 - (i % 2) * 8, 6, 30);
  });
  // The oil can on the shelf, if not yet taken.
  if (!state.hasOil) {
    ctx.fillStyle = '#3a4a5a';
    rr(ctx, 430, 380, 46, 50, 8); ctx.fill();
    ctx.fillStyle = '#5a6a7a';
    ctx.fillRect(444, 366, 18, 16);
    ctx.strokeStyle = '#3a4a5a'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(430, 392); ctx.quadraticCurveTo(410, 380, 414, 362); ctx.stroke();
  }
  // Rope coils and a crate with the flint.
  ctx.strokeStyle = '#b59a6a'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(950, 560, 34, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(950, 560, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#6a4a26';
  ctx.fillRect(800, 520, 130, 100);
  ctx.strokeStyle = '#3a2616'; ctx.lineWidth = 4;
  ctx.strokeRect(800, 520, 130, 100);
  ctx.beginPath(); ctx.moveTo(800, 520); ctx.lineTo(930, 620); ctx.moveTo(930, 520); ctx.lineTo(800, 620); ctx.stroke();
  if (!state.hasFlint) {
    ctx.fillStyle = '#5a5a62';
    ctx.beginPath();
    ctx.moveTo(850, 500); ctx.lineTo(880, 490); ctx.lineTo(896, 512); ctx.lineTo(862, 522);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath(); ctx.moveTo(856, 500); ctx.lineTo(872, 495); ctx.lineTo(868, 508); ctx.closePath(); ctx.fill();
  }
  // Door back to the square.
  ctx.fillStyle = '#241408';
  ctx.fillRect(1100, 300, 130, 320);
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 4;
  ctx.strokeRect(1100, 300, 130, 320);
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.arc(1214, 470, 7, 0, Math.PI * 2); ctx.fill();
  // A hanging lantern, swaying gently, the shed's only light.
  const sway = Math.sin(time / 900) * 6;
  ctx.strokeStyle = '#1c1426'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(640, 0); ctx.lineTo(640 + sway, 120); ctx.stroke();
  ctx.fillStyle = '#ffca55';
  rr(ctx, 622 + sway, 120, 36, 52, 8); ctx.fill();
  const hg = ctx.createRadialGradient(640 + sway, 146, 6, 640 + sway, 146, 190);
  hg.addColorStop(0, 'rgba(255,200,90,0.4)');
  hg.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.fillStyle = hg;
  ctx.beginPath(); ctx.arc(640 + sway, 146, 190, 0, Math.PI * 2); ctx.fill();
}

function hotspotMarkers(ctx, hotspots, hoverId, time) {
  for (const hs of hotspots) {
    const cx = hs.x + hs.w / 2;
    const cy = hs.y - 14;
    const pulse = 1 + Math.sin(time / 350 + cx) * 0.18;
    const isHover = hs.id === hoverId;
    ctx.fillStyle = isHover ? 'rgba(255,210,77,0.95)' : 'rgba(255,210,77,0.75)';
    ctx.beginPath(); ctx.arc(cx, cy, (isHover ? 9 : 7) * pulse, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,210,77,0.5)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 14 * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#241a2e';
    ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('✦', cx, cy + 4);
    if (isHover) {
      ctx.font = 'italic 16px Georgia, serif';
      ctx.fillStyle = 'rgba(20,12,40,0.85)';
      const w = ctx.measureText(hs.label).width + 20;
      rr(ctx, cx - w / 2, cy - 44, w, 26, 8); ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.fillText(hs.label, cx, cy - 26);
    }
  }
}

function lightingOverlay(ctx, state, time) {
  // Warm glow washing the square when the lantern burns.
  if (state.scene === 'square' && state.lanternLit) {
    const g = ctx.createRadialGradient(711, 300, 40, 711, 300, 620);
    g.addColorStop(0, 'rgba(255,190,80,0.28)');
    g.addColorStop(1, 'rgba(255,190,80,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  // Dusk vignette, so the scene reads as a painting with a focal point.
  const v = ctx.createRadialGradient(640, 380, 300, 640, 400, 900);
  v.addColorStop(0, 'rgba(10,6,24,0)');
  v.addColorStop(1, 'rgba(10,6,24,0.42)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, H);
  // Fireflies drifting over the square.
  if (state.scene === 'square') {
    ctx.fillStyle = '#ffe98a';
    for (let i = 0; i < 9; i++) {
      const fx = (i * 173 + Math.sin(time / 1100 + i * 2.1) * 40 + 1280) % 1280;
      const fy = 420 + ((i * 97) % 180) + Math.sin(time / 800 + i) * 14;
      ctx.globalAlpha = 0.35 + 0.4 * Math.abs(Math.sin(time / 500 + i * 1.7));
      ctx.beginPath(); ctx.arc(fx, fy, 2.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

// The frame: paint the current scene, the people in it, and the markers.
export function drawScene(ctx, state, hotspots, hoverId, time) {
  ctx.clearRect(0, 0, W, H);
  if (state.scene === 'shed') {
    shedInterior(ctx, state, time);
    drawWren(ctx, state, time);
  } else {
    sky(ctx, state.lanternLit);
    cottages(ctx, state.lanternLit);
    cobbles(ctx);
    shedExterior(ctx, state);
    workbench(ctx, state);
    lanternPost(ctx, state, time);
    drawCat(ctx, state, time);
    drawBram(ctx, state, time);
    drawWren(ctx, state, time);
  }
  hotspotMarkers(ctx, hotspots, hoverId, time);
  lightingOverlay(ctx, state, time);
}
