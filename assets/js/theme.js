(function () {
  var b = document.getElementById('themeBtn'); if (!b) return;
  var root = document.documentElement;
  function paint() {
    var d = root.dataset.theme === 'dark';
    b.setAttribute('aria-pressed', d ? 'true' : 'false');
    b.setAttribute('aria-label', d ? 'Ganti ke mode terang' : 'Ganti ke mode gelap');
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', d ? '#120D30' : '#F5F2FF');
  }
  b.addEventListener('click', function () {
    var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = t;
    try { localStorage.setItem('aif_theme', t); } catch (e) {}
    paint();
  });
  paint();
})();
(function () {
  var nav = document.querySelector('.nav'), mb = document.getElementById('menuBtn'); if (!nav || !mb) return;
  function set(o) { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); mb.setAttribute('aria-label', o ? 'Tutup menu' : 'Buka menu'); }
  mb.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  document.getElementById('menu').addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
})();
