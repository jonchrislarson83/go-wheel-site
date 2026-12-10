// Shared calculator framework (v61): one aligned comparison table (Current Setup + up to four options), shared vehicle panel,
// collapsible advanced rows, live results with differences, optional local storage, share links, and the transmission / transfer case pickers.
import * as D from '../../lib/calc/drivetrain.js';
import * as M from '../../lib/calc/math.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const toNum = (v) => { const n = typeof v === 'number' ? v : parseFloat(String(v).replace(/,/g, '')); return Number.isFinite(n) ? n : NaN; };
export function fmt(v, d = 2) {
  if (v === Infinity) return 'no limit';
  if (!Number.isFinite(v)) return '—';
  return v.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: d });
}
export const sign = (v, d = 2) => (v > 0 ? '+' : v < 0 ? '−' : '') + fmt(Math.abs(v), d);
export const clone = (o) => JSON.parse(JSON.stringify(o));
let uid = 0; export const nid = (p) => `${p}-${++uid}`;
export const MAX_SCENARIOS = 5;
const STORE_KEY = 'gwj-calc-store';

const safe = (fn, fallback = null) => { try { return fn(); } catch { return fallback; } };
export const storeOn = () => safe(() => localStorage.getItem(STORE_KEY) === '1', false);
export const setStoreOn = (on) => safe(() => (on ? localStorage.setItem(STORE_KEY, '1') : localStorage.removeItem(STORE_KEY)));

/* ---------- field helpers ---------- */

/* ---- Tire size picker: drop-downs only, so people cannot type a size the math cannot read.
   The chosen size is stored as the same text the math already reads (285/70R17, 35x12.5R17 or 33). ---- */
