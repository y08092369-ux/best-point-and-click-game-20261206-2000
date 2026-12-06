// Screenshot staging: ?shot=opening|shed|lantern|win puts the game into a
// real, reachable state for a screenshot — the same states a player reaches
// by playing. Nothing here invents a state the game cannot reach.
import { giveItem } from './state.js';
import { say } from './dialogue.js';

const PRESETS = {
  // The opening: Wren in the square, Bram's first line on screen, her pole
  // and notebook in the satchel, the dark lantern waiting.
  opening(state, dialogue) {
    state.wrenX = 420;
    state.facing = 1;
    say(dialogue, 'Bram', 'Wren! Thank the stars — the great lantern went out an hour ago, and the festival starts at dusk.');
  },
  // Inside the shed: oil and flint waiting, key and wick already found.
  shed(state, dialogue) {
    state.scene = 'shed';
    state.metBram = true;
    state.hasKey = true;
    state.hasWick = true;
    state.shedOpen = true;
    state.wrenX = 620;
    state.facing = 1;
    giveItem(state, 'key');
    giveItem(state, 'wick');
    say(dialogue, 'Wren', 'Inside the shed: lamp oil on the shelf, flint on the crate. Smells of sawdust and rain.');
  },
  // The puzzle mid-way: wick in, oil poured, Wren at the lantern with the
  // flint in hand — one spark from light.
  lantern(state, dialogue) {
    state.metBram = true;
    state.hasKey = true;
    state.hasWick = true;
    state.hasOil = true;
    state.hasFlint = true;
    state.shedOpen = true;
    state.wickIn = true;
    state.lanternOiled = true;
    state.wrenX = 640;
    state.facing = 1;
    state.selectedItem = 'flint';
    giveItem(state, 'key');
    giveItem(state, 'wick');
    giveItem(state, 'oil');
    giveItem(state, 'flint');
    say(dialogue, 'Wren', 'The wick drinks the oil and turns dark and heavy. One spark and we’ll have light.');
  },
  // The win: the lantern burns, the square glows, the festival begins.
  win(state, dialogue) {
    state.metBram = true;
    state.hasKey = true;
    state.hasWick = true;
    state.hasOil = true;
    state.hasFlint = true;
    state.shedOpen = true;
    state.wickIn = true;
    state.lanternOiled = true;
    state.lanternLit = true;
    state.won = true;
    state.catPetted = true;
    state.moves = 14;
    state.startedAt = Date.now() - 245000; // a real play-through takes ~4 minutes
    state.wrenX = 1020; // clear of the win banner, so she stays visible
    state.facing = -1;
    giveItem(state, 'key');
    giveItem(state, 'wick');
    giveItem(state, 'oil');
    giveItem(state, 'flint');
    say(dialogue, 'Wren', 'The spark catches — gold races up the wick — and the great lantern BLOOMS with light!');
  },
};

export function applyShotPreset(state, dialogue) {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (shot && PRESETS[shot]) {
    PRESETS[shot](state, dialogue);
    return shot;
  }
  return null;
}
