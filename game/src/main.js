// The Last Lantern of Emberwick — bootstrap and game loop.
// Wires the scene painter, the walker, the dialogue bar and the satchel
// together, and keeps the frame ticking at the browser's own pace.
import { createState } from './state.js';
import { createDialogue, advanceDialogue, hasMoreDialogue, say } from './dialogue.js';
import { drawScene } from './scene.js';
import { hotspotsFor } from './puzzles.js';
import { renderInventory } from './inventory.js';
import { createInput } from './input.js';
import { applyShotPreset } from './shots.js';
import { setMuted, isMuted, sfx } from './audio.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const moreEl = document.getElementById('more');
const dialogueEl = document.getElementById('dialogue');
const slotsEl = document.getElementById('slots');
const hoverEl = document.getElementById('hoverlabel');
const winEl = document.getElementById('winbanner');
const winScoreEl = document.getElementById('winscore');
const soundBtn = document.getElementById('soundbtn');
const helpBtn = document.getElementById('helpbtn');
const helpEl = document.getElementById('help');
const restartBtn = document.getElementById('restartbtn');

let state = createState();
let dialogue = createDialogue();
let input = null;
let winShown = false;
let winAt = 0;

function renderDialogue() {
  speakerEl.textContent = dialogue.speaker;
  lineEl.textContent = dialogue.line;
  moreEl.classList.toggle('hidden', !hasMoreDialogue(dialogue));
}

function renderInv() {
  renderInventory(state, slotsEl, (id) => {
    state.selectedItem = state.selectedItem === id ? null : id;
    sfx.click();
    renderInv();
  });
}

function showWin() {
  if (winShown) return;
  winShown = true;
  winAt = performance.now();
  const seconds = Math.round((Date.now() - state.startedAt) / 1000);
  const timeText = seconds >= 60
    ? `${Math.floor(seconds / 60)} minutes and ${seconds % 60} seconds`
    : `${seconds} seconds`;
  winScoreEl.textContent = `Lit in ${state.moves} moves and ${timeText} — Bram owes you a festival dance.`;
  winEl.hidden = false;
  sfx.win();
}

const hooks = {
  onDialogueChange: renderDialogue,
  onInventoryChange: renderInv,
  onLanternLit() {
    sfx.lantern();
    setTimeout(showWin, 1600);
  },
  onToggleSound() {
    setMuted(!isMuted());
    soundBtn.textContent = isMuted() ? '🔇' : '🔊';
  },
  onHover(hs, clientX, clientY, fromKeyboard = false) {
    if (!hs) { hoverEl.hidden = true; return; }
    const stage = document.getElementById('stage').getBoundingClientRect();
    if (fromKeyboard) {
      // Keyboard hop: park the label over the spot itself.
      const r = canvas.getBoundingClientRect();
      hoverEl.style.left = `${((hs.x + hs.w / 2) / 1280) * r.width + (r.left - stage.left)}px`;
      hoverEl.style.top = `${((hs.y - 10) / 800) * r.height + (r.top - stage.top)}px`;
    } else {
      hoverEl.style.left = `${clientX - stage.left}px`;
      hoverEl.style.top = `${clientY - stage.top}px`;
    }
    hoverEl.textContent = hs.label + (state.selectedItem ? ` — use ${state.selectedItem}` : '');
    hoverEl.hidden = false;
  },
};

input = createInput(canvas, state, dialogue, hooks);

dialogueEl.addEventListener('click', () => {
  if (advanceDialogue(dialogue)) {
    sfx.click();
    renderDialogue();
  }
});
soundBtn.addEventListener('click', () => hooks.onToggleSound());
helpBtn.addEventListener('click', () => { helpEl.hidden = false; });
document.getElementById('closehelp').addEventListener('click', () => { helpEl.hidden = true; });
restartBtn.addEventListener('click', () => restart());
document.getElementById('againbtn').addEventListener('click', () => restart());

function restart() {
  // Mutate the same objects in place: the input handlers close over them,
  // so replacing them would leave stale listeners behind.
  Object.assign(state, createState());
  Object.assign(dialogue, createDialogue());
  winShown = false;
  winEl.hidden = true;
  say(dialogue, 'Bram', 'Wren! Thank the stars — the great lantern went out an hour ago, and the festival starts at dusk.');
  renderDialogue();
  renderInv();
}

// Opening line: Bram calls Wren over as dusk settles.
say(dialogue, 'Bram', 'Wren! Thank the stars — the great lantern went out an hour ago, and the festival starts at dusk.');

// A screenshot preset (?shot=...) stages a real, reachable game state.
const shot = applyShotPreset(state, dialogue);
if (shot === 'win') showWin();

renderDialogue();
renderInv();

// The frame loop: walk, then paint. Dialogue and inventory are DOM and only
// re-render when the game changes them.
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  input.update(dt);
  drawScene(ctx, state, hotspotsFor(state), input.hoverId, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A read-only hook for play-testing and screenshots: the state, the current
// hotspots, and a way to check the game is winnable from here.
window.__game = {
  get state() { return state; },
  get dialogue() { return dialogue; },
  hotspots() { return hotspotsFor(state).map((h) => h.id); },
  shot,
};