const TP = {
  w: [195, 205, 215, 225, 235, 245, 255, 265, 275, 285, 295, 305, 315, 325, 335, 345, 355],
  a: [25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85],
  r: [14, 15, 16, 17, 18, 19, 20, 22, 24],
  d: [28, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44, 46],
  fw: [8.5, 9.5, 10.5, 11.5, 12.5, 13.5, 14.5, 15.5],
  fr: [15, 16, 17, 18, 20, 22],
};
const tpOpts = (list, val, unit) => { const v = Number(val); const l = list.includes(v) || !Number.isFinite(v) ? list : [...list, v].sort((x, y) => x - y); return l.map(x => `<option value="${x}"${x === v ? ' selected' : ''}>${x}${unit}</option>`).join(''); };
export function tireText(p) { return !p ? '' : p.kind === 'metric' ? `${p.widthMm}/${p.aspect}R${p.rim}` : p.kind === 'flotation' && p.rim ? `${p.diameterIn}x${p.widthIn}R${p.rim}` : p.kind === 'diameter' ? String(p.diameterIn) : ''; }
const tpOut = (txt) => { const p = M.parseTire(txt); if (!p || !(p.diameterIn > 0)) return 'Choose a size.'; return p.kind === 'metric' ? `Nominal: ${p.diameterIn.toFixed(2)} in tall, ${p.widthMm} mm wide, ${((p.diameterIn - p.rim) * 25.4 / 2).toFixed(0)} mm sidewall.` : p.kind === 'flotation' ? `Nominal: ${p.diameterIn} in tall, ${p.widthIn} in (${Math.round(p.widthMm)} mm) wide.` : `Nominal: ${p.diameterIn} in tall.`; };
export function tirePick(id, f, val) {
  let p = M.parseTire(val); if (p && p.kind === 'flotation' && !p.rim) p = { ...p, rim: 17, widthIn: p.widthIn };
  const kind = !p ? 'flot' : p.kind === 'metric' ? 'metric' : p.kind === 'flotation' ? 'flot' : 'dia';
  const m = p && p.kind === 'metric' ? p : { widthMm: 285, aspect: 70, rim: 17 };
  const fl = p && p.kind === 'flotation' ? p : { diameterIn: 35, widthIn: 12.5, rim: 17 };
  const mini = (k, cap, list, v, unit) => `<div class="tp-m"><label for="${id}-${k}">${cap}</label><select id="${id}-${k}" data-tp-part="${k}">${tpOpts(list, v, unit)}</select></div>`;
  return `<div class="tp" data-tp="${f}">
    <select id="${id}" data-tp-part="kind" aria-label="Tire size type"><option value="metric"${kind === 'metric' ? ' selected' : ''}>Metric (like 285/70R17)</option><option value="flot"${kind === 'flot' ? ' selected' : ''}>Standard / flotation (like 35x12.5R17)</option><option value="dia"${kind === 'dia' ? ' selected' : ''}>Overall diameter only (inches)</option></select>
    ${kind === 'metric' ? `<div class="tp3">${mini('w', 'Width (mm)', TP.w, m.widthMm, '')}${mini('a', 'Aspect ratio (%)', TP.a, m.aspect, '')}${mini('r', 'Wheel (in)', TP.r, m.rim, '')}</div>` : ''}
    ${kind === 'flot' ? `<div class="tp3">${mini('d', 'Diameter (in)', TP.d, fl.diameterIn, '')}${mini('fw', 'Width (in)', TP.fw, fl.widthIn, '')}${mini('fr', 'Wheel (in)', TP.fr, fl.rim, '')}</div>` : ''}
    ${kind === 'dia' ? `<div class="tp-m"><label for="${id}-dia">Overall diameter (in)</label><input id="${id}-dia" data-tp-part="dia" type="text" inputmode="decimal" value="${esc(p ? p.diameterIn : '33')}"></div>` : ''}
    <small class="tp-out" aria-live="polite">${esc(tpOut(val))}</small></div>`;
}
export function tireField(label, id, f, val, hint) { return `<div class="cf tpf"><label for="${id}">${esc(label)}</label>${tirePick(id, f, val)}${hint ? `<small>${esc(hint)}</small>` : ''}</div>`; }
export function field(label, input, id, hint) {
  return `<div class="cf"><label for="${id}">${esc(label)}</label>${input}${hint ? `<small id="${id}-h">${esc(hint)}</small>` : ''}</div>`;
}
export function inp(id, f, val, o = {}) {
  const t = o.type || 'text';
  const extra = (o.step ? ` step="${o.step}"` : '') + (o.min != null ? ` min="${o.min}"` : '') + (t === 'number' ? ' inputmode="decimal"' : '') + (o.placeholder ? ` placeholder="${esc(o.placeholder)}"` : '') + (o.hint ? ` aria-describedby="${id}-h"` : '') + (o.struct ? ' data-struct="1"' : '');
  return `<input id="${id}" data-f="${f}" type="${t === 'number' ? 'text' : t}"${extra} value="${esc(val ?? '')}">`;
}
export function sel(id, f, val, options, o = {}) {
  return `<select id="${id}" data-f="${f}"${o.struct ? ' data-struct="1"' : ''}>${options.map(([v, l, dis]) => `<option value="${esc(v)}"${String(v) === String(val) ? ' selected' : ''}${dis ? ' disabled' : ''}>${esc(l)}</option>`).join('')}</select>`;
}
const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const setPath = (o, p, v) => { const ks = p.split('.'); let a = o; for (let i = 0; i < ks.length - 1; i++) { a = a[ks[i]] ??= {}; } a[ks[ks.length - 1]] = v; };

/* ---------- drivetrain pickers (used by gearing, RPM, crawl) ---------- */
export const defaultDt = (txId, gear) => ({ mode: 'vehicle', make: 'Jeep', model: 'Wrangler JL', year: '', cand: false, txId, q: '', gear, defGear: gear, custom: '4.71 3.13 2.10 1.67 1.28 1.00 0.84 0.67' });

