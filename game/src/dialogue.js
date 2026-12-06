// Dialogue: every spoken line in Emberwick, and the queue that shows it.
// Bram the keeper remembers what Wren has done, so his lines change as the
// story moves — talk to him again after each step and he answers differently.
const BRAM_FIRST = [
  ['Bram', 'Wren! Thank the stars — the great lantern went out an hour ago, and the festival starts at dusk.'],
  ['Wren', 'Out? But it never goes out! What happened to it?'],
  ['Bram', 'Rain got in, I reckon. The wick is gone, the oil is dry, and my old knees won’t climb that post.'],
  ['Bram', 'Take the shed key. A dry wick is on my workbench, oil and flint are in the shed. You can do this, girl.'],
  ['Wren', 'A wick, oil, and a spark. I’ll have your lantern burning before the first fiddle plays.'],
];

export function bramLines(state) {
  if (state.lanternLit) {
    return [
      ['Bram', 'Look at her burn, Wren! Fifty festivals I’ve kept that flame — and tonight it’s yours.'],
      ['Wren', 'It was your key, your wick, your oil, Bram. I only carried them up the post.'],
      ['Bram', 'Aye. And carrying is the whole job. Now go — the dancing’s started without us!'],
    ];
  }
  if (state.wickIn && state.lanternOiled) {
    return [
      ['Bram', 'Wick in and oiled? Then all that’s left is the spark, Wren. Strike the flint and stand back!'],
    ];
  }
  if (state.wickIn) {
    return [
      ['Bram', 'The wick sits right. Now it wants oil — a good soak, mind, or the flame will starve.'],
    ];
  }
  if (state.triedSparkEarly) {
    return [
      ['Bram', 'Tried the spark before the oil, did you? A dry wick eats a spark and gives nothing back. Oil first, then fire.'],
    ];
  }
  if (state.hasOil && state.hasFlint) {
    return [
      ['Bram', 'Oil and flint both? You’re nearly there. Wick in the lantern, oil on the wick, spark last. In that order!'],
    ];
  }
  if (state.metBram) {
    const missing = [];
    if (!state.hasWick) missing.push('the dry wick on my workbench');
    if (!state.hasOil) missing.push('the oil in the shed');
    if (!state.hasFlint) missing.push('the flint in the shed');
    return [
      ['Bram', `Still to find: ${missing.join(', ')}. Then wick, oil, spark — in that order, mind.`],
    ];
  }
  return BRAM_FIRST;
}

export function catLines(state) {
  if (state.lanternLit) {
    return [['Marmalade', 'Mrrp! *The cat curls up in the lantern’s warm glow, purring like a kettle.*']];
  }
  if (state.catPetted) {
    return [['Marmalade', 'Mrrp. *Marmalade head-butts your hand again, then stares pointedly at the dark lantern.*']];
  }
  return [['Marmalade', 'Mrrp? *A marmalade cat watches you with enormous amber eyes, tail curled around her paws.*']];
}

// Narration for looking at things and for puzzle feedback.
export const NARRATION = {
  lanternDark: ['Wren', 'The great lantern — dark. Its glass is cold, and the wick inside is a blackened stub.'],
  lanternNoWick: ['Wren', 'First the lantern needs a wick. The old one burned down to nothing.'],
  lanternWickIn: ['Wren', 'The dry wick sits snug in its holder. Now it needs oil.'],
  lanternOiled: ['Wren', 'The wick drinks the oil and turns dark and heavy. One spark and we’ll have light.'],
  lanternLit: ['Wren', 'It burns! Golden light pours over the square — Emberwick is awake again.'],
  wickFound: ['Wren', 'A dry wick, wound tight and clean. Bram keeps his bench tidy, I’ll give him that.'],
  oilFound: ['Wren', 'The oil can — half full, lavender-scented. Just what a thirsty wick wants.'],
  flintFound: ['Wren', 'The flint striker, cold and grey. One good spark lives in it. I can feel it.'],
  shedLocked: ['Wren', 'Locked. The shed keeps Bram’s oil and flint, and Bram keeps the key.'],
  shedOpen: ['Wren', 'The key turns with a rusty click. Inside: shelves of jars, coils of rope — and lamp oil.'],
  useWrongItem: ['Wren', 'That won’t help here. The lantern wants a wick, oil, and a spark — in that order.'],
  oilBeforeWick: ['Wren', 'Oil with no wick to drink it? It would only drip on the cobbles. The wick goes in first.'],
  sparkBeforeOil: ['Wren', 'A spark skitters across the dry wick and dies. It needs oil first — a spark alone is just a blink.'],
  benchDone: ['Wren', 'Bram’s workbench. Scraps of wick, a hammer, and a mug gone cold. Nothing else I need.'],
  houses: ['Wren', 'Every window in Emberwick is lit except one — the great lantern. The festival can’t start in the dark.'],
  fountain: ['Wren', 'The old well. Its water is cold enough to make your teeth ache. No use to a lantern.'],
};

// A tiny dialogue queue: say() replaces the line, queue() chains lines,
// and advance() steps through them on click. The bar always shows the last
// line, so a screenshot always catches a line of dialogue.
export function createDialogue() {
  return { speaker: 'Bram', line: BRAM_FIRST[0][1], queue: [], onDone: null };
}

export function say(dialogue, speaker, line) {
  dialogue.speaker = speaker;
  dialogue.line = line;
  dialogue.queue = [];
}

export function queueLines(dialogue, lines) {
  if (!lines || lines.length === 0) return;
  const [first, ...rest] = lines;
  say(dialogue, first[0], first[1]);
  dialogue.queue = rest.slice();
}

export function advanceDialogue(dialogue) {
  if (dialogue.queue.length === 0) return false;
  const [speaker, line] = dialogue.queue.shift();
  dialogue.speaker = speaker;
  dialogue.line = line;
  return true;
}

export function hasMoreDialogue(dialogue) {
  return dialogue.queue.length > 0;
}
