// Speedometer calibration calculator (v62). Column 1 is the calibrated setup the speedometer was last set for.
import * as M from '../../../lib/calc/math.js';
import { esc, toNum } from '../core.js';
import { fixed, signed, numIn, selIn, fld, tireCell, R, row, BAD } from '../frame.js';

const NAMES = ['Stock / Calibrated', 'Current Setup', 'Future Setup', 'Future Setup 2', 'Future Setup 3'];
const SENSORS = [['wheel', 'Wheel speed (ABS or hub sensor)'], ['shaft', 'Transmission or transfer case output shaft'], ['shaftTc', 'Output shaft ahead of a transfer case range change']];
const mk = (d, a) => ({ tire: d, axle: a, measured: '', up: '1' });
const dOf = (sc) => M.tireDiameter(sc.tire, sc.measured);
/** speed factor = actual / indicated, relative to the calibrated column 0 */
export function factor(sc, sh, cal) {
  const d = dOf(sc), dc = dOf(cal);
  if (!M.pos(d) || !M.pos(dc)) return NaN;
  if (sh.sensor === 'wheel') return M.speedoWheelFactor(dc, d);
  const R = toNum(sc.axle), Rc = toNum(cal.axle), up = sh.sensor === 'shaftTc' ? toNum(sc.up) : 1, upc = sh.sensor === 'shaftTc' ? toNum(cal.up) : 1;
  if (![R, Rc, up, upc].every(M.pos)) return NaN;
  return M.speedoShaftFactor(dc, d, Rc, R, upc, up);
}
const plain = (pct) => (Math.abs(pct) < 0.05 ? 'Speedometer reads correctly.' : `Speedometer reads ${fixed(Math.abs(pct), 1)}% ${pct < 0 ? 'low' : 'high'}.`);
export const speedo = {
  id: 'speedo', title: 'Speedometer calibration calculator', names: NAMES, addLabel: 'Add Future Setup',
  shared: () => ({ sensor: 'wheel', indicated: '60' }),
  sharedHtml: (s) => `<div class="cy-g"><div class="cy-f cy-wide"><label for="speedo-sn">Where the speed signal comes from</label>${selIn('speedo-sn', 'sensor', s.sensor, SENSORS, { struct: true })}</div>${fld('Speedometer reads (mph)', numIn('speedo-in', 'indicated', s.indicated), 'speedo-in')}</div>`,
  scenarios: () => [mk('31', '3.73'), mk('35', '4.56'), mk('37', '4.88')],
  inputRows: (sc, p, sh) => [
    R('Tire diameter', tireCell(`${p}-t`, 'tire', sc.tire), { hint: 'First column = what the speedometer was set up for' }),
    ...(sh.sensor === 'wheel' ? [] : [R('Axle ratio', numIn(`${p}-a`, 'axle', sc.axle))]),
    R('Measured tire diameter (in)', numIn(`${p}-m`, 'measured', sc.measured, { placeholder: 'optional' }), { adv: true }),
    ...(sh.sensor === 'shaftTc' ? [R('Gearing from sensor to axle', numIn(`${p}-u`, 'up', sc.up), { adv: true, hint: '1 in high range' })] : []),
  ],
  compute(sc, sh, raw, { i, all }) {
    const v = toNum(sh.indicated); if (!M.pos(v)) return { error: BAD };
    const f = factor(sc, sh, all[0]); if (!Number.isFinite(f) || f <= 0) return { error: BAD };
    const actual = v * f, err = (v / actual - 1) * 100;
    return { rows: [
      row('act', 'Actual road speed', actual, { unit: 'mph', digits: 1, big: true }),
      row('diff', 'Speed difference', NaN, { str: signed(actual - v, 1), unit: 'mph', sub: i === 0 ? 'vs. indicated' : '' }),
      row('err', 'Speedometer error', NaN, { str: plain(err), small: true }),
    ], notes: [] };
  },
  note: () => 'The first column is the tire and gearing the speedometer was last calibrated for, which may differ from the factory setup. Speed difference is actual speed minus indicated speed. Error is how far the speedometer is off: reads low means you are going faster than shown.',
  details(state, rs, openAttr) {
    const sh = state.shared, v = toNum(sh.indicated), cal = state.scenarios[0], fs = state.scenarios.map(sc => factor(sc, sh, cal));
    if (!M.pos(v) || fs.every(x => !Number.isFinite(x))) return '';
    const spd = [30, 40, 50, 55, 60, 65, 70, 75, 80];
    const head = `<tr><th scope="col"></th>${state.scenarios.map((s, i) => `<th scope="col">${NAMES[i] || NAMES[4]}</th>`).join('')}</tr>`;
    const rowOf = (label, fn) => `<tr><th scope="row">${label}</th>${fs.map(f => `<td>${Number.isFinite(f) ? fn(f) : '—'}</td>`).join('')}</tr>`;
    return `<details class="cy-det" data-k="detail"${openAttr('detail')}><summary>Detailed results</summary><div class="cy-tw" tabindex="0" role="region" aria-label="Detailed speedometer results"><table class="cy-st"><thead>${head}</thead><tbody>
      ${rowOf('Correction factor (multiply indicated speed)', f => fixed(f, 4))}${rowOf('Actual speed (km/h)', f => fixed(v * f * 1.609344, 1))}
      ${rowOf('Actual minus indicated, as % of indicated', f => signed(M.speedoErrors(f).actualOverIndicatedPct, 1) + '%')}${rowOf('Odometer shows after 100 real miles', f => fixed(M.speedoErrors(f).odometerPer100ActualMiles, 1) + ' mi')}
      </tbody></table></div><h3>Speedometer reading to actual speed (mph)</h3><div class="cy-tw" tabindex="0" role="region" aria-label="Indicated to actual speed"><table class="cy-st"><thead>${head.replace('<th scope="col"></th>', '<th scope="col">Reads</th>')}</thead><tbody>${spd.map(s => `<tr><th scope="row">${s}</th>${fs.map(f => `<td>${Number.isFinite(f) ? fixed(s * f, 1) : '—'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  },
  method: '<p><b>Wheel speed sensor:</b> actual speed = indicated × tire diameter ÷ calibrated tire diameter. <b>Output shaft sensor</b> (axle gearing affects the signal): actual speed = indicated × tire diameter ÷ calibrated tire diameter × calibrated axle ratio ÷ axle ratio; if the sensor is ahead of a transfer case range change, the gearing between the sensor and the axle is included too. <b>Speedometer error</b> = (indicated ÷ actual − 1) × 100: negative means it reads low. Transmission gear does not matter for either sensor type. Not every vehicle uses the same sensor, so choose the one that matches yours. This shows the math, not how to recalibrate.</p>',
};
