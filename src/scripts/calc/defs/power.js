// Camping power planner: shared equipment list, battery options compared in columns.
import * as M from '../../../lib/calc/math.js';
import { esc, fmt, sign, toNum, field, inp, sel, clone } from '../core.js';
import { row, R, num } from './common.js';

const BATT = [['300', '300 Wh'], ['500', '500 Wh'], ['600', '600 Wh'], ['1000', '1000 Wh'], ['1500', '1500 Wh'], ['2000', '2000 Wh'], ['custom', 'Custom']];
const PRESETS = [
  { id: 'fridge', name: 'Fridge (compressor)', kind: 'duty', watts: '55', dutyPct: '35', hours: '24', efficiencyPct: '90' },
  { id: 'cpap', name: 'CPAP', kind: 'std', watts: '30', hours: '8', efficiencyPct: '90' },
  { id: 'heater', name: 'Diesel heater', kind: 'heater', watts: '20', hours: '8', startWh: '15', starts: '2', efficiencyPct: '100' },
  { id: 'starlink', name: 'Starlink Mini', kind: 'std', watts: '25', hours: '8', efficiencyPct: '90' },
  { id: 'phones', name: 'Phones', kind: 'std', watts: '15', hours: '3', efficiencyPct: '85' },
  { id: 'lights', name: 'Lights', kind: 'std', watts: '10', hours: '5', efficiencyPct: '95' },
  { id: 'camera', name: 'Cameras and drone batteries', kind: 'std', watts: '40', hours: '1.5', efficiencyPct: '85' },
  { id: 'custom', name: 'Custom device', kind: 'std', watts: '50', hours: '2', efficiencyPct: '90' },
];
const newDev = (id) => { const p = PRESETS.find(x => x.id === id) || PRESETS[PRESETS.length - 1]; return { name: p.name, kind: p.kind, watts: p.watts || '', dutyPct: p.dutyPct || '100', hours: p.hours || '', startWh: p.startWh || '', starts: p.starts || '', measuredWh: '', efficiencyPct: p.efficiencyPct || '100' }; };
const mkStation = (cap) => ({ name: `${cap} Wh station`, preset: String(cap), cap: String(cap), start: '100', reserve: '20', limit: '', idleW: '0', idleH: '0' });
const mk = (cap, o = {}) => ({ stations: [mkStation(cap)], assign: {}, ...o });
const KIND = { std: 'Watts × hours', duty: 'Compressor (duty cycle)', heater: 'Heater (startup + running)', measured: 'Measured Wh per day' };

