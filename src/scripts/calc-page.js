// Entry for each calculator page (/tools/<name>). Loads only that calculator's definition.
import { createCalculator } from './calc/core.js';

const LOAD = {
  gear: () => import('./calc/defs/gearing.js').then(m => m.gearing),
  rpm: () => import('./calc/defs/rpm.js').then(m => m.rpm),
  tire: () => import('./calc/defs/tire.js').then(m => m.tire),
  speedo: () => import('./calc/defs/speedo.js').then(m => m.speedo),
  crawl: () => import('./calc/defs/crawl.js').then(m => m.crawl),
  power: () => import('./calc/defs/power.js').then(m => m.power),
};
const mount = document.querySelector('[data-calc]');
if (mount && LOAD[mount.dataset.calc]) {
  LOAD[mount.dataset.calc]().then(def => { createCalculator(def, mount); document.documentElement.classList.add('calc-ready'); })
    .catch(() => { mount.innerHTML = '<p class="cx-fail">The calculator could not load. Please refresh the page.</p>'; });
}
