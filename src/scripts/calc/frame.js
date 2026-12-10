// v62 calculator framework (gearing, highway RPM, speedometer, crawl, camping power).
// The Tire Size Conversion page keeps using core.js and calc.css untouched; this file only imports its pure helpers.
import * as D from '../../lib/calc/drivetrain.js';
import * as M from '../../lib/calc/math.js';
import { esc, toNum, clone, nid, storeOn, setStoreOn, resolveDt, dtFields, tcFields } from './core.js';

export const MAX_SCENARIOS = 5;
export const STATE_VERSION = 62;
const safe = (fn, fb = null) => { try { return fn(); } catch { return fb; } };
export const fixed = (v, d = 2) => { if (!Number.isFinite(v)) return '—'; const s = v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };
export const signed = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '') + fixed(Math.abs(v), d);
const getPath = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const setPath = (o, p, v) => { const ks = p.split('.'); let a = o; for (let i = 0; i < ks.length - 1; i++) a = a[ks[i]] ??= {}; a[ks[ks.length - 1]] = v; };

/* ---------- small controls ---------- */
export const numIn = (id, f, val, o = {}) => `<input id="${id}" data-f="${f}" type="text" inputmode="decimal" autocomplete="off" value="${esc(val ?? '')}"${o.list ? ` list="${o.list}"` : ''}${o.placeholder ? ` placeholder="${esc(o.placeholder)}"` : ''}${o.struct ? ' data-struct="1"' : ''}${o.label ? ` aria-label="${esc(o.label)}"` : ''}>`;
export const selIn = (id, f, val, options, o = {}) => `<select id="${id}" data-f="${f}"${o.struct ? ' data-struct="1"' : ''}${o.label ? ` aria-label="${esc(o.label)}"` : ''}>${options.map(([v, l, dis]) => `<option value="${esc(v)}"${String(v) === String(val) ? ' selected' : ''}${dis ? ' disabled' : ''}>${esc(l)}</option>`).join('')}</select>`;
export const fld = (label, control, id) => `<div class="cy-f"><label for="${id}">${esc(label)}</label>${control}</div>`;

/* ---------- tire: overall diameter in inches by default, optional metric (width / aspect / wheel) ---------- */
export const DIAMETERS = [28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 44];
export const diaList = () => `<datalist id="cy-dia">${DIAMETERS.map(d => `<option value="${d}">`).join('')}</datalist>`;
const TM = { w: [195, 205, 215, 225, 235, 245, 255, 265, 275, 285, 295, 305, 315, 325, 335, 345, 355], a: [25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85], r: [14, 15, 16, 17, 18, 19, 20, 22, 24] };
const opts = (list, v) => { v = Number(v); const l = list.includes(v) || !Number.isFinite(v) ? list : [...list, v].sort((a, b) => a - b); return l.map(x => `<option value="${x}"${x === v ? ' selected' : ''}>${x}</option>`).join(''); };
const r1 = (n) => String(Math.round(n * 10) / 10);
export function tireCell(id, f, val) {
  const p = M.parseTire(val);
  if (p && p.kind === 'metric') {
    return `<div class="cy-tire" data-tire="${f}"><div class="cy-tm">${[['w', 'Width mm', p.widthMm], ['a', 'Aspect %', p.aspect], ['r', 'Wheel in', p.rim]].map(([k, cap, v]) => `<label><span>${cap}</span><select data-tm="${k}" aria-label="Tire ${cap}">${opts(TM[k], v)}</select></label>`).join('')}</div><small class="cy-tout">= ${r1(p.diameterIn)} in tall · <button type="button" class="cy-mini" data-tswitch="in">Use inches</button></small></div>`;
  }
  const shown = p && p.kind !== 'diameter' ? r1(p.diameterIn) : (val ?? '');
  return `<div class="cy-tire" data-tire="${f}"><div class="cy-ti">${numIn(id, f, shown, { list: 'cy-dia' })}<span aria-hidden="true">in</span></div><small class="cy-tout"><button type="button" class="cy-mini" data-tswitch="metric">Metric size</button></small></div>`;
}
export const tireIn = (v) => { const p = M.parseTire(v); return p && M.pos(p.diameterIn) ? p.diameterIn : NaN; };

