/* Go Wheel with Jon: driveline, steering and suspension calculators. Plain JavaScript, no libraries, browser only.
   Simplified educational models. They are not a diagnosis, a design tool, or a safety check.
   Use: <div data-tech-calc="shaftrpm|opangle|arcmatch|armlen"></div> (styles come from gear-calc.css) */
(function (root) {
  'use strict';
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;

  // ---- Formulas (the article tables use these same functions) ----
  var T = {
    shaftRpm: function (mph, axle, tire) { return mph * axle * 336 / tire; },
    shaftRpmRev: function (mph, rev, axle) { return mph * rev * axle / 60; },
    hz: function (rpm, order) { return rpm / 60 * order; },
    // Smallest angle between two rotational axes (lines) given as signed inclinations in degrees.
    axisAngle: function (a, b) { var d = (((a - b) % 180) + 180) % 180; return Math.min(d, 180 - d); },
    // Horizontal reach of a rigid link of length L whose pivots are v apart vertically.
    proj: function (L, v) { return Math.sqrt(L * L - v * v); },
    incl: function (rise, run) { return Math.atan2(rise, run) * R2D; }
  };
  var RANGE = { mph: [1, 150], axle: [2, 8], tire: [20, 60], rev: [200, 1500], deg: [-90, 90], len: [1, 200], vsep: [-100, 100], move: [-60, 60] };
  function check(raw, label, rng, allowZero, allowNeg) {
    var s = String(raw).trim().replace(/,/g, '');
    if (s === '') return { err: label + ' is empty.' };
    var v = Number(s);
    if (!isFinite(v)) return { err: label + ' must be a number.' };
    if (!allowNeg && (allowZero ? v < 0 : v <= 0)) return { err: label + (allowZero ? ' cannot be negative.' : ' must be greater than zero.') };
    if (v < rng[0] || v > rng[1]) return { err: label + ' should be between ' + rng[0] + ' and ' + rng[1] + '.' };
    return { v: v };
  }
  T.check = check; T.RANGE = RANGE;
  var f0 = function (n) { return Math.round(n).toLocaleString('en-US'); };
  var f1 = function (n) { return (Math.round(n * 10) / 10).toFixed(1); };
  var f2 = function (n) { return (Math.round(n * 100) / 100).toFixed(2); };
  var sg = function (n, f) { return (n > 0 ? '+' : '') + f(n); };
  T.f0 = f0; T.f1 = f1; T.f2 = f2;
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
  if (typeof document === 'undefined') return;

  // ---- DOM helpers ----
  var uid = 0;
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in (attrs || {})) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function field(box, label, input, hint) {
    var id = 'tc' + (++uid); input.id = id; var w = el('div', { 'class': 'gc-f' });
    w.appendChild(el('label', { 'for': id }, label)); w.appendChild(input); if (hint) w.appendChild(el('small', null, hint)); box.appendChild(w); return input;
  }
  function num(v, r) { return el('input', { type: 'number', inputmode: 'decimal', step: 'any', value: v, min: r ? r[0] : '', max: r ? r[1] : '' }); }
  function sel(opts, v) { var s = el('select'); opts.forEach(function (o) { var p = el('option', { value: o[0] }, o[1]); if (o[0] === v) p.selected = true; s.appendChild(p); }); return s; }
  function shell(host, title, intro, note) {
    host.innerHTML = ''; host.classList.add('gc');
    host.appendChild(el('h3', null, title)); if (intro) host.appendChild(el('p', { 'class': 'gc-intro' }, intro));
    var form = el('form', { 'class': 'gc-form', novalidate: 'novalidate' }); form.addEventListener('submit', function (e) { e.preventDefault(); });
    var grid = el('div', { 'class': 'gc-grid' }); form.appendChild(grid);
    var reset = el('button', { type: 'button', 'class': 'gc-reset' }, 'Reset'); var bar = el('div', { 'class': 'gc-bar' }); bar.appendChild(reset); form.appendChild(bar);
    var err = el('p', { 'class': 'gc-err', role: 'alert' }), out = el('div', { 'class': 'gc-out', 'aria-live': 'polite' });
    host.appendChild(form); host.appendChild(err); host.appendChild(out); host.appendChild(el('p', { 'class': 'gc-note' }, note));
    return { grid: grid, err: err, out: out, reset: reset };
  }
  function bad(ui, errs) { if (errs.length) { ui.err.textContent = errs.join(' '); ui.out.innerHTML = ''; return true; } ui.err.textContent = ''; return false; }
  function table(head, rows) {
    return '<div class="gc-scroll"><table><thead><tr>' + head.map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (x, j) { return j === 0 ? '<th scope="row">' + x + '</th>' : '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function bind(ui, inputs, run, defaults) {
    inputs.forEach(function (i) { i.addEventListener('input', run); i.addEventListener('change', run); });
    ui.reset.addEventListener('click', function () { defaults(); run(); }); defaults(); run();
  }
  var NOTE_COMMON = 'Simplified educational model. It is not a diagnosis, a design tool or a safety certification.';

  // ---- 1. Driveshaft RPM and vibration frequency ----
  function shaftRpm(host) {
    var D = { mph: 70, axle: 4.88, tire: 37 };
    var ui = shell(host, 'Driveshaft RPM and vibration frequency', 'Estimates driveshaft speed at a steady road speed, and the frequencies a first-order or second-order vibration would have.',
      'Calculated, not measured. Nominal tire size is an approximation, and the actual rolling circumference can differ. ' + NOTE_COMMON);
    var mph = field(ui.grid, 'Vehicle speed (MPH)', num(D.mph, RANGE.mph));
    var axle = field(ui.grid, 'Axle ratio', num(D.axle, RANGE.axle));
    var tire = field(ui.grid, 'Effective rolling tire diameter (inches)', num(D.tire, RANGE.tire));
    var rev = field(ui.grid, 'Tire revolutions per mile (optional)', num('', RANGE.rev), 'Leave blank to use tire diameter');
    function run() {
      var errs = [], useRev = rev.value.trim() !== '';
      var s = check(mph.value, 'Speed', RANGE.mph), a = check(axle.value, 'Axle ratio', RANGE.axle);
      var d = useRev ? check(rev.value, 'Revolutions per mile', RANGE.rev) : check(tire.value, 'Tire diameter', RANGE.tire);
      [s, a, d].forEach(function (x) { if (x.err) errs.push(x.err); });
      if (bad(ui, errs)) return;
      var r = useRev ? T.shaftRpmRev(s.v, d.v, a.v) : T.shaftRpm(s.v, a.v, d.v);
      ui.out.innerHTML = '<p class="gc-big"><span>' + f0(r) + ' RPM</span> driveshaft speed at ' + s.v + ' MPH</p>' +
        table(['Frequency', 'Hz'], [['First order (1&times; shaft speed)', f1(T.hz(r, 1))], ['Second order (2&times; shaft speed)', f1(T.hz(r, 2))]]) +
        '<p class="gc-small">Frequency alone does not identify a defective part. Transmission overdrive does not change driveshaft RPM at a given road speed.</p>';
    }
    bind(ui, [mph, axle, tire, rev], run, function () { mph.value = D.mph; axle.value = D.axle; tire.value = D.tire; rev.value = ''; });
  }

  // ---- 2. Planar operating angles ----
  function opAngle(host) {
    var D = { cfg: 'conv', tc: 0, sh: 15, pn: 0 };
    var ui = shell(host, 'Planar operating angle calculator', 'Enter the side-view inclination of each axis in degrees. Use one sign convention for all three (for example, up toward the rear is positive).',
      'Assumes all axes are in one vertical plane. It cannot account for side-to-side offset. ' + NOTE_COMMON);
    var cfg = field(ui.grid, 'Driveshaft configuration', sel([['conv', 'Conventional, one U-joint at each end'], ['dc', 'Double-cardan at transfer case, single joint at axle']], D.cfg));
    var tc = field(ui.grid, 'Transfer case output inclination (&deg;)', num(D.tc, RANGE.deg));
    var sh = field(ui.grid, 'Driveshaft inclination (&deg;)', num(D.sh, RANGE.deg));
    var pn = field(ui.grid, 'Pinion inclination (&deg;)', num(D.pn, RANGE.deg));
    function run() {
      var errs = [];
      var a = check(tc.value, 'Transfer case inclination', RANGE.deg, true, true), b = check(sh.value, 'Driveshaft inclination', RANGE.deg, true, true), c = check(pn.value, 'Pinion inclination', RANGE.deg, true, true);
      [a, b, c].forEach(function (x) { if (x.err) errs.push(x.err); });
      if (bad(ui, errs)) return;
      var t = T.axisAngle(b.v, a.v), p = T.axisAngle(c.v, b.v), h;
      if (cfg.value === 'conv') {
        h = table(['Result', 'Degrees'], [['Transfer case end operating angle', f1(t)], ['Axle end operating angle', f1(p)], ['Difference between the two', f1(Math.abs(t - p))]]);
      } else {
        h = table(['Result', 'Degrees'], [['Total angular change at the double-cardan end (not one U-joint angle)', f1(t)], ['Approximate angle per joint, idealized equal split', f1(t / 2)], ['Axle end single U-joint operating angle', f1(p)]]);
      }
      ui.out.innerHTML = h + '<p class="gc-small">These are geometry results, not recommended limits. Check the shaft manufacturer&rsquo;s guidance for your application.</p>';
    }
    bind(ui, [cfg, tc, sh, pn], run, function () { cfg.value = D.cfg; tc.value = D.tc; sh.value = D.sh; pn.value = D.pn; });
  }

  // ---- 3. Track bar vs drag link arc ----
  function arcMatch(host) {
    var D = { tl: 35, dl: 35, tv: 6, dv: 6, mv: 3 };
    var ui = shell(host, 'Track bar and drag link arc comparison', 'Compares how far each rigid link&rsquo;s horizontal reach changes as the suspension moves.',
      'Simplified arc mismatch, not the actual wheel steering angle. It leaves out the rest of the steering linkage, axle roll, bushing compliance and 3D geometry. ' + NOTE_COMMON);
    var tl = field(ui.grid, 'Track bar effective length (in)', num(D.tl, RANGE.len), 'Pivot center to pivot center');
    var dl = field(ui.grid, 'Drag link effective length (in)', num(D.dl, RANGE.len), 'Pivot center to pivot center');
    var tv = field(ui.grid, 'Track bar vertical pivot separation (in)', num(D.tv, RANGE.vsep));
    var dv = field(ui.grid, 'Drag link vertical pivot separation (in)', num(D.dv, RANGE.vsep));
    var mv = field(ui.grid, 'Vertical suspension movement (in)', num(D.mv, RANGE.move), 'Positive adds to both separations (extension). Negative is compression.');
    function run() {
      var errs = [];
      var a = check(tl.value, 'Track bar length', RANGE.len), b = check(dl.value, 'Drag link length', RANGE.len);
      var c = check(tv.value, 'Track bar vertical separation', RANGE.vsep, true, true), d = check(dv.value, 'Drag link vertical separation', RANGE.vsep, true, true), m = check(mv.value, 'Vertical movement', RANGE.move, true, true);
      [a, b, c, d, m].forEach(function (x) { if (x.err) errs.push(x.err); });
      if (!errs.length) {
        if (Math.abs(c.v) >= a.v || Math.abs(c.v + m.v) >= a.v) errs.push('Impossible geometry: the track bar vertical separation must stay smaller than its length, before and after the movement.');
        if (Math.abs(d.v) >= b.v || Math.abs(d.v + m.v) >= b.v) errs.push('Impossible geometry: the drag link vertical separation must stay smaller than its length, before and after the movement.');
      }
      if (bad(ui, errs)) return;
      var tc = T.proj(a.v, c.v + m.v) - T.proj(a.v, c.v), dc = T.proj(b.v, d.v + m.v) - T.proj(b.v, d.v);
      ui.out.innerHTML = table(['Link', 'Change in horizontal reach (in)'], [['Track bar', sg(tc, f2)], ['Drag link', sg(dc, f2)], ['Simplified arc mismatch (drag link minus track bar)', sg(dc - tc, f2)]]) +
        '<p class="gc-small">Negative means the link&rsquo;s horizontal reach shortens. A mismatch near zero in this model does not guarantee zero bump steer.</p>';
    }
    bind(ui, [tl, dl, tv, dv, mv], run, function () { tl.value = D.tl; dl.value = D.dl; tv.value = D.tv; dv.value = D.dv; mv.value = D.mv; });
  }

  // ---- 4. Control arm length vs angle change ----
  function armLen(host) {
    var D = { ang: 0, mv: 4, l: [16, 24, 32, 36] };
    var ui = shell(host, 'Control arm length and angle change', 'Shows how much a single rigid arm&rsquo;s angle changes for the same vertical movement. The default lengths are hypothetical teaching examples.',
      'Hypothetical lengths, not factory Jeep dimensions. A single-link model, not a multi-link suspension simulation. ' + NOTE_COMMON);
    var ang = field(ui.grid, 'Initial arm inclination (&deg;, positive is up toward the axle)', num(D.ang, [-89, 89]));
    var mv = field(ui.grid, 'Vertical movement (in, positive is up)', num(D.mv, RANGE.move));
    var ls = D.l.map(function (v, i) { return field(ui.grid, 'Arm ' + (i + 1) + ' length (in)', num(v, RANGE.len)); });
    function run() {
      var errs = [], a = check(ang.value, 'Initial inclination', [-89, 89], true, true), m = check(mv.value, 'Vertical movement', RANGE.move, true, true), L = [];
      if (a.err) errs.push(a.err); if (m.err) errs.push(m.err);
      ls.forEach(function (x, i) { var c = check(x.value, 'Arm ' + (i + 1) + ' length', RANGE.len); if (c.err) errs.push(c.err); else L.push(c.v); });
      if (!errs.length) L.forEach(function (len, i) { var s = Math.sin(a.v * D2R) + m.v / len; if (Math.abs(s) > 1) errs.push('Impossible geometry for arm ' + (i + 1) + ': that movement is larger than the arm can reach.'); });
      if (bad(ui, errs)) return;
      var rows = L.map(function (len) {
        var th0 = a.v * D2R, th1 = Math.asin(Math.sin(th0) + m.v / len);
        return [f1(len) + ' in', f1(a.v) + '&deg;', f1(th1 * R2D) + '&deg;', sg((th1 - th0) * R2D, f1) + '&deg;', sg(len * Math.cos(th1) - len * Math.cos(th0), f2) + ' in'];
      });
      ui.out.innerHTML = table(['Arm length', 'Initial angle', 'Final angle', 'Angle change', 'Horizontal projection change'], rows);
    }
    bind(ui, [ang, mv].concat(ls), run, function () { ang.value = D.ang; mv.value = D.mv; ls.forEach(function (x, i) { x.value = D.l[i]; }); });
  }

  var KINDS = { shaftrpm: shaftRpm, opangle: opAngle, arcmatch: arcMatch, armlen: armLen };
  function init() { var h = document.querySelectorAll('[data-tech-calc]'); for (var i = 0; i < h.length; i++) { var f = KINDS[h[i].getAttribute('data-tech-calc')]; if (f) f(h[i]); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(typeof window !== 'undefined' ? window : this);
