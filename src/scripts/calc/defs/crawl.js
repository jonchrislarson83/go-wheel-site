// Crawl ratio, Atlas and compound doublers.
import * as M from '../../../lib/calc/math.js';
import * as D from '../../../lib/calc/drivetrain.js';
import { esc, fmt, toNum, field, inp, sel, tirePick, defaultDt, resolveDt, defaultTc, resolveTc, pickRange, effDt, dtCell, gearCell, tcFields, ovSelect } from '../core.js';
import { BAD, dia, row, R, num, tire, vehiclePanel } from './common.js';

const mk = (tcId, o = {}) => ({ tc: { ...defaultTc(tcId), range: 'deepest' }, box: '1', axle: '', tireOv: '', tire: '', measured: '', gear: '', dtOv: '', ...o });
const base = (txId = '850re', axle = '4.10', tire_ = '35x12.5R17') => () => ({ dt: defaultDt(txId, 'first'), tire: tire_, measured: '', axle, rpm: '1000' });
const rangeCell = (sc, p) => { const res = resolveTc(sc.tc); if (!res.ranges) return ''; return sel(`${p}-rng`, 'tc.range', sc.tc.range, [['deepest', 'Deepest (lowest)'], ['high', 'High range'], ...res.ranges.map(r => [r.id, `${r.label}: ${fmt(r.ratio, 4)}`])]); };
export const crawl = {
  id: 'crawl', title: 'Crawl ratio and doublers', sharedTitle: 'Vehicle and drivetrain',
  shared: base(),
  sharedHtml: (s) => vehiclePanel('crawl-sh', s) + `<h3>Axle, tire and engine speed</h3><div class="cx-g">${field('Axle ratio', inp('crawl-a', 'axle', s.axle, { type: 'number' }), 'crawl-a')}<div class="cf tpf"><label for="crawl-t">Tire</label>${tirePick('crawl-t', 'tire', s.tire)}</div>${field('Measured diameter (in, optional)', inp('crawl-m', 'measured', s.measured, { type: 'number' }), 'crawl-m')}${field('Engine RPM for crawl speed', inp('crawl-r', 'rpm', s.rpm, { type: 'number' }), 'crawl-r')}</div>`,
  scenarios: () => [mk('np231'), mk('atlas4-4_3')],
  examples: [
    { name: 'Factory 2.72 vs 4.0 vs Atlas', scenarios: () => [mk('np231'), mk('np241or'), mk('atlas2-3_8'), mk('atlas4-3_8')] },
    { name: 'Atlas 2-speed vs 4-speed', scenarios: () => [mk('atlas2-3_8'), mk('atlas4-3_8'), mk('atlas2-4_3'), mk('atlas4-4_3')] },
    { name: 'Two-case doublers', scenarios: () => [mk('np231'), mk('combo-np231-np231'), mk('combo-np231-dana300'), mk('combo-np231-np205'), mk('combo-np203-np205')] },
    { name: 'Toyota single vs dual', shared: base('a340f', '4.88', '33x12.5R15'), scenarios: () => [mk('rf1a'), mk('combo-rf1a-rf1a'), mk('combo-rf1a-47')] },
  ],
  effective: (sc, sh) => ({ ...sc, dt: effDt(sc, sh), axle: sc.axle || sh.axle, tire: sc.tireOv === '1' && sc.tire ? sc.tire : sh.tire, measured: sc.tireOv === '1' ? sc.measured : sh.measured, rpm: sh.rpm }),
  afterSet(t, f, v, st) { if (f === 'tireOv' && v === '1' && !t.tire) t.tire = st.shared.tire; },
  inputRows(sc, p, sh) {
    const opt = []; for (const [k, label] of D.TC_GROUPS) for (const t of D.allTransferCases().filter(x => x.kind === k)) opt.push([t.id, t.name]); opt.push(['custom', 'Custom two-stage (A and B)']);
    return [
      R('Transfer case or doubler', sel(`${p}-tc`, 'tc.id', sc.tc.id, opt, { struct: true }) + (sc.tc.id === 'custom' ? `<div class="cf"><label for="${p}-ta">Stage A low ratio</label>${num(`${p}-ta`, 'tc.a', sc.tc.a, { struct: true })}</div><div class="cf"><label for="${p}-tb">Stage B low ratio</label>${num(`${p}-tb`, 'tc.b', sc.tc.b, { struct: true })}</div>` : '')),
      R('Range', rangeCell(sc, p)),
      R('Extra reduction box', num(`${p}-b`, 'box', sc.box), { adv: true, hint: '1 = none. Multiplies everything once; do not also pick a compound range for it.' }),
      R('Axle ratio', num(`${p}-a`, 'axle', sc.axle, { placeholder: `same (${sh.axle})` }), { adv: true, hint: 'Leave blank to use the shared axle.' }),
      R('Tire', ovSelect(`${p}-tov`, 'tireOv', sc.tireOv, 'Different tire…') + (sc.tireOv === '1' ? `<div class="cf">${tirePick(`${p}-tt`, 'tire', sc.tire)}</div><div class="cf"><label for="${p}-tm">Measured diameter (in, optional)</label>${num(`${p}-tm`, 'measured', sc.measured)}</div>` : ''), { adv: true }),
      R('Transmission', dtCell(sc, p, sh), { adv: true }),
      R('Gear', gearCell(sc, p, sh), { adv: true }),
    ];
  },
  compute(sc) {
    const d = dia(sc.tire, sc.measured), Rr = toNum(sc.axle), box = toNum(sc.box || 1), er = toNum(sc.rpm), dr = resolveDt(sc.dt), tr = resolveTc(sc.tc);
    if (![d, Rr, box].every(M.pos)) return { error: BAD }; if (dr.error) return { error: dr.error }; if (tr.error) return { error: tr.error };
    const per = tr.ranges.map(r => { const o = M.overallRatio(dr.ratio, r.ratio, Rr, box); return { ...r, overall: o, mph: M.pos(er) ? M.mphAtRpm(er, o, d) : NaN }; });
    const pick = pickRange(tr, sc.tc.range), sel_ = per.find(x => x.id === pick.id), hi = per[0];
    const table = `<div class="cx-tw" tabindex="0" role="region" aria-label="All ranges"><table class="cx-st"><thead><tr><th scope="col">Range (shift state)</th><th scope="col">Transfer ratio</th><th scope="col">Overall ratio</th><th scope="col">mph at ${fmt(er, 0)} RPM</th></tr></thead><tbody>${per.map(x => `<tr${x.id === pick.id ? ' class="hl"' : ''}><th scope="row">${esc(x.label)}</th><td>${fmt(x.ratio, 4)}</td><td>${fmt(x.overall, 2)}:1</td><td>${fmt(x.mph, 2)}</td></tr>`).join('')}</tbody></table></div>`;
    const rows = [row('sel', `Crawl ratio (${pick.label}, ${dr.gear.label.split(':')[0]} gear)`, sel_.overall, { unit: ': 1', big: true }), row('mph', `Speed at ${fmt(er, 0)} RPM`, sel_.mph, { unit: 'mph', big: true }), row('high', 'High range overall ratio', hi.overall, { unit: ': 1' }), { key: 'tbl', label: 'All ranges', table, value: NaN, open: true }];
    const notes = ['Overall mechanical ratio = transmission gear × transfer range × axle ratio (× any extra box). A compound range is already the product of its two stages and is used once.', 'A torque converter multiplies torque by an amount that changes with speed, so it is not included. Numbers do not mean the parts fit together, will shift in that combination, will hold the torque, or work with the vehicle electronics.'];
    if (tr.tc.kind === 'combo' || tr.tc.kind === 'doubler') notes.push('Intermediate ranges can have the same number but are different shift states, so each is listed.');
    return { rows, notes };
  },
  details: () => `<p class="cx-note">Jon's doubler videos: none are linked here yet. Send the video addresses and they can be added next to this calculator.</p>`,
  method: '<p><b>Crawl ratio</b> = transmission gear × transfer case range × axle ratio (× extra reduction box). It equals the theoretical torque multiplication from engine to axle without the converter. <b>Speed</b> = RPM × π × tire diameter ÷ (1056 × overall ratio). Every range of the chosen transfer case or doubler is listed in the table below the results.</p>',
};
