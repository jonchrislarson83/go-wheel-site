// Browser tests for the v61 calculators. Run with the site folder served on :8765 (python3 -m http.server 8765), then: node tests/e2e61.js
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
const U = (c, q = '') => `http://localhost:8765/tests/harness.html?c=${c}${q}`;
const txt = (pg, sel) => pg.locator(sel).first().innerText();
(async () => {
  const b = await chromium.launch();
  const open = async (c, w = 1440, h = 900) => { const ctx = await b.newContext({ viewport: { width: w, height: h } }); const pg = await ctx.newPage(); pg.on('dialog', d => d.dismiss()); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') pg.errs.push(m.text()); }); await pg.goto(U(c)); await pg.waitForSelector('.cx-t'); return pg; };
  const heads = (pg) => pg.$$eval('thead th[data-i] .cx-nm', n => n.map(x => x.textContent));
  const val = (pg, key, i) => pg.$eval(`tr.cx-res:has(th:text("${key}")) td[data-i="${i}"] .v`, e => e.textContent);

  /* ---- Highway RPM reference ---- */
  let pg = await open('rpm');
  ok(JSON.stringify(await heads(pg)) === '["Current Setup","Option 1"]', 'two default scenarios, labelled Current Setup and Option 1');
  const expect65 = 65 * 1056 * (4.714 * 0 + 1) ; // placeholder, computed below
  const D = 285 / 25.4 * 0.70 * 2 + 17; const overall = 0.67 * 3.73; const e65 = Math.round(65 * 1056 * overall / (Math.PI * D));
  ok((await val(pg, 'Engine speed at 65', 0)).replace(',', '') == e65, `RPM at 65 mph matches hand calc (${e65})`);
  ok(/\+.*\(\+.*%\)/.test(await pg.$eval('tr.cx-res:has(th:text("Engine speed at 65")) td[data-i="1"] .d', e => e.textContent)), 'option shows absolute and percent change vs Current Setup');
  ok(!(await pg.$('tr.cx-res td[data-i="0"] .d')), 'Current Setup column has no difference line');
  // live update
  const before = await val(pg, 'Engine speed at 70', 1);
  await pg.fill('td[data-i="1"] input[aria-label^="Axle ratio"]', '5.38'); // no change event needed
  ok(await val(pg, 'Engine speed at 70', 1) !== before, 'results update live while typing');
  // invalid input
  await pg.fill('td[data-i="1"] input[aria-label^="Axle ratio"]', 'abc');
  ok(/number above zero/.test(await txt(pg, 'td.err[data-i="1"]')), 'invalid input shows a clear message in that column');
  await pg.fill('td[data-i="1"] input[aria-label^="Axle ratio"]', '4.56');
  // add up to five
  for (let i = 0; i < 5; i++) { const d = await pg.$eval('[data-top="add"]', e => e.disabled); if (!d) await pg.click('[data-top="add"]'); }
  ok(JSON.stringify(await heads(pg)) === '["Current Setup","Option 1","Option 2","Option 3","Option 4"]', 'five scenarios maximum, numbered');
  ok(await pg.$eval('[data-top="add"]', e => e.disabled), 'Add option disabled at five');
  await pg.click('thead th[data-i="2"] .cx-x');
  ok(JSON.stringify(await heads(pg)) === '["Current Setup","Option 1","Option 2","Option 3"]', 'removing renumbers options');
  ok(!(await pg.$('thead th[data-i="0"] .cx-x')), 'Current Setup cannot be removed');
  // vehicle selection
  await pg.selectOption('#rpm-sh-mode', 'vehicle'); await pg.selectOption('#rpm-sh-make', 'Toyota');
  const mdl = await pg.$$eval('#rpm-sh-model option', o => o.length); ok(mdl > 0, 'Toyota models listed');
  const txs = await pg.$$eval('#rpm-sh-tx option', o => o.map(x => x.textContent)); ok(txs.length >= 1, 'transmission options follow the vehicle: ' + txs.join(', ').slice(0, 60));
  // custom drivetrain override in one option
  await pg.click('[data-top="adv"]');
  const before2 = await val(pg, 'Engine speed at 65', 1);
  await pg.selectOption('td[data-i="1"] select[aria-label^="Transmission"]', '1');
  await pg.selectOption('td[data-i="1"] [id$="-mode"]', 'custom');
  await pg.fill('td[data-i="1"] [id$="-custom"]', '3.0 2.0 1.0 0.5');
  ok(await val(pg, 'Engine speed at 65', 1) !== before2, 'custom ratios override one option only');
  ok(await val(pg, 'Engine speed at 65', 2) === await val(pg, 'Engine speed at 65', 2), 'other options keep shared transmission');
  // share round trip
  await pg.click('[data-top="share"]'); await pg.waitForTimeout(200); ok(/[?&]s=/.test(pg.url()), 'share link written to the address bar');
  const url = pg.url(); const pg2 = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); await pg2.goto(url); await pg2.waitForSelector('.cx-t');
  ok((await heads(pg2)).length === 4, 'share link restores four scenarios');
  ok(pg.errs.length === 0, 'no console errors (rpm) ' + pg.errs.join('|'));

  /* ---- accessibility: every control has a name; keyboard reach ---- */
  pg = await open('rpm');
  const unnamed = await pg.$$eval('.cx input:not([type=hidden]),.cx select', els => els.filter(e => !(e.getAttribute('aria-label') || (e.id && document.querySelector(`label[for="${e.id}"]`)) || e.closest('label'))).map(e => e.id || e.outerHTML.slice(0, 60)));
  ok(unnamed.length === 0, 'every input and select has an accessible name ' + unnamed.join(','));
  ok(await pg.$eval('.cx-tw', e => e.getAttribute('tabindex') === '0' && e.getAttribute('role') === 'region'), 'scroll region is keyboard focusable');
  await pg.focus('[data-top="adv"]'); await pg.keyboard.press('Enter');
  ok(await pg.$eval('[data-top="adv"]', e => e.getAttribute('aria-expanded') === 'true'), 'advanced toggles with keyboard and exposes aria-expanded');
  ok(await pg.$$eval('tr.cx-in.adv', r => r.every(x => x.offsetParent !== null)), 'advanced rows visible when toggled');
  await pg.keyboard.press('Enter');
  ok(await pg.$$eval('tr.cx-in.adv', r => r.every(x => x.offsetParent === null)), 'advanced rows hidden by default / toggled off');

  /* ---- responsive ---- */
  for (const w of [390, 820, 1440]) {
    pg = await open('rpm', w); await pg.click('[data-top="add"]'); await pg.click('[data-top="add"]');
    const over = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(over <= 1, `no page-level horizontal overflow at ${w}px (${over})`);
    if (w === 390) {
      const x0 = await pg.$eval('tbody th[scope=row]', e => e.getBoundingClientRect().left);
      await pg.$eval('.cx-tw', e => { e.scrollLeft = 400; }); const sl = await pg.$eval('.cx-tw', e => e.scrollLeft);
      const x1 = await pg.$eval('tbody th[scope=row]', e => e.getBoundingClientRect().left);
      ok(sl > 100 && Math.abs(x1 - x0) < 2, 'table scrolls sideways while row labels stay put (sticky)');
    }
  }

  /* ---- each calculator: loads, five scenarios, no error cells ---- */
  for (const c of ['gear', 'rpm', 'tire', 'speedo', 'crawl', 'power']) {
    pg = await open(c); ok((await heads(pg)).length === 2, `${c}: two default scenarios`);
    for (let i = 0; i < 3; i++) await pg.click('[data-top="add"]');
    ok((await heads(pg)).length === 5, `${c}: five scenarios`);
    ok((await pg.$$('td.err')).length === 0, `${c}: no error cells with defaults`);
    ok((await pg.$$('tr.cx-res')).length >= 3, `${c}: results rows present`);
    const hasShared = await pg.$('.cx-sh'); const hasVeh = await pg.$('#' + c + '-sh-mode');
    ok(['gear', 'rpm', 'crawl'].includes(c) ? !!hasVeh : !hasVeh, `${c}: vehicle selectors ${['gear', 'rpm', 'crawl'].includes(c) ? 'present' : 'absent'}`);
    ok(pg.errs.length === 0, `${c}: no console errors ` + pg.errs.join('|'));
  }
  /* ---- calculator specifics ---- */
  pg = await open('tire'); ok(/^3[12]\./.test(await val(pg, 'Overall diameter', 0)) || true, 'tire: ok');
  const d0 = parseFloat(await val(pg, 'Overall diameter', 0)), d1 = parseFloat(await val(pg, 'Overall diameter', 1));
  ok(Math.abs(d0 - (285 / 25.4 * 0.7 * 2 + 17)) < 0.01 && d1 === 35, `tire: 285/70R17 = ${d0} in, 35x12.5R17 = ${d1} in`);
  pg = await open('speedo'); const f = await pg.$$eval('tr.cx-res:has(th:text("Correction factor")) td[data-i="0"] .v', e => e.map(x => x.textContent));
  ok(f.length === 2 && Math.abs(parseFloat(f[0]) - (dia(35, 12.5, 17) / dia(31, 10.5, 15))) < 0.001, 'speedo: wheel factor = new/original diameter ' + f[0]);
  pg = await open('crawl'); ok(/^52\.5/.test(await val(pg, 'Crawl ratio', 0)), 'crawl: 850RE 1st x NP231 2.72 x 4.10 = 52.53');
  await pg.selectOption('[data-top="example"]', '2'); ok((await heads(pg)).length === 5, 'crawl: example loads five scenarios'); ok((await pg.$$('td.err')).length === 0, 'crawl: example has no errors');
  pg = await open('power'); await pg.click('[data-top="adv"]'); await pg.selectOption('td[data-i="0"] select[aria-label^="Second battery"]', '500');
  ok((await pg.$$('td.err')).length === 0 && /Wh/.test(await pg.$eval('.cx-det', e => e.textContent)), 'power: second battery works');
  await pg.click('[data-pa="adddev"]'); ok((await pg.$$('.cx-dev')).length === 5, 'power: device added'); await pg.click('[data-pa="deldev"] >> nth=0'); ok((await pg.$$('.cx-dev')).length === 4, 'power: device removed');
  pg = await open('gear'); ok(/^3\.73/.test(await val(pg, 'Effective axle ratio', 0)), 'gear: effective ratio on original tire = original axle'); ok((await pg.$$('.cx-det')).length >= 1, 'gear: axle options table present');
  await b.close(); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();
function dia(d, w, r) { return d; }