/** Resolve the transmission and the chosen gear for a scenario. */
export function resolveDt(dt) {
  let tx = null;
  if (dt.mode === 'custom') tx = D.customTransmission(dt.custom);
  else tx = D.getTransmission(dt.txId);
  if (!tx || !tx.forwardRatios.length) return { tx, error: dt.mode === 'custom' ? 'Enter at least one forward gear ratio.' : 'Pick a transmission.' };
  const opts = D.gearOptions(tx);
  let g = opts.find(o => o.id === dt.gear) || opts[0];
  if (dt.gear === 'top') g = opts.filter(o => !o.alt && !o.reverse).pop();
  if (dt.gear === 'first') g = opts[0];
  return { tx, opts, gear: g, ratio: g.ratio };
}
export function dtFields(prefix, dt, o = {}) {
  const id = (n) => `${prefix}-${n}`;
  let h = `<div class="dt"><div class="cf"><label for="${id('mode')}">Find transmission</label>${sel(id('mode'), 'dt.mode', dt.mode, [['vehicle', 'Choose by vehicle'], ['list', 'Search the transmission list'], ['custom', 'Custom gear ratios']], { struct: true })}</div>`;
  let list = [];
  if (dt.mode === 'vehicle') {
    const makes = D.makes(dt.cand), make = makes.includes(dt.make) ? dt.make : makes[0];
    const models = D.modelsFor(make, dt.cand), model = models.includes(dt.model) ? dt.model : models[0];
    const years = D.yearsFor(make, model);
    h += `<div class="cf"><label for="${id('make')}">Make</label>${sel(id('make'), 'dt.make', make, makes.map(m => [m, m]), { struct: true })}</div>`;
    h += `<div class="cf"><label for="${id('model')}">Model / generation</label>${sel(id('model'), 'dt.model', model, models.map(m => [m, m]), { struct: true })}</div>`;
    h += `<div class="cf"><label for="${id('year')}">Year (optional)</label>${sel(id('year'), 'dt.year', dt.year, [['', 'Any year'], ...years.map(y => [y, y])], { struct: true })}</div>`;
    h += `<div class="cf chk"><label><input type="checkbox" data-f="dt.cand" data-struct="1"${dt.cand ? ' checked' : ''}> Include unverified candidate matches</label></div>`;
    list = D.transmissionsForVehicle(make, model, dt.year ? +dt.year : null, dt.cand);
    const ids = list.map(x => x.tx.id);
    const cur = ids.includes(dt.txId) ? dt.txId : ids[0];
    h += list.length
      ? `<div class="cf"><label for="${id('tx')}">Transmission</label>${sel(id('tx'), 'dt.txId', cur, list.map(x => [x.tx.id, x.tx.name + (x.status === 'candidate' ? ' (candidate, not verified for this vehicle)' : '')]), { struct: true })}</div>`
      : `<p class="warn">No verified transmission for that vehicle and year yet. Use the list or custom ratios. Swap or fitment is never implied.</p>`;
    if (cur !== dt.txId) dt.txId = cur || '';
  } else if (dt.mode === 'list') {
    const all = D.searchTransmissions(dt.q);
    h += `<div class="cf"><label for="${id('q')}">Search transmissions</label>${inp(id('q'), 'dt.q', dt.q, { placeholder: 'for example 545 or NV3500', struct: false, hint: 'Type to filter the alphabetical list.' })}<small id="${id('q')}-h">Type to filter the alphabetical list.</small></div>`;
    const cur = all.some(t => t.id === dt.txId) ? dt.txId : all[0]?.id || '';
    h += all.length ? `<div class="cf"><label for="${id('tx')}">Transmission (${all.length})</label>${sel(id('tx'), 'dt.txId', cur, all.map(t => [t.id, `${t.name} (${t.type})`]), { struct: true })}</div>` : '<p class="warn">No match.</p>';
    if (all.length && cur !== dt.txId) dt.txId = cur;
  } else {
    h += `<div class="cf"><label for="${id('custom')}">Forward gear ratios, 1st to top, separated by spaces or commas</label>${inp(id('custom'), 'dt.custom', dt.custom, { struct: true })}</div>`;
  }
  const r = resolveDt(dt);
  if (r.opts && !o.noGear) {
    const cur = r.opts.some(x => x.id === dt.gear) || dt.gear === 'top' || dt.gear === 'first' ? dt.gear : r.opts[0].id;
    const opts = [...(o.allowTop ? [['top', 'Top forward gear']] : []), ...r.opts.map(x => [x.id, x.label])];
    h += `<div class="cf"><label for="${id('gear')}">Gear</label>${sel(id('gear'), 'dt.gear', cur, opts)}</div>`;
  }
  if (r.tx && r.tx.id !== 'custom' && o.src !== false) {
    h += `<p class="src">${esc(r.tx.type)} · ratio sources: ${r.tx.ratioSources.map((u, i) => /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener nofollow">source ${i + 1}</a>` : esc(u)).join(', ')}${r.tx.ratioNotes ? `<br>${esc(r.tx.ratioNotes)}` : ''}</p>`;
  }
  return h + '</div>';
}

export const defaultTc = (id = 'np231') => ({ id, range: 'deepest', a: '2.72', b: '2.72' });
export function resolveTc(tc) {
  if (tc.id === 'none') return { tc: { id: 'none', name: 'No transfer case reduction (1:1)', ranges: [{ label: 'High', ratio: 1 }], ratioSources: [] }, ranges: [{ id: 'r0', label: 'High', ratio: 1 }] };
  if (tc.id === 'custom') {
    const a = toNum(tc.a), b = toNum(tc.b);
    if (!(a > 0 && b > 0)) return { error: 'Enter stage ratios A and B above zero.' };
    const c = D.customTransferCase(a, b); return { tc: c, ranges: D.tcRanges(c) };
  }
  const t = D.getTransferCase(tc.id); return t ? { tc: t, ranges: D.tcRanges(t) } : { error: 'Pick a transfer case.' };
}
export function pickRange(res, sel) {
  if (!res.ranges) return null;
  if (sel === 'deepest' || !sel) return res.ranges.reduce((a, b) => (b.ratio > a.ratio ? b : a));
  if (sel === 'high') return res.ranges[0];
  return res.ranges.find(r => r.id === sel) || res.ranges[0];
}
export function tcFields(prefix, tc, o = {}) {
  const id = (n) => `${prefix}-${n}`;
  const opt = [];
  if (o.allowNone) opt.push(['none', 'No transfer case reduction (high range, 1:1)']);
  for (const [k, label] of D.TC_GROUPS) { for (const t of D.allTransferCases().filter(x => x.kind === k)) opt.push([t.id, t.name]); }
  opt.push(['custom', 'Custom two-stage (A and B)']);
  let h = `<div class="cf"><label for="${id('tc')}">Transfer case / doubler</label>${sel(id('tc'), 'tc.id', tc.id, opt, { struct: true })}</div>`;
  if (tc.id === 'custom') h += `<div class="cf2">${field('Stage A low ratio', inp(id('a'), 'tc.a', tc.a, { type: 'number', struct: true }), id('a'))}${field('Stage B low ratio', inp(id('b'), 'tc.b', tc.b, { type: 'number', struct: true }), id('b'))}</div>`;
  const res = resolveTc(tc);
  if (res.ranges && o.range !== false) {
    const rs = [['deepest', 'Deepest (lowest) range'], ['high', 'High range'], ...res.ranges.map(r => [r.id, `${r.label}: ${fmt(r.ratio, 4)}`])];
    h += `<div class="cf"><label for="${id('rng')}">Range for single-number results</label>${sel(id('rng'), 'tc.range', tc.range, rs)}</div>`;
  }
  if (res.tc && res.tc.id !== 'custom' && res.tc.id !== 'none' && o.src !== false) h += `<p class="src">Ranges: ${res.ranges.map(r => `${esc(r.label)} ${fmt(r.ratio, 4)}`).join(' · ')}<br>Sources: ${(res.tc.ratioSources || []).map((u, i) => /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener nofollow">source ${i + 1}</a>` : esc(u)).join(', ')}${res.tc.ratioNotes ? `<br>${esc(res.tc.ratioNotes)}` : ''}</p>`;
  return h;
}


/* ---------- scenario overrides: shared settings first, a scenario may switch to its own ---------- */
export const fixed = (v, d = 2) => (Number.isFinite(v) ? v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }) : v === Infinity ? 'no limit' : '—');
export const ovSelect = (id, f, val, diffLabel = 'Different…') => sel(id, f, val || '', [['', 'Same as above'], ['1', diffLabel]], { struct: true });
/** Transmission for a scenario: its own if the override is on, otherwise the shared one. A scenario gear choice applies if that gear exists. */
export function effDt(sc, sh) {
  const base = sc.dtOv === '1' && sc.dt ? sc.dt : sh.dt;
  if (!sc.gear) return base;
  const ok = sc.gear === 'top' || sc.gear === 'first' || ((resolveDt(base).opts) || []).some(o => o.id === sc.gear);
  return ok ? { ...base, gear: sc.gear } : base;
}
export const effTc = (sc, sh) => (sc.tcOv === '1' && sc.tc ? sc.tc : sh.tc);
export function dtCell(sc, p, sh) { return ovSelect(`${p}-dtov`, 'dtOv', sc.dtOv, 'Different transmission…') + (sc.dtOv === '1' && sc.dt ? dtFields(p, sc.dt, { noGear: true, src: false }) : ''); }
export function gearCell(sc, p, sh) {
  const r = resolveDt(effDt({ ...sc, gear: '' }, sh));
  const opts = [['', 'Same as above'], ['top', 'Top forward gear'], ['first', 'First gear'], ...((r.opts) || []).map(o => [o.id, o.label])];
  return sel(`${p}-gear`, 'gear', sc.gear || '', opts);
}
export function tcCell(sc, p, sh, o = {}) { return ovSelect(`${p}-tcov`, 'tcOv', sc.tcOv, 'Different transfer case…') + (sc.tcOv === '1' && sc.tc ? tcFields(p, sc.tc, { allowNone: o.allowNone, src: false }) : ''); }