/* ---------- vehicle and transmission ---------- */
/** Top selectors: make, model, year, transmission, then the gear. Everything else lives in dtAdv. */
export function dtTop(prefix, dt, o = {}) {
  const id = (n) => `${prefix}-${n}`; let h = '';
  const sel = (n, f, v, options, label) => fld(label, selIn(id(n), f, v, options, { struct: true }), id(n));
  if (dt.mode === 'vehicle') {
    const makes = D.makes(dt.cand), make = makes.includes(dt.make) ? dt.make : makes[0];
    const models = D.modelsFor(make, dt.cand), model = models.includes(dt.model) ? dt.model : models[0];
    dt.make = make; dt.model = model;
    const years = D.yearsFor(make, model);
    h += sel('make', 'dt.make', make, makes.map(m => [m, m]), 'Make') + sel('model', 'dt.model', model, models.map(m => [m, m]), 'Model / generation') + sel('year', 'dt.year', dt.year, [['', 'Any year'], ...years.map(y => [y, y])], 'Year');
    const list = D.transmissionsForVehicle(make, model, dt.year ? +dt.year : null, dt.cand), ids = list.map(x => x.tx.id);
    if (list.length === 1) dt.txId = ids[0]; else if (!ids.includes(dt.txId)) dt.txId = '';
    h += list.length
      ? sel('tx', 'dt.txId', dt.txId, [...(dt.txId ? [] : [['', list.length > 1 ? 'Choose one…' : '', false]]), ...list.map(x => [x.tx.id, x.tx.name + (x.status === 'candidate' ? ' (unverified)' : '')])], 'Transmission')
      : `<div class="cy-f"><label>Transmission</label><p class="cy-warn">None verified for this vehicle. Use Advanced settings.</p></div>`;
  } else if (dt.mode === 'list') {
    const all = D.searchTransmissions(dt.q); if (all.length && !all.some(t => t.id === dt.txId)) dt.txId = all[0].id;
    h += `<div class="cy-f cy-wide"><label for="${id('tx')}">Transmission</label>${selIn(id('tx'), 'dt.txId', dt.txId, all.map(t => [t.id, `${t.name} (${t.type})`]), { struct: true })}</div>`;
  } else {
    h += `<div class="cy-f cy-wide"><label>Transmission</label><p class="cy-warn" style="color:var(--muted)">Custom ratios: ${esc(dt.custom)} (change in Advanced settings)</p></div>`;
  }
  return h;
}
export function gearSelect(prefix, dt, label = 'Transmission gear') {
  const r = resolveDt(dt); if (!r.opts) return `<div class="cy-f"><label>${label}</label><p class="cy-warn">${esc(r.error || '')}</p></div>`;
  const top = r.opts.filter(o => !o.alt && !o.reverse).pop();
  const options = [['top', `Highest forward gear (${top.label.split(':')[0]})`], ...r.opts.map(x => [x.id, x.label])];
  const cur = ['top', 'first'].includes(dt.gear) || r.opts.some(x => x.id === dt.gear) ? dt.gear : 'top';
  return fld(label, selIn(`${prefix}-gear`, 'dt.gear', cur === 'first' ? r.opts[0].id : cur, options), `${prefix}-gear`);
}
/** Alternate lookup modes, unverified candidates, custom ratios and source notes (advanced). */
export function dtAdv(prefix, dt) {
  const id = (n) => `${prefix}-${n}`; let h = `<div class="cy-g">${fld('Find transmission by', selIn(id('mode'), 'dt.mode', dt.mode, [['vehicle', 'Vehicle'], ['list', 'Searchable list'], ['custom', 'Custom gear ratios']], { struct: true }), id('mode'))}`;
  if (dt.mode === 'vehicle') h += `<div class="cy-f cy-chk"><label><input type="checkbox" data-f="dt.cand" data-struct="1"${dt.cand ? ' checked' : ''}> Include unverified candidate matches</label></div>`;
  if (dt.mode === 'list') h += fld('Filter the list', numIn(id('q'), 'dt.q', dt.q, { placeholder: 'for example 545 or NV3500' }), id('q'));
  if (dt.mode === 'custom') h += `<div class="cy-f cy-wide"><label for="${id('custom')}">Forward gear ratios, 1st to top, separated by spaces</label>${numIn(id('custom'), 'dt.custom', dt.custom, { struct: true })}</div>`;
  h += '</div>';
  const r = resolveDt(dt);
  if (r.tx && r.tx.id !== 'custom') h += `<p class="cy-src">${esc(r.tx.name)} · ${esc(r.tx.type)} · ratio sources: ${(r.tx.ratioSources || []).map((u, i) => /^https?:/.test(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener nofollow">source ${i + 1}</a>` : esc(u)).join(', ')}${r.tx.ratioNotes ? `<br>${esc(r.tx.ratioNotes)}` : ''}</p>`;
  return h;
}
/** Transmission for a scenario: its own if the override is on, otherwise the shared one; a scenario gear choice applies if that gear exists. */
export function effDt(sc, sh) {
  const base = sc.dtOv === '1' && sc.dt ? sc.dt : sh.dt;
  if (!sc.gear) return base;
  const ok = sc.gear === 'top' || sc.gear === 'first' || ((resolveDt(base).opts) || []).some(o => o.id === sc.gear);
  return ok ? { ...base, gear: sc.gear } : base;
}
export const ovSelect = (id, f, val, diff = 'Different…') => selIn(id, f, val || '', [['', 'Same as above'], ['1', diff]], { struct: true });
export const dtOverrideCell = (sc, p) => ovSelect(`${p}-dtov`, 'dtOv', sc.dtOv, 'Different transmission…') + (sc.dtOv === '1' && sc.dt ? dtFields(p, sc.dt, { noGear: true, src: false }) : '');
export function gearOverrideCell(sc, p, sh) {
  const r = resolveDt(effDt({ ...sc, gear: '' }, sh));
  return selIn(`${p}-gear`, 'gear', sc.gear || '', [['', 'Same as above'], ['top', 'Highest forward gear'], ['first', 'First gear'], ...((r.opts) || []).map(o => [o.id, o.label])]);
}
export const effTc = (sc, sh) => (sc.tcOv === '1' && sc.tc ? sc.tc : sh.tc);
export const tcOverrideCell = (sc, p) => ovSelect(`${p}-tcov`, 'tcOv', sc.tcOv, 'Different transfer case…') + (sc.tcOv === '1' && sc.tc ? tcFields(p, sc.tc, { allowNone: true, src: false }) : '');
export const R = (label, html, o = {}) => ({ label, html, ...o });
export const row = (key, label, value, o = {}) => ({ key, label, value, digits: 2, ...o });
export const BAD = 'Enter a number above zero in every field.';

/* ---------- the calculator ---------- */
export function createCalculator(def, mount) {
  const SKEY = 'gwj-calc3-' + def.id;
  const NAMES = def.names, KEEP = def.keep || 3, DEFAULT = def.defaultCount || 3;
  let state, pend = 0;
  const name = (i) => NAMES[i] || NAMES[NAMES.length - 1];
  function fresh() { return { v: STATE_VERSION, shared: def.shared(), scenarios: def.scenarios().slice(0, DEFAULT).map(s => ({ ...s, _id: nid('s') })), open: {} }; }
  function normalize(s) {
    if (!s || s.v !== STATE_VERSION || !Array.isArray(s.scenarios) || s.scenarios.length < KEEP) return null;
    s.scenarios = s.scenarios.slice(0, MAX_SCENARIOS).map(x => ({ ...x, _id: nid('s') })); s.shared = s.shared || {}; s.open = {}; return s;
  }
  function load() {
    const u = safe(() => { const v = new URLSearchParams(location.search).get('c'); return v ? JSON.parse(decodeURIComponent(escape(atob(v.replace(/-/g, '+').replace(/_/g, '/'))))) : null; });
    if (u) { const n = normalize(u); if (n) return n; }
    if (storeOn()) { const n = normalize(safe(() => JSON.parse(localStorage.getItem(SKEY)))); if (n) return n; }
    return null;
  }
  const save = () => { if (storeOn()) safe(() => localStorage.setItem(SKEY, JSON.stringify(state))); };
  const N = () => state.scenarios.length;
  const eff = (sc) => (def.effective ? def.effective(sc, state.shared) : sc);
  function results() {
    const all = state.scenarios.map(eff);
    return all.map((e, i) => { try { return def.compute(e, state.shared, state.scenarios[i], { i, all }); } catch (err) { return { error: 'This combination could not be calculated. Check the inputs.' }; } });
  }
  const rowsFor = () => state.scenarios.map((sc, i) => def.inputRows(sc, `${def.id}-${sc._id}`, state.shared, i, state));
  const cols = (rowsBy, k) => state.scenarios.map((sc, i) => `<td data-i="${i}">${rowsBy[i][k].html}</td>`).join('');
  const colgroup = () => `<colgroup><col class="cy-c0">${state.scenarios.map(() => '<col>').join('')}</colgroup>`;
  const thead = () => `<thead><tr><th scope="col" class="cy-corner"><span class="cy-sr">Setting</span></th>${state.scenarios.map((s, i) => `<th scope="col" data-i="${i}"><span class="cy-nm">${esc(name(i))}</span>${i >= KEEP ? `<button type="button" class="cy-x" data-act="del" aria-label="Remove ${esc(name(i))}" title="Remove ${esc(name(i))}">&times;</button>` : ''}</th>`).join('')}</tr></thead>`;
  const openAttr = (k) => (state.open[k] ? ' open' : '');

  function render() {
    const active = document.activeElement; const key = active && active.id && mount.contains(active) ? active.id : null;
    const rowsBy = rowsFor(); const main = [], adv = [];
    rowsBy[0].forEach((r, k) => (r.adv ? adv : main).push(`<tr class="cy-in"><th scope="row">${r.label}${r.hint ? `<small>${r.hint}</small>` : ''}</th>${cols(rowsBy, k)}</tr>`));
    const n = N(), full = n >= MAX_SCENARIOS;
    mount.innerHTML = `<div class="cy" style="--n:${n}">${diaList()}
      <div class="cy-top"><span class="cy-msg" role="status" data-msg></span><button type="button" class="cy-link" data-top="share">Copy link</button><button type="button" class="cy-link" data-top="reset">Reset</button></div>
      ${def.sharedHtml ? `<section class="cy-sh" aria-label="Shared settings">${def.sharedHtml(state.shared, state)}</section>` : ''}
      <div class="cy-tw cy-main" tabindex="0" role="region" aria-label="${esc(def.title)} comparison. Scrolls sideways on narrow screens."><table class="cy-t" id="${def.id}-tbl">${colgroup()}${thead()}<tbody>${main.join('')}</tbody><tbody data-res></tbody></table></div>
      <div class="cy-addrow"><button type="button" class="cy-add" data-top="add"${full ? ' disabled' : ''}>+ ${esc(def.addLabel)}</button>${full ? '<span class="cy-meta">Five is the maximum.</span>' : ''}</div>
      ${def.note ? `<p class="cy-note" data-note></p>` : ''}
      <div data-det></div>
      <details class="cy-adv" data-k="adv"${openAttr('adv')}><summary>Advanced settings</summary><div class="cy-advin">
        ${def.advancedHtml ? `<div data-advsh>${def.advancedHtml(state.shared, state)}</div>` : ''}
        ${adv.length ? `<h3>Per-column settings</h3><div class="cy-tw" tabindex="0" role="region" aria-label="Advanced settings for each column"><table class="cy-t cy-t2">${colgroup()}${thead()}<tbody>${adv.join('')}</tbody></table></div>` : ''}
        <div data-advres></div>
        ${def.examples ? `<div class="cy-g"><div class="cy-f"><label for="${def.id}-ex">Examples</label><select id="${def.id}-ex" data-top="example"><option value="">Load an example…</option>${def.examples.map((e, i) => `<option value="${i}">${esc(e.name)}</option>`).join('')}</select></div></div>` : ''}
        <h3>How it is calculated</h3><div class="cy-m" data-meth></div>
        <label class="cy-rem"><input type="checkbox" data-top="remember"${storeOn() ? ' checked' : ''}> <span>Remember my inputs on this device</span></label>
      </div></details></div>`;
    labelize(); update();
    if (key) { const el = document.getElementById(key); if (el) { el.focus({ preventScroll: true }); if (el.setSelectionRange && el.type === 'text') safe(() => el.setSelectionRange(el.value.length, el.value.length)); } }
  }
  function labelize() {
    mount.querySelectorAll('tr.cy-in').forEach(tr => {
      const rl = tr.querySelector('th').firstChild.textContent.trim();
      tr.querySelectorAll('td').forEach(td => td.querySelectorAll('input,select').forEach(el => {
        if (el.getAttribute('aria-label') || (el.id && td.querySelector(`label[for="${el.id}"]`)) || el.closest('label')) return;
        el.setAttribute('aria-label', `${rl}, ${name(+td.dataset.i)}`);
      }));
    });
  }
  function cell(x, i) {
    let body;
    if (x.str != null) body = `<span class="v${x.muted ? ' mu' : ''}${x.small ? ' sm' : ''}">${x.str}</span>${x.unit ? `<span class="u">${esc(x.unit)}</span>` : ''}${x.sub ? `<span class="d">${x.sub}</span>` : ''}`;
    else body = `<span class="v">${fixed(x.value, x.digits)}</span>${x.unit ? `<span class="u">${esc(x.unit)}</span>` : ''}${x.sub ? `<span class="d">${x.sub}</span>` : ''}`;
    return `<td data-i="${i}">${body}</td>`;
  }
  function resultRows(rs) {
    const list = []; rs.forEach(r => (r.rows || []).forEach(x => { if (!list.find(l => l.key === x.key)) list.push(x); }));
    const body = list.map((l, ri) => `<tr class="cy-res${l.big ? ' big' : ''}"><th scope="row">${l.label}</th>${rs.map((r, i) => {
      if (r.error) return `<td data-i="${i}" class="cy-err">${ri === 0 ? esc(r.error) : '—'}</td>`;
      const x = (r.rows || []).find(y => y.key === l.key); return x ? cell(x, i) : `<td data-i="${i}">—</td>`;
    }).join('')}</tr>`).join('');
    const none = !list.length && rs.some(r => r.error) ? `<tr class="cy-res"><th scope="row">Result</th>${rs.map((r, i) => `<td data-i="${i}" class="cy-err">${esc(r.error || '')}</td>`).join('')}</tr>` : '';
    return `<tr class="cy-sec"><th colspan="${rs.length + 1}" scope="colgroup">Results</th></tr>${body}${none}`;
  }
  function update() {
    const rs = results();
    mount.querySelector('[data-res]').innerHTML = resultRows(rs);
    const nt = mount.querySelector('[data-note]'); if (nt) nt.innerHTML = def.note(state, rs);
    mount.querySelector('[data-det]').innerHTML = def.details ? def.details(state, rs, openAttr) : '';
    const ar = mount.querySelector('[data-advres]'); if (ar) ar.innerHTML = def.advResults ? def.advResults(state, rs) : '';
    const notes = []; rs.forEach(r => (r.notes || []).forEach(t => { if (!notes.includes(t)) notes.push(t); }));
    mount.querySelector('[data-meth]').innerHTML = (def.method || '') + (notes.length ? `<ul>${notes.map(t => `<li>${t}</li>`).join('')}</ul>` : '');
    if (def.live) def.live(mount, state);
    save();
  }
  function flash(t) { const m = mount.querySelector('[data-msg]'); if (m) { m.textContent = t; setTimeout(() => { if (m.textContent === t) m.textContent = ''; }, 4000); } }
  const targetOf = (t) => { const c = t.closest('td[data-i]'); return c ? state.scenarios[+c.dataset.i] : state.shared; };
  function setFrom(t) {
    const v = t.type === 'checkbox' ? t.checked : t.value; const f = t.dataset.f; const target = targetOf(t);
    setPath(target, f, v);
    if (['dt.txId', 'dt.mode', 'dt.model', 'dt.make', 'dt.year', 'dt.custom'].includes(f) && target.dt) target.dt.gear = target.dt.defGear || 'first';
    if (f === 'dtOv' && v === '1' && !target.dt) target.dt = clone(state.shared.dt);
    if (f === 'tcOv' && v === '1' && !target.tc) target.tc = clone(state.shared.tc);
    if (def.afterSet) def.afterSet(target, f, v, state);
  }
  mount.addEventListener('input', (e) => {
    const t = e.target; if (!t.matches('[data-f]') || t.tagName === 'SELECT' || t.type === 'checkbox') return;
    setFrom(t);
    if (t.dataset.f === 'dt.q') render(); else if (t.dataset.struct) { update(); clearTimeout(pend); pend = setTimeout(render, 450); } else update();
  });
  mount.addEventListener('change', (e) => {
    const t = e.target;
    if (t.matches('[data-tm]')) { const box = t.closest('[data-tire]'); const q = (k) => box.querySelector(`[data-tm="${k}"]`).value; const txt = `${q('w')}/${q('a')}R${q('r')}`; setPath(targetOf(t), box.dataset.tire, txt); const p = M.parseTire(txt); const o = box.querySelector('.cy-tout'); if (o && p) o.firstChild.textContent = `= ${r1(p.diameterIn)} in tall · `; update(); return; }
    if (t.matches('[data-top="remember"]')) { setStoreOn(t.checked); if (t.checked) save(); else safe(() => localStorage.removeItem(SKEY)); flash(t.checked ? 'Saved on this device only.' : 'Cleared.'); return; }
    if (t.matches('[data-top="example"]')) { const ex = def.examples[+t.value]; if (ex) { if (ex.shared) state.shared = ex.shared(); state.scenarios = ex.scenarios().slice(0, MAX_SCENARIOS).map(s => ({ ...s, _id: nid('s') })); render(); flash('Example loaded. Change anything.'); } return; }
    if (t.matches('[data-f]')) { if (t.tagName === 'INPUT' && t.type !== 'checkbox') return; setFrom(t); if (t.dataset.struct) render(); else update(); }
  });
  mount.addEventListener('toggle', (e) => { const d = e.target; if (d.dataset && d.dataset.k) state.open[d.dataset.k] = d.open; }, true);
  function reveal(i, msg) {
    flash(msg);
    const th = mount.querySelector(`.cy-tw thead th[data-i="${i}"]`); const tw = mount.querySelector('.cy-tw'); const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (th && tw) { th.classList.add('cy-new'); setTimeout(() => th.classList.remove('cy-new'), 1600); const lab = mount.querySelector('.cy-corner').offsetWidth; safe(() => tw.scrollTo({ left: Math.max(0, th.offsetLeft - lab), behavior: reduce ? 'auto' : 'smooth' })); }
    const c = mount.querySelector(`.cy-tw tbody tr.cy-in td[data-i="${i}"] select, .cy-tw tbody tr.cy-in td[data-i="${i}"] input`); if (c) c.focus({ preventScroll: true });
  }
  mount.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.tswitch) { const box = b.closest('[data-tire]'); const t = targetOf(b); const f = box.dataset.tire; const cur = tireIn(getPath(t, f)); setPath(t, f, b.dataset.tswitch === 'metric' ? '285/70R17' : r1(Number.isFinite(cur) ? cur : 33)); render(); const nf = mount.querySelector(`[data-tire="${f}"] [data-tm], [data-tire="${f}"] input`); return; }
    if (b.dataset.act === 'del') { const i = +b.closest('th').dataset.i; if (i >= KEEP) { const nm = name(i); state.scenarios.splice(i, 1); render(); flash(nm + ' removed.'); const a = mount.querySelector('[data-top="add"]'); if (a && !a.disabled) a.focus({ preventScroll: true }); } }
    else if (b.dataset.top === 'add' && N() < MAX_SCENARIOS) { const c = clone(state.scenarios[N() - 1]); state.scenarios.push({ ...c, _id: nid('s') }); render(); reveal(N() - 1, `${name(N() - 1)} added, copied from ${name(N() - 2)}. Change what differs.`); }
    else if (b.dataset.top === 'reset') { const f = fresh(); state.shared = f.shared; state.scenarios = f.scenarios; state.open = {}; safe(() => localStorage.removeItem(SKEY)); render(); flash('Reset to the defaults.'); }
    else if (b.dataset.top === 'share') {
      const data = btoa(unescape(encodeURIComponent(JSON.stringify({ v: STATE_VERSION, shared: state.shared, scenarios: state.scenarios.map(({ _id, ...r }) => r) })))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const u = new URL(location.href); u.search = ''; u.hash = ''; u.searchParams.set('c', data); const link = u.toString();
      (navigator.clipboard ? navigator.clipboard.writeText(link).then(() => flash('Link copied.'), () => prompt('Copy this link', link)) : Promise.resolve(prompt('Copy this link', link)));
      safe(() => history.replaceState(null, '', link));
    }
    else if (def.click) def.click(b, state, { render, update, flash });
  });
  state = load() || fresh();
  try { render(); } catch (err) { state = fresh(); render(); }
  return { state, render, update };
}
