/* Off-Road Essentials checklist: trip type (day / multiday), optional items, progress, reset, print.
   Ticks and the trip type are saved in this browser only (localStorage). Without JavaScript the list is a plain checkbox list. */
(function () {
  var root = document.querySelector('.ec');
  if (!root) return;
  var KEY = root.getAttribute('data-ec-key') || 'essentialsChecklist', unit = root.getAttribute('data-cl-unit') || 'packed';
  var st = { k: {}, mode: 'day' };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || '{}'); if (raw && typeof raw === 'object') { st.k = raw.k || {}; st.mode = raw.mode === 'multi' ? 'multi' : 'day'; } } catch (e) {}
  var items = [].slice.call(root.querySelectorAll('ul.cl-list > li'));
  var boxes = items.map(function (li) { return li.querySelector('input[type=checkbox]'); });
  var out = root.querySelector('.cl-count'), fill = root.querySelector('.cl-bar span'), bar = root.querySelector('.cl-bar');
  var note = root.querySelector('.ec-note'), modeBox = root.querySelector('.ec-mode'), btns = [].slice.call(root.querySelectorAll('.ec-m'));
  var ptitle = document.createElement('div'); ptitle.className = 'ec-ptitle'; root.insertBefore(ptitle, root.firstChild);
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function isOpt(li) { return li.getAttribute('data-o') === '1' || (st.mode === 'day' && li.getAttribute('data-m') === '1'); }
  function update() {
    var req = 0, done = 0, opt = 0;
    items.forEach(function (li, i) {
      var o = isOpt(li); li.classList.toggle('is-opt', o);
      if (o) { if (boxes[i].checked) opt++; } else { req++; if (boxes[i].checked) done++; }
    });
    [].slice.call(root.querySelectorAll('.cl-group')).forEach(function (h) {
      var ul = h.nextElementSibling; var all = ul && [].slice.call(ul.children).every(function (li) { return li.classList.contains('is-opt'); });
      h.classList.toggle('is-opt', !!all);
    });
    out.textContent = done + ' of ' + req + ' ' + unit + (opt ? ' (+' + opt + ' optional)' : '');
    if (fill) fill.style.width = req ? (100 * done / req) + '%' : '0%';
    if (bar) { bar.setAttribute('aria-valuenow', done); bar.setAttribute('aria-valuemax', req); }
    btns.forEach(function (b) { b.setAttribute('aria-checked', b.getAttribute('data-mode') === st.mode ? 'true' : 'false'); });
    var label = st.mode === 'multi' ? 'Multiday trip' : 'Day trip';
    if (note) note.textContent = st.mode === 'multi' ? 'Multiday trip: everything on the list counts toward your progress.' : 'Day trip: the overnight items and the "if equipped" items are optional. You can still check them if you are bringing them.';
    ptitle.textContent = 'Off-Road Essentials Packing Checklist (' + label + ') - gowheelwithjon.com';
  }
  boxes.forEach(function (b) { b.checked = !!st.k[b.getAttribute('data-k')]; b.addEventListener('change', function () { st.k[b.getAttribute('data-k')] = b.checked; save(); update(); }); });
  btns.forEach(function (b) { b.addEventListener('click', function () { st.mode = b.getAttribute('data-mode') === 'multi' ? 'multi' : 'day'; save(); update(); }); });
  var reset = root.querySelector('.cl-clear'); if (reset) reset.addEventListener('click', function () { st.k = {}; boxes.forEach(function (b) { b.checked = false; }); save(); update(); });
  var pr = root.querySelector('.cl-print');
  if (pr) pr.addEventListener('click', function () { document.documentElement.classList.add('ec-print'); window.print(); setTimeout(function () { document.documentElement.classList.remove('ec-print'); }, 500); });
  window.addEventListener('afterprint', function () { document.documentElement.classList.remove('ec-print'); });
  if (modeBox) modeBox.hidden = false; if (note) note.hidden = false;
  update();
})();
