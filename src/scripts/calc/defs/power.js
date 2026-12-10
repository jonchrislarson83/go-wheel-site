// Camping power planner (v62): equipment and trip length entered once, batteries compared in columns.
import * as M from '../../../lib/calc/math.js';
import { esc, toNum } from '../core.js';
import { fixed, signed, numIn, selIn, fld, R, row } from '../frame.js';

const NAMES = ['Current Battery', 'Option 1', 'Option 2', 'Option 3', 'Option 4'];
const WH = [300, 500, 600, 1000, 1500, 2000];
const PRESETS = [
  { id: 'fridge', name: 'Fridge (compressor)', kind: 'duty', watts: '55', dutyPct: '35', hours: '24', efficiencyPct: '90' },
  { id: 'cpap', name: 'CPAP', kind: 'std', watts: '30', hours: '8', efficiencyPct: '90' },
  { id: 'heater', name: 'Diesel heater', kind: 'heater', watts: '20', hours: '8', startWh: '15', starts: '2', efficiencyPct: '100' },
  { id: 'starlink', name: 'Starlink Mini', kind: 'std', watts: '25', hours: '8', efficiencyPct: '90' },
  { id: 'phones', name: 'Phones', kind: 'std', watts: '15', hours: '3', efficiencyPct: '85' },
  { id: 'lights', name: 'Lights', kind: 'std', watts: '10', hours: '5', efficiencyPct: '95' },
  { id: 'camera', name: 'Cameras and drone batteries', kind: 'std', watts: '40', hours: '1.5', efficiencyPct: '85' },
  { id: 'custom', name: 'Custom equipment', kind: 'std', watts: '50', hours: '2', efficiencyPct: '90' },
];
const newDev = (id) => { const p = PRESETS.find(x => x.id === id) || PRESETS[PRESETS.length - 1]; return { name: p.name, kind: p.kind, watts: p.watts || '', dutyPct: p.dutyPct || '100', hours: p.hours || '', startWh: p.startWh || '', starts: p.starts || '', measuredWh: '', efficiencyPct: p.efficiencyPct || '100' }; };
const mk = (cap, o = {}) => ({ cap: String(cap), cap2: '', start: '100', reserve: '20', idleW: '0', idleH: '0', limit: '', assign: {}, ...o });
const KIND = [['std', 'Watts × hours'], ['duty', 'Compressor (duty cycle)'], ['heater', 'Heater (startup + running)'], ['measured', 'Measured Wh per day']];
// efficiency is typed as text; the math module only applies it when it is a number (v58-v61 never applied it), so convert here
const dayWh = (d) => M.loadWhPerDay({ ...d, efficiencyPct: toNum(d.efficiencyPct) });
const totalWh = (sh) => sh.devices.reduce((a, d) => a + (dayWh(d) || 0), 0);

