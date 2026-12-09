// The six calculators. Each definition gives defaults, the scenario card inputs, and compute() which returns display rows.
import * as M from '../../lib/calc/math.js';
import * as D from '../../lib/calc/drivetrain.js';
import { esc, fmt, sign, toNum, field, inp, sel, defaultDt, resolveDt, dtFields, defaultTc, resolveTc, pickRange, tcFields, clone } from './core.js';

const BAD = 'Check the highlighted inputs: every value needs to be a number above zero.';
const dia = (txt, meas) => M.tireDiameter(txt, meas);
const row = (key, label, value, o = {}) => ({ key, label, value, cmp: true, digits: 2, ...o });
const SPEEDS = [55, 60, 65, 70, 75, 80];

/* ============ 1. Advanced axle gearing ============ */
const AXLES = [3.55, 3.73, 4.10, 4.56, 4.88, 5.13, 5.38];
const USAGE = [['highway', 'Highway'], ['mixed', 'Mixed'], ['overlanding', 'Overlanding'], ['rock', 'Rock crawling'], ['trail', 'Trail']];
const tradeoff = (usage, changePct) => {
  const dir = changePct > 3 ? 'higher' : changePct < -3 ? 'lower' : 'about the same';
  const base = { higher: 'A numerically higher effective ratio than the original gives quicker response, more engine speed at a given road speed, and usually more crawl-speed control, with more fuel use and noise on the highway.', lower: 'A numerically lower effective ratio than the original gives lower engine speed at a given road speed and usually better highway economy, with slower response and more work for the engine on grades, with a load, or with a bigger tire.', 'about the same': 'The effective ratio is close to the original, so the vehicle should feel close to stock for this tire.' }[dir];
  const use = { highway: ' For mostly highway driving, watch engine speed at cruise and any converter lock-up behaviour.', mixed: ' For mixed use, the tradeoff between highway RPM and low-speed pull is the main call.', overlanding: ' For overlanding with a heavy load, extra weight tends to favour numerically higher ratios; keep an eye on highway RPM for long drives.', rock: ' For rock crawling, low-speed control depends on the whole drivetrain (transmission, transfer case and axle), not just the axle ratio.', trail: ' For trail use, a middle ground between low-speed control and highway RPM is common.' }[usage] || '';
  return base + use + ' These are qualitative tradeoffs, not a recommendation: engine, weight, tires and use all matter.';
};
export const gearing = {
  id: 'gear', sharedTitle: 'Original (stock) setup, speed and axle options',
  shared: () => ({ origTire: '33x12.5R15', origMeasured: '', origAxle: '3.73', origWeight: '', speed: '65', customAxle: '4.30' }),
  sharedFields: (s) => `<div class="cf3">${field('Original tire (stock or last calibrated size)', inp('g-ot', 'origTire', s.origTire, { hint: 'Metric (285/70R17) or flotation (35x12.5R17), or just a diameter in inches.' }), 'g-ot', 'Metric (285/70R17) or flotation (35x12.5R17), or just a diameter in inches.')}
    ${field('Measured original diameter (in, optional)', inp('g-om', 'origMeasured', s.origMeasured, { type: 'number' }), 'g-om')}${field('Original axle ratio', inp('g-oa', 'origAxle', s.origAxle, { type: 'number' }), 'g-oa')}
    ${field('Original weight (lb, optional)', inp('g-ow', 'origWeight', s.origWeight, { type: 'number' }), 'g-ow')}${field('Road speed for RPM (mph)', inp('g-sp', 'speed', s.speed, { type: 'number' }), 'g-sp')}${field('Custom axle ratio for the options table', inp('g-ca', 'customAxle', s.customAxle, { type: 'number' }), 'g-ca')}</div>`,
  scenarios: () => [
    { name: 'Stock (original)', tire: '33x12.5R15', measured: '', axle: '3.73', usage: 'mixed', engine: '', addWeight: '0', dt: defaultDt('850re', 'top') },
    { name: 'Current setup', tire: '33x12.5R15', measured: '', axle: '3.73', usage: 'mixed', engine: '', addWeight: '0', dt: defaultDt('850re', 'top') },
    { name: 'Proposed A: 37s on 4.88', tire: '37x12.5R17', measured: '', axle: '4.88', usage: 'mixed', engine: '', addWeight: '300', dt: defaultDt('850re', 'top') },
    { name: 'Proposed B: 37s on 4.56', tire: '37x12.5R17', measured: '', axle: '4.56', usage: 'mixed', engine: '', addWeight: '300', dt: defaultDt('850re', 'top') },
  ],
  card: (sc, p) => `<div class="cf2">${field('Tire', inp(p + '-t', 'tire', sc.tire), p + '-t')}${field('Measured rolling diameter (in, optional)', inp(p + '-m', 'measured', sc.measured, { type: 'number' }), p + '-m')}</div>
    <div class="cf2">${field('Axle ratio', inp(p + '-a', 'axle', sc.axle, { type: 'number' }), p + '-a')}${field('Usage', sel(p + '-u', 'usage', sc.usage, USAGE), p + '-u')}</div>
    <div class="cf2">${field('Engine (note only)', inp(p + '-e', 'engine', sc.engine, { placeholder: 'for example 3.6L V6' }), p + '-e')}${field('Added weight (lb)', inp(p + '-w', 'addWeight', sc.addWeight, { type: 'number' }), p + '-w')}</div>${dtFields(p, sc.dt, { allowTop: true })}`,
  compute(sc, sh) {
    const Do = dia(sh.origTire, sh.origMeasured), Ro = toNum(sh.origAxle), Dn = dia(sc.tire, sc.measured), R = toNum(sc.axle), v = toNum(sh.speed), dr = resolveDt(sc.dt);
    if (![Do, Ro, Dn, R, v].every(M.pos)) return { error: BAD };
    if (dr.error) return { error: dr.error };
    const rest = M.restorationRatio(Ro, Do, Dn), eff = M.effectiveAxleRatio(R, Do, Dn), overall = M.overallRatio(dr.ratio, R), effPct = (eff / Ro - 1) * 100;
    const wOrig = toNum(sh.origWeight), wAdd = toNum(sc.addWeight);
    const rows = [row('dia', 'Tire diameter', Dn, { unit: 'in' }), row('axle', 'Axle ratio', R), row('rest', 'Restoration ratio for this tire', rest), row('vsRest', 'Axle ratio vs restoration ratio', (R / rest - 1) * 100, { unit: '%', digits: 1, diff: false }),
      row('eff', 'Effective axle ratio (original-tire reference)', eff), row('effPct', 'Effective gearing vs original', effPct, { unit: '%', digits: 1, diff: false }),
      row('overall', `Overall reduction (${dr.gear.label.split(':')[0]} gear x axle)`, overall), row('rpm', `Engine RPM at ${fmt(v, 1)} mph`, M.rpmAtMph(v, overall, Dn), { digits: 0, unit: 'RPM' }),
      row('torque', 'Mechanical torque multiplication (engine to axle, no converter)', overall, { unit: ': 1' }), row('tract', 'Theoretical tractive force per lb-ft of engine torque', M.tractiveLbfPerLbFt(overall, Dn), { unit: 'lbf', digits: 0 })];
    if (M.pos(wOrig) && Number.isFinite(wAdd)) rows.push(row('wt', 'Weight vs original', (wAdd / wOrig) * 100, { unit: '%', digits: 1, diff: false }));
    return { rows, notes: [esc(tradeoff(sc.usage, effPct)), 'Tractive force is wheel torque divided by rolling radius. It is a theoretical number; it is not the force the tire can put on the ground, which also depends on traction, converter multiplication and drivetrain losses.'] };
  },
  after(state, rs) {
    const sh = state.shared, i = state.baseline, sc = state.scenarios[i], r = rs[i]; if (!sc || r.error) return '';
    const Do = dia(sh.origTire, sh.origMeasured), Ro = toNum(sh.origAxle), Dn = dia(sc.tire, sc.measured), dr = resolveDt(sc.dt), v = toNum(sh.speed);
    const list = [...AXLES, toNum(sh.customAxle)].filter(M.pos);
    const body = list.map(a => { const eff = M.effectiveAxleRatio(a, Do, Dn), ov = M.overallRatio(dr.ratio, a), rest = M.restorationRatio(Ro, Do, Dn); return `<tr><th scope="row">${fmt(a, 2)}${AXLES.includes(a) ? '' : ' (custom)'}</th><td>${fmt(eff, 2)}</td><td>${fmt((a / rest - 1) * 100, 1)}%</td><td>${fmt(M.rpmAtMph(v, ov, Dn), 0)}</td><td>${fmt(M.tractiveLbfPerLbFt(ov, Dn), 0)}</td></tr>`; }).join('');
    return `<h4 class="cmp-h">Axle ratio options for "${esc(sc.name)}" (baseline scenario)</h4><p class="meta">Same tire, transmission and gear as the baseline. Ratios are common values, not a statement that they fit or are available for your axle.</p><div class="tw" tabindex="0" role="region" aria-label="Axle ratio options table"><table class="ct"><thead><tr><th scope="col">Axle ratio</th><th scope="col">Effective ratio (original-tire reference)</th><th scope="col">vs restoration ratio</th><th scope="col">RPM at ${fmt(v, 0)} mph</th><th scope="col">Tractive lbf per lb-ft</th></tr></thead><tbody>${body}</tbody></table></div>`;
  },
};

