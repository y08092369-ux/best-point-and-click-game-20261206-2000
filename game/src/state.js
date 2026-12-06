// Game state: flags, inventory and the story's memory. One small object the
// whole game reads; puzzles.js is the only module that mutates the flags.
export const ITEMS = {
  pole:     { id: 'pole',     icon: '🕯️', name: 'Lighting pole', blurb: 'Wren’s long pole, for reaching high lanterns.' },
  notebook: { id: 'notebook', icon: '📓', name: 'Notebook',     blurb: 'Wren’s notes on every lantern in Emberwick.' },
  key:      { id: 'key',      icon: '🗝️', name: 'Brass key',    blurb: 'The shed key. Bram keeps it close — until now.' },
  wick:     { id: 'wick',     icon: '🧵', name: 'Dry wick',     blurb: 'A clean, dry wick. The lantern has none left.' },
  oil:      { id: 'oil',      icon: '🛢️', name: 'Oil can',      blurb: 'Lamp oil, smelling faintly of lavender.' },
  flint:    { id: 'flint',    icon: '⚡', name: 'Flint striker', blurb: 'One good spark lives in this stone.' },
};

export function createState() {
  return {
    scene: 'square',          // 'square' | 'shed'
    wrenX: 300,               // Wren's feet, scene coordinates
    facing: 1,                // 1 faces right, -1 faces left
    walkTarget: null,         // x the player clicked, or null
    pendingAction: null,      // hotspot action queued until Wren arrives
    selectedItem: null,       // inventory id, or null
    inventory: ['pole', 'notebook'],
    // Story flags — Bram the keeper remembers all of these.
    metBram: false,
    hasKey: false,
    shedOpen: false,
    hasWick: false,
    hasOil: false,
    hasFlint: false,
    wickIn: false,
    lanternOiled: false,
    triedSparkEarly: false,
    triedOilEarly: false,
    catPetted: false,
    lanternLit: false,
    won: false,
    moves: 0,                 // clicks that did something, for the win tally
    startedAt: Date.now(),
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function takeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}
