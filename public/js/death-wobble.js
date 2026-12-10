/* Death wobble checklist: ticks are saved in this browser only (localStorage) and survive a refresh. */
(function () {
  var KEY = 'dwChecklist2', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
  var boxes = document.querySelectorAll('.dwc input[type=checkbox]');
  var reset = document.getElementById('dwreset'), out = document.getElementById('dwcount'), bar = document.getElementById('dwbar'), fill = document.getElementById('dwfill');
  if (!boxes.length || !reset || !out) return;
  function count() {
    var n = 0; boxes.forEach(function (b) { if (b.checked) n++; });
    out.textContent = n + ' of ' + boxes.length + ' checked';
    if (fill) fill.style.width = (100 * n / boxes.length) + '%';
    if (bar) bar.setAttribute('aria-valuenow', n);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  boxes.forEach(function (b) { b.checked = !!st[b.dataset.k]; b.addEventListener('change', function () { st[b.dataset.k] = b.checked; save(); count(); }); });
  reset.addEventListener('click', function () { st = {}; save(); boxes.forEach(function (b) { b.checked = false; }); count(); });
  count();
})();