/* ---------- calculator framework ---------- */
export function createCalculator(def, mount) {
  const SKEY = 'gwj-calc2-' + def.id;
  let state;
  function fresh() { return { shared: def.shared ? def.shared() : {}, scenarios: def.scenarios().slice(0, 2).map(s => ({ ...s, _id: nid('s') })), adv: false }; }
  function normalize(s) {
    if (!s || !Array.isArray(s.scenarios) || !s.scenarios.length) return null;
    s.scenarios = s.scenarios.slice(0, MAX_SCENARIOS).map(x => ({ ...x, _id: nid('s') })); s.shared = s.shared || {}; s.adv = !!s.adv; return s;
  }
  function load() {
    const fromUrl = safe(() => { const v = new URLSearchParams(location.search).get('s'); return v ? JSON.parse(decodeURIComponent(escape(atob(v.replace(/-/g, '+').replace(/_/g, '/'))))) : null; });
    if (fromUrl) { const n = normalize(fromUrl); if (n) return n; }
    if (storeOn()) { const n = normalize(safe(() => JSON.parse(localStorage.getItem(SKEY)))); if (n) return n; }
    return null;
  }
  const save = () => { if (storeOn()) safe(() => localStorage.setItem(SKEY, JSON.stringify(state))); };
  const name = (i) => (i === 0 ? 'Current Setup' : 'Option ' + i);
  const renumber = () => state.scenarios.forEach((s, i) => { s.name = name(i); });
  const eff = (sc) => (def.effective ? def.effective(sc, state.shared) : sc);
  const results = () => state.scenarios.map(sc => { try { return def.compute(eff(sc), state.shared, sc); } catch (e) { return { error: 'This combination could not be calculated. Check the inputs.' }; } });
  const N = () => state.scenarios.length;

  function inputTable() {
    const p = (sc) => `${def.id}-${sc._id}`;
    const rowsBy = state.scenarios.map((sc, i) => def.inputRows(sc, p(sc), state.shared, i, state));
    return rowsBy[0].map((r, k) => `<tr class="cx-in${r.adv ? ' adv' : ''}"><th scope="row">${r.label}${r.hint ? `<small>${r.hint}</small>` : ''}</th>${state.scenarios.map((sc, i) => `<td data-i="${i}"${i === 0 ? ' class="base"' : ''}>${rowsBy[i][k].html}</td>`).join('')}</tr>`).join('');
  }
  const hasAdv = () => state.scenarios.length && def.inputRows(state.scenarios[0], 'x', state.shared, 0, state).some(r => r.adv);
  function render() {
    renumber();
    const active = document.activeElement; const key = active && active.id && mount.contains(active) ? active.id : null;
    const n = N(); const full = n >= MAX_SCENARIOS;
    const head = state.scenarios.map((s, i) => `<th scope="col" data-i="${i}"${i === 0 ? ' class="base"' : ''}><span class="cx-nm">${esc(s.name)}</span>${i > 0 ? `<button type="button" class="cx-x" data-act="del" aria-label="Remove ${esc(s.name)}" title="Remove ${esc(s.name)}">&times;</button>` : ''}</th>`).join('');
    const adv = hasAdv();
    mount.innerHTML = `<div class="cx">
      <div class="cx-bar"><div class="cx-l">${adv ? `<button type="button" class="cx-link" data-top="adv" aria-expanded="${state.adv}" aria-controls="${def.id}-tbl">${state.adv ? 'Hide' : 'Show'} advanced settings</button>` : ''}${def.examples ? `<label class="cx-ex"><span class="cx-sr">Examples</span><select data-top="example" aria-label="Load an example"><option value="">Load an example…</option>${def.examples.map((e, i) => `<option value="${i}">${esc(e.name)}</option>`).join('')}</select></label>` : ''}</div>
        <div class="cx-r"><button type="button" class="cx-link" data-top="share">Copy link</button><button type="button" class="cx-link" data-top="reset">Reset</button><button type="button" class="cx-add" data-top="add"${full ? ' disabled title="Five scenarios is the maximum"' : ''}>+ Add option</button></div></div>
      <p class="cx-msg" role="status" data-msg></p>
      ${def.sharedHtml ? `<section class="cx-sh" aria-label="${esc(def.sharedTitle || 'Settings')}"><h2>${esc(def.sharedTitle || 'Settings')}</h2>${def.sharedHtml(state.shared, state)}</section>` : ''}
      <div class="cx-tw" tabindex="0" role="region" aria-label="${esc(def.title)} comparison. Scrolls sideways on narrow screens."><table class="cx-t${state.adv ? ' adv-on' : ''}" id="${def.id}-tbl" style="--n:${n}">
        <thead><tr><th scope="col" class="cx-corner"><span class="cx-sr">Setting</span></th>${head}</tr></thead>
        <tbody>${inputTable()}</tbody>
        <tbody data-res></tbody></table></div>
      <div data-det></div>
      <details class="cx-m"><summary>Calculation methodology and notes</summary><div data-meth></div></details>
      <label class="cx-rem"><input type="checkbox" data-top="remember"${storeOn() ? ' checked' : ''}> <span>Remember my inputs on this device</span></label>
    </div>`;
    labelize(); update();
    if (key) { const el = document.getElementById(key); if (el) { el.focus({ preventScroll: true }); if (el.setSelectionRange && el.type === 'text') { try { el.setSelectionRange(el.value.length, el.value.length); } catch (_) {} } } }
  }
  function labelize() {
    mount.querySelectorAll('tr.cx-in').forEach(tr => {
      const rl = tr.querySelector('th').firstChild.textContent.trim();
      tr.querySelectorAll('td').forEach(td => td.querySelectorAll('input,select').forEach(el => {
        if (el.getAttribute('aria-label') || (el.id && td.querySelector(`label[for="${el.id}"]`)) || el.closest('label')) return;
        el.setAttribute('aria-label', `${rl}, ${state.scenarios[+td.dataset.i].name}`);
      }));
    });
  }
  function resultRows(rs) {
    const list = []; rs.forEach(r => (r.rows || []).forEach(x => { if (!x.table && !list.find(l => l.key === x.key)) list.push(x); }));
    const errAt = rs.findIndex(r => r.error);
    const out = list.map((l, ri) => {
      const cells = rs.map((r, i) => {
        if (r.error) return `<td data-i="${i}" class="${i === 0 ? 'base ' : ''}err">${ri === 0 ? esc(r.error) : '—'}</td>`;
        const x = (r.rows || []).find(y => y.key === l.key); if (!x) return `<td data-i="${i}">—</td>`;
        const b = rs[0].error ? null : (rs[0].rows || []).find(y => y.key === l.key);
        const d = x.digits ?? 2;
        let body = x.text != null ? `<span class="v t">${x.text}</span>` : `<span class="v">${fixed(x.value, d)}</span>${x.unit ? `<span class="u">${esc(x.unit)}</span>` : ''}`;
        if (i > 0 && b && x.cmp !== false && x.diff !== false && x.text == null && Number.isFinite(x.value) && Number.isFinite(b.value)) {
          const abs = x.value - b.value;
          body += abs === 0 ? '<span class="d">Same as Current Setup</span>' : `<span class="d"><span class="cx-sr">Change from Current Setup: </span>${(abs > 0 ? '+' : abs < 0 ? '−' : '') + fixed(Math.abs(abs), d)}${b.value !== 0 ? ` (${(abs > 0 ? '+' : abs < 0 ? '−' : '') + fixed(Math.abs((x.value / b.value - 1) * 100), 1)}%)` : ''}</span>`;
        }
        return `<td data-i="${i}"${i === 0 ? ' class="base"' : ''}>${body}</td>`;
      }).join('');
      return `<tr class="cx-res${l.big ? ' big' : ''}"><th scope="row">${esc(l.label)}</th>${cells}</tr>`;
    }).join('');
    const none = !list.length && errAt >= 0 ? `<tr class="cx-res"><th scope="row">Result</th>${rs.map((r, i) => `<td data-i="${i}" class="err">${esc(r.error || '')}</td>`).join('')}</tr>` : '';
    return `<tr class="cx-sec"><th colspan="${rs.length + 1}" scope="colgroup">Results</th></tr>${out}${none}`;
  }
  function detailsHtml(rs) {
    let h = ''; const keys = [];
    rs.forEach(r => (r.rows || []).forEach(x => { if (x.table && !keys.find(k => k.key === x.key)) keys.push(x); }));
    for (const k of keys) {
      h += `<details class="cx-det"${k.open ? ' open' : ''}><summary>${esc(k.label)}</summary>${rs.map((r, i) => { const x = (r.rows || []).find(y => y.key === k.key); return x ? `<h3>${esc(state.scenarios[i].name)}</h3>${x.table}` : ''; }).join('')}</details>`;
    }
    if (def.details) h += def.details(state, rs, eff);
    return h;
  }
  function update() {
    const rs = results();
    mount.querySelector('[data-res]').innerHTML = resultRows(rs);
    mount.querySelector('[data-det]').innerHTML = detailsHtml(rs);
    const notes = []; rs.forEach(r => (r.notes || []).forEach(t => { if (!notes.includes(t)) notes.push(t); }));
    mount.querySelector('[data-meth]').innerHTML = (def.method || '') + (notes.length ? `<ul>${notes.map(t => `<li>${t}</li>`).join('')}</ul>` : '');
    save();
  }
  function flash(t) { const m = mount.querySelector('[data-msg]'); if (m) { m.textContent = t; setTimeout(() => { if (m.textContent === t) m.textContent = ''; }, 4000); } }

  let pend = 0;
  const targetOf = (t) => { const c = t.closest('td[data-i]'); return c ? state.scenarios[+c.dataset.i] : state.shared; };
  const setFrom = (t) => {
    const v = t.type === 'checkbox' ? t.checked : t.value; const f = t.dataset.f; const target = targetOf(t);
    setPath(target, f, v);
    if (['dt.txId', 'dt.mode', 'dt.model', 'dt.make', 'dt.year', 'dt.custom'].includes(f) && target.dt) target.dt.gear = target.dt.defGear || 'first';
    if (f === 'dtOv' && v === '1' && !target.dt) target.dt = clone(state.shared.dt);
    if (f === 'tcOv' && v === '1' && !target.tc) target.tc = clone(state.shared.tc);
    if (def.afterSet) def.afterSet(target, f, v, state);
  };
  function tpChange(t) {
    const box = t.closest('[data-tp]'); const target = targetOf(t); const f = box.dataset.tp;
    const q = (k) => box.querySelector(`[data-tp-part="${k}"]`); const kind = q('kind').value; let txt;
    if (t.dataset.tpPart === 'kind') { setPath(target, f, { metric: '285/70R17', flot: '35x12.5R17', dia: '33' }[kind]); render(); return; }
    if (kind === 'metric') txt = `${q('w').value}/${q('a').value}R${q('r').value}`; else if (kind === 'flot') txt = `${q('d').value}x${q('fw').value}R${q('fr').value}`; else txt = q('dia').value;
    setPath(target, f, txt); const o = box.querySelector('.tp-out'); if (o) o.textContent = tpOut(txt); update();
  }
  mount.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches('[data-tp-part]')) { if (t.tagName !== 'SELECT') tpChange(t); return; }
    if (!t.matches('[data-f]') || t.tagName === 'SELECT' || t.type === 'checkbox') return;
    setFrom(t);
    if (t.dataset.f === 'dt.q') render();
    else if (t.dataset.struct) { update(); clearTimeout(pend); pend = setTimeout(render, 450); } // rebuild the choices shortly after typing stops, not on blur (a blur-time rebuild swallows the next click)
    else update();
  });
  mount.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-tp-part]')) { if (t.tagName === 'SELECT') tpChange(t); return; }
    if (t.matches('[data-top="remember"]')) { setStoreOn(t.checked); if (t.checked) save(); else safe(() => localStorage.removeItem(SKEY)); flash(t.checked ? 'Saved on this device only.' : 'Cleared.'); return; }
    if (t.matches('[data-top="example"]')) { const ex = def.examples[+t.value]; if (ex) { if (ex.shared) state.shared = ex.shared(); state.scenarios = ex.scenarios().slice(0, MAX_SCENARIOS).map(s => ({ ...s, _id: nid('s') })); render(); flash('Example loaded. Change anything.'); } return; }
    if (t.matches('[data-f]')) { if (t.tagName === 'INPUT' && t.type !== 'checkbox') return; setFrom(t); if (t.dataset.struct) render(); else update(); }
  });
  function reveal(i, msg) {
    flash(msg);
    const th = mount.querySelector(`thead th[data-i="${i}"]`); const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (th) { th.classList.add('cx-new'); setTimeout(() => th.classList.remove('cx-new'), 1600); const tw = mount.querySelector('.cx-tw'); if (tw) { const lab = mount.querySelector('.cx-corner').offsetWidth; try { tw.scrollTo({ left: Math.max(0, th.offsetLeft - lab), behavior: reduce ? 'auto' : 'smooth' }); } catch (_) { tw.scrollLeft = Math.max(0, th.offsetLeft - lab); } } }
    const c = mount.querySelector(`tr.cx-in:not(.adv) td[data-i="${i}"] select, tr.cx-in:not(.adv) td[data-i="${i}"] input`); if (c) c.focus({ preventScroll: true });
  }
  mount.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act === 'del') { const i = +b.closest('th').dataset.i; if (i > 0) { const nm = state.scenarios[i].name; state.scenarios.splice(i, 1); render(); flash(nm + ' removed.'); const a = mount.querySelector('[data-top="add"]'); if (a && !a.disabled) a.focus({ preventScroll: true }); } }
    else if (b.dataset.top === 'add' && N() < MAX_SCENARIOS) { const c = clone(state.scenarios[N() - 1]); state.scenarios.push({ ...c, _id: nid('s') }); render(); reveal(N() - 1, `Option ${N() - 1} added (a copy of the one before it). Change what differs.`); }
    else if (b.dataset.top === 'adv') { state.adv = !state.adv; b.setAttribute('aria-expanded', state.adv); b.textContent = (state.adv ? 'Hide' : 'Show') + ' advanced settings'; mount.querySelector('.cx-t').classList.toggle('adv-on', state.adv); save(); }
    else if (b.dataset.top === 'reset') { const f = fresh(); state.shared = f.shared; state.scenarios = f.scenarios; state.adv = false; safe(() => localStorage.removeItem(SKEY)); render(); flash('Reset to the defaults.'); }
    else if (b.dataset.top === 'share') {
      const data = btoa(unescape(encodeURIComponent(JSON.stringify({ shared: state.shared, adv: state.adv, scenarios: state.scenarios.map(({ _id, ...r }) => r) })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('s', data); const link = u.toString();
      (navigator.clipboard ? navigator.clipboard.writeText(link).then(() => flash('Link copied.'), () => prompt('Copy this link', link)) : Promise.resolve(prompt('Copy this link', link)));
      safe(() => history.replaceState(null, '', link));
    }
    else if (def.click) def.click(b, state, { render, update, flash });
  });
  state = load() || fresh();
  try { render(); } catch (err) { state = fresh(); render(); }
  return { state, render, update, reset: () => safe(() => localStorage.removeItem(SKEY)) };
}
