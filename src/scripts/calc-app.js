// Entry point for /tools: mounts the six calculators and the "remember my scenarios" switch.
import { createCalculator, storeOn, setStoreOn } from './calc/core.js';
import { ALL } from './calc/defs.js';

const apps = [];
for (const def of ALL) { const mount = document.getElementById('calc-' + def.id); if (mount) apps.push(createCalculator(def, mount)); }
const box = document.getElementById('calc-remember');
if (box) {
  box.checked = storeOn();
  box.addEventListener('change', () => { setStoreOn(box.checked); apps.forEach(a => (box.checked ? a.update() : a.reset())); });
}
document.documentElement.classList.add('calc-ready');
