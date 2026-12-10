// Standard / metric tire conversion. No vehicle selectors: size is all that matters.
import * as M from '../../../lib/calc/math.js';
import { esc, fmt } from '../core.js';
import { dia, row, R, num, tire } from './common.js';

const METRIC = ['245/75R16', '265/75R16', '285/75R16', '295/75R16', '305/70R16', '255/70R17', '265/70R17', '275/70R17', '285/70R17', '295/70R17', '305/70R17', '315/70R17', '265/65R18', '275/65R18', '285/65R18', '295/65R18', '275/55R20', '285/55R20', '295/60R20'];
const FLOT = ['31x10.5R15', '33x12.5R15', '35x12.5R15', '33x12.5R17', '35x12.5R17', '37x12.5R17', '37x13.5R17', '38x13.5R17', '40x13.5R17', '35x12.5R20'];
const nearest = (d, list) => list.map(s => ({ s, d: M.parseTire(s).diameterIn })).sort((a, b) => Math.abs(a.d - d) - Math.abs(b.d - d)).slice(0, 3).map(x => `${x.s} (${fmt(x.d, 1)} in)`).join('<br>');
export const tire_ = {
  id: 'tire', title: 'Tire size conversion',
  scenarios: () => [{ size: '285/70R17', measured: '' }, { size: '35x12.5R17', measured: '' }],
  inputRows: (sc, p) => [R('Tire size', tire(`${p}-s`, 'size', sc.size)), R('Measured diameter', num(`${p}-m`, 'measured', sc.measured, { placeholder: 'inches, optional' }), { adv: true })],
  compute(sc) {
    const t = M.parseTire(sc.size); if (!t || !M.pos(t.diameterIn)) return { error: 'Could not read that size. Choose a size from the menus.' };
    const d = dia(sc.size, sc.measured), rows = [row('dia', 'Overall diameter', d, { unit: 'in', big: true }), row('dmm', 'Overall diameter', d * 25.4, { unit: 'mm', digits: 0 })];
    if (t.widthMm) rows.push(row('wmm', 'Section width', t.widthMm, { unit: 'mm', digits: 0 }), row('win', 'Section width', t.widthMm / 25.4, { unit: 'in' }));
    if (t.rim) { const sw = M.sidewallMm(d, t.rim); rows.push(row('rim', 'Wheel diameter', t.rim, { unit: 'in', diff: false }), row('swmm', 'Sidewall height', sw, { unit: 'mm', digits: 0 }), row('swin', 'Sidewall height', sw / 25.4, { unit: 'in' })); if (t.aspect != null) rows.push(row('asp', 'Aspect ratio', t.aspect, { unit: '%', digits: 1, diff: false })); }
    rows.push(row('circ', 'Circumference', M.circumferenceIn(d), { unit: 'in', digits: 1 }), row('rpm', 'Tire revolutions per mile', M.revsPerMile(d), { digits: 0, big: true }));
    let eq = '';
    if (t.kind === 'metric') eq = `${fmt(d, 1)}x${fmt(t.widthMm / 25.4, 1)}R${t.rim}`; else if (t.kind === 'flotation' && t.rim) eq = `${Math.round(t.widthMm)}/${Math.round(t.aspect)}R${t.rim}`;
    rows.push({ key: 'eq', label: t.kind === 'metric' ? 'Flotation equivalent' : 'Metric equivalent', value: NaN, cmp: false, text: eq ? esc(eq) + (t.kind === 'flotation' ? ' <small>(aspect rounded)</small>' : '') : 'Needs a wheel size.' });
    rows.push({ key: 'nm', label: 'Nearest metric sizes', value: NaN, cmp: false, text: nearest(d, METRIC) }, { key: 'nf', label: 'Nearest flotation sizes', value: NaN, cmp: false, text: nearest(d, FLOT) });
    return { rows, notes: ['Nearest sizes come from a short list of common nominal sizes, not a catalog, and are not a promise that a tire is made or in stock.', 'Measured dimensions vary by brand, wheel width, air pressure and wear.'] };
  },
  method: '<p><b>Metric size</b> (like 285/70R17): diameter = wheel diameter + 2 × width × aspect ratio ÷ 25.4. <b>Flotation size</b> (like 35x12.5R17) gives diameter and width directly. Circumference = π × diameter; revolutions per mile = 63,360 ÷ circumference.</p>',
};
export { tire_ as tire };
