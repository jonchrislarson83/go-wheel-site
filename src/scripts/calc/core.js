// Shared calculator framework: scenario cards, baseline, add/duplicate/remove, results table with differences,
// optional local storage with reset, share links, and the transmission / transfer case pickers.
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
const MAX_SCENARIOS = 8;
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
export const defaultDt = (txId, gear) => ({ mode: 'list', make: 'Jeep', model: 'Wrangler JL', year: '', cand: false, txId, q: '', gear, defGear: gear, custom: '4.71 3.13 2.10 1.67 1.28 1.00 0.84 0.67' });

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
  let h = `<div class="dt"><div class="cf"><label for="${id('mode')}">Transmission selection</label>${sel(id('mode'), 'dt.mode', dt.mode, [['list', 'Search the transmission list'], ['vehicle', 'Choose by vehicle'], ['custom', 'Custom gear ratios']], { struct: true })}</div>`;
  let list = [];
  if (dt.mode === 'vehicle') {
    const makes = D.makes(dt.cand), make = makes.includes(dt.make) ? dt.make : makes[0];
    const models = D.modelsFor(make, dt.cand), model = models.includes(dt.model) ? dt.model : models[0];
    const years = D.yearsFor(make, model);
    h += `<div class="cf"><label for="${id('make')}">Make</label>${sel(id('make'), 'dt.make', make, makes.map(m => [m, m]), { struct: true })}</div>`;
    h += `<div class="cf"><label for="${id('model')}">Model / generation</label>${sel(id('model'), 'dt.model', model, models.map(m => [m, m]), { struct: true })}</div>`;
    h += `<div class="cf"><label for="${id('year')}">Year (optional, verified years only)</label>${sel(id('year'), 'dt.year', dt.year, [['', 'Any year'], ...years.map(y => [y, y])], { struct: true })}</div>`;
    h += `<div class="cf chk"><label><input type="checkbox" data-f="dt.cand" data-struct="1"${dt.cand ? ' checked' : ''}> Also show unverified candidate matches</label><small>Candidate matches come from the first draft of the database and are not confirmed for that vehicle.</small></div>`;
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
  if (r.tx && r.tx.id !== 'custom') {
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
    h += `<div class="cf"><label for="${id('rng')}">Range used for single-number results</label>${sel(id('rng'), 'tc.range', tc.range, rs)}</div>`;
  }
  if (res.tc && res.tc.id !== 'custom' && res.tc.id !== 'none') h += `<p class="src">Ranges: ${res.ranges.map(r => `${esc(r.label)} ${fmt(r.ratio, 4)}`).join(' · ')}<br>Sources: ${(res.tc.ratioSources || []).map((u, i) => /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener nofollow">source ${i + 1}</a>` : esc(u)).join(', ')}${res.tc.ratioNotes ? `<br>${esc(res.tc.ratioNotes)}` : ''}</p>`;
  return h;
}

/* ---------- calculator framework ---------- */
export function createCalculator(def, mount) {
  const state = load() || fresh();
  function fresh() { return { shared: def.shared ? def.shared() : {}, scenarios: def.scenarios().map(s => ({ ...s, _id: nid('s') })), baseline: 0 }; }
  function load() {
    const fromUrl = safe(() => { const v = new URLSearchParams(location.search).get(def.id); return v ? JSON.parse(decodeURIComponent(escape(atob(v.replace(/-/g, '+').replace(/_/g, '/'))))) : null; });
    if (fromUrl && Array.isArray(fromUrl.scenarios)) return normalize(fromUrl);
    if (storeOn()) { const s = safe(() => JSON.parse(localStorage.getItem('gwj-calc-' + def.id))); if (s && Array.isArray(s.scenarios)) return normalize(s); }
    return null;
  }
  function normalize(s) { s.scenarios = s.scenarios.slice(0, MAX_SCENARIOS).map(x => ({ ...x, _id: nid('s') })); if (!s.scenarios.length) return null; s.baseline = Math.min(s.baseline || 0, s.scenarios.length - 1); s.shared = s.shared || {}; return s; }
  const save = () => { if (storeOn()) safe(() => localStorage.setItem('gwj-calc-' + def.id, JSON.stringify(state))); };
  const results = () => state.scenarios.map(sc => def.compute(sc, state.shared));

  function cardHtml(sc, i) {
    const p = `${def.id}-${sc._id}`;
    return `<fieldset class="sc" data-i="${i}"><legend><span class="sn">${esc(sc.name || 'Scenario ' + (i + 1))}</span></legend>
      <div class="cf"><label for="${p}-name">Scenario name</label><input id="${p}-name" data-f="name" type="text" value="${esc(sc.name)}"></div>
      ${def.card(sc, p, state.shared)}
      <div class="sc-act"><label class="bl"><input type="radio" name="${def.id}-bl" data-act="baseline"${state.baseline === i ? ' checked' : ''}> Baseline</label>
        <button type="button" class="b2" data-act="dup"${state.scenarios.length >= MAX_SCENARIOS ? ' disabled' : ''}>Duplicate</button>
        <button type="button" class="b2" data-act="del"${state.scenarios.length <= 1 ? ' disabled' : ''} aria-label="Remove scenario ${esc(sc.name)}">Remove</button></div>
      <div class="res" data-res aria-live="polite"></div></fieldset>`;
  }
  function sharedHtml() { return def.sharedFields ? `<fieldset class="shared"><legend>${esc(def.sharedTitle || 'Shared inputs')}</legend>${def.sharedFields(state.shared, def.id)}</fieldset>` : ''; }
  function render() {
    const active = document.activeElement; const key = active && active.id;
    mount.innerHTML = `<div class="cbar"><button type="button" class="b2" data-top="add"${state.scenarios.length >= MAX_SCENARIOS ? ' disabled' : ''}>Add scenario</button><button type="button" class="b2" data-top="share">Copy share link</button><button type="button" class="b2" data-top="reset">Reset to defaults</button>${def.examples ? `<label class="ex">Examples <select data-top="example"><option value="">Load an example…</option>${def.examples.map((e, i) => `<option value="${i}">${esc(e.name)}</option>`).join('')}</select></label>` : ''}<span class="msg" role="status" data-msg></span></div>
      ${sharedHtml()}<div class="scs">${state.scenarios.map(cardHtml).join('')}</div><div class="cmp" data-cmp></div>${def.after ? '<div data-after></div>' : ''}`;
    update();
    if (key) { const el = document.getElementById(key); if (el) { el.focus(); if (el.setSelectionRange && el.type === 'text') { try { el.setSelectionRange(el.value.length, el.value.length); } catch {} } } }
  }
  function update() {
    const rs = results();
    mount.querySelectorAll('.sc').forEach((card, i) => { const r = rs[i]; card.querySelector('[data-res]').innerHTML = r.error ? `<p class="err">${esc(r.error)}</p>` : resultHtml(r); card.querySelector('.sn').textContent = state.scenarios[i].name || 'Scenario ' + (i + 1); });
    mount.querySelector('[data-cmp]').innerHTML = compareHtml(rs);
    const af = mount.querySelector('[data-after]'); if (af) af.innerHTML = def.after(state, rs);
    save();
  }
  function resultHtml(r) {
    const main = r.rows.filter(x => !x.table).map(x => `<div class="rw"><span>${esc(x.label)}</span><b>${x.text ?? `${fmt(x.value, x.digits)}${x.unit ? ' ' + x.unit : ''}`}</b></div>`).join('');
    const tables = r.rows.filter(x => x.table).map(x => x.table).join('');
    return `<div class="rows">${main}</div>${tables}${(r.notes || []).map(n => `<p class="note">${n}</p>`).join('')}`;
  }
  function compareHtml(rs) {
    const ok = rs.filter(r => !r.error); if (!ok.length) return '';
    const base = rs[state.baseline]; const labels = []; rs.forEach(r => (r.rows || []).forEach(x => { if (x.cmp && !labels.find(l => l.key === x.key)) labels.push(x); }));
    if (!labels.length) return '';
    const head = `<tr><th scope="col">Compare</th>${state.scenarios.map((s, i) => `<th scope="col"${i === state.baseline ? ' class="base"' : ''}>${esc(s.name)}${i === state.baseline ? ' <em>(baseline)</em>' : ''}</th>`).join('')}</tr>`;
    const body = labels.map(l => `<tr><th scope="row">${esc(l.label)}${l.unit ? ` <small>(${esc(l.unit)})</small>` : ''}</th>${rs.map((r, i) => {
      const x = (r.rows || []).find(y => y.key === l.key); if (!x) return '<td>—</td>';
      const b = (base.rows || []).find(y => y.key === l.key);
      let d = ''; if (i !== state.baseline && b && Number.isFinite(x.value) && Number.isFinite(b.value) && x.diff !== false) { const abs = x.value - b.value; d = `<span class="df">${sign(abs, x.digits ?? 2)}${b.value !== 0 ? ` (${sign((x.value / b.value - 1) * 100, 1)}%)` : ''}</span>`; }
      return `<td${i === state.baseline ? ' class="base"' : ''}>${x.text ?? fmt(x.value, x.digits)}${d}</td>`;
    }).join('')}</tr>`).join('');
    return `<h4 class="cmp-h">Side-by-side comparison</h4><p class="meta">Differences are shown against the baseline scenario: absolute change, then percent change. Values are calculated from unrounded numbers and rounded only for display.</p><div class="tw" tabindex="0" role="region" aria-label="Scenario comparison table, scrolls sideways on small screens"><table class="ct"><thead>${head}</thead><tbody>${body}</tbody></table></div>`;
  }
  function flash(t) { const m = mount.querySelector('[data-msg]'); if (m) { m.textContent = t; setTimeout(() => { if (m.textContent === t) m.textContent = ''; }, 4000); } }

  const setFrom = (t) => {
    const card = t.closest('.sc'); const v = t.type === 'checkbox' ? t.checked : t.value; const f = t.dataset.f;
    const target = card ? state.scenarios[+card.dataset.i] : state.shared;
    setPath(target, f, v);
    // picking a different transmission goes back to that scenario's default gear (top or first)
    if (card && ['dt.txId', 'dt.mode', 'dt.model', 'dt.make', 'dt.year', 'dt.custom'].includes(f) && target.dt) target.dt.gear = target.dt.defGear || 'first';
    // a capacity preset fills the capacity box
    const m = f.match(/^stations\.(\d+)\.preset$/); if (card && m && v !== 'custom') { target.stations[+m[1]].cap = v; if (/ Wh station$/.test(target.stations[+m[1]].name)) target.stations[+m[1]].name = v + ' Wh station'; }
  };
  function tpChange(t) {
    const box = t.closest('[data-tp]'); const card = t.closest('.sc'); const target = card ? state.scenarios[+card.dataset.i] : state.shared; const f = box.dataset.tp;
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
    if (t.dataset.f === 'dt.q') render(); else if (!t.dataset.struct) update();
  });
  mount.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-tp-part]')) { if (t.tagName === 'SELECT') tpChange(t); return; }
    if (t.matches('[data-top="example"]')) { const ex = def.examples[+t.value]; if (ex) { state.scenarios = ex.scenarios().map(s => ({ ...s, _id: nid('s') })); state.baseline = 0; render(); flash('Example loaded. Edit anything.'); } return; }
    if (t.matches('[data-f]')) { setFrom(t); if (t.dataset.struct) render(); else update(); return; }
    if (t.matches('[data-act="baseline"]')) { state.baseline = +t.closest('.sc').dataset.i; update(); }
  });
  function reveal(i, msg) {
    flash(msg);
    const c = mount.querySelectorAll('.sc')[i]; if (!c) return;
    c.classList.add('sc-new'); setTimeout(() => c.classList.remove('sc-new'), 1800);
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    try { c.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); } catch (_) { c.scrollIntoView(); }
    const n = c.querySelector('[data-f="name"]'); if (n) n.focus({ preventScroll: true });
  }
  mount.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const card = b.closest('.sc');
    if (b.dataset.act === 'dup' && card) { const i = +card.dataset.i; const c = clone(state.scenarios[i]); c.name = (c.name || 'Scenario') + ' copy'; state.scenarios.splice(i + 1, 0, { ...c, _id: nid('s') }); render(); reveal(i + 1, 'Duplicated. Scenario ' + (i + 2) + ' added.'); }
    else if (b.dataset.act === 'del' && card && state.scenarios.length > 1) { const i = +card.dataset.i; state.scenarios.splice(i, 1); state.baseline = Math.min(state.baseline > i ? state.baseline - 1 : state.baseline, state.scenarios.length - 1); render(); }
    else if (b.dataset.top === 'add' && state.scenarios.length < MAX_SCENARIOS) { const c = clone(state.scenarios[state.scenarios.length - 1]); c.name = `Scenario ${state.scenarios.length + 1}`; state.scenarios.push({ ...c, _id: nid('s') }); render(); reveal(state.scenarios.length - 1, 'Added scenario ' + state.scenarios.length + ' (a copy of the last one) at the end.'); }
    else if (b.dataset.top === 'reset') { const f = fresh(); state.shared = f.shared; state.scenarios = f.scenarios; state.baseline = 0; safe(() => localStorage.removeItem('gwj-calc-' + def.id)); render(); flash('Reset to the defaults.'); }
    else if (b.dataset.top === 'share') {
      const data = btoa(unescape(encodeURIComponent(JSON.stringify({ shared: state.shared, baseline: state.baseline, scenarios: state.scenarios.map(({ _id, ...r }) => r) })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const u = new URL(location.href); u.search = ''; u.hash = def.id; u.searchParams.set(def.id, data);
      const link = u.toString();
      (navigator.clipboard ? navigator.clipboard.writeText(link).then(() => flash('Link copied.'), () => prompt('Copy this link', link)) : Promise.resolve(prompt('Copy this link', link)));
      safe(() => history.replaceState(null, '', link));
    }
    else if (def.click) def.click(b, state, { render, update });
  });
  render();
  return { state, render, update, reset: () => { safe(() => localStorage.removeItem('gwj-calc-' + def.id)); } };
}
