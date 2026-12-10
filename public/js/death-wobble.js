/* Death wobble checklist: ticks are saved in this browser only (same storage key as before). */
(function () {
  var KEY = 'dwChecklist2', st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var boxes = document.querySelectorAll('.dwlist input');
  var reset = document.getElementById('dwreset'), out = document.getElementById('dwcount');
  if (!boxes.length || !reset || !out) return;
  function count() { var n = 0; boxes.forEach(function (b) { if (b.checked) n++; }); out.textContent = n + ' of ' + boxes.length + ' checked'; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  boxes.forEach(function (b) { b.checked = !!st[b.dataset.k]; b.addEventListener('change', function () { st[b.dataset.k] = b.checked; save(); count(); }); });
  reset.addEventListener('click', function () { st = {}; save(); boxes.forEach(function (b) { b.checked = false; }); count(); });
  count();
})();
