// Advanced axle gearing.
import * as M from '../../../lib/calc/math.js';
import { esc, fmt, toNum, field, inp, sel, tirePick, defaultDt, resolveDt, effDt, dtCell, gearCell } from '../core.js';
import { BAD, dia, row, R, num, tire, vehiclePanel } from './common.js';

const AXLES = [3.55, 3.73, 4.10, 4.56, 4.88, 5.13, 5.38];
const USAGE = [['highway', 'Highway'], ['mixed', 'Mixed'], ['overlanding', 'Overlanding'], ['rock', 'Rock crawling'], ['trail', 'Trail']];
const tradeoff = (usage, changePct) => {
  const dir = changePct > 3 ? 'higher' : changePct < -3 ? 'lower' : 'about the same';
  const base = { higher: 'A numerically higher effective ratio than the original gives quicker response, more engine speed at a given road speed, and usually more crawl-speed control, with more fuel use and noise on the highway.', lower: 'A numerically lower effective ratio than the original gives lower engine speed at a given road speed and usually better highway economy, with slower response and more work for the engine on grades, with a load, or with a bigger tire.', 'about the same': 'The effective ratio is close to the original, so the vehicle should feel close to stock for this tire.' }[dir];
  const use = { highway: ' For mostly highway driving, watch engine speed at cruise and any converter lock-up behaviour.', mixed: ' For mixed use, the tradeoff between highway RPM and low-speed pull is the main call.', overlanding: ' For overlanding with a heavy load, extra weight tends to favour numerically higher ratios; keep an eye on highway RPM for long drives.', rock: ' For rock crawling, low-speed control depends on the whole drivetrain (transmission, transfer case and axle), not just the axle ratio.', trail: ' For trail use, a middle ground between low-speed control and highway RPM is common.' }[usage] || '';
  return base + use + ' These are qualitative tradeoffs, not a recommendation: engine, weight, tires and use all matter.';
};
const mk = (t, a, w = '0') => ({ tire: t, measured: '', axle: a, addWeight: w, gear: '', dtOv: '' });
export const gearing = {
  id: 'gear', title: 'Advanced axle gearing', sharedTitle: 'Vehicle and original setup',
  shared: () => ({ dt: defaultDt('850re', 'top'), origTire: '285/70R17', origMeasured: '', origAxle: '3.73', origWeight: '', speed: '65', customAxle: '4.30', usage: 'mixed' }),
  sharedHtml: (s) => vehiclePanel('gear-sh', s) + `<h3>Original (stock) setup</h3><div class="cx-g"><div class="cf tpf"><label for="gear-ot">Original tire (stock or last calibrated)</label>${tirePick('gear-ot', 'origTire', s.origTire)}</div>${field('Original axle ratio', inp('gear-oa', 'origAxle', s.origAxle, { type: 'number' }), 'gear-oa')}${field('Measured original diameter (in, optional)', inp('gear-om', 'origMeasured', s.origMeasured, { type: 'number' }), 'gear-om')}${field('Original weight (lb, optional)', inp('gear-ow', 'origWeight', s.origWeight, { type: 'number' }), 'gear-ow')}</div><h3>Comparison settings</h3><div class="cx-g">${field('Road speed for RPM (mph)', inp('gear-sp', 'speed', s.speed, { type: 'number' }), 'gear-sp')}${field('Primary use', sel('gear-us', 'usage', s.usage, USAGE), 'gear-us')}${field('Custom axle ratio for the options table', inp('gear-ca', 'customAxle', s.customAxle, { type: 'number' }), 'gear-ca')}</div>`,
  scenarios: () => [mk('285/70R17', '3.73'), mk('37x12.5R17', '4.88', '300')],
  effective: (sc, sh) => ({ ...sc, dt: effDt(sc, sh), usage: sh.usage }),
  inputRows: (sc, p, sh) => [
    R('Tire size', tire(`${p}-t`, 'tire', sc.tire)),
    R('Axle ratio', num(`${p}-a`, 'axle', sc.axle)),
    R('Measured tire diameter', num(`${p}-m`, 'measured', sc.measured, { placeholder: 'inches, optional' }), { adv: true }),
    R('Added weight (lb)', num(`${p}-w`, 'addWeight', sc.addWeight), { adv: true }),
    R('Transmission', dtCell(sc, p, sh), { adv: true }),
    R('Gear', gearCell(sc, p, sh), { adv: true }),
  ],
  compute(sc, sh) {
    const Do = dia(sh.origTire, sh.origMeasured), Ro = toNum(sh.origAxle), Dn = dia(sc.tire, sc.measured), Rr = toNum(sc.axle), v = toNum(sh.speed), dr = resolveDt(sc.dt);
    if (![Do, Ro, Dn, Rr, v].every(M.pos)) return { error: BAD };
    if (dr.error) return { error: dr.error };
    const rest = M.restorationRatio(Ro, Do, Dn), eff = M.effectiveAxleRatio(Rr, Do, Dn), overall = M.overallRatio(dr.ratio, Rr), effPct = (eff / Ro - 1) * 100;
    const wOrig = toNum(sh.origWeight), wAdd = toNum(sc.addWeight);
    const rows = [row('eff', 'Effective axle ratio', eff, { big: true, unit: ': 1' }), row('rpm', `Engine speed at ${fmt(v, 1)} mph`, M.rpmAtMph(v, overall, Dn), { digits: 0, unit: 'RPM', big: true }), row('effPct', 'Effective gearing vs original', effPct, { unit: '%', digits: 1, diff: false, big: true }),
      row('dia', 'Tire diameter', Dn, { unit: 'in' }), row('axle', 'Axle ratio', Rr, { unit: ': 1' }), row('rest', 'Restoration ratio for this tire', rest, { unit: ': 1' }), row('vsRest', 'Axle ratio vs restoration ratio', (Rr / rest - 1) * 100, { unit: '%', digits: 1, diff: false }),
      row('overall', `Overall ratio (${dr.gear.label.split(':')[0]} gear × axle)`, overall, { unit: ': 1' }), row('tract', 'Tractive force per lb-ft of engine torque', M.tractiveLbfPerLbFt(overall, Dn), { unit: 'lbf', digits: 2 })];
    if (M.pos(wOrig) && Number.isFinite(wAdd)) rows.push(row('wt', 'Weight vs original', (wAdd / wOrig) * 100, { unit: '%', digits: 1, diff: false }));
    const list = [...AXLES, toNum(sh.customAxle)].filter(M.pos);
    const body = list.map(a => { const e = M.effectiveAxleRatio(a, Do, Dn), ov = M.overallRatio(dr.ratio, a); return `<tr><th scope="row">${fmt(a, 2)}${AXLES.includes(a) ? '' : ' (custom)'}</th><td>${fmt(e, 2)}</td><td>${fmt((a / rest - 1) * 100, 1)}%</td><td>${fmt(M.rpmAtMph(v, ov, Dn), 0)}</td><td>${fmt(M.tractiveLbfPerLbFt(ov, Dn), 0)}</td></tr>`; }).join('');
    rows.push({ key: 'ax', label: 'Axle ratio options', value: NaN, table: `<div class="cx-tw" tabindex="0" role="region" aria-label="Axle ratio options"><table class="cx-st"><thead><tr><th scope="col">Axle ratio</th><th scope="col">Effective ratio</th><th scope="col">vs restoration ratio</th><th scope="col">RPM at ${fmt(v, 0)} mph</th><th scope="col">Tractive lbf per lb-ft</th></tr></thead><tbody>${body}</tbody></table></div><p class="cx-note">Same tire, transmission and gear as this column. Ratios are common values, not a statement that they fit or are available for your axle.</p>` });
    return { rows, notes: [esc(tradeoff(sc.usage, effPct)), 'Tractive force is wheel torque divided by rolling radius. It is a theoretical number; it is not the force the tire can put on the ground, which also depends on traction, converter multiplication and drivetrain losses.'] };
  },
  method: '<p><b>Restoration ratio</b> = original axle ratio × new tire diameter ÷ original tire diameter: the axle ratio that gives the original engine speed after a tire change. <b>Effective axle ratio</b> = axle ratio × original diameter ÷ new diameter, the combination expressed as if it were on the original tire. <b>Engine RPM</b> = mph × overall ratio × 336.13 ÷ tire diameter. Mechanical torque multiplication equals the overall ratio (no converter).</p>',
};