function calc(sc, sh) {
  const days = toNum(sh.days); if (!M.pos(days)) return { error: 'Enter the trip length in days.' };
  const mkSt = (cap, first) => ({ cap: toNum(cap), start: toNum(sc.start), res: toNum(sc.reserve), limit: first ? toNum(sc.limit) : NaN, idle: first ? (toNum(sc.idleW) || 0) * (toNum(sc.idleH) || 0) : 0, daily: 0, peakW: 0, devs: [], name: first ? 'First battery' : 'Second battery' });
  const st = [mkSt(sc.cap, true)]; if (M.pos(toNum(sc.cap2))) st.push(mkSt(sc.cap2, false));
  if (st.some(x => !M.pos(x.cap) || !Number.isFinite(x.start) || !Number.isFinite(x.res))) return { error: 'Enter the battery capacity in Wh.' };
  sh.devices.forEach((d, k) => { const x = st[Math.min(+(sc.assign?.[k] ?? 0), st.length - 1)]; const wh = dayWh(d) || 0; x.daily += wh; x.peakW += toNum(d.watts) || 0; x.devs.push({ d, wh }); });
  st.forEach(x => { x.daily += x.idle; x.usable = M.usableWh(x.cap, x.start, x.res); x.trip = x.daily * days; x.runtimeDays = x.daily > 0 ? x.usable / x.daily : Infinity; x.remain = x.usable - x.trip; x.short = Math.max(0, x.trip - x.usable); x.over = M.pos(x.limit) && x.peakW > x.limit; });
  const runtime = Math.min(...st.map(x => x.runtimeDays)), short = st.reduce((a, x) => a + x.short, 0), remain = st.reduce((a, x) => a + Math.max(0, x.remain), 0);
  return { days, st, runtime, short, remain };
}
const rt = (days) => (days === Infinity ? { str: 'No load', unit: '' } : days < 1 ? { str: fixed(days * 24, 0), unit: 'hours' } : { str: fixed(days, 1), unit: 'days' });
const devRow = (d, k) => `<tr><td><input type="text" data-f="devices.${k}.name" value="${esc(d.name)}" aria-label="Equipment name"></td>
  <td>${d.kind === 'measured' ? '<span class="cy-ro">measured</span>' : `<input type="text" inputmode="decimal" data-f="devices.${k}.watts" value="${esc(d.watts)}" aria-label="${esc(d.name)} power in watts">`}</td>
  <td>${d.kind === 'measured' ? '<span class="cy-ro">—</span>' : `<input type="text" inputmode="decimal" data-f="devices.${k}.hours" value="${esc(d.hours)}" aria-label="${esc(d.name)} hours per day">`}</td>
  <td class="n" data-wh="${k}">${fixed(dayWh(d), 0)} Wh</td><td><button type="button" class="cy-link" data-pa="deldev" data-k="${k}" aria-label="Remove ${esc(d.name)}">Remove</button></td></tr>`;
