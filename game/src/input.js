// Input: mouse and keyboard. Clicking a spot walks Wren there first and the
// action answers when she arrives; the cursor and the floating label say
// what will answer back before you click.
import { hotspotsFor, useItemOn } from './puzzles.js';
import { advanceDialogue, hasMoreDialogue } from './dialogue.js';
import { sfx } from './audio.js';

const WALK_SPEED = 300; // scene pixels per second

export function createInput(canvas, state, dialogue, hooks) {
  const input = {
    hoverId: null,
    mouseX: 0,
    mouseY: 0,
  };

  function toScene(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * 1280,
      y: ((e.clientY - r.top) / r.height) * 800,
    };
  }

  function hotspotAt(x, y) {
    for (const hs of hotspotsFor(state)) {
      if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return hs;
    }
    return null;
  }

  function arrive(hs) {
    // Wren has reached the spot: run the queued action.
    state.pendingAction = null;
    state.moves += 1;
    if (state.selectedItem) {
      const itemId = state.selectedItem;
      state.selectedItem = null;
      hooks.onInventoryChange();
      useItemOn(state, dialogue, itemId, hs.id);
      hooks.onDialogueChange();
      hooks.onInventoryChange();
      if (hs.id === 'lantern' && itemId === 'flint' && state.lanternLit) hooks.onLanternLit();
      return;
    }
    const before = state.scene;
    hs.action(state, dialogue);
    hooks.onDialogueChange();
    hooks.onInventoryChange();
    if (state.scene !== before) sfx.door();
    else if (hs.id === 'bram' || hs.id === 'cat') sfx.click();
    if (hs.id === 'lantern' && state.lanternLit) hooks.onLanternLit();
  }

  function clickSpot(x, y) {
    const hs = hotspotAt(x, y);
    if (hs) {
      sfx.click();
      state.walkTarget = hs.walkX;
      state.pendingAction = hs;
      return;
    }
    // Bare ground: just walk there.
    if (y > 560) {
      state.walkTarget = Math.max(60, Math.min(1240, x));
      state.pendingAction = null;
    }
  }

  canvas.addEventListener('mousemove', (e) => {
    const p = toScene(e);
    input.mouseX = p.x;
    input.mouseY = p.y;
    const hs = hotspotAt(p.x, p.y);
    input.hoverId = hs ? hs.id : null;
    canvas.style.cursor = hs ? 'pointer' : (p.y > 560 ? 'crosshair' : 'default');
    hooks.onHover(hs, e.clientX, e.clientY);
  });
  canvas.addEventListener('mouseleave', () => {
    input.hoverId = null;
    hooks.onHover(null, 0, 0);
  });
  canvas.addEventListener('click', (e) => {
    const p = toScene(e);
    clickSpot(p.x, p.y);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      state.selectedItem = null;
      hooks.onInventoryChange();
      return;
    }
    if (e.key === 'm' || e.key === 'M') { hooks.onToggleSound(); return; }
    if (e.key >= '1' && e.key <= '6') {
      const id = state.inventory[Number(e.key) - 1];
      if (id) {
        state.selectedItem = state.selectedItem === id ? null : id;
        sfx.click();
        hooks.onInventoryChange();
      }
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const spots = hotspotsFor(state);
      if (spots.length === 0) return;
      const idx = spots.findIndex((s) => s.id === input.hoverId);
      const next = spots[(idx + 1) % spots.length];
      input.hoverId = next.id;
      hooks.onHover(next, 0, 0, true);
      return;
    }
    if (e.key === 'Enter') {
      if (hasMoreDialogue(dialogue)) { advanceDialogue(dialogue); hooks.onDialogueChange(); return; }
      const spots = hotspotsFor(state);
      const hs = spots.find((s) => s.id === input.hoverId) || spots[0];
      if (hs) {
        state.walkTarget = hs.walkX;
        state.pendingAction = hs;
      }
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      state.walkTarget = null;
      state.pendingAction = null;
      state.wrenX = Math.max(60, Math.min(1240, state.wrenX + (e.key === 'ArrowLeft' ? -36 : 36)));
      state.facing = e.key === 'ArrowLeft' ? -1 : 1;
    }
  });

  // Step the walk each frame; arrival runs the queued action at once.
  input.update = (dt) => {
    if (state.walkTarget === null) return;
    const dx = state.walkTarget - state.wrenX;
    const step = WALK_SPEED * dt;
    state.facing = dx >= 0 ? 1 : -1;
    if (Math.abs(dx) <= step) {
      state.wrenX = state.walkTarget;
      state.walkTarget = null;
      if (state.pendingAction) arrive(state.pendingAction);
    } else {
      state.wrenX += Math.sign(dx) * step;
      if (Math.random() < dt * 6) sfx.step();
    }
  };

  return input;
}