/* ============ 2. Highway RPM ============ */
export const rpm = {
  id: 'rpm', sharedTitle: 'Custom road speed', shared: () => ({ customSpeed: '72' }),
  sharedFields: (s) => field('Custom road speed (mph)', inp('r-cs', 'customSpeed', s.customSpeed, { type: 'number' }), 'r-cs'),
  scenarios: () => [
    { name: 'Stock', tire: '33x12.5R15', measured: '', axle: '3.73', dt: defaultDt('850re', 'top'), tc: { ...defaultTc('none'), range: 'high' } },
    { name: '37s, 3.73', tire: '37x12.5R17', measured: '', axle: '3.73', dt: defaultDt('850re', 'top'), tc: { ...defaultTc('none'), range: 'high' } },
    { name: '37s, 4.56', tire: '37x12.5R17', measured: '', axle: '4.56', dt: defaultDt('850re', 'top'), tc: { ...defaultTc('none'), range: 'high' } },
    { name: '37s, 4.88', tire: '37x12.5R17', measured: '', axle: '4.88', dt: defaultDt('850re', 'top'), tc: { ...defaultTc('none'), range: 'high' } },
  ],
  card: (sc, p) => `<div class="cf2">${field('Tire', inp(p + '-t', 'tire', sc.tire), p + '-t')}${field('Measured diameter (in, optional)', inp(p + '-m', 'measured', sc.measured, { type: 'number' }), p + '-m')}</div>${field('Axle ratio', inp(p + '-a', 'axle', sc.axle, { type: 'number' }), p + '-a')}${dtFields(p, sc.dt, { allowTop: true })}${tcFields(p, sc.tc, { allowNone: true })}`,
  compute(sc, sh) {
    const d = dia(sc.tire, sc.measured), R = toNum(sc.axle), dr = resolveDt(sc.dt), tr = resolveTc(sc.tc), cs = toNum(sh.customSpeed);
    if (![d, R].every(M.pos)) return { error: BAD };
    if (dr.error) return { error: dr.error }; if (tr.error) return { error: tr.error };
    const rg = pickRange(tr, sc.tc.range || 'high'), overall = M.overallRatio(dr.ratio, rg.ratio, R);
    const rows = [row('overall', `Overall reduction (${dr.gear.label.split(':')[0]} x ${rg.label} range x axle)`, overall, { digits: 3 })];
    for (const s of SPEEDS) rows.push(row('rpm' + s, `RPM at ${s} mph`, M.rpmAtMph(s, overall, d), { digits: 0, unit: 'RPM' }));
    if (M.pos(cs)) rows.push(row('rpmc', `RPM at ${fmt(cs, 1)} mph`, M.rpmAtMph(cs, overall, d), { digits: 0, unit: 'RPM' }));
    return { rows, notes: ['This is RPM with the converter fully locked or a manual clutch engaged. An automatic with an unlocked converter runs a few hundred RPM higher (slip), and many automatics shift between gears. Pick the gear you actually expect to be in; the tool does not assume the top gear.', 'Real rolling diameter is smaller than the nominal size under load and as the tire wears. Enter a measured rolling diameter for better accuracy.'] };
  },
};

