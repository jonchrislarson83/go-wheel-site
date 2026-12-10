// Highway RPM: the design reference for the other calculators.
import * as M from '../../../lib/calc/math.js';
import * as D from '../../../lib/calc/drivetrain.js';
import { esc, fmt, toNum, field, inp, defaultDt, resolveDt, defaultTc, resolveTc, pickRange, effDt, effTc, dtCell, gearCell, tcCell } from '../core.js';
import { BAD, dia, row, R, SPEEDS, num, tire, vehiclePanel } from './common.js';

const mk = (t, a) => ({ tire: t, measured: '', axle: a, gear: '', dtOv: '', tcOv: '' });
export const rpm = {
  id: 'rpm', title: 'Highway RPM calculator', sharedTitle: 'Vehicle and drivetrain',
  shared: () => ({ dt: defaultDt('850re', 'top'), tc: { ...defaultTc('none'), range: 'high' }, customSpeed: '72' }),
  sharedHtml: (sh) => vehiclePanel('rpm-sh', sh, { tc: true, allowNone: true }) + `<div class="cx-g">${field('Your own road speed (mph)', inp('rpm-cs', 'customSpeed', sh.customSpeed, { type: 'number' }), 'rpm-cs')}</div>`,
  scenarios: () => [mk('285/70R17', '3.73'), mk('37x12.5R17', '4.88')],
  effective: (sc, sh) => ({ ...sc, dt: effDt(sc, sh), tc: effTc(sc, sh) }),
  inputRows: (sc, p, sh) => [
    R('Tire size', tire(`${p}-t`, 'tire', sc.tire)),
    R('Axle ratio', num(`${p}-a`, 'axle', sc.axle)),
    R('Gear', gearCell(sc, p, sh)),
    R('Measured tire diameter', num(`${p}-m`, 'measured', sc.measured, { placeholder: 'inches, optional' }), { adv: true }),
    R('Transmission', dtCell(sc, p, sh), { adv: true }),
    R('Transfer case', tcCell(sc, p, sh, { allowNone: true }), { adv: true }),
  ],
  compute(sc, sh) {
    const d = dia(sc.tire, sc.measured), Rr = toNum(sc.axle), dr = resolveDt(sc.dt), tr = resolveTc(sc.tc), cs = toNum(sh.customSpeed);
    if (![d, Rr].every(M.pos)) return { error: BAD };
    if (dr.error) return { error: dr.error }; if (tr.error) return { error: tr.error };
    const rg = pickRange(tr, sc.tc.range || 'high'), overall = M.overallRatio(dr.ratio, rg.ratio, Rr);
    const rows = [row('overall', 'Overall ratio', overall, { digits: 3, unit: ': 1' })];
    for (const s of SPEEDS) rows.push(row('rpm' + s, `Engine speed at ${s} mph`, M.rpmAtMph(s, overall, d), { digits: 0, unit: 'RPM', big: s === 65 || s === 70 }));
    if (M.pos(cs)) rows.push(row('rpmc', `Engine speed at ${fmt(cs, 1)} mph`, M.rpmAtMph(cs, overall, d), { digits: 0, unit: 'RPM', big: true }));
    const gears = (dr.opts || []).filter(o => !o.reverse);
    const speeds = M.pos(cs) && !SPEEDS.includes(cs) ? [...SPEEDS, cs].sort((a, b) => a - b) : SPEEDS;
    const table = `<div class="cx-tw" tabindex="0" role="region" aria-label="Engine speed in every gear"><table class="cx-st"><thead><tr><th scope="col">Gear</th><th scope="col">Ratio</th>${speeds.map(s => `<th scope="col">${fmt(s, 1)} mph</th>`).join('')}</tr></thead><tbody>${gears.map(g => { const o = M.overallRatio(g.ratio, rg.ratio, Rr); return `<tr${g.id === dr.gear.id ? ' class="hl"' : ''}><th scope="row">${esc(g.label.split(':')[0])}</th><td>${fmt(g.ratio, 3)}</td>${speeds.map(s => `<td>${fmt(M.rpmAtMph(s, o, d), 0)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div><p class="cx-note">Engine RPM in each gear, using this column's tire, axle ratio and transfer case range (${esc(rg.label)}). The highlighted row is the gear used above.</p>`;
    rows.push({ key: 'gears', label: 'Engine speed in every gear', table, value: NaN, open: true });
    return { rows, notes: ['This is RPM with the converter fully locked or a manual clutch engaged. An automatic with an unlocked converter runs a few hundred RPM higher (slip), and many automatics shift between gears. Pick the gear you actually expect to be in; the tool does not assume the top gear.', 'Real rolling diameter is smaller than the nominal size under load and as the tire wears. Enter a measured rolling diameter for better accuracy.'] };
  },
  method: '<p><b>Engine RPM</b> = road speed (mph) × overall ratio × 336.13 ÷ tire diameter (in), where overall ratio = transmission gear × transfer case range × axle ratio. The tire diameter is the nominal size unless you enter a measured rolling diameter.</p><p>Differences are shown against Current Setup as an absolute change and a percentage. Values are calculated from unrounded numbers and rounded only for display.</p>',
};
