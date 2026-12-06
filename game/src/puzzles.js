// Puzzles: the hotspots of each scene and what happens when Wren reaches one.
// The chain is a story, not a combination puzzle: wick, then oil, then spark —
// and Bram remembers if you try them out of order.
import { ITEMS, giveItem, hasItem } from './state.js';
import { bramLines, catLines, NARRATION, queueLines, say } from './dialogue.js';

function line(dialogue, key) {
  const [speaker, text] = NARRATION[key];
  say(dialogue, speaker, text);
}

// Every hotspot: where it sits in the scene, what it is called, and the
// walk-to point Wren stops at. `action` runs when she arrives.
export function hotspotsFor(state) {
  if (state.scene === 'shed') {
    return [
      {
        id: 'oil', label: 'Oil can', x: 420, y: 330, w: 150, h: 170,
        walkX: 470, icon: '🛢️',
        action: (s, d) => {
          if (s.hasOil) { line(d, 'shedOpen'); return; }
          s.hasOil = true; giveItem(s, 'oil');
          line(d, 'oilFound');
        },
      },
      {
        id: 'flint', label: 'Flint striker', x: 800, y: 430, w: 160, h: 150,
        walkX: 850, icon: '⚡',
        action: (s, d) => {
          if (s.hasFlint) { line(d, 'shedOpen'); return; }
          s.hasFlint = true; giveItem(s, 'flint');
          line(d, 'flintFound');
        },
      },
      {
        id: 'shelf', label: 'Dusty shelves', x: 180, y: 220, w: 170, h: 200,
        walkX: 260, icon: '📦',
        action: (s, d) => say(d, 'Wren', 'Jars of nails, coils of rope, a tin of lavender oil for the lamps. Bram keeps everything — except, it seems, a working lantern.'),
      },
      {
        id: 'shedDoor', label: 'Back to the square', x: 1080, y: 300, w: 130, h: 300,
        walkX: 1100, icon: '🚪',
        action: (s, d) => {
          s.scene = 'square';
          s.wrenX = 980;
          say(d, 'Wren', 'Back to the square. The lantern post waits, dark against the dusk.');
        },
      },
    ];
  }

  // The square at dusk.
  const spots = [
    {
      id: 'bram', label: 'Bram, the keeper', x: 150, y: 330, w: 130, h: 270,
      walkX: 300, icon: '🧔',
      action: (s, d) => {
        const first = !s.metBram;
        queueLines(d, bramLines(s));
        if (first) {
          s.metBram = true;
          s.hasKey = true;
          giveItem(s, 'key');
        }
      },
    },
    {
      id: 'lantern', label: 'The great lantern', x: 560, y: 180, w: 170, h: 430,
      walkX: 640, icon: '🏮',
      action: (s, d) => useOnLantern(s, d, null),
    },
    {
      id: 'workbench', label: "Bram's workbench", x: 900, y: 430, w: 200, h: 170,
      walkX: 960, icon: '🔧',
      action: (s, d) => {
        if (s.hasWick) { line(d, 'benchDone'); return; }
        s.hasWick = true; giveItem(s, 'wick');
        line(d, 'wickFound');
      },
    },
    {
      id: 'cat', label: 'Marmalade the cat', x: 760, y: 560, w: 110, h: 90,
      walkX: 800, icon: '🐈',
      action: (s, d) => {
        const first = !s.catPetted;
        queueLines(d, catLines(s));
        if (first) s.catPetted = true;
      },
    },
    {
      id: 'shed', label: "Bram's shed", x: 1100, y: 300, w: 150, h: 300,
      walkX: 1080, icon: '🚪',
      action: (s, d) => {
        if (!s.shedOpen) {
          if (!s.hasKey) { line(d, 'shedLocked'); return; }
          s.shedOpen = true;
          line(d, 'shedOpen');
          return;
        }
        s.scene = 'shed';
        s.wrenX = 1080;
        say(d, 'Wren', 'Inside the shed: lamp oil on the shelf, flint on the crate. Smells of sawdust and rain.');
      },
    },
    {
      id: 'houses', label: 'Cottages of Emberwick', x: 60, y: 120, w: 480, h: 220,
      walkX: 320, icon: '🏠',
      action: (s, d) => line(d, 'houses'),
    },
  ];
  return spots;
}

// Using an inventory item on a hotspot. Only the lantern and the shed door
// take items; everything else gets a gentle refusal.
export function useItemOn(state, dialogue, itemId, hotspotId) {
  const item = ITEMS[itemId];
  if (hotspotId === 'lantern') return useOnLantern(state, dialogue, itemId);
  if (hotspotId === 'shed') {
    if (itemId === 'key' && !state.shedOpen) {
      state.shedOpen = true;
      say(dialogue, 'Wren', 'The brass key turns with a rusty click. The shed is open!');
      return true;
    }
    say(dialogue, 'Wren', `The ${item.name.toLowerCase()} won’t open a shed door. That wants the brass key.`);
    return true;
  }
  if (hotspotId === 'bram') {
    say(dialogue, 'Bram', `Ah — the ${item.name.toLowerCase()}. ${item.blurb}`);
    return true;
  }
  if (hotspotId === 'cat') {
    say(dialogue, 'Marmalade', 'Mrrp. *The cat sniffs it, decides it is not food, and forgives you.*');
    return true;
  }
  say(dialogue, 'Wren', `Nothing to do with the ${item.name.toLowerCase()} here.`);
  return true;
}

// The heart of the game: wick, then oil, then spark. Each step changes the
// lantern, and the wrong order teaches the player (and Bram remembers).
function useOnLantern(state, dialogue, itemId) {
  if (state.lanternLit) { line(dialogue, 'lanternLit'); return; }
  if (itemId === null) {
    if (!state.wickIn) line(dialogue, 'lanternNoWick');
    else if (!state.lanternOiled) line(dialogue, 'lanternWickIn');
    else line(dialogue, 'lanternOiled');
    return;
  }
  if (itemId === 'wick') {
    if (state.wickIn) { say(dialogue, 'Wren', 'The wick is already in. It wants oil next.'); return; }
    state.wickIn = true;
    line(dialogue, 'lanternWickIn');
    return;
  }
  if (itemId === 'oil') {
    if (!state.wickIn) {
      state.triedOilEarly = true;
      line(dialogue, 'oilBeforeWick');
      return;
    }
    if (state.lanternOiled) { say(dialogue, 'Wren', 'The wick is already soaked. It wants a spark now.'); return; }
    state.lanternOiled = true;
    line(dialogue, 'lanternOiled');
    return;
  }
  if (itemId === 'flint') {
    if (!state.wickIn || !state.lanternOiled) {
      state.triedSparkEarly = true;
      line(dialogue, 'sparkBeforeOil');
      return;
    }
    lightTheLantern(state, dialogue);
    return;
  }
  line(dialogue, 'useWrongItem');
}

function lightTheLantern(state, dialogue) {
  state.lanternLit = true;
  state.won = true;
  say(dialogue, 'Wren', 'The spark catches — gold races up the wick — and the great lantern BLOOMS with light!');
}