/* ============ 3. Standard / metric tire conversion ============ */
const METRIC = ['245/75R16', '265/75R16', '285/75R16', '295/75R16', '305/70R16', '255/70R17', '265/70R17', '275/70R17', '285/70R17', '295/70R17', '305/70R17', '315/70R17', '265/65R18', '275/65R18', '285/65R18', '295/65R18', '275/55R20', '285/55R20', '295/60R20'];
const FLOT = ['31x10.5R15', '33x12.5R15', '35x12.5R15', '33x12.5R17', '35x12.5R17', '37x12.5R17', '37x13.5R17', '38x13.5R17', '40x13.5R17', '35x12.5R20'];
const nearest = (d, list) => list.map(s => ({ s, d: M.parseTire(s).diameterIn })).sort((a, b) => Math.abs(a.d - d) - Math.abs(b.d - d)).slice(0, 3).map(x => `${x.s} (${fmt(x.d, 1)} in)`).join(', ');
export const tire = {
  id: 'tire', scenarios: () => [{ name: 'A: 285/70R17', size: '285/70R17', measured: '' }, { name: 'B: 35x12.5R17', size: '35x12.5R17', measured: '' }, { name: 'C: 295/70R17', size: '295/70R17', measured: '' }, { name: 'D: 37x12.5R17', size: '37x12.5R17', measured: '' }],
  card: (sc, p) => `${field('Tire size', inp(p + '-s', 'size', sc.size, { hint: 'Metric 285/70R17 or flotation 35x12.5R17.' }), p + '-s', 'Metric 285/70R17 or flotation 35x12.5R17. A plain number is a diameter in inches.')}${field('Measured rolling diameter (in, optional)', inp(p + '-m', 'measured', sc.measured, { type: 'number' }), p + '-m')}`,
  compute(sc) {
    const t = M.parseTire(sc.size); if (!t || !M.pos(t.diameterIn)) return { error: 'Could not read that size. Use a form like 285/70R17 or 35x12.5R17.' };
    const d = dia(sc.size, sc.measured), rows = [row('dia', 'Overall diameter', d, { unit: 'in' }), row('dmm', 'Overall diameter', d * 25.4, { unit: 'mm', digits: 0 })];
    if (t.widthMm) rows.push(row('wmm', 'Section width', t.widthMm, { unit: 'mm', digits: 0 }), row('win', 'Section width', t.widthMm / 25.4, { unit: 'in', digits: 2 }));
    if (t.rim) { const sw = M.sidewallMm(d, t.rim); rows.push(row('rim', 'Wheel diameter', t.rim, { unit: 'in', diff: false }), row('swmm', 'Sidewall height', sw, { unit: 'mm', digits: 0 }), row('swin', 'Sidewall height', sw / 25.4, { unit: 'in', digits: 2 })); if (t.aspect != null) rows.push(row('asp', 'Aspect ratio', t.aspect, { unit: '%', digits: 1, diff: false })); }
    rows.push(row('circ', 'Circumference', M.circumferenceIn(d), { unit: 'in', digits: 1 }), row('rpm', 'Tire revolutions per mile', M.revsPerMile(d), { digits: 0 }));
    let eq = '';
    if (t.kind === 'metric') eq = `Flotation style: ${fmt(d, 1)}x${fmt(t.widthMm / 25.4, 1)}R${t.rim}`; else if (t.kind === 'flotation' && t.rim) eq = `Metric style: ${Math.round(t.widthMm)}/${Math.round(t.aspect)}R${t.rim} (aspect ratio rounded)`;
    const notes = [];
    if (eq) notes.push(esc(eq)); else notes.push('Add the wheel diameter and width (like 35x12.5R17) to convert between metric and flotation.');
    notes.push(`Nearest nominal metric candidates: ${esc(nearest(d, METRIC))}. Nearest nominal flotation candidates: ${esc(nearest(d, FLOT))}. These are nominal sizes from a short list, not a catalog, and are not a promise that a tire is made or in stock.`, 'Measured dimensions vary by brand, wheel width, air pressure and wear.');
    return { rows, notes };
  },
};

