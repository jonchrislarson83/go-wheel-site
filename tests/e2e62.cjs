// v62 browser tests. Serve the site folder (python3 -m http.server 8765), then: node tests/e2e62.cjs
const { chromium } = require('playwright');
const path = require('path');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
const U = (c) => `http://localhost:8765/tests/harness.html?calc=${c}`;
(async () => {
  const root = path.resolve(__dirname, '..');
  const D = await import('file://' + root + '/src/lib/calc/drivetrain.js'); const M = await import('file://' + root + '/src/lib/calc/math.js');
  const b = await chromium.launch();
  const open = async (c, w = 1440, h = 900) => { const ctx = await b.newContext({ viewport: { width: w, height: h } }); const pg = await ctx.newPage(); pg.on('dialog', d => d.dismiss()); pg.errs = []; pg.on('pageerror', e => pg.errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error') pg.errs.push(m.text()); }); await pg.goto(U(c)); await pg.waitForSelector('.cy-t, .cx-t'); return pg; };
  const heads = (pg) => pg.$$eval('.cy-main thead th[data-i] .cy-nm', n => n.map(x => x.textContent));
  const cellTxt = (pg, label, i) => pg.$eval(`tr.cy-res:has(th:text("${label}")) td[data-i="${i}"]`, e => e.innerText.replace(/\s+/g, ' ').trim());
  const num = (s) => parseFloat(String(s).replace(/,/g, '').replace('−', '-'));
  const advOpen = (pg) => pg.$eval('details.cy-adv', e => e.open);
  const topDia = (pg, i, v) => pg.fill(`.cy-main td[data-i="${i}"] input[data-f="tire"]`, String(v));
  const axle = (pg, i, v) => pg.fill(`.cy-main td[data-i="${i}"] input[data-f="axle"]`, String(v));
  const NAMES = { gear: ['Stock Setup', 'Current Setup', 'Future Setup'], rpm: ['Stock Setup', 'Current Setup', 'Future Setup'], speedo: ['Stock / Calibrated', 'Current Setup', 'Future Setup'], crawl: ['Stock Setup', 'Current Setup', 'Future Setup'], power: ['Current Battery', 'Option 1', 'Option 2'] };
  const EXTRA = { gear: ['Future Setup 2', 'Future Setup 3'], rpm: ['Future Setup 2', 'Future Setup 3'], speedo: ['Future Setup 2', 'Future Setup 3'], crawl: ['Future Setup 2', 'Future Setup 3'], power: ['Option 3', 'Option 4'] };

  /* ---- universal behaviour, every redesigned calculator ---- */
  for (const c of ['gear', 'rpm', 'speedo', 'crawl', 'power']) {
    let pg = await open(c);
    ok(JSON.stringify(await heads(pg)) === JSON.stringify(NAMES[c]), `${c}: three default columns ${NAMES[c].join(' / ')}`);
    ok(!(await advOpen(pg)), `${c}: Advanced settings collapsed by default`);
    ok((await pg.$$('details.cy-adv ~ *')).length === 0 && await pg.$eval('details.cy-adv', e => !e.nextElementSibling), `${c}: advanced settings is the last block`);
    ok(await pg.$$eval('.cy-main tr.cy-in', r => r.length) >= 1 && await pg.$$eval('.cy-main tr.cy-res', r => r.length) >= 3, `${c}: inputs and results in the same table`);
    ok((await pg.$$('td.cy-err')).length === 0, `${c}: no errors with defaults`);
    ok(!(await pg.$('.cy-main thead .cy-x')), `${c}: the three primary columns cannot be removed`);
    const veh = !!(await pg.$('#' + c + '-sh-make'));
    ok(['gear', 'rpm', 'crawl'].includes(c) ? veh : !veh, `${c}: vehicle selectors ${['gear', 'rpm', 'crawl'].includes(c) ? 'present' : 'absent'}`);
    if (c !== 'power') ok(await pg.evaluate(() => document.querySelector('.cy').getBoundingClientRect().height) < 900, `${c}: basic calculator fits one 900 px desktop viewport`);
    // add to five
    await pg.click('[data-top="add"]'); await pg.click('[data-top="add"]');
    ok(JSON.stringify(await heads(pg)) === JSON.stringify([...NAMES[c], ...EXTRA[c]]), `${c}: two extra columns named ${EXTRA[c].join(', ')}`);
    ok(await pg.$eval('[data-top="add"]', e => e.disabled), `${c}: add disabled at five`);
    ok((await pg.$$('td.cy-err')).length === 0, `${c}: five columns, no errors`);
    await pg.click('.cy-main thead th[data-i="3"] .cy-x'); ok((await heads(pg)).length === 4, `${c}: an extra column can be removed`);
    // inherits values
    if (c !== 'power') { const a = await pg.inputValue('.cy-main td[data-i="2"] input[data-f="axle"]').catch(() => null); const z = await pg.inputValue('.cy-main td[data-i="3"] input[data-f="axle"]').catch(() => null); ok(a === z, `${c}: new column inherits the previous column's axle ratio (${a})`); }
    // advanced opens by keyboard and shows content
    await pg.focus('details.cy-adv > summary'); await pg.keyboard.press('Enter'); ok(await advOpen(pg), `${c}: Advanced opens with the keyboard`);
    // share + reset
    await pg.click('[data-top="share"]'); await pg.waitForTimeout(150); ok(/[?&]c=/.test(pg.url()), `${c}: share link written`);
    const pg2 = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); pg2.on('dialog', d => d.dismiss()); await pg2.goto(pg.url() + '&calc=' + c); await pg2.waitForSelector('.cy-t'); ok((await heads(pg2)).length === 4, `${c}: share link restores four columns`);
    await pg.click('[data-top="reset"]'); ok((await heads(pg)).length === 3, `${c}: reset returns to three columns`);
    const unnamed = await pg.$$eval('.cy input:not([type=hidden]),.cy select', els => els.filter(e => !(e.getAttribute('aria-label') || (e.id && document.querySelector(`label[for="${e.id}"]`)) || e.closest('label'))).map(e => e.id || e.outerHTML.slice(0, 50)));
    ok(unnamed.length === 0, `${c}: every control has an accessible name ${unnamed.join(',')}`);
    ok(pg.errs.length === 0, `${c}: no console errors ${pg.errs.join('|')}`);
    for (const w of [390, 820]) { const p2 = await open(c, w); await p2.click('[data-top="add"]'); const over = await p2.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(over <= 1, `${c}: no page overflow at ${w}px (${over})`);
      if (w === 390) { const x0 = await p2.$eval('.cy-tw tbody th[scope=row]', e => e.getBoundingClientRect().left); await p2.$eval('.cy-tw', e => { e.scrollLeft = 300; }); const x1 = await p2.$eval('.cy-tw tbody th[scope=row]', e => e.getBoundingClientRect().left); ok(Math.abs(x1 - x0) < 2, `${c}: row labels stay put while scrolling at 390px`); } }
  }

  /* ---- Axle gearing: formulas ---- */
  let pg = await open('gear');
  const g8 = D.resolveDt ? null : null; const tx = D.getTransmission('850re'); const top = tx.forwardRatios[tx.forwardRatios.length - 1];
  const rpmOf = (d, R) => 65 * R * top * 1056 / (Math.PI * d);
  ok(Math.abs(num(await cellTxt(pg, 'Engine RPM', 0)) - Math.round(rpmOf(33, 4.10))) <= 1, `gear: stock RPM = ${Math.round(rpmOf(33, 4.10))}`);
  ok(Math.abs(num(await cellTxt(pg, 'Engine RPM', 2)) - Math.round(rpmOf(40, 5.38))) <= 1, `gear: future RPM = ${Math.round(rpmOf(40, 5.38))}`);
  const effC = 4.88 * 33 / 37, effF = 5.38 * 33 / 40;
  ok(Math.abs(num(await cellTxt(pg, 'Effective axle ratio', 1)) - effC) < 0.006, `gear: current effective ratio ${effC.toFixed(2)}`);
  ok(/Baseline/.test(await cellTxt(pg, 'Gearing change vs. stock', 0)) && /Baseline/.test(await cellTxt(pg, 'Gearing change vs. current', 1)), 'gear: baselines labelled');
  ok(Math.abs(num(await cellTxt(pg, 'Gearing change vs. stock', 1)) - (effC / 4.10 - 1) * 100) < 0.06, `gear: current vs stock ${((effC / 4.10 - 1) * 100).toFixed(1)}%`);
  ok(Math.abs(num(await cellTxt(pg, 'Gearing change vs. current', 2)) - (effF / effC - 1) * 100) < 0.06, `gear: future vs current ${((effF / effC - 1) * 100).toFixed(1)}%`);
  ok(Math.abs(num(await cellTxt(pg, 'Axle ratio needed', 2)) - 4.10 * 40 / 33) < 0.006, `gear: axle to match stock ${(4.10 * 40 / 33).toFixed(2)}`);
  ok(/deeper/.test(await cellTxt(pg, 'Gearing change vs. stock', 1)) && /taller/.test(await cellTxt(pg, 'Gearing change vs. current', 0)), 'gear: plain words deeper / taller');
  await topDia(pg, 1, '34.5'); ok(Math.abs(num(await cellTxt(pg, 'Effective axle ratio', 1)) - 4.88 * 33 / 34.5) < 0.006, 'gear: decimal tire diameter accepted and updates live');
  // metric method
  await pg.click('.cy-main td[data-i="1"] [data-tswitch="metric"]'); ok(!!(await pg.$('.cy-main td[data-i="1"] [data-tm="w"]')), 'gear: metric input only appears after choosing Metric size');
  ok(!(await pg.$('.cy-main td[data-i="0"] [data-tm="w"]')), 'gear: other columns keep the simple diameter input');
  const d285 = 285 / 25.4 * 0.7 * 2 + 17; ok(Math.abs(num(await cellTxt(pg, 'Effective axle ratio', 1)) - 4.88 * 33 / d285) < 0.006, `gear: metric 285/70R17 -> ${d285.toFixed(2)} in`);
  // invalid / zero / negative / missing
  for (const bad of ['0', '-5', 'abc', '']) { await topDia(pg, 2, bad); ok(/number above zero/.test(await pg.$eval('td.cy-err[data-i="2"]', e => e.textContent)) , `gear: tire "${bad}" shows a message`); }
  await topDia(pg, 2, '40'); await axle(pg, 2, '-1'); ok((await pg.$$('td.cy-err[data-i="2"]')).length > 0, 'gear: negative axle shows a message'); await axle(pg, 2, '5.38');
  await topDia(pg, 0, ''); ok(/Stock Setup/.test(await pg.$eval('td.cy-err[data-i="1"]', e => e.textContent)), 'gear: missing stock values explained in other columns'); await topDia(pg, 0, '33');
  // advanced content
  await pg.click('details.cy-adv > summary'); ok(!!(await pg.$('#gear-sh-mode')) && !!(await pg.$('#gear-us')) && !!(await pg.$('details.cy-adv tr.cy-in input[data-f="weight"]')) && !!(await pg.$('details.cy-adv tr.cy-in input[data-f="measured"]')), 'gear: weight, use, measured diameter, lookup modes, overrides are in Advanced');
  ok(/Advanced gearing results/.test(await pg.$eval('[data-advres]', e => e.textContent)) && (await pg.$$('details.cy-det[data-k^="opt"]')).length >= 1, 'gear: recommendations and axle options kept');
  ok(!(await pg.$('.cy-sh #gear-us')), 'gear: no "primary use" in the main interface');
  // vehicle: ambiguous config must not guess
  await pg.selectOption('#gear-sh-model', { label: 'Wrangler TJ/LJ' });
  const nOpt = await pg.$$eval('#gear-sh-tx option', o => o.map(x => x.textContent)); const txSel = await pg.$eval('#gear-sh-tx', e => e.value);
  const ntx = D.transmissionsForVehicle('Jeep', 'Wrangler TJ/LJ', null, false).length;
  ok(ntx > 1 ? (txSel === '' && /Pick a transmission/.test(await pg.$eval('td.cy-err[data-i="0"]', e => e.textContent))) : txSel !== '', `gear: ${ntx} verified transmissions for TJ/LJ -> ${ntx > 1 ? 'not guessed, user must choose' : 'auto-selected'}`);
  await pg.selectOption('#gear-sh-model', { label: 'Wrangler JL' }); await pg.selectOption('#gear-sh-tx', '850re');
  // override one column
  const before = await cellTxt(pg, 'Engine RPM', 2); await pg.selectOption('details.cy-adv td[data-i="2"] select[aria-label^="Transmission"]', '1'); await pg.selectOption('details.cy-adv td[data-i="2"] [id$="-mode"]', 'custom'); await pg.fill('details.cy-adv td[data-i="2"] [id$="-custom"]', '2 1.5 1 0.5');
  ok(await cellTxt(pg, 'Engine RPM', 2) !== before, 'gear: per-column custom transmission override');

  /* ---- Highway RPM ---- */
  pg = await open('rpm');
  ok(Math.abs(num(await cellTxt(pg, 'Engine RPM', 1)) - Math.round(rpmOf(37, 4.88))) <= 1, `rpm: current RPM ${Math.round(rpmOf(37, 4.88))}`);
  const dd = Math.round(rpmOf(37, 4.88)) - Math.round(rpmOf(33, 4.10)); const t1 = await cellTxt(pg, 'RPM difference vs. stock', 1);
  ok(Math.abs(num(t1) - dd) <= 1 && /%/.test(t1), `rpm: difference vs stock shows absolute and percent (${t1})`);
  ok(/8th gear at 65 mph/.test(await pg.$eval('tr.cy-res.big th', e => e.textContent)), 'rpm: gear and speed shown with the result');
  await pg.selectOption('#rpm-sh-gear', 'g0'); ok(num(await cellTxt(pg, 'Engine RPM', 0)) > 8000, 'rpm: impractical 1st gear still calculates (' + await cellTxt(pg, 'Engine RPM', 0) + ')');
  await pg.fill('#rpm-sp', '70'); ok(/70 mph/.test(await pg.$eval('tr.cy-res.big th', e => e.textContent)), 'rpm: road speed entered once, shown with result');
  ok(!(await pg.$('.cy-main #rpm-sp')), 'rpm: no repeated road speed input');

  /* ---- Speedometer ---- */
  pg = await open('speedo');
  const a = await cellTxt(pg, 'Actual road speed', 1); ok(Math.abs(num(a) - 60 * 35 / 31) < 0.06 && Math.abs(num(a) - 67.7) < 0.06, `speedo: 31 -> 35 in at 60 mph indicated = ${a}`);
  ok(/\+7\.7/.test(await cellTxt(pg, 'Speed difference', 1)), 'speedo: +7.7 mph difference');
  ok(/reads 11\.4% low/.test(await cellTxt(pg, 'Speedometer error', 1)) && /reads correctly/.test(await cellTxt(pg, 'Speedometer error', 0)), 'speedo: plain English error (11.4% low / correctly)');
  ok(!(await pg.$('.cy-main input[data-f="axle"]')), 'speedo: wheel sensor hides axle ratio inputs');
  ok(!(await pg.$('select[aria-label*="gear" i]')), 'speedo: no transmission gear control');
  await pg.selectOption('#speedo-sn', 'shaft'); ok(!!(await pg.$('.cy-main input[data-f="axle"]')), 'speedo: output-shaft sensor shows axle ratio inputs');
  const f = 35 / 31 * 3.73 / 4.56; ok(Math.abs(num(await cellTxt(pg, 'Actual road speed', 1)) - 60 * f) < 0.06, `speedo: driveline formula ${(60 * f).toFixed(1)} mph`);
  await pg.click('details.cy-det[data-k="detail"] > summary'); ok(/Odometer shows after 100 real miles/.test(await pg.$eval('details.cy-det[data-k="detail"]', e => e.textContent)), 'speedo: odometer error kept under detailed results');
  await pg.fill('#speedo-in', '0'); ok((await pg.$$('td.cy-err')).length === 3, 'speedo: zero indicated speed handled');

  /* ---- Crawl ---- */
  pg = await open('crawl');
  const f1 = D.getTransmission('850re').forwardRatios[0]; const t231 = D.getTransferCase('np231').ranges[1].ratio;
  ok(Math.abs(num((await cellTxt(pg, 'Overall crawl ratio', 0)).replace(':1', '')) - f1 * t231 * 3.55) < 0.06, `crawl: stock ${(f1 * t231 * 3.55).toFixed(1)}:1`);
  ok(/Baseline/.test(await cellTxt(pg, 'Change vs. stock', 0)) && /Baseline/.test(await cellTxt(pg, 'Change vs. current', 1)), 'crawl: baselines');
  ok(/auto|\d/.test(await pg.$eval('tr.cin, tr.cy-in:nth-child(2)', e => e.textContent)), 'crawl: first gear filled automatically');
  ok(!(await pg.$('.cy-main input[data-f="firstOv"]')), 'crawl: no manual first-gear input in the main table (override is in Advanced)');
  await pg.selectOption('.cy-main td[data-i="2"] select[data-f="tc.id"]', 'atlas4-4_3');
  ok(!!(await pg.$('.cy-main td[data-i="2"] select[data-f="tc.range"]')), 'crawl: multiple low ranges shown for a 4-speed case');
  const rs = D.tcRanges(D.getTransferCase('atlas4-4_3')); const deepest = Math.max(...rs.map(r => r.ratio));
  ok(Math.abs(num((await cellTxt(pg, 'Overall crawl ratio', 2)).replace(':1', '')) - f1 * deepest * 4.88) < 0.06, `crawl: Atlas 4-speed compound ${(f1 * deepest * 4.88).toFixed(1)}:1 (compound counted once)`);
  await pg.selectOption('.cy-main td[data-i="2"] select[data-f="tc.id"]', 'combo-np231-np205'); const cr = D.tcRanges(D.getTransferCase('combo-np231-np205')); const dm = Math.max(...cr.map(r => r.ratio));
  ok(Math.abs(num((await cellTxt(pg, 'Overall crawl ratio', 2)).replace(':1', '')) - f1 * dm * 4.88) < 0.06, `crawl: NP231+NP205 doubler ${(f1 * dm * 4.88).toFixed(1)}:1`);
  await pg.selectOption('.cy-main td[data-i="2"] select[data-f="tc.id"]', 'custom'); await pg.fill('.cy-main td[data-i="2"] input[data-f="tc.a"]', '2.72'); await pg.fill('.cy-main td[data-i="2"] input[data-f="tc.b"]', '2.0');
  await pg.waitForTimeout(600); ok(Math.abs(num((await cellTxt(pg, 'Overall crawl ratio', 2)).replace(':1', '')) - f1 * 2.72 * 2.0 * 4.88) < 0.06, `crawl: custom doubler 2.72 x 2.0 ${(f1 * 2.72 * 2 * 4.88).toFixed(1)}:1`);
  ok(!(await pg.$('tr.cy-res:has(th:text("Crawl speed"))')), 'crawl: crawl speed hidden until enabled');
  await pg.click('details.cy-adv > summary'); await pg.check('input[data-f="speedOn"]'); ok(!!(await pg.$('tr.cy-res:has(th:text("Crawl speed"))')) && !!(await pg.$('#crawl-rp')), 'crawl: enabling crawl speed adds RPM/tire inputs and a result');
  await pg.fill('details.cy-adv td[data-i="0"] input[data-f="firstOv"]', '3.0'); ok(Math.abs(num((await cellTxt(pg, 'Overall crawl ratio', 0)).replace(':1', '')) - 3.0 * t231 * 3.55) < 0.06, 'crawl: first-gear override');
  await pg.selectOption('[data-top="example"]', '2'); ok((await heads(pg)).length === 5 && (await pg.$$('td.cy-err')).length === 0, 'crawl: doubler example loads five columns');

  /* ---- Power ---- */
  pg = await open('power');
  const wh = 55 * .35 * 24 / .9 + 15 * 3 / .85 + 10 * 5 / .95 + 25 * 8 / .9;
  const totalTxt = await pg.$eval('[data-total]', e => e.textContent); ok(Math.abs(num(totalTxt) - wh) < 1, `power: total daily energy ${wh.toFixed(0)} Wh with efficiency applied once and fridge at duty cycle (${totalTxt})`);
  const usable1 = 1000 * 0.8, rt1 = usable1 / wh * 24; ok(Math.abs(num(await cellTxt(pg, 'Estimated runtime', 1)) - rt1) < 0.6 && /hours/.test(await cellTxt(pg, 'Estimated runtime', 1)), `power: 1000 Wh runtime ${rt1.toFixed(0)} hours (shown in hours under a day)`);
  ok(/days/.test(await cellTxt(pg, 'Estimated runtime', 2)), 'power: runtime switches to days when over a day');
  await pg.fill('.cy-main td[data-i="2"] input[data-f="cap"]', '4000');
  ok(/Estimated shortfall: \d/.test(await cellTxt(pg, 'Trip energy', 1)) && /Enough power for the trip\./.test(await cellTxt(pg, 'Trip energy', 2)) && /remaining capacity/.test(await cellTxt(pg, 'Trip energy', 2)), 'power: plain-English shortfall / enough power / remaining capacity');
  ok(/Baseline/.test(await cellTxt(pg, 'Runtime improvement', 0)) && /%/.test(await cellTxt(pg, 'Runtime improvement', 1)), 'power: runtime improvement vs current battery');
  ok(!(await pg.$('.cy-main tr.cy-in input[data-f="watts"]')), 'power: equipment not repeated per battery');
  await pg.fill('[data-f="devices.1.watts"]', '30'); ok(Math.abs(num(await pg.$eval('[data-total]', e => e.textContent)) - (wh - 45 / .85 + 90 / .85)) < 1, 'power: editing equipment updates total live');
  await pg.click('[data-pa="adddev"]'); ok((await pg.$$('.cy-eq tbody tr')).length === 5, 'power: add equipment'); await pg.click('[data-pa="deldev"] >> nth=4'); ok((await pg.$$('.cy-eq tbody tr')).length === 4, 'power: remove equipment');
  await pg.click('details.cy-adv > summary'); ok(!!(await pg.$('select[id^="pw-k"]')) && !!(await pg.$('details.cy-adv input[data-f="reserve"]')), 'power: duty cycle/efficiency/reserve are in Advanced');
  await pg.fill('details.cy-adv td[data-i="1"] input[data-f="reserve"]', '0'); ok(Math.abs(num(await cellTxt(pg, 'Estimated runtime', 1)) - 1000 / (wh - 45 / .85 + 90 / .85)) < 0.06, 'power: reserve changes usable capacity');
  await pg.fill('details.cy-adv td[data-i="0"] input[data-f="cap2"]', '500'); ok((await pg.$$('td.cy-err')).length === 0, 'power: second battery');
  for (const bad of ['0', '-5', '']) { await pg.fill('.cy-main td[data-i="0"] input[data-f="cap"]', bad); ok(/capacity/.test(await pg.$eval('td.cy-err[data-i="0"]', e => e.textContent)), `power: capacity "${bad}" shows a message`); }

  /* ---- Tire conversion regression: v61 code and styles must be byte-identical ---- */
  const fs = require('fs'); const crypto = require('crypto'); const h = (f) => crypto.createHash('sha256').update(fs.readFileSync(path.join(root, f))).digest('hex');
  const baseline = process.env.V61_DIR; if (baseline) for (const f of ['src/scripts/calc/defs/tire.js', 'src/scripts/calc/defs/common.js', 'src/scripts/calc/core.js', 'src/styles/calc.css']) { const o = crypto.createHash('sha256').update(fs.readFileSync(path.join(baseline, f))).digest('hex'); ok(o === h(f), `tire: ${f} identical to v61`); }
  pg = await open('tire'); ok(!!(await pg.$('.cx-t')) && !(await pg.$('.cy-t')), 'tire: still uses the v61 interface');
  ok(Math.abs(parseFloat(await pg.$eval('tr.cx-res:has(th:text("Overall diameter")) td[data-i="0"] .v', e => e.textContent)) - (285 / 25.4 * .7 * 2 + 17)) < .01, 'tire: 285/70R17 diameter');
  ok(JSON.stringify(await pg.$$eval('.cx-t thead th[data-i] .cx-nm', n => n.map(x => x.textContent))) === '["Current Setup","Option 1"]', 'tire: Current Setup / Option 1 unchanged');
  ok(pg.errs.length === 0, 'tire: no console errors');
  await b.close(); console.log(fails ? `\n${fails} FAILED` : '\nALL PASSED'); process.exit(fails ? 1 : 0);
})();