function powerCalc(sc) {
  const days = toNum(sc.days); if (!M.pos(days)) return { error: 'Trip days must be above zero.' };
  const st = sc.stations.map(s => ({ s, cap: toNum(s.cap), start: toNum(s.start), res: toNum(s.reserve), limit: toNum(s.limit), idle: (toNum(s.idleW) || 0) * (toNum(s.idleH) || 0), daily: 0, peakW: 0, devs: [] }));
  if (st.some(x => !M.pos(x.cap) || !Number.isFinite(x.start) || !Number.isFinite(x.res))) return { error: 'Each battery needs a capacity above zero, and start and reserve percentages.' };
  sc.devices.forEach(d => { const wh = M.loadWhPerDay(d), x = st[+d.station] || st[0]; x.daily += wh; x.peakW += toNum(d.watts) || 0; x.devs.push({ d, wh }); });
  st.forEach(x => { x.daily += x.idle; x.usable = M.usableWh(x.cap, x.start, x.res); x.trip = x.daily * days; x.runtime = x.daily > 0 ? x.usable / x.daily : Infinity; x.remain = x.usable - x.trip; x.short = Math.max(0, x.trip - x.usable); x.dailyLeft = x.usable / days - x.daily; x.minCap = M.minCapacityWh(x.trip, x.start, x.res); x.over = M.pos(x.limit) && x.peakW > x.limit; });
  return { days, st };
}
const devHtml = (d, k) => {
  const f = (cls, label, f_, v, o) => `<div class="cf ${cls}"><label for="pw-d${k}-${f_}">${label}</label>${inp(`pw-d${k}-${f_}`, `devices.${k}.${f_}`, v, { type: 'number', ...o })}</div>`;
  return `<div class="cx-dev"><div class="cf w"><label for="pw-d${k}-name">Device</label>${inp(`pw-d${k}-name`, `devices.${k}.name`, d.name)}</div>
    <div class="cf w"><label for="pw-d${k}-kind">How to count it</label>${sel(`pw-d${k}-kind`, `devices.${k}.kind`, d.kind, Object.entries(KIND), { struct: true })}</div>
    ${d.kind === 'measured' ? f('', 'Measured Wh per day', 'measuredWh', d.measuredWh) : f('', d.kind === 'heater' ? 'Running watts' : 'Watts', 'watts', d.watts)}
    ${d.kind === 'duty' ? f('', 'Duty cycle (%)', 'dutyPct', d.dutyPct) : ''}${d.kind === 'heater' ? f('', 'Startup Wh', 'startWh', d.startWh) + f('', 'Starts per day', 'starts', d.starts) : ''}
    ${d.kind !== 'measured' ? f('', 'Hours per day', 'hours', d.hours) : ''}${f('', 'Efficiency (%)', 'efficiencyPct', d.efficiencyPct)}
    <button type="button" class="cx-link" data-pa="deldev" data-k="${k}" aria-label="Remove ${esc(d.name || 'device')}">Remove</button></div>`;
};
export const power = {
  id: 'power', title: 'Camping power planner', sharedTitle: 'Trip and equipment',
  shared: () => ({ days: '3', devices: ['fridge', 'phones', 'lights', 'starlink'].map(newDev) }),
  sharedHtml: (s) => `<div class="cx-g">${field('Trip length (days)', inp('pw-days', 'days', s.days, { type: 'number' }), 'pw-days')}</div><h3>Equipment</h3>${s.devices.map(devHtml).join('')}<div class="cx-adddev"><select data-padd aria-label="Device to add">${PRESETS.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select><button type="button" class="cx-pill" data-pa="adddev">Add device</button></div><p class="cx-note">Presets are rough estimates. Replace them with measured values. AC loads through an inverter often run 80 to 90 percent efficient; DC loads, 100 or close.</p>`,
  scenarios: () => [mk(500), mk(1000)],
  examples: [{ name: 'Two batteries: fridge on one, the rest on the other', shared: () => ({ days: '3', devices: ['fridge', 'cpap', 'phones', 'lights'].map(newDev) }), scenarios: () => { const a = mk(1000); a.stations.push(mkStation(500)); a.assign = { 1: '1', 2: '1', 3: '1' }; return [a, mk(1500), mk(2000), mk(1000)]; } }],
  effective(sc, sh) {
    const stations = sc.stations.map((s, k) => (k === 0 ? s : { ...s, start: sc.stations[0].start, reserve: sc.stations[0].reserve }));
    return { days: sh.days, stations, devices: sh.devices.map((d, k) => ({ ...d, station: String(Math.min(+(sc.assign?.[k] ?? 0), stations.length - 1)) })) };
  },
  afterSet(t, f, v) {
    const m = f.match(/^stations\.(\d+)\.preset$/); if (m && v !== 'custom') { const s = t.stations[+m[1]]; s.cap = v; if (/ Wh station$/.test(s.name)) s.name = v + ' Wh station'; }
    if (f === 'st2') { if (!v) { t.stations.length = 1; Object.keys(t.assign).forEach(k => { t.assign[k] = '0'; }); } else if (t.stations.length < 2) t.stations.push(mkStation(+v)); else { t.stations[1] = mkStation(+v); } }
  },
  inputRows(sc, p, sh) {
    const s = sc.stations[0], s2 = sc.stations[1];
    const rows = [
      R('Battery capacity', sel(`${p}-pre`, 'stations.0.preset', s.preset, BATT, { struct: true }) + (s.preset === 'custom' ? `<div class="cf"><label for="${p}-cap">Rated capacity (Wh)</label>${num(`${p}-cap`, 'stations.0.cap', s.cap)}</div>` : '')),
      R('Starting charge (%)', num(`${p}-st`, 'stations.0.start', s.start)),
      R('Reserve to keep (%)', num(`${p}-rs`, 'stations.0.reserve', s.reserve)),
      R('Second battery', sel(`${p}-st2`, 'st2', s2 ? s2.preset : '', [['', 'None'], ...BATT.filter(b => b[0] !== 'custom')], { struct: true }), { adv: true, hint: 'Used on its own, with the devices you assign to it. Same start and reserve as the first.' }),
      R('Idle draw (W)', num(`${p}-iw`, 'stations.0.idleW', s.idleW), { adv: true }),
      R('Idle hours per day', num(`${p}-ih`, 'stations.0.idleH', s.idleH), { adv: true }),
      R('Output limit (W)', num(`${p}-lm`, 'stations.0.limit', s.limit, { placeholder: 'only if known' }), { adv: true }),
    ];
    sh.devices.forEach((d, k) => rows.push(R(`${esc(d.name || 'Device')} runs from`, sel(`${p}-as${k}`, `assign.${k}`, sc.assign?.[k] ?? '0', sc.stations.map((x, i) => [String(i), i === 0 ? 'First battery' : 'Second battery'])), { adv: true })));
    return rows;
  },
  compute(sc) {
    const r = powerCalc(sc); if (r.error) return r;
    let totDaily = 0, totUsable = 0, totTrip = 0, totShort = 0, nShort = 0, minRun = Infinity, minCap = 0, capInf = false;
    r.st.forEach(x => { totDaily += x.daily; totUsable += x.usable; totTrip += x.trip; totShort += x.short; if (x.short > 0) nShort++; minRun = Math.min(minRun, x.runtime); if (x.minCap === Infinity) capInf = true; else minCap += x.minCap; });
    const detail = r.st.map(x => `<div class="cx-tw" tabindex="0" role="region" aria-label="${esc(x.s.name)} details"><table class="cx-st"><caption>${esc(x.s.name)} (used on its own, not combined with other batteries)</caption><tbody>
      ${x.devs.map(y => `<tr><th scope="row">${esc(y.d.name)}</th><td>${fmt(y.wh, 1)} Wh per day (battery side)</td></tr>`).join('')}${x.idle ? `<tr><th scope="row">Idle draw</th><td>${fmt(x.idle, 1)} Wh per day</td></tr>` : ''}
      <tr><th scope="row">Daily total</th><td>${fmt(x.daily, 1)} Wh</td></tr><tr><th scope="row">Usable (capacity × (start − reserve))</th><td>${fmt(x.usable, 1)} Wh</td></tr><tr><th scope="row">Runtime</th><td>${x.runtime === Infinity ? 'no load' : fmt(x.runtime, 1) + ' days'}</td></tr>
      <tr><th scope="row">Trip total (${fmt(r.days, 1)} days)</th><td>${fmt(x.trip, 1)} Wh</td></tr><tr><th scope="row">${x.remain >= 0 ? 'Left at end of trip' : 'Shortfall'}</th><td>${fmt(Math.abs(x.remain), 1)} Wh</td></tr>
      <tr><th scope="row">Daily surplus or deficit</th><td>${sign(x.dailyLeft, 1)} Wh per day</td></tr><tr><th scope="row">Smallest rated capacity for this trip</th><td>${x.minCap === Infinity ? 'start charge is at or below the reserve' : fmt(x.minCap, 0) + ' Wh'}</td></tr>
      ${M.pos(x.limit) ? `<tr><th scope="row">Output check</th><td class="${x.over ? 'err' : ''}">${x.over ? `Possible overload: assigned devices add up to ${fmt(x.peakW, 0)} W if all run at once, above your ${fmt(x.limit, 0)} W limit.` : `Assigned devices add up to ${fmt(x.peakW, 0)} W, within your ${fmt(x.limit, 0)} W limit if all run at once.`}</td></tr>` : ''}</tbody></table></div>`).join('');
    const rows = [
      row('minrun', 'Runtime', minRun, { unit: 'days', digits: 1, big: true, diff: Number.isFinite(minRun), text: Number.isFinite(minRun) ? undefined : 'no load' }),
      row('short', 'Shortfall', totShort, { unit: 'Wh', digits: 0, big: true }),
      row('trip', 'Trip total', totTrip, { unit: 'Wh', digits: 0 }), row('usable', 'Usable energy', totUsable, { unit: 'Wh', digits: 0 }), row('daily', 'Daily use', totDaily, { unit: 'Wh', digits: 0 }),
      row('mincap', 'Smallest battery for this trip', capInf ? NaN : minCap, { unit: 'Wh', digits: 0, text: capInf ? 'start charge is at or below the reserve' : undefined }),
      row('nshort', 'Batteries that run short', nShort, { digits: 0 }),
      { key: 'dt', label: 'Battery details', table: detail, value: NaN }];
    return { rows, notes: ['Each load is divided by its efficiency once. Usable Wh = rated capacity × (starting charge − reserve). Batteries are independent; this tool does not combine them physically. With two batteries, runtime is the shorter of the two and shortfall is summed. Output limits are only checked if you enter them, and capacity alone does not show a device will work with a battery. Solar is not included.'] };
  },
  click(b, state, ctx) {
    const pa = b.dataset.pa; if (!pa) return; const sh = state.shared; const k = +b.dataset.k;
    if (pa === 'adddev') { sh.devices.push(newDev(mountSel(b))); }
    else if (pa === 'deldev') { sh.devices.splice(k, 1); state.scenarios.forEach(sc => { const a = {}; Object.entries(sc.assign || {}).forEach(([i, v]) => { i = +i; if (i < k) a[i] = v; else if (i > k) a[i - 1] = v; }); sc.assign = a; }); }
    ctx.render();
  },
  method: '<p><b>Daily use</b> = Σ device energy ÷ efficiency. Watts × hours for steady loads; watts × duty cycle × hours for a compressor; startup Wh × starts + running W × hours for a heater. <b>Usable energy</b> = rated capacity × (starting charge − reserve). <b>Runtime</b> = usable ÷ daily use. <b>Shortfall</b> = trip total − usable, if positive.</p>',
};
function mountSel(b) { return document.querySelector('[data-padd]').value; }
