// Advanced axle gearing (v62): Stock / Current / Future in one table. Stock tire and axle are the first column.
import * as M from '../../../lib/calc/math.js';
import { esc, toNum, defaultDt, resolveDt } from '../core.js';
import { fixed, signed, numIn, selIn, fld, tireCell, tireIn, dtTop, gearSelect, dtAdv, effDt, dtOverrideCell, gearOverrideCell, R, row, BAD } from '../frame.js';

const AXLES = [3.55, 3.73, 4.10, 4.56, 4.88, 5.13, 5.38];
const USAGE = [['highway', 'Highway'], ['mixed', 'Mixed'], ['overlanding', 'Overlanding'], ['rock', 'Rock crawling'], ['trail', 'Trail']];
export const tradeoff = (usage, changePct) => {
  const dir = changePct > 3 ? 'higher' : changePct < -3 ? 'lower' : 'about the same';
  const base = { higher: 'A numerically higher effective ratio than stock gives quicker response, more engine speed at a given road speed, and usually more crawl-speed control, with more fuel use and noise on the highway.', lower: 'A numerically lower effective ratio than stock gives lower engine speed at a given road speed and usually better highway economy, with slower response and more work for the engine on grades, with a load, or with a bigger tire.', 'about the same': 'The effective ratio is close to stock, so the vehicle should feel close to stock.' }[dir];
  const use = { highway: ' For mostly highway driving, watch engine speed at cruise and any converter lock-up behaviour.', mixed: ' For mixed use, the tradeoff between highway RPM and low-speed pull is the main call.', overlanding: ' For overlanding with a heavy load, extra weight tends to favour numerically higher ratios; keep an eye on highway RPM for long drives.', rock: ' For rock crawling, low-speed control depends on the whole drivetrain (transmission, transfer case and axle), not just the axle ratio.', trail: ' For trail use, a middle ground between low-speed control and highway RPM is common.' }[usage] || '';
  return base + use + ' These are qualitative tradeoffs, not a recommendation: engine, weight, tires and use all matter.';
};
const mk = (d, a) => ({ tire: d, axle: a, measured: '', weight: '', gear: '', dtOv: '' });
const dOf = (sc) => M.tireDiameter(sc.tire, sc.measured);
/** All numbers for one column. `all` holds the effective scenarios; column 0 is Stock, column 1 is Current. */
export function calc(sc, sh, all) {
  const st = all[0], cu = all[1];
  const d = dOf(sc), Rr = toNum(sc.axle), dS = dOf(st), RS = toNum(st.axle), v = toNum(sh.speed), dr = resolveDt(sc.dt);
  if (!M.pos(dS) || !M.pos(RS)) return { error: 'Enter the Stock Setup tire diameter and axle ratio first.' };
  if (![d, Rr, v].every(M.pos)) return { error: BAD };
  if (dr.error) return { error: dr.error };
  const eff = Rr * dS / d, overall = M.overallRatio(dr.ratio, Rr);
  const dC = dOf(cu), RC = toNum(cu.axle), effC = M.pos(dC) && M.pos(RC) ? RC * dS / dC : NaN;
  return { d, Rr, dS, RS, v, dr, eff, overall, rpm: M.rpmAtMph(v, overall, d), vsStock: (eff / RS - 1) * 100, vsCur: (eff / effC - 1) * 100, needed: RS * d / dS };
}
const word = (p) => (p > 0.05 ? 'deeper gearing' : p < -0.05 ? 'taller gearing' : 'same gearing');
export const gearing = {
  id: 'gear', title: 'Advanced axle gearing', names: ['Stock Setup', 'Current Setup', 'Future Setup', 'Future Setup 2', 'Future Setup 3'], addLabel: 'Add Future Setup',
  shared: () => ({ dt: defaultDt('850re', 'top'), speed: '65', usage: 'mixed', extraAxle: '4.30' }),
  sharedHtml: (s) => `<div class="cy-g">${dtTop('gear-sh', s.dt)}</div><div class="cy-g">${gearSelect('gear-sh', s.dt)}${fld('Road speed (mph)', numIn('gear-sp', 'speed', s.speed), 'gear-sp')}</div>`,
  advancedHtml: (s) => `${dtAdv('gear-sh', s.dt)}<div class="cy-g">${fld('Primary vehicle use', selIn('gear-us', 'usage', s.usage, USAGE), 'gear-us')}${fld('Extra axle ratio for the options table', numIn('gear-ca', 'extraAxle', s.extraAxle), 'gear-ca')}</div>`,
  scenarios: () => [mk('33', '4.10'), mk('37', '4.88'), mk('40', '5.38')],
  effective: (sc, sh) => ({ ...sc, dt: effDt(sc, sh) }),
  inputRows: (sc, p, sh) => [
    R('Tire diameter', tireCell(`${p}-t`, 'tire', sc.tire)),
    R('Axle ratio', numIn(`${p}-a`, 'axle', sc.axle)),
    R('Measured tire diameter (in)', numIn(`${p}-m`, 'measured', sc.measured, { placeholder: 'optional' }), { adv: true }),
    R('Vehicle weight (lb)', numIn(`${p}-w`, 'weight', sc.weight, { placeholder: 'optional' }), { adv: true }),
    R('Transmission', dtOverrideCell(sc, p), { adv: true }),
    R('Gear', gearOverrideCell(sc, p, sh), { adv: true }),
  ],
  compute(sc, sh, raw, { i, all }) {
    const c = calc(sc, sh, all); if (c.error) return c;
    const gl = c.dr.gear.label.split(':')[0];
    const base = { str: 'Baseline', muted: true };
    const chg = (key, label, p, isBase) => row(key, label, p, isBase ? base : Number.isFinite(p) ? { str: `${signed(p, 1)}%`, sub: word(p) } : { str: '—', muted: true });
    return { rows: [
      row('rpm', `Engine RPM<span class="cy-sub">${esc(gl)} gear at ${fixed(c.v, 0)} mph</span>`, c.rpm, { digits: 0, unit: 'RPM', big: true }),
      row('eff', 'Effective axle ratio', c.eff, { unit: ': 1', big: true }),
      chg('vs', 'Gearing change vs. stock', c.vsStock, i === 0),
      chg('vc', 'Gearing change vs. current', c.vsCur, i === 1),
      row('need', 'Axle ratio needed to match stock gearing', c.needed, { unit: ': 1' }),
    ], notes: [] };
  },
  note: () => 'Effective axle ratio is referenced to the Stock Setup tire diameter. A positive change means deeper effective gearing; a negative change means taller. Matching effective gearing compensates for tire diameter; it does not necessarily restore every aspect of factory performance.',
  advResults(state, rs) {
    const sh = state.shared, all = state.scenarios.map(sc => ({ ...sc, dt: effDt(sc, sh) })); const cs = all.map(sc => calc(sc, sh, all));
    if (cs.every(c => c.error)) return '';
    const w0 = toNum(state.scenarios[0].weight), names = ['Stock Setup', 'Current Setup', 'Future Setup', 'Future Setup 2', 'Future Setup 3'];
    const wt = state.scenarios.map(s => toNum(s.weight));
    let h = `<h3>Advanced gearing results</h3><div class="cy-tw" tabindex="0" role="region" aria-label="Advanced gearing results"><table class="cy-st"><thead><tr><th scope="col">Per column</th>${cs.map((c, i) => `<th scope="col">${names[i]}</th>`).join('')}</tr></thead><tbody>
      <tr><th scope="row">Overall ratio (gear × axle)</th>${cs.map(c => `<td>${c.error ? '—' : fixed(c.overall, 2)}</td>`).join('')}</tr>
      <tr><th scope="row">Tractive force per lb-ft of engine torque</th>${cs.map(c => `<td>${c.error ? '—' : fixed(M.tractiveLbfPerLbFt(c.overall, c.d), 2) + ' lbf'}</td>`).join('')}</tr>
      ${M.pos(w0) ? `<tr><th scope="row">Vehicle weight vs. stock</th>${wt.map((w, i) => `<td>${i === 0 ? 'Baseline' : M.pos(w) ? signed((w / w0 - 1) * 100, 1) + '%' : '—'}</td>`).join('')}</tr>` : ''}
      </tbody></table></div><p class="cy-p">Tractive force is wheel torque divided by rolling radius. It is theoretical: traction, converter multiplication and drivetrain losses also matter.</p>`;
    h += `<h3>What the change means</h3>` + cs.map((c, i) => (i === 0 || c.error ? '' : `<p class="cy-p"><b>${names[i]}:</b> ${esc(tradeoff(sh.usage, c.vsStock))}</p>`)).join('');
    h += `<h3>Axle ratio options</h3>` + cs.map((c, i) => {
      if (c.error) return '';
      const list = [...AXLES, toNum(sh.extraAxle)].filter(M.pos);
      const body = list.map(a => { const e = a * c.dS / c.d, ov = M.overallRatio(c.dr.ratio, a); return `<tr><th scope="row">${fixed(a, 2)}${AXLES.includes(a) ? '' : ' (extra)'}</th><td>${fixed(e, 2)}</td><td>${signed((e / c.RS - 1) * 100, 1)}%</td><td>${fixed(M.rpmAtMph(c.v, ov, c.d), 0)}</td></tr>`; }).join('');
      return `<details class="cy-det" data-k="opt${i}"${state.open['opt' + i] ? ' open' : ''}><summary>${names[i]}: ratios for a ${fixed(c.d, 1)} in tire</summary><div class="cy-tw" tabindex="0" role="region" aria-label="Axle ratio options for ${names[i]}"><table class="cy-st"><thead><tr><th scope="col">Axle ratio</th><th scope="col">Effective ratio</th><th scope="col">vs. stock gearing</th><th scope="col">RPM at ${fixed(c.v, 0)} mph</th></tr></thead><tbody>${body}</tbody></table></div><p class="cy-p">Common ratios, not a statement that they fit or are available for your axle.</p></details>`;
    }).join('');
    return h;
  },
  method: '<p><b>Engine RPM</b> = road speed × axle ratio × transmission gear ratio × transfer case ratio × 336.13 ÷ tire diameter (the transfer case is 1.0 in high range). <b>Effective axle ratio</b> = axle ratio × stock tire diameter ÷ tire diameter. <b>Change vs. stock</b> = effective ratio ÷ stock axle ratio − 1. <b>Change vs. current</b> = effective ratio ÷ current effective ratio − 1. <b>Axle ratio to match stock gearing</b> = stock axle ratio × tire diameter ÷ stock tire diameter. A measured tire diameter replaces the nominal one.</p>',
};
