// Crawl ratio and doublers (v62).
import * as M from '../../../lib/calc/math.js';
import * as D from '../../../lib/calc/drivetrain.js';
import { esc, toNum, defaultDt, resolveDt, defaultTc, resolveTc, pickRange } from '../core.js';
import { fixed, signed, numIn, selIn, fld, tireCell, effDt, R, row, BAD } from '../frame.js';

const NAMES = ['Stock Setup', 'Current Setup', 'Future Setup', 'Future Setup 2', 'Future Setup 3'];
const mk = (tcId, axle, o = {}) => ({ txId: '850re', tc: { ...defaultTc(tcId), range: 'deepest' }, axle, box: '1', firstOv: '', lowOv: '', ...o });
const base = (txId = '850re', tire = '35') => () => ({ dt: defaultDt(txId, 'first'), veh: { make: '', model: '', year: '' }, speedOn: false, tire, rpm: '1000' });
const sdt = (sc, sh) => (sc.txId ? { ...sh.dt, mode: 'list', txId: sc.txId, gear: 'first' } : { ...sh.dt, gear: 'first' });
/** one column's crawl numbers */
function calc(sc, sh) {
  const dr = resolveDt(sc.dt), tr = resolveTc(sc.tc), R_ = toNum(sc.axle), box = toNum(sc.box || 1);
  if (dr.error) return { error: dr.error }; if (tr.error) return { error: tr.error };
  if (![R_, box].every(M.pos)) return { error: BAD };
  const first = M.pos(toNum(sc.firstOv)) ? toNum(sc.firstOv) : dr.opts[0].ratio;
  const lowOv = toNum(sc.lowOv);
  const per = tr.ranges.map(r => ({ ...r, tcRatio: r.ratio }));
  const pick = pickRange(tr, sc.tc.range === 'high' ? 'high' : sc.tc.range || 'deepest');
  const tcRatio = M.pos(lowOv) ? lowOv : pick.ratio;
  const overall = M.overallRatio(first, tcRatio, R_, box);
  return { dr, tr, R_, box, first, pick, tcRatio, overall, per, speedOn: sh.speedOn };
}
/** Optional vehicle lookup (Advanced). It restricts nothing: it only marks that vehicle's factory transmissions in each column's Transmission list. */
function vehLookup(s) {
  const v = s.veh || (s.veh = { make: '', model: '', year: '' });
  const makes = D.makes(false), models = v.make ? D.modelsFor(v.make, false) : [], years = v.make && v.model ? D.yearsFor(v.make, v.model) : [];
  if (v.make && !makes.includes(v.make)) v.make = ''; if (v.model && !models.includes(v.model)) v.model = ''; if (v.year && !years.includes(+v.year)) v.year = '';
  const factory = factoryIds(s);
  return `<div class="cy-g">${fld('Optional vehicle lookup', selIn('crawl-vm', 'veh.make', v.make, [['', 'None'], ...makes.map(m => [m, m])], { struct: true }), 'crawl-vm')}${v.make ? fld('Model / generation', selIn('crawl-vo', 'veh.model', v.model, [['', 'Choose…'], ...models.map(m => [m, m])], { struct: true }), 'crawl-vo') : ''}${v.model ? fld('Year', selIn('crawl-vy', 'veh.year', v.year, [['', 'Any year'], ...years.map(y => [y, y])], { struct: true }), 'crawl-vy') : ''}</div><p class="cy-src">${factory.size ? `Factory transmissions for this vehicle are marked "(factory)" in every column. Nothing is restricted: every transmission can be chosen in every column.` : 'Pick a vehicle to mark its factory transmissions in each column\'s Transmission list. Nothing is restricted.'}</p>`;
}
const factoryIds = (sh) => new Set(sh.veh && sh.veh.make && sh.veh.model ? D.transmissionsForVehicle(sh.veh.make, sh.veh.model, sh.veh.year ? +sh.veh.year : null).map(x => x.tx.id) : []);
export const crawl = {
  id: 'crawl', title: 'Crawl ratio and doublers', names: NAMES, addLabel: 'Add Future Setup',
  shared: base(),
  advancedHtml: (s) => `${vehLookup(s)}<div class="cy-g"><div class="cy-f cy-chk"><label><input type="checkbox" data-f="speedOn" data-struct="1"${s.speedOn ? ' checked' : ''}> Show theoretical crawl speed</label></div>${s.speedOn ? fld('Tire diameter', tireCell('crawl-st', 'tire', s.tire), 'crawl-st') + fld('Engine RPM', numIn('crawl-rp', 'rpm', s.rpm), 'crawl-rp') : ''}</div>`,
  scenarios: () => [mk('np231', '3.55'), mk('np231', '4.88'), mk('atlas2-4_3', '4.88')],
  examples: [
    { name: 'Factory 2.72 vs 4.0 vs Atlas', scenarios: () => [mk('np231', '4.10'), mk('np241or', '4.10'), mk('atlas2-3_8', '4.10'), mk('atlas4-3_8', '4.10')] },
    { name: 'Atlas 2-speed vs 4-speed', scenarios: () => [mk('atlas2-3_8', '4.10'), mk('atlas4-3_8', '4.10'), mk('atlas2-4_3', '4.10'), mk('atlas4-4_3', '4.10')] },
    { name: 'Two-case doublers', scenarios: () => [mk('np231', '4.10'), mk('combo-np231-np231', '4.10'), mk('combo-np231-dana300', '4.10'), mk('combo-np231-np205', '4.10'), mk('combo-np203-np205', '4.10')] },
    { name: 'Toyota single vs dual', shared: base('a340f', '33'), scenarios: () => [mk('rf1a', '4.88', { txId: 'a340f' }), mk('combo-rf1a-rf1a', '4.88', { txId: 'a340f' }), mk('combo-rf1a-47', '4.88', { txId: 'a340f' })] },
  ],
  effective: (sc, sh) => ({ ...sc, dt: sdt(sc, sh) }),
  afterSet(t, f) { if (f === 'tc.id') t.tc.range = 'deepest'; },
  inputRows(sc, p, sh) {
    const all = D.allTransmissions(), fac = factoryIds(sh);
    const tcOpt = []; for (const [k] of D.TC_GROUPS) for (const t of D.allTransferCases().filter(x => x.kind === k)) tcOpt.push([t.id, t.name]); tcOpt.push(['custom', 'Custom two-stage (A and B)']);
    const e = { ...sc, dt: sdt(sc, sh) }, dr = resolveDt(e.dt), tr = resolveTc(sc.tc);
    const first = M.pos(toNum(sc.firstOv)) ? toNum(sc.firstOv) : dr.opts ? dr.opts[0].ratio : NaN;
    const lows = tr.ranges ? tr.ranges.slice(1) : [];
    const lowCell = !tr.ranges ? '' : lows.length > 1
      ? selIn(`${p}-rng`, 'tc.range', sc.tc.range, [['deepest', 'Deepest'], ...lows.map(r => [r.id, `${r.label}: ${fixed(r.ratio, 2)}`])])
      : `<span class="cy-ro">${M.pos(toNum(sc.lowOv)) ? fixed(toNum(sc.lowOv), 2) : lows.length ? fixed(lows[0].ratio, 2) : '—'}</span>`;
    return [
      R('Transmission', selIn(`${p}-tx`, 'txId', sc.txId || sh.dt.txId, all.map(t => [t.id, t.name + (fac.has(t.id) ? ' (factory)' : '')]))),
      R('First gear ratio', `<span class="cy-ro">${Number.isFinite(first) ? fixed(first, 2) : '—'}</span>`),
      R('Transfer case', selIn(`${p}-tc`, 'tc.id', sc.tc.id, tcOpt, { struct: true }) + (sc.tc.id === 'custom' ? `<div class="cy-g" style="grid-template-columns:1fr 1fr;margin-top:.3rem"><div class="cy-f"><label for="${p}-ta">Stage A low</label>${numIn(`${p}-ta`, 'tc.a', sc.tc.a, { struct: true })}</div><div class="cy-f"><label for="${p}-tb">Stage B low</label>${numIn(`${p}-tb`, 'tc.b', sc.tc.b, { struct: true })}</div></div>` : '')),
      R('Low-range ratio', lowCell),
      R('Axle ratio', numIn(`${p}-a`, 'axle', sc.axle)),
      R('First gear ratio override', numIn(`${p}-fo`, 'firstOv', sc.firstOv, { placeholder: 'automatic' }), { adv: true }),
      R('Low-range ratio override', numIn(`${p}-lo`, 'lowOv', sc.lowOv, { placeholder: 'automatic' }), { adv: true }),
      R('Extra reduction box', numIn(`${p}-b`, 'box', sc.box), { adv: true, hint: '1 = none. Multiplies once.' }),
    ];
  },
  compute(sc, sh, raw, { i, all }) {
    const c = calc(sc, sh); if (c.error) return c;
    const cs = [calc(all[0], sh), calc(all[1], sh)];
    const chg = (j, key, label) => row(key, label, NaN, i === j ? { str: 'Baseline', muted: true } : cs[j].error ? { str: '—', muted: true } : { str: `${signed((c.overall / cs[j].overall - 1) * 100, 1)}%` });
    const rows = [row('cr', 'Overall crawl ratio', NaN, { str: `${fixed(c.overall, 1)}:1`, big: true }), chg(0, 'vs', 'Change vs. stock'), chg(1, 'vc', 'Change vs. current')];
    const d = M.tireDiameter(sh.tire, ''), er = toNum(sh.rpm);
    if (sh.speedOn) rows.push(row('mph', `Crawl speed at ${fixed(er, 0)} RPM`, M.pos(d) && M.pos(er) ? M.mphAtRpm(er, c.overall, d) : NaN, { unit: 'mph', digits: 2 }));
    return { rows, notes: ['Overall mechanical ratio = transmission first gear × transfer case reduction × axle ratio (× any extra box). A compound range is already the product of its stages and is used once.', 'A torque converter multiplies torque by an amount that changes with speed, so it is not counted in the crawl ratio. Numbers do not mean the parts fit together, will shift in that combination, or will hold the torque.'] };
  },
  note: () => 'Crawl ratio = first gear × transfer case low range × axle ratio. Torque converter multiplication is not counted.',
  details(state, rs, openAttr) {
    const sh = state.shared, d = M.tireDiameter(sh.tire, ''), er = toNum(sh.rpm);
    const tables = state.scenarios.map((sc, i) => {
      const e = { ...sc, dt: sdt(sc, sh) }, c = calc(e, sh); if (c.error) return '';
      return `<h3>${NAMES[i] || NAMES[4]}</h3><div class="cy-tw" tabindex="0" role="region" aria-label="All ranges, ${NAMES[i] || NAMES[4]}"><table class="cy-st"><thead><tr><th scope="col">Range (shift state)</th><th scope="col">Transfer ratio</th><th scope="col">Overall ratio</th>${sh.speedOn ? `<th scope="col">mph at ${fixed(er, 0)} RPM</th>` : ''}</tr></thead><tbody>${c.per.map(x => { const o = M.overallRatio(c.first, x.ratio, c.R_, c.box); return `<tr${x.id === c.pick.id ? ' class="hl"' : ''}><th scope="row">${esc(x.label)}</th><td>${fixed(x.ratio, 4)}</td><td>${fixed(o, 2)}:1</td>${sh.speedOn ? `<td>${M.pos(d) && M.pos(er) ? fixed(M.mphAtRpm(er, o, d), 2) : '—'}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>`;
    }).join('');
    return `<details class="cy-det" data-k="ranges"${openAttr('ranges')}><summary>All ranges for each transfer case or doubler</summary>${tables}<p class="cy-note">Intermediate ranges can have the same number but are different shift states, so each is listed. Transfer case sources: see the database notes in the project data.</p></details>`;
  },
  method: '<p><b>Crawl ratio</b> = transmission first-gear ratio × combined transfer case reduction × axle ratio (× extra reduction box). For two-stage cases and doublers the compound range is the product of both stages and is used once. Pick a different low range from the Low-range ratio row when a case offers several. First gear and low-range ratios fill in automatically; overrides are under Per-column settings. Theoretical crawl speed = RPM × π × tire diameter ÷ (1056 × overall ratio).</p>',
};
