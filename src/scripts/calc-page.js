// Entry for each calculator page (/tools/<name>). Loads only that calculator's code.
// Tire Size Conversion keeps the v61 framework (core.js); the other five use the v62 framework (frame.js).
const LOAD = {
  gear: () => Promise.all([import('./calc/frame.js'), import('./calc/defs/gearing.js')]).then(([f, m]) => [f.createCalculator, m.gearing]),
  rpm: () => Promise.all([import('./calc/frame.js'), import('./calc/defs/rpm.js')]).then(([f, m]) => [f.createCalculator, m.rpm]),
  tire: () => Promise.all([import('./calc/core.js'), import('./calc/defs/tire.js')]).then(([f, m]) => [f.createCalculator, m.tire]),
  speedo: () => Promise.all([import('./calc/frame.js'), import('./calc/defs/speedo.js')]).then(([f, m]) => [f.createCalculator, m.speedo]),
  crawl: () => Promise.all([import('./calc/frame.js'), import('./calc/defs/crawl.js')]).then(([f, m]) => [f.createCalculator, m.crawl]),
  power: () => Promise.all([import('./calc/frame.js'), import('./calc/defs/power.js')]).then(([f, m]) => [f.createCalculator, m.power]),
};
const mount = document.querySelector('[data-calc]');
if (mount && LOAD[mount.dataset.calc]) {
  LOAD[mount.dataset.calc]().then(([create, def]) => { create(def, mount); document.documentElement.classList.add('calc-ready'); })
    .catch(() => { mount.innerHTML = '<p class="cx-fail">The calculator could not load. Please refresh the page.</p>'; });
}