/* ============ 4. Speedometer correction ============ */
const SENSORS = [['wheel', 'Wheel speed sensor (ABS or hub)'], ['shaft', 'Transmission or transfer case output shaft, high range'], ['shaftTc', 'Output shaft ahead of a transfer case range change'], ['unknown', 'I do not know (show both)']];
function speedoFactors(sc, sh) {
  const Do = dia(sh.origTire, sh.origMeasured), Dn = dia(sc.tire, sc.measured), Ro = toNum(sh.origAxle), Rn = toNum(sc.axle);
  if (![Do, Dn, Ro, Rn].every(M.pos)) return null;
  const up = sc.sensor === 'shaftTc' ? [toNum(sc.upO), toNum(sc.upN)] : [1, 1];
  if (!up.every(M.pos)) return null;
  const wheel = M.speedoWheelFactor(Do, Dn), shaft = M.speedoShaftFactor(Do, Dn, Ro, Rn, up[0], up[1]);
  return { wheel, shaft, list: sc.sensor === 'wheel' ? [['wheel', 'wheel speed sensor', wheel]] : sc.sensor === 'unknown' ? [['wheel', 'if wheel speed sensor', wheel], ['shaft', 'if output shaft sensor', shaft]] : [['shaft', 'output shaft sensor', shaft]] };
}
export const speedo = {
  id: 'speedo', sharedTitle: 'Original (calibrated) setup', shared: () => ({ origTire: '31x10.5R15', origMeasured: '', origAxle: '3.73' }),
  sharedFields: (s) => `<div class="cf3">${field('Original calibrated tire', inp('s-ot', 'origTire', s.origTire), 's-ot', 'The size the speedometer was set up for.')}${field('Measured original diameter (in, optional)', inp('s-om', 'origMeasured', s.origMeasured, { type: 'number' }), 's-om')}${field('Original axle ratio', inp('s-oa', 'origAxle', s.origAxle, { type: 'number' }), 's-oa')}</div>`,
  scenarios: () => [{ name: '35s, same gears', tire: '35x12.5R17', measured: '', axle: '3.73', sensor: 'unknown', upO: '1', upN: '1', indicated: '60' }, { name: '35s, 4.56 gears', tire: '35x12.5R17', measured: '', axle: '4.56', sensor: 'unknown', upO: '1', upN: '1', indicated: '60' }, { name: '37s, 4.88 gears', tire: '37x12.5R17', measured: '', axle: '4.88', sensor: 'unknown', upO: '1', upN: '1', indicated: '60' }, { name: 'Regeared to match 35s', tire: '35x12.5R17', measured: '', axle: '4.17', sensor: 'unknown', upO: '1', upN: '1', indicated: '60' }],
  card: (sc, p) => `<div class="cf2">${field('New tire', inp(p + '-t', 'tire', sc.tire), p + '-t')}${field('Measured diameter (in, optional)', inp(p + '-m', 'measured', sc.measured, { type: 'number' }), p + '-m')}</div><div class="cf2">${field('New axle ratio', inp(p + '-a', 'axle', sc.axle, { type: 'number' }), p + '-a')}${field('Speed shown on speedometer (mph)', inp(p + '-i', 'indicated', sc.indicated, { type: 'number' }), p + '-i')}</div>${field('Where does the speed signal come from?', sel(p + '-s', 'sensor', sc.sensor, SENSORS, { struct: true }), p + '-s')}${sc.sensor === 'shaftTc' ? `<div class="cf2">${field('Gearing between sensor and axle, original (high range = 1)', inp(p + '-uo', 'upO', sc.upO, { type: 'number' }), p + '-uo')}${field('Gearing between sensor and axle, new', inp(p + '-un', 'upN', sc.upN, { type: 'number' }), p + '-un')}</div>` : ''}`,
  compute(sc, sh) {
    const f = speedoFactors(sc, sh), v = toNum(sc.indicated); if (!f || !M.pos(v)) return { error: BAD };
    const rows = [];
    for (const [k, lab, fac] of f.list) {
      const e = M.speedoErrors(fac), sfx = f.list.length > 1 ? ` (${lab})` : '';
      rows.push(row('f' + k, 'Correction factor, multiply indicated speed by' + sfx, fac, { digits: 4 }), row('act' + k, `Actual speed at ${fmt(v, 1)} mph indicated` + sfx, v * fac, { unit: 'mph', digits: 1 }), row('kmh' + k, 'Actual speed' + sfx, v * fac * 1.609344, { unit: 'km/h', digits: 1 }),
        row('e1' + k, 'Speedometer error, (indicated − actual) ÷ actual' + sfx, e.indicatedOverActualPct, { unit: '%', digits: 2, diff: false }), row('e2' + k, 'Error, (actual − indicated) ÷ indicated' + sfx, e.actualOverIndicatedPct, { unit: '%', digits: 2, diff: false }),
        row('odo' + k, 'Odometer shows after 100 real miles' + sfx, e.odometerPer100ActualMiles, { unit: 'mi', digits: 1 }));
    }
    const notes = ['A negative indicated-vs-actual error means the speedometer reads low, so you are going faster than it shows. The two error lines use different denominators; both are shown so you can compare them with other sources.'];
    if (sc.sensor === 'unknown') notes.push('Sensor location unknown, so both cases are shown. A wheel-speed sensor only cares about tire size; a shaft sensor also changes with axle ratio. Transmission gear does not matter for either.');
    if (sc.sensor === 'shaft' || sc.sensor === 'unknown') notes.push('Shaft case assumes unchanged sensor gearing and high range (no transfer case reduction between the sensor and the axle).');
    notes.push('Reprogramming and calibration procedures vary by vehicle. This tool shows the math, not how to recalibrate.');
    return { rows, notes };
  },
  after(state) {
    const spd = [30, 40, 50, 55, 60, 65, 70, 75, 80];
    const cols = []; state.scenarios.forEach(sc => { const f = speedoFactors(sc, state.shared); if (f) f.list.forEach(([k, lab, fac]) => cols.push({ name: sc.name + (f.list.length > 1 ? ` (${lab})` : ''), fac })); });
    if (!cols.length) return '';
    return `<h4 class="cmp-h">Indicated speed to actual speed</h4><div class="tw" tabindex="0" role="region" aria-label="Indicated to actual speed table"><table class="ct"><thead><tr><th scope="col">Speedometer reads (mph)</th>${cols.map(c => `<th scope="col">${esc(c.name)}</th>`).join('')}</tr></thead><tbody>${spd.map(s => `<tr><th scope="row">${s}</th>${cols.map(c => `<td>${fmt(s * c.fac, 1)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="meta">Table shows actual mph for each indicated mph.</p>`;
  },
};

/* ============ 5. Crawl ratio and doubler comparison ============ */
const mkCrawl = (name, txId, tcId, axle = '4.10', tire = '35x12.5R17', box = '1') => ({ name, axle, tire, measured: '', box, rpm: '1000', dt: defaultDt(txId, 'first'), tc: { ...defaultTc(tcId), range: 'deepest' } });
export const crawl = {
  id: 'crawl',
  scenarios: () => [mkCrawl('Factory 2.72 low', '850re', 'np231'), mkCrawl('Factory 4.0 low', '850re', 'np241or'), mkCrawl('Atlas 2-speed 4.3', '850re', 'atlas2-4_3'), mkCrawl('Atlas 4-speed 4.3', '850re', 'atlas4-4_3')],
  examples: [
    { name: 'Factory 2.72 vs 4.0 vs Atlas', scenarios: () => [mkCrawl('Factory 2.72', '850re', 'np231'), mkCrawl('Factory 4.0 (Rock-Trac)', '850re', 'np241or'), mkCrawl('Atlas 2-speed 3.8', '850re', 'atlas2-3_8'), mkCrawl('Atlas 4-speed 3.8', '850re', 'atlas4-3_8')] },
    { name: 'Atlas 2-speed vs 4-speed', scenarios: () => [mkCrawl('Atlas 2-speed 3.8', '850re', 'atlas2-3_8'), mkCrawl('Atlas 4-speed 3.8', '850re', 'atlas4-3_8'), mkCrawl('Atlas 2-speed 4.3', '850re', 'atlas2-4_3'), mkCrawl('Atlas 4-speed 4.3', '850re', 'atlas4-4_3')] },
    { name: 'Two-case doublers', scenarios: () => [mkCrawl('NP231 single', '850re', 'np231'), mkCrawl('NP231 + NP231', '850re', 'combo-np231-np231'), mkCrawl('NP231 + Dana 300', '850re', 'combo-np231-dana300'), mkCrawl('NP231 + NP205', '850re', 'combo-np231-np205'), mkCrawl('NP203 + NP205', '850re', 'combo-np203-np205')] },
    { name: 'Toyota single vs dual', scenarios: () => [mkCrawl('RF1A single 2.28', 'a340f', 'rf1a', '4.88', '33x12.5R15'), mkCrawl('RF1A + RF1A', 'a340f', 'combo-rf1a-rf1a', '4.88', '33x12.5R15'), mkCrawl('RF1A + 4.7 gears', 'a340f', 'combo-rf1a-47', '4.88', '33x12.5R15')] },
  ],
  card: (sc, p) => `<div class="cf2">${field('Axle ratio', inp(p + '-a', 'axle', sc.axle, { type: 'number' }), p + '-a')}${field('Tire', inp(p + '-t', 'tire', sc.tire), p + '-t')}</div><div class="cf2">${field('Measured diameter (in, optional)', inp(p + '-m', 'measured', sc.measured, { type: 'number' }), p + '-m')}${field('Engine RPM for speed', inp(p + '-r', 'rpm', sc.rpm, { type: 'number' }), p + '-r')}</div>${field('Extra reduction box ratio (optional, 1 = none)', inp(p + '-b', 'box', sc.box, { type: 'number' }), p + '-b', 'A separate gearbox in the driveline. It multiplies everything once; do not also pick a compound range for it.')}${dtFields(p, sc.dt)}${tcFields(p, sc.tc)}`,
  compute(sc) {
    const d = dia(sc.tire, sc.measured), R = toNum(sc.axle), box = toNum(sc.box || 1), er = toNum(sc.rpm), dr = resolveDt(sc.dt), tr = resolveTc(sc.tc);
    if (![d, R, box].every(M.pos)) return { error: BAD }; if (dr.error) return { error: dr.error }; if (tr.error) return { error: tr.error };
    const per = tr.ranges.map(r => { const o = M.overallRatio(dr.ratio, r.ratio, R, box); return { ...r, overall: o, mph: M.pos(er) ? M.mphAtRpm(er, o, d) : NaN }; });
    const pick = pickRange(tr, sc.tc.range), sel_ = per.find(x => x.id === pick.id), hi = per[0];
    const table = `<div class="tw" tabindex="0" role="region" aria-label="All ranges"><table class="ct sm"><thead><tr><th scope="col">Range (shift state)</th><th scope="col">Transfer ratio</th><th scope="col">Overall ratio</th><th scope="col">mph at ${fmt(er, 0)} RPM</th></tr></thead><tbody>${per.map(x => `<tr${x.id === pick.id ? ' class="hl"' : ''}><th scope="row">${esc(x.label)}</th><td>${fmt(x.ratio, 4)}</td><td>${fmt(x.overall, 2)}:1</td><td>${fmt(x.mph, 2)}</td></tr>`).join('')}</tbody></table></div>`;
    const rows = [row('sel', `Mechanical crawl ratio (${pick.label}, ${dr.gear.label.split(':')[0]} gear)`, sel_.overall, { unit: ': 1' }), row('mph', `Speed at ${fmt(er, 0)} RPM (${pick.label})`, sel_.mph, { unit: 'mph', digits: 2 }), row('tq', 'Theoretical torque multiplication (engine to axle, no converter)', sel_.overall, { unit: ': 1' }), row('high', 'High range overall ratio', hi.overall, { unit: ': 1' }), { key: 'tbl', label: 'All ranges', table, value: NaN }];
    const notes = ['Overall mechanical ratio = transmission gear x transfer range x axle ratio (x any extra box). A compound range is already the product of its two stages and is used once.', 'A torque converter multiplies torque by an amount that changes with speed, so it is not included. Numbers do not mean the parts fit together, will shift in that combination, will hold the torque, or work with the vehicle electronics.'];
    if (tr.tc.kind === 'combo' || tr.tc.kind === 'doubler') notes.push('Intermediate ranges can have the same number but are different shift states, so each is listed.');
    return { rows, notes };
  },
  after: () => `<p class="meta">Jon's doubler videos: none are linked here yet. Send the video addresses and they can be added next to this calculator.</p>`,
};

/* ============ 6. Camping power planner ============ */
const BATT = [['300', '300 Wh'], ['500', '500 Wh'], ['600', '600 Wh'], ['1000', '1000 Wh'], ['1500', '1500 Wh'], ['2000', '2000 Wh'], ['custom', 'Custom']];
const PRESETS = [
  { id: 'fridge', name: 'Fridge (compressor)', kind: 'duty', watts: '55', dutyPct: '35', hours: '24', efficiencyPct: '90', note: 'Estimate. Measure your own.' },
  { id: 'cpap', name: 'CPAP', kind: 'std', watts: '30', hours: '8', efficiencyPct: '90', note: 'Estimate. Heated humidifier adds a lot.' },
  { id: 'heater', name: 'Diesel heater', kind: 'heater', watts: '20', hours: '8', startWh: '15', starts: '2', efficiencyPct: '100', note: 'Estimate. Fan and glow plug draw varies by model.' },
  { id: 'starlink', name: 'Starlink Mini', kind: 'std', watts: '25', hours: '8', efficiencyPct: '90', note: 'Estimate. Check your plan and model.' },
  { id: 'phones', name: 'Phones', kind: 'std', watts: '15', hours: '3', efficiencyPct: '85', note: 'Estimate.' },
  { id: 'lights', name: 'Lights', kind: 'std', watts: '10', hours: '5', efficiencyPct: '95', note: 'Estimate.' },
  { id: 'camera', name: 'Cameras and drone batteries', kind: 'std', watts: '40', hours: '1.5', efficiencyPct: '85', note: 'Estimate.' },
  { id: 'custom', name: 'Custom device', kind: 'std', watts: '50', hours: '2', efficiencyPct: '90', note: '' },
];
const newDev = (id, st = 0) => { const p = PRESETS.find(x => x.id === id) || PRESETS[PRESETS.length - 1]; return { name: p.name, kind: p.kind, watts: p.watts || '', dutyPct: p.dutyPct || '100', hours: p.hours || '', startWh: p.startWh || '', starts: p.starts || '', measuredWh: '', efficiencyPct: p.efficiencyPct || '100', station: String(st) }; };
const mkStation = (cap) => ({ name: `${cap} Wh station`, preset: String(cap), cap: String(cap), start: '100', reserve: '20', limit: '', idleW: '0', idleH: '0' });
const mkPower = (name, cap) => ({ name, days: '3', stations: [mkStation(cap)], devices: [newDev('fridge'), newDev('phones'), newDev('lights'), newDev('starlink')] });
const kindLabel = { std: 'Watts x hours', duty: 'Compressor: watts x duty cycle x hours', heater: 'Heater: startup Wh x starts + running W x hours', measured: 'Measured Wh per day' };
function powerCalc(sc) {
  const days = toNum(sc.days); if (!M.pos(days)) return { error: 'Trip days must be above zero.' };
  const st = sc.stations.map(s => ({ s, cap: toNum(s.cap), start: toNum(s.start), res: toNum(s.reserve), limit: toNum(s.limit), idle: (toNum(s.idleW) || 0) * (toNum(s.idleH) || 0), daily: 0, peakW: 0, devs: [] }));
  if (st.some(x => !M.pos(x.cap) || !Number.isFinite(x.start) || !Number.isFinite(x.res))) return { error: 'Each station needs a capacity above zero and start and reserve percentages.' };
  sc.devices.forEach(d => { const wh = M.loadWhPerDay(d), x = st[+d.station] || st[0]; x.daily += wh; x.peakW += toNum(d.watts) || 0; x.devs.push({ d, wh }); });
  st.forEach(x => { x.daily += x.idle; x.usable = M.usableWh(x.cap, x.start, x.res); x.trip = x.daily * days; x.runtime = x.daily > 0 ? x.usable / x.daily : Infinity; x.remain = x.usable - x.trip; x.short = Math.max(0, x.trip - x.usable); x.dailyLeft = x.usable / days - x.daily; x.minCap = M.minCapacityWh(x.trip, x.start, x.res); x.over = M.pos(x.limit) && x.peakW > x.limit; });
  return { days, st };
}
export const power = {
  id: 'power', scenarios: () => [mkPower('500 Wh station', 500), mkPower('1000 Wh station', 1000), mkPower('1500 Wh station', 1500), mkPower('2000 Wh station', 2000)],
  examples: [{ name: 'Two separate stations (fridge on one, the rest on another)', scenarios: () => { const a = mkPower('Two stations', 1000); a.stations.push(mkStation(500)); a.devices = [newDev('fridge', 0), newDev('cpap', 1), newDev('phones', 1), newDev('lights', 1)]; return [a, mkPower('One 1500 Wh', 1500), mkPower('One 2000 Wh', 2000), mkPower('One 1000 Wh', 1000)]; } }],
  card(sc, p) {
    const stations = sc.stations.map((s, k) => `<fieldset class="mini"><legend>Power station ${k + 1}</legend><div class="cf2">${field('Name', inp(`${p}-sn${k}`, `stations.${k}.name`, s.name), `${p}-sn${k}`)}${field('Capacity preset', sel(`${p}-sp${k}`, `stations.${k}.preset`, s.preset, BATT, { struct: true }), `${p}-sp${k}`)}</div>
      <div class="cf3">${field('Rated capacity (Wh)', inp(`${p}-sc${k}`, `stations.${k}.cap`, s.cap, { type: 'number' }), `${p}-sc${k}`)}${field('Starting charge (%)', inp(`${p}-ss${k}`, `stations.${k}.start`, s.start, { type: 'number' }), `${p}-ss${k}`)}${field('Reserve to keep (%)', inp(`${p}-sr${k}`, `stations.${k}.reserve`, s.reserve, { type: 'number' }), `${p}-sr${k}`)}</div>
      <div class="cf3">${field('Idle draw (W, optional)', inp(`${p}-si${k}`, `stations.${k}.idleW`, s.idleW, { type: 'number' }), `${p}-si${k}`)}${field('Idle hours per day', inp(`${p}-sh${k}`, `stations.${k}.idleH`, s.idleH, { type: 'number' }), `${p}-sh${k}`)}${field('Output limit (W, only if you know it)', inp(`${p}-sl${k}`, `stations.${k}.limit`, s.limit, { type: 'number' }), `${p}-sl${k}`)}</div>
      ${sc.stations.length > 1 ? `<button type="button" class="b2" data-pa="delst" data-k="${k}">Remove station</button>` : ''}</fieldset>`).join('');
    const devs = sc.devices.map((d, k) => `<fieldset class="mini"><legend>${esc(d.name || 'Device')}</legend><div class="cf2">${field('Device', inp(`${p}-dn${k}`, `devices.${k}.name`, d.name), `${p}-dn${k}`)}${field('How to count it', sel(`${p}-dk${k}`, `devices.${k}.kind`, d.kind, Object.entries(kindLabel), { struct: true }), `${p}-dk${k}`)}</div>
      <div class="cf3">${d.kind === 'measured' ? field('Measured Wh per day', inp(`${p}-dm${k}`, `devices.${k}.measuredWh`, d.measuredWh, { type: 'number' }), `${p}-dm${k}`) : field(d.kind === 'heater' ? 'Running watts' : 'Watts', inp(`${p}-dw${k}`, `devices.${k}.watts`, d.watts, { type: 'number' }), `${p}-dw${k}`)}
      ${d.kind === 'duty' ? field('Duty cycle (% of time running)', inp(`${p}-dd${k}`, `devices.${k}.dutyPct`, d.dutyPct, { type: 'number' }), `${p}-dd${k}`) : ''}${d.kind === 'heater' ? field('Startup Wh per start', inp(`${p}-dsw${k}`, `devices.${k}.startWh`, d.startWh, { type: 'number' }), `${p}-dsw${k}`) + field('Starts per day', inp(`${p}-dst${k}`, `devices.${k}.starts`, d.starts, { type: 'number' }), `${p}-dst${k}`) : ''}
      ${d.kind !== 'measured' ? field('Hours per day', inp(`${p}-dh${k}`, `devices.${k}.hours`, d.hours, { type: 'number' }), `${p}-dh${k}`) : ''}${field('Efficiency (%)', inp(`${p}-de${k}`, `devices.${k}.efficiencyPct`, d.efficiencyPct, { type: 'number' }), `${p}-de${k}`, 'AC through an inverter is often 80 to 90. DC loads, 100 or close.')}${field('Runs from', sel(`${p}-dst2${k}`, `devices.${k}.station`, d.station, sc.stations.map((s, i) => [String(i), s.name || 'Station ' + (i + 1)])), `${p}-dst2${k}`)}</div>
      <button type="button" class="b2" data-pa="deldev" data-k="${k}">Remove device</button></fieldset>`).join('');
    return `${field('Trip length (days)', inp(`${p}-days`, 'days', sc.days, { type: 'number' }), `${p}-days`)}<h5>Power stations</h5>${stations}<button type="button" class="b2" data-pa="addst">Add power station</button>
      <h5>Devices</h5>${devs}<div class="cf2"><label class="ex">Add a device <select data-padd>${PRESETS.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label><button type="button" class="b2" data-pa="adddev">Add device</button></div>`;
  },
  compute(sc) {
    const r = powerCalc(sc); if (r.error) return r;
    const rows = []; let totDaily = 0, totUsable = 0, totTrip = 0, totShort = 0, nShort = 0, minRun = Infinity;
    r.st.forEach((x, k) => { totDaily += x.daily; totUsable += x.usable; totTrip += x.trip; totShort += x.short; if (x.short > 0) nShort++; minRun = Math.min(minRun, x.runtime); });
    const detail = r.st.map((x, k) => `<div class="tw" tabindex="0" role="region" aria-label="${esc(x.s.name)} details"><table class="ct sm"><caption>${esc(x.s.name)} (used on its own, not combined with other stations)</caption><tbody>
      ${x.devs.map(y => `<tr><th scope="row">${esc(y.d.name)}</th><td>${fmt(y.wh, 1)} Wh per day (battery side)</td></tr>`).join('')}${x.idle ? `<tr><th scope="row">Idle draw</th><td>${fmt(x.idle, 1)} Wh per day</td></tr>` : ''}
      <tr><th scope="row">Daily total</th><td>${fmt(x.daily, 1)} Wh</td></tr><tr><th scope="row">Usable (capacity x (start − reserve))</th><td>${fmt(x.usable, 1)} Wh</td></tr><tr><th scope="row">Runtime</th><td>${x.runtime === Infinity ? 'no load' : fmt(x.runtime, 1) + ' days'}</td></tr>
      <tr><th scope="row">Trip total (${fmt(r.days, 1)} days)</th><td>${fmt(x.trip, 1)} Wh</td></tr><tr><th scope="row">${x.remain >= 0 ? 'Left at end of trip' : 'Shortfall'}</th><td>${fmt(Math.abs(x.remain), 1)} Wh</td></tr>
      <tr><th scope="row">Daily surplus or deficit</th><td>${sign(x.dailyLeft, 1)} Wh per day</td></tr><tr><th scope="row">Smallest rated capacity for this trip</th><td>${x.minCap === Infinity ? 'start charge is at or below the reserve' : fmt(x.minCap, 0) + ' Wh'}</td></tr>
      ${M.pos(x.limit) ? `<tr><th scope="row">Output check</th><td class="${x.over ? 'err' : ''}">${x.over ? `Possible overload: assigned devices add up to ${fmt(x.peakW, 0)} W if all run at once, above your ${fmt(x.limit, 0)} W limit.` : `Assigned devices add up to ${fmt(x.peakW, 0)} W, within your ${fmt(x.limit, 0)} W limit if all run at once.`}</td></tr>` : ''}</tbody></table></div>`).join('');
    rows.push(row('daily', 'Daily battery-side use, all stations', totDaily, { unit: 'Wh', digits: 0 }), row('usable', 'Usable energy, all stations (each used separately)', totUsable, { unit: 'Wh', digits: 0 }), row('trip', 'Trip total', totTrip, { unit: 'Wh', digits: 0 }), row('short', 'Shortfall, summed over stations', totShort, { unit: 'Wh', digits: 0 }), row('nshort', 'Stations that run short', nShort, { digits: 0 }), row('minrun', 'Shortest station runtime', minRun, { unit: 'days', digits: 1, diff: Number.isFinite(minRun) }), { key: 'dt', label: 'Station details', table: detail, value: NaN });
    return { rows, notes: ['Each load is divided by its efficiency once. Usable Wh = rated capacity x (starting charge − reserve). Stations are independent; this tool does not combine batteries physically. Output limits are only checked if you enter them, and capacity alone does not show a device will work with a station. Presets are rough estimates; replace them with measured values. Solar is not included.'] };
  },
  click(b, state, ctx) {
    const pa = b.dataset.pa; if (!pa) return; const card = b.closest('.sc'); const sc = state.scenarios[+card.dataset.i]; const k = +b.dataset.k;
    if (pa === 'addst') sc.stations.push(mkStation(500)); else if (pa === 'delst' && sc.stations.length > 1) { sc.stations.splice(k, 1); sc.devices.forEach(d => { if (+d.station >= sc.stations.length) d.station = '0'; }); }
    else if (pa === 'adddev') { const id = card.querySelector('[data-padd]').value; sc.devices.push(newDev(id)); } else if (pa === 'deldev') sc.devices.splice(k, 1);
    ctx.render();
  },
};
// capacity preset selects write the capacity field
power.onPreset = true;
export const ALL = [gearing, rpm, tire, speedo, crawl, power];
