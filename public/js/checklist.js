/* Shared interactive checklist. Markup: <div class="cl" data-cl-key="storageKey" data-cl-unit="checked"> ... see /css/checklist.css.
   Ticks are saved in this browser only (localStorage) and survive a refresh. Every .cl on the page is set up independently. */
(function () {
  function init(root) {
    var KEY = root.getAttribute('data-cl-key') || 'checklist', unit = root.getAttribute('data-cl-unit') || 'checked', st = {};
    try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
    var boxes = root.querySelectorAll('input[type=checkbox]');
    var reset = root.querySelector('.cl-clear'), out = root.querySelector('.cl-count'), bar = root.querySelector('.cl-bar'), fill = root.querySelector('.cl-bar span'), pr = root.querySelector('.cl-print');
    if (!boxes.length || !reset || !out) return;
    function count() {
      var n = 0; boxes.forEach(function (b) { if (b.checked) n++; });
      out.textContent = n + ' of ' + boxes.length + ' ' + unit;
      if (fill) fill.style.width = (100 * n / boxes.length) + '%';
      if (bar) { bar.setAttribute('aria-valuenow', n); bar.setAttribute('aria-valuemax', boxes.length); }
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    boxes.forEach(function (b) { b.checked = !!st[b.dataset.k]; b.addEventListener('change', function () { st[b.dataset.k] = b.checked; save(); count(); }); });
    reset.addEventListener('click', function () { st = {}; save(); boxes.forEach(function (b) { b.checked = false; }); count(); });
    if (pr) pr.addEventListener('click', function () { window.print(); });
    count();
  }
  document.querySelectorAll('.cl').forEach(init);
})();