export const power = {
  id: 'power', title: 'Camping power planner', names: NAMES, addLabel: 'Add Battery Option',
  shared: () => ({ days: '3', devices: ['fridge', 'phones', 'lights', 'starlink'].map(newDev) }),
  sharedHtml: (s) => `<datalist id="cy-wh">${WH.map(w => `<option value="${w}">`).join('')}</datalist><div class="cy-g">${fld('Trip length (days)', numIn('pw-days', 'days', s.days), 'pw-days')}</div>
    <table class="cy-eq"><thead><tr><th scope="col">Equipment</th><th scope="col">Power (W)</th><th scope="col">Hours per day</th><th scope="col" class="n">Daily energy</th><th scope="col"><span class="cy-sr">Remove</span></th></tr></thead><tbody>${s.devices.map(devRow).join('')}</tbody></table>
    <div class="cy-eqbar"><select data-padd aria-label="Equipment to add">${PRESETS.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select><button type="button" class="cy-pill" data-pa="adddev">Add equipment</button></div>
    <div class="cy-total"><span class="v" data-total>${fixed(totalWh(s), 0)}</span><span>Wh total daily energy use</span></div>`,
  advancedHtml: (s) => `<h3>Equipment adjustments</h3>${s.devices.map((d, k) => `<div class="cy-g"><div class="cy-f"><label>${esc(d.name || 'Equipment')}</label><p class="cy-p" style="margin:0;padding:.4rem 0">How it is counted</p></div>${fld('Counting method', selIn(`pw-k${k}`, `devices.${k}.kind`, d.kind, KIND, { struct: true }), `pw-k${k}`)}${d.kind === 'duty' ? fld('Duty cycle (% of time running)', numIn(`pw-d${k}`, `devices.${k}.dutyPct`, d.dutyPct), `pw-d${k}`) : ''}${d.kind === 'heater' ? fld('Startup Wh per start', numIn(`pw-sw${k}`, `devices.${k}.startWh`, d.startWh), `pw-sw${k}`) + fld('Starts per day', numIn(`pw-ss${k}`, `devices.${k}.starts`, d.starts), `pw-ss${k}`) : ''}${d.kind === 'measured' ? fld('Measured Wh per day', numIn(`pw-m${k}`, `devices.${k}.measuredWh`, d.measuredWh), `pw-m${k}`) : fld('Efficiency (%)', numIn(`pw-e${k}`, `devices.${k}.efficiencyPct`, d.efficiencyPct), `pw-e${k}`)}</div>`).join('')}<p class="cy-p">Efficiency is applied once per item: AC loads through an inverter often run 80 to 90 percent, DC loads close to 100. A compressor fridge is counted at its duty cycle, not at full power all day.</p>`,
  scenarios: () => [mk(500), mk(1000), mk(2000)],
  examples: [{ name: 'Two batteries: fridge on one, the rest on the other', shared: () => ({ days: '3', devices: ['fridge', 'cpap', 'phones', 'lights'].map(newDev) }), scenarios: () => [mk(1000, { cap2: '500', assign: { 1: '1', 2: '1', 3: '1' } }), mk(1500), mk(2000)] }],
  inputRows(sc, p, sh) {
    return [
      R('Battery capacity (Wh)', `<div class="cy-ti">${numIn(`${p}-cap`, 'cap', sc.cap, { list: 'cy-wh' })}<span aria-hidden="true">Wh</span></div>`),
      R('Starting charge (%)', numIn(`${p}-st`, 'start', sc.start), { adv: true }),
      R('Reserve to keep (%)', numIn(`${p}-rs`, 'reserve', sc.reserve), { adv: true }),
      R('Second battery (Wh)', numIn(`${p}-c2`, 'cap2', sc.cap2, { placeholder: 'none', list: 'cy-wh' }), { adv: true, hint: 'Used on its own, with the equipment you assign to it' }),
      R('Idle draw (W)', numIn(`${p}-iw`, 'idleW', sc.idleW), { adv: true }),
      R('Idle hours per day', numIn(`${p}-ih`, 'idleH', sc.idleH), { adv: true }),
      R('Output limit (W)', numIn(`${p}-lm`, 'limit', sc.limit, { placeholder: 'only if known' }), { adv: true }),
      ...sh.devices.map((d, k) => R(`${esc(d.name || 'Equipment')} runs from`, selIn(`${p}-as${k}`, `assign.${k}`, sc.assign?.[k] ?? '0', [['0', 'First battery'], ...(M.pos(toNum(sc.cap2)) ? [['1', 'Second battery']] : [])]), { adv: true })),
    ];
  },
  compute(sc, sh, raw, { i, all }) {
    const c = calc(sc, sh); if (c.error) return c;
    const b = calc(all[0], sh); const t = rt(c.runtime);
    const ok = c.short === 0;
    const impr = i === 0 ? { str: 'Baseline', muted: true } : b.error || !Number.isFinite(b.runtime) || !Number.isFinite(c.runtime) ? { str: '—', muted: true } : (() => { const dH = (c.runtime - b.runtime) * 24, pct = (c.runtime / b.runtime - 1) * 100; return Math.abs(dH) < 24 ? { str: signed(dH, 0), unit: 'hours', sub: `${signed(pct, 0)}%` } : { str: signed(dH / 24, 1), unit: 'days', sub: `${signed(pct, 0)}%` }; })();
    return { rows: [
      row('rt', 'Estimated runtime', NaN, { str: t.str, unit: t.unit, big: true }),
      row('sf', 'Trip energy surplus or shortfall', NaN, ok ? { str: 'Enough power for the trip.', small: true, sub: `Estimated remaining capacity: ${fixed(c.remain, 0)} Wh` } : { str: `Estimated shortfall: ${fixed(c.short, 0)} Wh.`, small: true, sub: `Needs ${fixed(c.st.reduce((a, x) => a + x.trip, 0), 0)} Wh for ${fixed(c.days, 1)} days` }),
      row('im', 'Runtime improvement', NaN, impr),
    ], notes: [] };
  },
  note: (state) => { const a = state.scenarios[0]; return `Assumes each battery starts at ${esc(a.start)}% and keeps a ${esc(a.reserve)}% reserve, so ${fixed(Math.max(0, (toNum(a.start) - toNum(a.reserve))), 0)}% of capacity is usable. Efficiency losses are counted once per item and the fridge runs at its duty cycle. Change these under Advanced settings. Solar is not included.`; },
  details(state, rs, openAttr) {
    const sh = state.shared;
    const t = state.scenarios.map((sc, i) => { const c = calc(sc, sh); if (c.error) return ''; return `<h3>${NAMES[i]}</h3>` + c.st.map(x => `<div class="cy-tw" tabindex="0" role="region" aria-label="${esc(NAMES[i])} ${esc(x.name)} details"><table class="cy-st"><caption>${x.name}: ${fixed(x.cap, 0)} Wh (used on its own)</caption><tbody>${x.devs.map(y => `<tr><th scope="row">${esc(y.d.name)}</th><td>${fixed(y.wh, 0)} Wh per day</td></tr>`).join('')}${x.idle ? `<tr><th scope="row">Idle draw</th><td>${fixed(x.idle, 0)} Wh per day</td></tr>` : ''}<tr><th scope="row">Daily total</th><td>${fixed(x.daily, 0)} Wh</td></tr><tr><th scope="row">Usable energy</th><td>${fixed(x.usable, 0)} Wh</td></tr><tr><th scope="row">Trip total (${fixed(c.days, 1)} days)</th><td>${fixed(x.trip, 0)} Wh</td></tr><tr><th scope="row">${x.remain >= 0 ? 'Left at end of trip' : 'Shortfall'}</th><td>${fixed(Math.abs(x.remain), 0)} Wh</td></tr><tr><th scope="row">Smallest battery for this trip</th><td>${(() => { const m = M.minCapacityWh(x.trip, x.start, x.res); return Number.isFinite(m) ? fixed(m, 0) + ' Wh' : 'start charge is at or below the reserve'; })()}</td></tr>${M.pos(x.limit) ? `<tr><th scope="row">Output check</th><td class="${x.over ? 'cy-err' : ''}">${x.over ? `Possible overload: ${fixed(x.peakW, 0)} W if everything runs at once, above your ${fixed(x.limit, 0)} W limit.` : `${fixed(x.peakW, 0)} W if everything runs at once, within your ${fixed(x.limit, 0)} W limit.`}</td></tr>` : ''}</tbody></table></div>`).join(''); }).join('');
    return `<details class="cy-det" data-k="bat"${openAttr('bat')}><summary>Battery details</summary>${t}</details>`;
  },
  live(mount, st) { st.shared.devices.forEach((d, k) => { const c = mount.querySelector(`[data-wh="${k}"]`); if (c) c.textContent = fixed(dayWh(d), 0) + ' Wh'; }); const t = mount.querySelector('[data-total]'); if (t) t.textContent = fixed(totalWh(st.shared), 0); },
  click(b, state, ctx) {
    const pa = b.dataset.pa; if (!pa) return; const sh = state.shared, k = +b.dataset.k;
    if (pa === 'adddev') sh.devices.push(newDev(document.querySelector('[data-padd]').value));
    else if (pa === 'deldev') { sh.devices.splice(k, 1); state.scenarios.forEach(sc => { const a = {}; Object.entries(sc.assign || {}).forEach(([i, v]) => { i = +i; if (i < k) a[i] = v; else if (i > k) a[i - 1] = v; }); sc.assign = a; }); }
    ctx.render();
  },
  method: '<p><b>Daily energy</b> = Σ equipment energy ÷ efficiency: watts × hours for steady loads; watts × duty cycle × hours for a compressor; startup Wh × starts + running W × hours for a heater. <b>Usable energy</b> = capacity × (starting charge − reserve). <b>Runtime</b> = usable energy ÷ daily energy (shown in hours when under a day). <b>Surplus or shortfall</b> = usable energy − daily energy × trip days. With two batteries each runs only its assigned equipment; runtime is the shorter of the two. Output limits are only checked if you enter them, and capacity alone does not show a device will work with a battery.</p>',
};
