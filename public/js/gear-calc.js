/* Go Wheel with Jon: axle gear calculators. Plain JavaScript, no libraries, runs in the browser only.
   Every number here is calculated from the formulas below. Nothing is measured and nothing is sent anywhere.
   Use: <div data-gear-calc="rpm|equiv|crawl|compare" data-vehicle="jl|xj"></div> */
(function (root) {
  'use strict';

  // ---- The formulas (the article tables and charts use these same functions) ----
  var M = {
    rpm: function (mph, axle, trans, tc, tire) { return mph * axle * trans * tc * 336 / tire; },
    rpmRev: function (mph, rev, axle, trans, tc) { return mph * rev * axle * trans * tc / 60; },
    crawl: function (first, tcLow, axle) { return first * tcLow * axle; },
    effective: function (axle, origTire, newTire) { return axle * origTire / newTire; },
    required: function (axle, origTire, newTire) { return axle * newTire / origTire; },
    rollDiaFromRev: function (rev) { return 63360 / (Math.PI * rev); },
    rollDiaFromCirc: function (c) { return c / Math.PI; }
  };

  var TRANS = {
    jl8: { name: 'JL eight-speed automatic', gears: [4.71, 3.14, 2.11, 1.67, 1.28, 1.00, 0.84, 0.67] },
    jl6: { name: 'JL six-speed manual', gears: [5.13, 2.63, 1.53, 1.00, 0.81, 0.72] },
    aw4: { name: 'XJ AW4 automatic', gears: [2.80, 1.53, 1.00, 0.75] },
    aw4e: { name: 'XJ early AW4, 0.705 overdrive', gears: [2.80, 1.53, 1.00, 0.705] },
    ax15: { name: 'XJ AX15 manual', gears: [3.83, 2.33, 1.44, 1.00, 0.79] },
    custom: { name: 'Custom transmission ratio', gears: [] }
  };
  var TCASES = [
    ['NP231, 2.72:1', 2.72], ['NP242, 2.72:1', 2.72], ['JL Rock-Trac, 4.00:1', 4.00],
    ['JL Rubicon 392 Selec-Trac, 2.72:1', 2.72], ['Atlas example, 3.80:1', 3.80], ['Atlas example, 4.30:1', 4.30], ['Custom ratio', null]
  ];
  var SPEEDS = [55, 60, 65, 70, 75, 80];
  var RANGE = { tire: [20, 60], axle: [2, 8], trans: [0.3, 8], tc: [0.5, 5], mph: [1, 150], rev: [200, 1500] };
  var ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth'];

  // Reads a number and checks it is in range. Returns {v} or {err}.
  function check(raw, label, rng) {
    var s = String(raw).trim().replace(/,/g, '');
    if (s === '') return { err: label + ' is empty.' };
    var v = Number(s);
    if (!isFinite(v)) return { err: label + ' must be a number.' };
    if (v <= 0) return { err: label + ' must be greater than zero.' };
    if (v < rng[0] || v > rng[1]) return { err: label + ' should be between ' + rng[0] + ' and ' + rng[1] + '.' };
    return { v: v };
  }
  M.check = check; M.RANGE = RANGE; M.TRANS = TRANS;

  var fmt0 = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var fmt1 = function (n) { return (Math.round(n * 10) / 10).toFixed(1); };
  var fmt2 = function (n) { return (Math.round(n * 100) / 100).toFixed(2); };
  M.fmt0 = fmt0; M.fmt1 = fmt1; M.fmt2 = fmt2;

  if (typeof module !== 'undefined' && module.exports) module.exports = M;
  if (typeof document === 'undefined') return;

  // ---- Small DOM helpers ----
  var uid = 0;
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function field(box, label, input, hint) {
    var id = 'gc' + (++uid);
    input.id = id;
    var w = el('div', { 'class': 'gc-f' });
    var l = el('label', { 'for': id }, label);
    w.appendChild(l); w.appendChild(input);
    if (hint) w.appendChild(el('small', null, hint));
    box.appendChild(w);
    return input;
  }
  function num(val, rng, step) {
    return el('input', { type: 'number', inputmode: 'decimal', step: step || 'any', min: rng ? rng[0] : '', max: rng ? rng[1] : '', value: val });
  }
  function select(opts, sel) {
    var s = el('select');
    opts.forEach(function (o, i) { var op = el('option', { value: o[0] }, o[1]); if (String(o[0]) === String(sel)) op.selected = true; s.appendChild(op); });
    return s;
  }
  function shell(host, title, intro) {
    host.innerHTML = '';
    host.classList.add('gc');
    host.appendChild(el('h3', null, title));
    if (intro) host.appendChild(el('p', { 'class': 'gc-intro' }, intro));
    var form = el('form', { 'class': 'gc-form', novalidate: 'novalidate' });
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    var grid = el('div', { 'class': 'gc-grid' });
    form.appendChild(grid);
    var err = el('p', { 'class': 'gc-err', role: 'alert' });
    var out = el('div', { 'class': 'gc-out', 'aria-live': 'polite' });
    var reset = el('button', { type: 'button', 'class': 'gc-reset' }, 'Reset');
    var bar = el('div', { 'class': 'gc-bar' }); bar.appendChild(reset);
    form.appendChild(bar);
    host.appendChild(form); host.appendChild(err); host.appendChild(out);
    host.appendChild(el('p', { 'class': 'gc-note' }, 'Calculated, not measured. Real results depend on actual tire size, tire pressure, load, converter slip, and shifting.'));
    return { grid: grid, err: err, out: out, reset: reset, form: form };
  }
  function showErrors(ui, errs) {
    if (errs.length) { ui.err.textContent = errs.join(' '); ui.out.innerHTML = ''; return true; }
    ui.err.textContent = ''; return false;
  }
  function tableHtml(head, rows, hiRow) {
    var h = '<div class="gc-scroll"><table><thead><tr>' + head.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (r, i) { h += '<tr' + (i === hiRow ? ' class="hi"' : '') + '>' + r.map(function (x, j) { return j === 0 ? '<th scope="row">' + x + '</th>' : '<td>' + x + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></div>';
  }
  function gearOpts(key) {
    return TRANS[key].gears.map(function (g, i) { return [i, ORD[i] + ', ' + g.toFixed(g === 0.705 ? 3 : 2)]; });
  }
  // Each calculator wires up its inputs, then calls run() whenever anything changes.
  function bind(ui, inputs, run, defaults) {
    inputs.forEach(function (i) { i.addEventListener('input', run); i.addEventListener('change', run); });
    ui.reset.addEventListener('click', function () { defaults(); run(); });
    defaults(); run();
  }

  // ---- 1. Highway RPM ----
  function rpmCalc(host, veh) {
    var xj = veh === 'xj';
    var D = xj ? { t: 'aw4', g: 3, tire: 35, axle: 4.88, mph: 70 } : { t: 'jl8', g: 7, tire: 37, axle: 4.88, mph: 70 };
    var ui = shell(host, 'Highway RPM calculator', 'Estimates engine speed at a steady road speed with the torque converter locked (automatics).');
    var tsel = field(ui.grid, 'Transmission preset', select(Object.keys(TRANS).map(function (k) { return [k, TRANS[k].name]; }), D.t));
    var gsel = field(ui.grid, 'Transmission gear', select([], 0));
    var tr = field(ui.grid, 'Transmission ratio', num('1', RANGE.trans), 'Used for the custom preset');
    var tire = field(ui.grid, 'Tire diameter (inches)', num(D.tire, RANGE.tire), 'Nominal size, not measured');
    var rev = field(ui.grid, 'Revolutions per mile (optional)', num('', RANGE.rev), 'Leave blank to use tire diameter');
    var axle = field(ui.grid, 'Axle gear ratio', num(D.axle, RANGE.axle));
    var tc = field(ui.grid, 'Transfer case high range', num('1', RANGE.tc));
    var mph = field(ui.grid, 'Vehicle speed (MPH)', num(D.mph, RANGE.mph));
    function fillGears(keepIdx) {
      var k = tsel.value; gsel.innerHTML = '';
      var custom = k === 'custom';
      gsel.disabled = custom; tr.disabled = !custom;
      if (!custom) { gearOpts(k).forEach(function (o) { gsel.appendChild(el('option', { value: o[0] }, o[1])); }); gsel.value = String(Math.min(keepIdx, TRANS[k].gears.length - 1)); }
      else gsel.appendChild(el('option', { value: '0' }, 'Custom'));
    }
    function ratioNow() { return tsel.value === 'custom' ? null : TRANS[tsel.value].gears[+gsel.value]; }
    function run() {
      var errs = [], useRev = rev.value.trim() !== '';
      var t = tsel.value === 'custom' ? check(tr.value, 'Transmission ratio', RANGE.trans) : { v: ratioNow() };
      if (t.err) errs.push(t.err);
      var d = useRev ? check(rev.value, 'Revolutions per mile', RANGE.rev) : check(tire.value, 'Tire diameter', RANGE.tire);
      if (d.err) errs.push(d.err);
      var a = check(axle.value, 'Axle ratio', RANGE.axle); if (a.err) errs.push(a.err);
      var c = check(tc.value, 'Transfer case ratio', RANGE.tc); if (c.err) errs.push(c.err);
      var s = check(mph.value, 'Speed', RANGE.mph); if (s.err) errs.push(s.err);
      if (showErrors(ui, errs)) return;
      var f = function (spd, trv) { return useRev ? M.rpmRev(spd, d.v, a.v, trv, c.v) : M.rpm(spd, a.v, trv, c.v, d.v); };
      var h = '<p class="gc-big"><span>' + fmt0(f(s.v, t.v)) + ' RPM</span> at ' + s.v + ' MPH' + (tsel.value === 'custom' ? '' : ' in ' + ORD[+gsel.value].toLowerCase() + ' gear (' + t.v + ')') + '</p>';
      var key = tsel.value, pair = null;
      if (key === 'jl8') pair = [6, 7]; else if (key === 'aw4' || key === 'aw4e') pair = [2, 3];
      var head = ['MPH'], cols = [];
      if (pair) { pair.forEach(function (i) { head.push(ORD[i] + ' gear, ' + TRANS[key].gears[i].toFixed(TRANS[key].gears[i] === 0.705 ? 3 : 2)); cols.push(TRANS[key].gears[i]); }); }
      else { head.push('Selected gear'); cols.push(t.v); }
      var rows = SPEEDS.map(function (sp) { return [sp].concat(cols.map(function (tv) { return fmt0(f(sp, tv)); })); });
      h += tableHtml(head, rows, SPEEDS.indexOf(s.v));
      if (useRev) h += '<p class="gc-small">Effective rolling diameter from your revolutions per mile: ' + fmt1(M.rollDiaFromRev(d.v)) + ' inches.</p>';
      ui.out.innerHTML = h;
    }
    tsel.addEventListener('change', function () { fillGears(TRANS[tsel.value].gears.length - 1); });
    bind(ui, [tsel, gsel, tr, tire, rev, axle, tc, mph], run, function () {
      tsel.value = D.t; fillGears(D.g); tr.value = '1'; tire.value = D.tire; rev.value = ''; axle.value = D.axle; tc.value = '1'; mph.value = D.mph;
    });
  }

  // ---- 2. Factory-equivalent gearing ----
  function equivCalc(host, veh) {
    var D = veh === 'xj' ? { ot: 28, oa: 3.55, nt: 35 } : { ot: 33, oa: 4.10, nt: 37 };
    var ui = shell(host, 'Factory-equivalent gearing calculator', 'Shows the axle ratio that would restore your original gearing with a new tire size.');
    var ot = field(ui.grid, 'Original tire diameter (inches)', num(D.ot, RANGE.tire));
    var oa = field(ui.grid, 'Original axle ratio', num(D.oa, RANGE.axle));
    var nt = field(ui.grid, 'New tire diameter (inches)', num(D.nt, RANGE.tire));
    function run() {
      var errs = [];
      var a = check(ot.value, 'Original tire diameter', RANGE.tire), b = check(oa.value, 'Original axle ratio', RANGE.axle), c = check(nt.value, 'New tire diameter', RANGE.tire);
      [a, b, c].forEach(function (x) { if (x.err) errs.push(x.err); });
      if (showErrors(ui, errs)) return;
      var req = M.required(b.v, a.v, c.v), eff = M.effective(b.v, a.v, c.v), pct = (eff / b.v - 1) * 100;
      ui.out.innerHTML = '<dl class="gc-dl"><div><dt>Ratio needed to restore original effective gearing</dt><dd>' + fmt2(req) + '</dd></div>' +
        '<div><dt>Effective ratio if you keep the original gears</dt><dd>' + fmt2(eff) + '</dd></div>' +
        '<div><dt>Change in effective gearing</dt><dd>' + (pct > 0 ? '+' : '') + fmt1(pct) + '%</dd></div></dl>' +
        '<p class="gc-small">The calculated ratio is a math result, not a parts list. Gear sets come in set ratios, and the right one depends on your axle, your weight and how you drive.</p>';
    }
    bind(ui, [ot, oa, nt], run, function () { ot.value = D.ot; oa.value = D.oa; nt.value = D.nt; });
  }

  // ---- 3. Crawl ratio ----
  function crawlCalc(host, veh) {
    var xj = veh === 'xj';
    var D = xj ? { t: 'aw4', tc: 4, axle: 5.38 } : { t: 'jl8', tc: 2, axle: 4.88 };
    var ui = shell(host, 'Crawl ratio calculator', 'Mechanical reduction from first gear, transfer case low range, and axle gears.');
    var tsel = field(ui.grid, 'Transmission preset', select(Object.keys(TRANS).map(function (k) { return [k, TRANS[k].name]; }), D.t));
    var fg = field(ui.grid, 'First gear ratio', num(TRANS[D.t].gears[0], RANGE.trans));
    var csel = field(ui.grid, 'Transfer case low range', select(TCASES.map(function (t, i) { return [i, t[0]]; }), D.tc));
    var low = field(ui.grid, 'Low-range ratio', num(TCASES[D.tc][1], RANGE.tc));
    var axle = field(ui.grid, 'Axle gear ratio', num(D.axle, RANGE.axle));
    function run() {
      var errs = [];
      var a = check(fg.value, 'First gear ratio', RANGE.trans), b = check(low.value, 'Low-range ratio', RANGE.tc), c = check(axle.value, 'Axle ratio', RANGE.axle);
      [a, b, c].forEach(function (x) { if (x.err) errs.push(x.err); });
      if (showErrors(ui, errs)) return;
      ui.out.innerHTML = '<p class="gc-big"><span>' + fmt1(M.crawl(a.v, b.v, c.v)) + ':1</span> mechanical crawl ratio</p>' +
        '<p class="gc-small">' + fmt2(a.v) + ' &times; ' + fmt2(b.v) + ' &times; ' + fmt2(c.v) + '. Torque converter multiplication is not included. Crawl ratio does not decide traction or off-road capability by itself.</p>';
    }
    tsel.addEventListener('change', function () { if (tsel.value !== 'custom') fg.value = TRANS[tsel.value].gears[0]; run(); });
    csel.addEventListener('change', function () { var v = TCASES[+csel.value][1]; if (v) low.value = v; run(); });
    bind(ui, [tsel, fg, csel, low, axle], run, function () { tsel.value = D.t; fg.value = TRANS[D.t].gears[0]; csel.value = D.tc; low.value = TCASES[D.tc][1]; axle.value = D.axle; });
  }

  // ---- 4. Side-by-side comparison ----
  function compareCalc(host, veh) {
    var xj = veh === 'xj';
    var D = xj ? { a: [35, 4.88, 0.75, 1], b: [35, 5.13, 0.75, 1] } : { a: [35, 4.88, 0.67, 1], b: [37, 5.13, 0.67, 1] };
    var ui = shell(host, 'Side-by-side gear comparison', 'Compare two setups at the same road speed.');
    var mph = field(ui.grid, 'Vehicle speed (MPH, both setups)', num(70, RANGE.mph));
    var ins = { a: [], b: [] };
    ['a', 'b'].forEach(function (k) {
      var g = el('fieldset', { 'class': 'gc-fs' }, '<legend>Setup ' + k.toUpperCase() + '</legend>');
      var inner = el('div', { 'class': 'gc-grid' }); g.appendChild(inner); ui.grid.appendChild(g);
      ins[k] = [field(inner, 'Tire diameter (in)', num(D[k][0], RANGE.tire)), field(inner, 'Axle ratio', num(D[k][1], RANGE.axle)),
        field(inner, 'Transmission ratio', num(D[k][2], RANGE.trans)), field(inner, 'Transfer case ratio', num(D[k][3], RANGE.tc))];
    });
    function read(k) {
      var n = ['Tire diameter', 'Axle ratio', 'Transmission ratio', 'Transfer case ratio'], r = [RANGE.tire, RANGE.axle, RANGE.trans, RANGE.tc], v = [], e = [];
      ins[k].forEach(function (inp, i) { var c = check(inp.value, 'Setup ' + k.toUpperCase() + ' ' + n[i].toLowerCase(), r[i]); if (c.err) e.push(c.err); else v.push(c.v); });
      return { v: v, e: e };
    }
    function run() {
      var s = check(mph.value, 'Speed', RANGE.mph), a = read('a'), b = read('b');
      var errs = (s.err ? [s.err] : []).concat(a.e, b.e);
      if (showErrors(ui, errs)) return;
      var ra = M.rpm(s.v, a.v[1], a.v[2], a.v[3], a.v[0]), rb = M.rpm(s.v, b.v[1], b.v[2], b.v[3], b.v[0]);
      var ma = a.v[1] * a.v[2] * a.v[3], mb = b.v[1] * b.v[2] * b.v[3];
      var ea = a.v[1] / a.v[0], eb = b.v[1] / b.v[0];
      var d = rb - ra, p = (rb / ra - 1) * 100, pe = (eb / ea - 1) * 100;
      var sg = function (x, f) { return (x > 0 ? '+' : '') + f(x); };
      ui.out.innerHTML = tableHtml(['Measure', 'Setup A', 'Setup B'], [
        ['Engine RPM at ' + s.v + ' MPH', fmt0(ra), fmt0(rb)],
        ['Mechanical reduction (axle &times; transmission &times; transfer case)', fmt2(ma) + ':1', fmt2(mb) + ':1'],
        ['Effective gearing (axle ratio &divide; tire diameter &times; 100)', (ea * 100).toFixed(2), (eb * 100).toFixed(2)]
      ]) + '<p class="gc-big"><span>' + sg(d, fmt0) + ' RPM</span> (' + sg(p, fmt1) + '%) for B compared with A</p>' +
        '<p class="gc-small">Effective gearing, counting tire size, is ' + Math.abs(pe).toFixed(1) + '% ' + (pe >= 0 ? 'deeper' : 'taller') + ' in B than in A. The effective gearing row shows that comparison.</p>';
    }
    bind(ui, [mph].concat(ins.a, ins.b), run, function () { mph.value = 70; ['a', 'b'].forEach(function (k) { ins[k].forEach(function (inp, i) { inp.value = D[k][i]; }); }); });
  }

  var KINDS = { rpm: rpmCalc, equiv: equivCalc, crawl: crawlCalc, compare: compareCalc };
  function init() {
    var hosts = document.querySelectorAll('[data-gear-calc]');
    for (var i = 0; i < hosts.length; i++) {
      var f = KINDS[hosts[i].getAttribute('data-gear-calc')];
      if (f) f(hosts[i], hosts[i].getAttribute('data-vehicle') || 'jl');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : this);
