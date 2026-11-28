/* Portofolio AIFesta Digital Hub. Data dari data/projects.json dan data/site.json. */
(function () {
  'use strict';
  var STATUS = { live: 'Tayang', dev: 'Dikerjakan', plan: 'Rencana' };
  var CATLBL = { web: 'web', app: 'aplikasi', desain: 'desain', video: 'video' };
  var items = [], filter = 'all';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
  function safeImg(u) { return /^(assets\/|\.\/assets\/)[\w\-./]+$/.test(u || '') ? u : ''; }

  function card(p) {
    var img = safeImg(p.img)
      ? '<img class="pc-img" src="' + esc(p.img) + '" alt="Tampilan ' + esc(p.title) + '" loading="lazy">'
      : '<div class="pc-img pc-ph"><img src="favicon.svg" alt=""></div>';
    var tags = (p.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var links = '';
    if (safeUrl(p.url)) links += '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">Buka situs</a>';
    if (safeUrl(p.repo)) links += '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">Lihat kode</a>';
    var st = STATUS[p.status] || 'Rencana';
    return '<article class="pc">' + img +
      '<div class="pc-top"><h3>' + esc(p.title) + '</h3><span class="badge ' + esc(p.status) + '">' + st + '</span></div>' +
      '<p>' + esc(p.desc) + '</p>' +
      (tags ? '<ul class="tags" aria-label="Teknologi">' + tags + '</ul>' : '') +
      (links ? '<div class="pc-links">' + links + '</div>' : '') + '</article>';
  }

  function render() {
    var grid = document.getElementById('grid');
    var list = items.filter(function (p) { return filter === 'all' || p.cat === filter; });
    if (!list.length) {
      grid.innerHTML = '<p class="empty">' + (filter === 'all'
        ? 'Belum ada karya yang dipasang.'
        : 'Belum ada karya ' + esc(CATLBL[filter] || filter) + ' yang dipasang. Karya baru ditambahkan lewat data/projects.json.') + '</p>';
      return;
    }
    grid.innerHTML = list.map(card).join('');
  }

  function bindFilters() {
    var btns = document.querySelectorAll('.chipbtn');
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.getAttribute('data-f');
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        render();
      });
    });
  }

  function loadJson(path) {
    return fetch(path, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(path + ' ' + r.status);
      return r.json();
    });
  }

  function renderContact(s) {
    var ul = document.getElementById('contact'), out = [];
    var wa = String(s.wa || '').replace(/\D/g, '');
    if (wa) out.push('<li><a class="btn" href="https://wa.me/' + wa + '" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>');
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email || '')) out.push('<li><a class="btn btn-ghost" href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></li>');
    var ig = String(s.instagram || '').replace(/[^\w.]/g, '');
    if (ig) out.push('<li><a class="btn btn-ghost" href="https://instagram.com/' + ig + '" target="_blank" rel="noopener noreferrer">@' + ig + '</a></li>');
    if (s.kota) out.push('<li>' + esc(s.kota) + '</li>');
    ul.innerHTML = out.length ? out.join('') : '<li>Kontak akan ditampilkan di sini setelah diisi.</li>';
  }

  /* ---------- 3D: ikuti pointer, ganti nama proyek di layar ---------- */
  function initStage() {
    var hero = document.querySelector('.hero'), scene = document.getElementById('scene');
    if (!hero || !scene || reduce) return;
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      scene.style.setProperty('--ry', (-16 + x * 26).toFixed(1) + 'deg');
      scene.style.setProperty('--rx', (7 - y * 18).toFixed(1) + 'deg');
    });
    hero.addEventListener('pointerleave', function () {
      scene.style.removeProperty('--ry'); scene.style.removeProperty('--rx');
    });
  }
  function cycleNow() {
    var el = document.getElementById('now');
    if (!el || !items.length || reduce) return;
    var i = 0;
    setInterval(function () { i = (i + 1) % items.length; el.textContent = items[i].title; }, 3500);
  }

  document.getElementById('yr').textContent = new Date().getFullYear();
  bindFilters(); initStage();
  loadJson('data/projects.json').then(function (j) {
    items = (j && j.items) || []; render();
    if (items[0]) document.getElementById('now').textContent = items[0].title;
    cycleNow();
  }).catch(function () {
    document.getElementById('grid').innerHTML = '<p class="empty">Daftar karya gagal dimuat. Buka situs ini lewat GitHub Pages atau server lokal, bukan dengan klik dua kali file HTML.</p>';
  });
  loadJson('data/site.json').then(renderContact).catch(function () { renderContact({}); });
})();
