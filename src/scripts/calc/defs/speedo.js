// Speedometer correction.
import * as M from '../../../lib/calc/math.js';
import { esc, fmt, toNum, field, inp, sel, tirePick } from '../core.js';
import { BAD, dia, row, R, num, tire } from './common.js';

const SENSORS = [['wheel', 'Wheel speed sensor (ABS or hub)'], ['shaft', 'Output shaft, high range'], ['shaftTc', 'Output shaft ahead of a range change'], ['unknown', 'I do not know (show both)']];
function factors(sc, sh) {
  const Do = dia(sh.origTire, sh.origMeasured), Dn = dia(sc.tire, sc.measured), Ro = toNum(sh.origAxle), Rn = toNum(sc.axle);
  if (![Do, Dn, Ro, Rn].every(M.pos)) return null;
  const up = sc.sensor === 'shaftTc' ? [toNum(sc.upO), toNum(sc.upN)] : [1, 1];
  if (!up.every(M.pos)) return null;
  const wheel = M.speedoWheelFactor(Do, Dn), shaft = M.speedoShaftFactor(Do, Dn, Ro, Rn, up[0], up[1]);
  return { list: sc.sensor === 'wheel' ? [['wheel', '', wheel]] : sc.sensor === 'unknown' ? [['wheel', 'wheel sensor', wheel], ['shaft', 'shaft sensor', shaft]] : [['shaft', '', shaft]] };
}
const mk = (t, a) => ({ tire: t, measured: '', axle: a, sensor: 'unknown', upO: '1', upN: '1', indicated: '60' });
export const speedo = {
  id: 'speedo', title: 'Speedometer correction', sharedTitle: 'Original (calibrated) setup',
  shared: () => ({ origTire: '31x10.5R15', origMeasured: '', origAxle: '3.73' }),
  sharedHtml: (s) => `<div class="cx-g"><div class="cf tpf"><label for="speedo-ot">Tire the speedometer was set up for</label>${tirePick('speedo-ot', 'origTire', s.origTire)}</div>${field('Original axle ratio', inp('speedo-oa', 'origAxle', s.origAxle, { type: 'number' }), 'speedo-oa')}${field('Measured original diameter (in, optional)', inp('speedo-om', 'origMeasured', s.origMeasured, { type: 'number' }), 'speedo-om')}</div>`,
  scenarios: () => [mk('35x12.5R17', '3.73'), mk('35x12.5R17', '4.56')],
  inputRows: (sc, p) => [
    R('New tire size', tire(`${p}-t`, 'tire', sc.tire)),
    R('New axle ratio', num(`${p}-a`, 'axle', sc.axle)),
    R('Speedometer reads (mph)', num(`${p}-i`, 'indicated', sc.indicated)),
    R('Measured tire diameter', num(`${p}-m`, 'measured', sc.measured, { placeholder: 'inches, optional' }), { adv: true }),
    R('Speed signal comes from', sel(`${p}-s`, 'sensor', sc.sensor, SENSORS, { struct: true }) + (sc.sensor === 'shaftTc' ? `<div class="cf"><label for="${p}-uo">Gearing from sensor to axle, original</label>${num(`${p}-uo`, 'upO', sc.upO)}</div><div class="cf"><label for="${p}-un">Gearing from sensor to axle, new</label>${num(`${p}-un`, 'upN', sc.upN)}</div>` : ''), { adv: true, hint: 'Both are shown until you choose.' }),
  ],
  compute(sc, sh) {
    const f = factors(sc, sh), v = toNum(sc.indicated); if (!f || !M.pos(v)) return { error: BAD };
    const rows = [];
    for (const [k, lab, fac] of f.list) {
      const e = M.speedoErrors(fac), s = lab ? ` (${lab})` : '';
      rows.push(row('act' + k, `Actual speed at ${fmt(v, 1)} mph shown${s}`, v * fac, { unit: 'mph', digits: 1, big: true }), row('e1' + k, `Speedometer error${s}`, e.indicatedOverActualPct, { unit: '%', digits: 1, diff: false, big: true }),
        row('f' + k, `Correction factor${s}`, fac, { digits: 4 }), row('kmh' + k, `Actual speed${s}`, v * fac * 1.609344, { unit: 'km/h', digits: 1 }),
        row('e2' + k, `Error, relative to indicated${s}`, e.actualOverIndicatedPct, { unit: '%', digits: 1, diff: false }), row('odo' + k, `Odometer after 100 real miles${s}`, e.odometerPer100ActualMiles, { unit: 'mi', digits: 1 }));
    }
    const notes = ['A negative error means the speedometer reads low, so you are going faster than it shows. Two error figures are given because they use different denominators: (indicated − actual) ÷ actual and (actual − indicated) ÷ indicated.'];
    if (sc.sensor === 'unknown') notes.push('Sensor location unknown, so both cases are shown. A wheel-speed sensor only cares about tire size; a shaft sensor also changes with axle ratio. Transmission gear does not matter for either.');
    if (sc.sensor === 'shaft' || sc.sensor === 'unknown') notes.push('Shaft case assumes unchanged sensor gearing and high range (no transfer case reduction between the sensor and the axle).');
    notes.push('Reprogramming and calibration procedures vary by vehicle. This tool shows the math, not how to recalibrate.');
    return { rows, notes };
  },
  details(state) {
    const spd = [30, 40, 50, 55, 60, 65, 70, 75, 80], cols = [];
    state.scenarios.forEach(sc => { const f = factors(sc, state.shared); if (f) f.list.forEach(([k, lab, fac]) => cols.push({ name: sc.name + (lab ? ` (${lab})` : ''), fac })); });
    if (!cols.length) return '';
    return `<details class="cx-det" open><summary>Speedometer reading to actual speed</summary><div class="cx-tw" tabindex="0" role="region" aria-label="Indicated to actual speed"><table class="cx-st"><thead><tr><th scope="col">Reads (mph)</th>${cols.map(c => `<th scope="col">${esc(c.name)}</th>`).join('')}</tr></thead><tbody>${spd.map(s => `<tr><th scope="row">${s}</th>${cols.map(c => `<td>${fmt(s * c.fac, 1)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="cx-note">Actual mph for each speedometer mph.</p></details>`;
  },
  method: '<p><b>Wheel sensor:</b> actual speed = indicated × new diameter ÷ original diameter. <b>Shaft sensor:</b> the factor also includes the original axle ratio ÷ new axle ratio (and any gearing between the sensor and axle). Correction factor = the number to multiply the indicated speed by.</p>',
};
