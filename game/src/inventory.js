// Inventory: the satchel strip at the bottom of the screen. Six slots, always
// visible, so every screenshot shows what Wren is carrying.
import { ITEMS } from './state.js';

const MAX_SLOTS = 6;

export function renderInventory(state, slotsEl, onSelect) {
  slotsEl.innerHTML = '';
  for (let i = 0; i < MAX_SLOTS; i++) {
    const id = state.inventory[i];
    const slot = document.createElement('div');
    slot.className = 'slot' + (id ? '' : ' empty') + (state.selectedItem === id ? ' selected' : '');
    if (id) {
      const item = ITEMS[id];
      slot.title = `${item.name} — ${item.blurb}`;
      slot.innerHTML = `<span class="key">${i + 1}</span><span class="icon">${item.icon}</span><span class="name">${item.name}</span>`;
      slot.addEventListener('click', (e) => { e.stopPropagation(); onSelect(id); });
    } else {
      slot.innerHTML = `<span class="icon" style="opacity:.4">·</span>`;
    }
    slotsEl.appendChild(slot);
  }
}
