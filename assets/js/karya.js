(function () {
  'use strict';
  var root = document.getElementById('kp'); if (!root) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function okImg(s) { return /^assets\/[\w\-./]+$/.test(s || ''); }
  function okUrl(s) { return /^https:\/\/[\w.\-\/~%?=&#:]+$/.test(s || ''); }
  var id = (new URLSearchParams(location.search).get('k') || '').replace(/[^\w-]/g, '');
  var WA = '';
  var VER = (document.currentScript && document.currentScript.src.match(/v=(\d+)/) || [0, Date.now()])[1];
  Promise.all([fetch('data/studi.json?v=' + VER).then(function (r) { return r.json(); }), fetch('data/site.json').then(function (r) { return r.json(); }).catch(function () { return {}; })]).then(function (r) {
    var D = r[0]; WA = (r[1] && r[1].wa) || '';
    var c = D[id];
    if (!c) {
      root.innerHTML = '<div class="wrap kp-head"><h1 class="ph">Karya tidak ditemukan</h1><p class="sub">Alamat ini tidak cocok dengan karya mana pun. <a href="index.html#karya">Kembali ke daftar karya</a>.</p></div>';
      return;
    }
    document.title = c.title + ' | AIFesta Digital Hub';
    var meta = [];
    if (c.kat) meta.push(['Jenis', c.kat]);
    if (c.scope) meta.push(['Lingkup kerja', c.scope]);
    if (c.demo && okUrl(c.demo)) meta.push(['Demo', '<a href="' + esc(c.demo) + '" target="_blank" rel="noopener">' + esc(c.demoTeks || 'Buka demo') + ' ↗</a>', 1]);
    var html = '<header class="wrap kp-head"><a class="kp-back" href="index.html#karya">← Semua karya</a>' +
      (c.kat ? '<p class="kp-kat">' + esc(c.kat) + '</p>' : '') +
      '<h1 class="kp-h1">' + esc(c.title) + '</h1>' +
      '<p class="kp-sub">' + esc(c.sub || '') + '</p>' +
      (meta.length ? '<dl class="kp-meta">' + meta.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + (m[2] ? m[1] : esc(m[1])) + '</dd></div>'; }).join('') + '</dl>' : '') +
      '</header>';
    html += '<div class="kp-wide"><div class="kp-grid" id="kpGrid">' + c.pages.map(function (p, i) {
      if (!okImg(p.img)) return '';
      var port = p.w && p.h && (p.h > p.w * 1.05 || p.w < 1100);
      return '<figure class="kp-f ' + (port ? 'kp-p' : 'kp-l') + '" id="p' + (i + 1) + '"' + (p.w && p.w < 800 ? ' style="max-width:' + Math.round(p.w * 1.6) + 'px"' : '') + '>' +
        '<a href="' + esc(p.img) + '" target="_blank" rel="noopener" aria-label="Buka gambar ukuran penuh"><img src="' + esc(p.img) + '" alt="' + esc(p.cap || c.title) + '"' +
        (p.w && p.h ? ' width="' + p.w + '" height="' + p.h + '"' : '') + (i > 0 ? ' loading="lazy"' : ' fetchpriority="high"') + ' decoding="async"></a>' +
        (p.cap ? '<figcaption>' + (c.pages.length > 1 ? '<b>' + (i + 1) + ' / ' + c.pages.length + '</b> ' : '') + esc(p.cap) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div></div>';
    var why = c.why || [];
    if (why.length) html += '<section class="wrap kp-why" aria-labelledby="kpWhy"><h2 id="kpWhy">Penjelasan desain</h2><div class="kp-whyg">' + why.map(function (w) { return '<div><h3>' + esc(w.t) + '</h3><p>' + esc(w.d) + '</p></div>'; }).join('') + '</div></section>';
    if (c.note) html += '<p class="wrap kp-note">' + esc(c.note) + '</p>';
    var wa = WA ? 'https://wa.me/' + encodeURIComponent(WA) + '?text=' + encodeURIComponent('Halo AIFesta Digital Hub, saya lihat karya "' + c.title + '" dan mau tanya soal pekerjaan serupa.') : '';
    html += '<section class="wrap kp-cta"><h2>Butuh yang seperti ini?</h2><p>Ceritakan kebutuhanmu, kami kabari cakupan dan harga mulai dari.</p>' +
      (wa ? '<a class="btn" href="' + esc(wa) + '" target="_blank" rel="noopener">Chat WhatsApp</a> ' : '') + '<a class="btn btn-o" href="harga.html">Lihat harga</a></section>';
    var keys = Object.keys(D), others = keys.filter(function (k) { return k !== id; });
    html += '<section class="wrap kp-more" aria-labelledby="kpMore"><h2 id="kpMore">Karya lainnya</h2><div class="kp-mg">' + others.map(function (k) {
      var o = D[k], p0 = o.pages[0]; if (!p0 || !okImg(p0.img)) return '';
      return '<a class="kp-mc" href="karya.html?k=' + esc(k) + '"><span class="kp-mi"><img src="' + esc(p0.img) + '" alt="" loading="lazy"></span><span class="kp-mt">' + esc(o.kat || '') + '</span><b>' + esc(o.title) + '</b></a>';
    }).join('') + '</div></section>';
    root.innerHTML = html;
    // pasangkan gambar tegak: jika jumlah beruntun ganjil, yang terakhir berdiri sendiri di tengah
    var fs = [].slice.call(root.querySelectorAll('.kp-f')), run = [];
    function flush() { if (run.length % 2 === 1) run[run.length - 1].classList.add('kp-solo'); run = []; }
    fs.forEach(function (f) { if (f.classList.contains('kp-p')) run.push(f); else flush(); }); flush();
    var h = location.hash && document.getElementById(location.hash.slice(1));
    if (h) setTimeout(function () { h.scrollIntoView({ block: 'start' }); }, 120);
  }).catch(function () { root.innerHTML = '<div class="wrap kp-head"><h1 class="ph">Gagal memuat karya</h1><p class="sub">Coba muat ulang halaman. <a href="index.html#karya">Kembali ke daftar karya</a>.</p></div>'; });
})();
