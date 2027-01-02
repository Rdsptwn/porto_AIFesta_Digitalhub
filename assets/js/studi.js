(function () {
  'use strict';
  var DATA = null, cur = null, idx = 0, last = null, box;
  var VER = (document.currentScript && document.currentScript.src.match(/v=(\d+)/) || [0, Date.now()])[1];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function okImg(s) { return /^assets\/[\w\-./]+$/.test(s || ''); }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    return fetch('data/studi.json?v=' + VER).then(function (r) { return r.json(); }).then(function (j) { DATA = j; return j; });
  }
  function build() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'sd'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Detail karya');
    box.innerHTML = '<div class="sd-bg" data-x></div><div class="sd-box"><button type="button" class="sd-close" data-x aria-label="Tutup">×</button>' +
      '<div class="sd-main"><div class="sd-stage"><button type="button" class="sd-nav sd-prev" aria-label="Halaman sebelumnya">‹</button><img class="sd-img" alt=""><button type="button" class="sd-nav sd-next" aria-label="Halaman berikutnya">›</button></div>' +
      '<p class="sd-hint">Klik gambar untuk memperbesar</p><p class="sd-cap"></p><div class="sd-thumbs"></div></div>' +
      '<aside class="sd-side"><h2 class="sd-title"></h2><p class="sd-sub"></p><div class="sd-why"></div><p class="sd-note"></p></aside></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-x]')) return close();
      if (e.target.closest('.sd-prev')) return go(-1);
      if (e.target.closest('.sd-next')) return go(1);
      var t = e.target.closest('.sd-th'); if (t) return show(+t.getAttribute('data-i'));
      if (e.target.closest('.sd-img')) { var z = box.classList.toggle('zoom'); box.querySelector('.sd-stage').scrollTop = 0; box.querySelector('.sd-hint').textContent = z ? 'Klik gambar lagi untuk memperkecil' : 'Klik gambar untuk memperbesar'; }
    });
  }
  function show(i) {
    box.classList.remove('zoom'); box.querySelector('.sd-hint').textContent = 'Klik gambar untuk memperbesar';
    var P = cur.pages; idx = (i + P.length) % P.length;
    var p = P[idx], im = box.querySelector('.sd-img');
    if (okImg(p.img)) { im.src = p.img; } im.alt = p.cap || cur.title;
    box.querySelector('.sd-cap').textContent = (P.length > 1 ? (idx + 1) + ' dari ' + P.length + ' · ' : '') + (p.cap || '');
    box.querySelectorAll('.sd-th').forEach(function (b, k) { b.setAttribute('aria-current', k === idx ? 'true' : 'false'); if (k === idx) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    box.classList.toggle('one', P.length < 2);
  }
  function go(d) { show(idx + d); }
  function open(c, i) {
    build(); cur = c; last = document.activeElement;
    box.querySelector('.sd-title').textContent = c.title;
    box.querySelector('.sd-sub').textContent = c.sub || '';
    var why = c.why || [];
    box.querySelector('.sd-why').innerHTML = why.length ? '<h3>Penjelasan desain</h3>' + why.map(function (w) { return '<div class="sd-w"><b>' + esc(w.t) + '</b><p>' + esc(w.d) + '</p></div>'; }).join('') : '';
    box.querySelector('.sd-note').textContent = c.note || '';
    box.querySelector('.sd-thumbs').innerHTML = c.pages.map(function (p, k) { return '<button type="button" class="sd-th" data-i="' + k + '" aria-label="Halaman ' + (k + 1) + '"><img src="' + esc(okImg(p.img) ? p.img : '') + '" alt="" loading="lazy"></button>'; }).join('');
    box.hidden = false; document.documentElement.classList.add('sd-open');
    show(i || 0);
    box.querySelector('.sd-close').focus();
  }
  function close() { if (!box || box.hidden) return; box.hidden = true; document.documentElement.classList.remove('sd-open'); if (last && last.focus) last.focus(); }
  function openSimple(el) {
    open({ title: el.getAttribute('data-t'), sub: el.getAttribute('data-d'), pages: [{ img: el.getAttribute('data-simple'), cap: el.getAttribute('data-t') }], why: [], note: 'Contoh gaya hasil untuk merek fiktif.' }, 0);
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.pc a')) return;
    var el = e.target.closest('[data-studi],[data-simple]'); if (!el) return;
    if (el.hasAttribute('data-simple')) return openSimple(el);
    var v = el.getAttribute('data-studi').split('#');
    if (/^[\w-]+$/.test(v[0])) location.href = 'karya.html?k=' + v[0] + (+v[1] ? '#p' + ((+v[1]) + 1) : '');
  });
  document.addEventListener('keydown', function (e) {
    if (box && !box.hidden) {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'Tab') {
        var f = box.querySelectorAll('button'); if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.cx[role=button]')) { e.preventDefault(); e.target.click(); }
  });
})();
