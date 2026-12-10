// Highway RPM (v62).
import * as M from '../../../lib/calc/math.js';
import { esc, toNum, defaultDt, resolveDt, defaultTc, resolveTc, pickRange, tcFields } from '../core.js';
import { fixed, signed, numIn, fld, tireCell, dtTop, gearSelect, dtAdv, effDt, effTc, dtOverrideCell, gearOverrideCell, tcOverrideCell, R, row, BAD } from '../frame.js';

const mk = (d, a) => ({ tire: d, axle: a, measured: '', gear: '', dtOv: '', tcOv: '' });
const dOf = (sc) => M.tireDiameter(sc.tire, sc.measured);
const NAMES = ['Stock Setup', 'Current Setup', 'Future Setup', 'Future Setup 2', 'Future Setup 3'];
function calc(sc, sh) {
  const d = dOf(sc), Rr = toNum(sc.axle), v = toNum(sh.speed), dr = resolveDt(sc.dt), tr = resolveTc(sc.tc);
  if (![d, Rr, v].every(M.pos)) return { error: BAD };
  if (dr.error) return { error: dr.error }; if (tr.error) return { error: tr.error };
  const rg = pickRange(tr, 'high'), overall = M.overallRatio(dr.ratio, rg.ratio, Rr);
  return { d, Rr, v, dr, rg, overall, rpm: M.rpmAtMph(v, overall, d) };
}
export const rpm = {
  id: 'rpm', title: 'Highway RPM calculator', names: NAMES, addLabel: 'Add Future Setup',
  shared: () => ({ dt: defaultDt('850re', 'top'), tc: { ...defaultTc('none'), range: 'high' }, speed: '65' }),
  sharedHtml: (s) => `<div class="cy-g">${dtTop('rpm-sh', s.dt)}</div><div class="cy-g">${gearSelect('rpm-sh', s.dt)}${fld('Road speed (mph)', numIn('rpm-sp', 'speed', s.speed), 'rpm-sp')}</div>`,
  advancedHtml: (s) => `${dtAdv('rpm-sh', s.dt)}<h3>Transfer case</h3><div class="cy-g">${tcFields('rpm-sh-t', s.tc, { allowNone: true, src: false })}</div><p class="cy-p">High range is used. "No transfer case reduction" means 1:1.</p>`,
  scenarios: () => [mk('33', '4.10'), mk('37', '4.88'), mk('40', '5.38')],
  effective: (sc, sh) => ({ ...sc, dt: effDt(sc, sh), tc: effTc(sc, sh) }),
  inputRows: (sc, p, sh) => [
    R('Tire diameter', tireCell(`${p}-t`, 'tire', sc.tire)),
    R('Axle ratio', numIn(`${p}-a`, 'axle', sc.axle)),
    R('Measured tire diameter (in)', numIn(`${p}-m`, 'measured', sc.measured, { placeholder: 'optional' }), { adv: true }),
    R('Transmission', dtOverrideCell(sc, p), { adv: true }),
    R('Gear', gearOverrideCell(sc, p, sh), { adv: true }),
    R('Transfer case (high range)', tcOverrideCell(sc, p), { adv: true }),
  ],
  compute(sc, sh, raw, { i, all }) {
    const c = calc(sc, sh); if (c.error) return c;
    const stock = calc(all[0], sh), cur = calc(all[1], sh);
    const diff = (base, isBase, key, label) => row(key, label, NaN, isBase ? { str: 'Baseline', muted: true } : base.error ? { str: '—', muted: true } : { str: signed(c.rpm - base.rpm, 0), unit: 'RPM', sub: `${signed((c.rpm / base.rpm - 1) * 100, 1)}%` });
    const lim = c.dr.tx && c.dr.tx.maxRpm; // only a verified limit in the data is ever used
    return { rows: [
      row('rpm', `Engine RPM<span class="cy-sub">${esc(c.dr.gear.label.split(':')[0])} gear at ${fixed(c.v, 0)} mph</span>`, c.rpm, { digits: 0, unit: 'RPM', big: true, sub: M.pos(lim) && c.rpm > lim ? `Above the verified engine limit of ${fixed(lim, 0)} RPM` : '' }),
      diff(stock, i === 0, 'vs', 'RPM difference vs. stock'), diff(cur, i === 1, 'vc', 'RPM difference vs. current'),
    ], notes: [] };
  },
  note: () => 'Theoretical RPM with the converter locked or the clutch engaged. Any gear can be selected, even one that is impractical at this speed. An automatic with an unlocked converter runs higher.',
  advResults(state) {
    const sh = state.shared, all = state.scenarios.map(sc => ({ ...sc, dt: effDt(sc, sh), tc: effTc(sc, sh) }));
    const speeds = [...new Set([55, 60, 65, 70, 75, 80, toNum(sh.speed)].filter(M.pos))].sort((a, b) => a - b);
    return `<h3>Engine RPM in every gear</h3>` + all.map((sc, i) => {
      const c = calc(sc, sh); if (c.error) return '';
      const gears = (c.dr.opts || []).filter(o => !o.reverse);
      return `<details class="cy-det" data-k="g${i}"${state.open['g' + i] ? ' open' : ''}><summary>${NAMES[i]}</summary><div class="cy-tw" tabindex="0" role="region" aria-label="Engine RPM in every gear, ${NAMES[i]}"><table class="cy-st"><thead><tr><th scope="col">Gear</th><th scope="col">Ratio</th>${speeds.map(s => `<th scope="col">${fixed(s, 0)} mph</th>`).join('')}</tr></thead><tbody>${gears.map(g => { const o = M.overallRatio(g.ratio, c.rg.ratio, c.Rr); return `<tr${g.id === c.dr.gear.id ? ' class="hl"' : ''}><th scope="row">${esc(g.label.split(':')[0])}</th><td>${fixed(g.ratio, 3)}</td>${speeds.map(s => `<td>${fixed(M.rpmAtMph(s, o, c.d), 0)}</td>`).join('')}</tr>`; }).join('')}</tbody></table></div></details>`;
    }).join('');
  },
  method: '<p><b>Engine RPM</b> = road speed × axle ratio × transmission gear ratio × transfer case ratio × 336.13 ÷ tire diameter (in). The transfer case ratio is 1.0 in high range for most vehicles. A measured tire diameter replaces the nominal one. RPM differences are shown as an absolute change and a percentage. No engine RPM limits are stored in the database, so no over-rev warning is shown.</p>',
};
