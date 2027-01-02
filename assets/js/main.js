/* Portofolio AIFesta Digital Hub. Data dari data/projects.json dan data/site.json. */
(function () {
  'use strict';
  var STATUS = { live: 'Tayang', dev: 'Dikerjakan', done: 'Selesai', plan: 'Rencana' };
  var CATLBL = { web: 'web', app: 'aplikasi', desain: 'desain', video: 'video' };
  var items = [], filter = 'all', cur = 0, auto = null;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia && matchMedia('(hover: hover)').matches;
  var $ = function (id) { return document.getElementById(id); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }
  function safeImg(u) { return /^(assets\/|\.\/assets\/)[\w\-./]+$/.test(u || '') ? u : ''; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ---------- kartu karya ---------- */
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function card(p) {
    var img = safeImg(p.img)
      ? '<img class="pc-img" src="' + esc(p.imgS || p.img) + '"' + (p.imgS ? ' srcset="' + esc(p.imgS) + ' 1200w, ' + esc(p.img) + ' 3200w" sizes="(max-width:700px) 92vw, 560px"' : '') + ' alt="Tampilan ' + esc(p.title) + '" loading="lazy" decoding="async" width="1200" height="628">'
      : '<div class="pc-img pc-ph" aria-hidden="true"><img src="favicon.svg" alt=""><span>' + esc(p.short || p.title) + '</span></div>';
    if (safeUrl(p.url)) img = '<a class="pc-imglink" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Buka situs ' + esc(p.title) + '">' + img + '</a>';
    var tags = (p.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    var host = '';
    if (safeUrl(p.url)) { try { host = new URL(p.url).host; } catch (e) {} }
    var links = '';
    if (host) links += '<a class="pc-host" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' + esc(host) + ' <span aria-hidden="true">↗</span></a>';
    if (safeUrl(p.repo)) links += '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">Lihat kode</a>';
    var st = STATUS[p.status] || 'Rencana';
    var sd = p.studi ? ' data-studi="' + esc(p.studi) + '"' : '';
    var more = p.studi ? '<button type="button" class="pc-more" data-studi="' + esc(p.studi) + '">Lihat detail dan penjelasan</button>' : '';
    return '<article class="pc"' + sd + '>' + img + '<div class="pc-body">' +
      '<div class="pc-top">' + (p.brand ? '<p class="pc-brand">' + esc(p.brand) + '</p>' : '') + '<span class="badge ' + esc(p.status) + '">' + st + '</span></div>' +
      '<h3>' + esc(p.title) + '</h3>' +
      '<p class="pc-meta">' + esc(cap(CATLBL[p.cat] || p.cat || '')) + (p.tags && p.tags[0] && p.tags[0].toLowerCase() !== String(CATLBL[p.cat] || p.cat).toLowerCase() ? ' · ' + esc(p.tags[0]) : '') + '</p>' +
      '<p>' + esc(p.desc) + '</p>' +
      (tags ? '<ul class="tags" aria-label="Topik">' + tags + '</ul>' : '') +
      (links ? '<div class="pc-links">' + links + '</div>' : '') + more + '</div></article>';
  }

  function render() {
    var grid = $('grid');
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
    var btns = document.querySelectorAll('.chipbtn[data-f]');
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
    var ul = $('contact'), out = [];
    if (!ul) return;
    var wa = String(s.wa || '').replace(/\D/g, '');
    function btn(label, href, title, ext) { return '<li><a class="btn" href="' + href + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + ' title="' + esc(title) + '">' + label + '</a></li>'; }
    if (wa) out.push(btn('Chat WhatsApp', 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Halo AIFesta Digital Hub, saya mau tanya soal layanan web, desain, atau aplikasi.'), 'WhatsApp', true));
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email || '')) out.push(btn('Kirim email', 'mailto:' + esc(s.email) + '?subject=' + encodeURIComponent('Tanya layanan AIFesta Digital Hub'), s.email, false));
    var ig = String(s.instagram || '').replace(/[^\w.]/g, '');
    if (ig) out.push(btn('Lihat Instagram', 'https://instagram.com/' + ig, '@' + ig, true));
    var li = /^https:\/\/(www\.)?linkedin\.com\/in\/[\w\-%]+\/?$/.test(String(s.linkedin || '')) ? s.linkedin : '';
    if (li) out.push(btn('Lihat LinkedIn', li, 'LinkedIn', true));
    ul.innerHTML = out.length ? out.join('') : '<li>Kontak akan ditampilkan di sini setelah diisi.</li>';
  }

  /* ---------- contoh hasil + ulasan ---------- */
  function renderContoh(D) {
    var G = $('contohG'); if (!G || !D || !D.items) return;
    var dm = D.dummy !== false;
    var sub = $('contohSub'); if (sub) sub.textContent = 'Hasil kerja kami, dari logo dan cetak sampai CV dan company profile.';
    var F = $('contohF'), cur = 'all';
    F.innerHTML = D.cats.map(function (c) { return '<button type="button" class="chipbtn" data-c="' + esc(c.id) + '" aria-pressed="' + (c.id === 'all') + '">' + esc(c.label) + '</button>'; }).join('');
    function draw() {
      G.innerHTML = D.items.filter(function (x) { return cur === 'all' || x.cat === cur; }).map(function (x) {
        var at = x.studi ? ' data-studi="' + esc(x.studi) + '"' : ' data-simple="' + esc(x.img) + '" data-t="' + esc(x.title) + '" data-d="' + esc(x.desc) + '"';
        return '<figure class="cx" tabindex="0" role="button" aria-label="Buka ' + esc(x.title) + '"' + at + '><img src="' + esc(x.img) + '" alt="Contoh ' + esc(x.title) + '" loading="lazy" width="800" height="600">' +
          '<figcaption><b>' + esc(x.title) + '</b><span>' + esc(x.desc) + '</span></figcaption></figure>';
      }).join('');
      var R = $('ulasanG'), H = $('ulasanH');
      if (dm) { if (R) R.innerHTML = ''; if (H) H.hidden = true; return; }
      var rs = (D.ulasan || []).filter(function (r) { return !r.cat || cur === 'all' || r.cat === cur; });
      if (!rs.length) rs = D.ulasan || [];
      R.innerHTML = rs.map(function (r) {
        return '<blockquote class="rvw">' + (r.stars ? '<p class="rvw-st" aria-label="' + r.stars + ' dari 5 bintang">' + '★★★★★'.slice(0, r.stars) + '</p>' : '') + '<p>' + esc(r.text) + '</p><footer><b>' + esc(r.name) + '</b> <span>' + esc(r.role) + '</span></footer></blockquote>';
      }).join('') + (D.ulasanNote ? '<p class="rvw-note">' + esc(D.ulasanNote) + '</p>' : '');
    }
    F.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]'); if (!b) return; cur = b.getAttribute('data-c');
      F.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      draw();
    });
    draw();
  }

  /* ---------- harga ---------- */
  function rp(n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); }
  function renderHitung(P, wa) {
    var box = $('hitung'); if (!box || !P.addons) return;
    var bases = [];
    P.groups.forEach(function (g) { g.items.forEach(function (it) { if (g.id !== 'hosting') bases.push({ id: bases.length, g: g.title, it: it }); }); });
    var opts = '<option value="-1">Tanpa paket dasar (hanya tambahan)</option>';
    var cur = '', open = false;
    bases.forEach(function (b) {
      if (b.g !== cur) { if (open) opts += '</optgroup>'; opts += '<optgroup label="' + esc(b.g) + '">'; cur = b.g; open = true; }
      opts += '<option value="' + b.id + '">' + esc(b.it.name) + ' (' + (b.it.from ? 'mulai ' : '') + rp(b.it.price) + ')</option>';
    });
    if (open) opts += '</optgroup>';
    var gr = {}, order = [];
    P.addons.forEach(function (a) { if (!gr[a.group]) { gr[a.group] = []; order.push(a.group); } gr[a.group].push(a); });
    var list = order.map(function (g) {
      return '<fieldset class="ad-g"><legend>' + esc(g) + '</legend>' + gr[g].map(function (a) {
        var pr = a.pct ? '+' + a.pct + '% ' + esc(a.unit) : (a.unit === 'mulai dari' ? 'mulai ' + rp(a.price) : rp(a.price) + ' <small>' + esc(a.unit) + '</small>');
        return '<div class="ad"><label class="ad-l"><input type="checkbox" data-a="' + esc(a.id) + '"><span class="ad-t"><b>' + esc(a.name) + '</b><small>' + esc(a.desc) + '</small></span><span class="ad-p">' + pr + '</span></label>' +
          (a.qty ? '<input class="ad-q" type="number" min="1" max="20" value="1" data-q="' + esc(a.id) + '" aria-label="Jumlah ' + esc(a.name) + '">' : '<span class="ad-q0" aria-hidden="true"></span>') + '</div>';
      }).join('') + '</fieldset>';
    }).join('');
    box.innerHTML = '<div class="calc-f"><label class="calc-sel"><span>Paket dasar</span><select id="calcBase">' + opts + '</select></label>' + list + '</div>' +
      '<aside class="calc-s" aria-live="polite"><h4>Ringkasan estimasi</h4><div id="calcRows"></div><div class="calc-t"><span>Total perkiraan</span><b id="calcTot">Rp 0</b></div>' +
      (wa ? '<a class="btn" id="calcWa" href="#" target="_blank" rel="noopener noreferrer">Kirim estimasi lewat WhatsApp</a>' : '') + '<p class="calc-n calc-n-b" id="calcNote"></p></aside>';
    function calc() {
      var bi = +$('calcBase').value, base = bi >= 0 ? bases[bi].it : null, bp = base ? base.price : 0, rows = [], tot = bp, lines = [], fromAny = !!(base && base.from);
      if (base) { rows.push([base.name, bp]); lines.push('- ' + base.name + (base.from ? ' (mulai ' : ' (') + rp(bp) + ')'); }
      P.addons.forEach(function (a) {
        var c = box.querySelector('input[data-a="' + a.id + '"]'); if (!c || !c.checked) return;
        var q = 1, qi = box.querySelector('input[data-q="' + a.id + '"]'); if (qi) q = Math.max(1, Math.min(20, parseInt(qi.value, 10) || 1));
        var amt = a.pct ? Math.round(bp * a.pct / 100 / 1000) * 1000 : a.price * q;
        if (a.pct && !bp) { rows.push([a.name + ' (pilih paket dulu)', 0]); return; }
        if (a.unit === 'mulai dari') fromAny = true;
        rows.push([a.name + (q > 1 ? ' x' + q : ''), amt]); tot += amt; lines.push('- ' + a.name + (q > 1 ? ' x' + q : '') + ' (' + rp(amt) + ')');
      });
      $('calcRows').innerHTML = rows.length ? rows.map(function (r) { return '<div class="calc-r"><span>' + esc(r[0]) + '</span><b>' + rp(r[1]) + '</b></div>'; }).join('') : '<p class="calc-n">Belum ada yang dipilih.</p>';
      $('calcTot').textContent = rp(tot);
      $('calcNote').textContent = fromAny ? 'Ada item "mulai dari", jadi total bisa naik sesuai kebutuhan.' : 'Perkiraan, belum termasuk biaya cetak atau biaya pihak ketiga.';
      var w = $('calcWa'); if (w) w.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent('Halo AIFesta Digital Hub, saya hitung estimasi di situs:\n' + (lines.join('\n') || '(belum memilih)') + '\nTotal perkiraan: ' + rp(tot) + '\nBoleh dibahas?');
    }
    box.addEventListener('input', calc); box.addEventListener('change', calc); calc();
  }

  function renderPaket(P, site) {
    var box = $('paket'); if (!box || !P || !P.groups) return;
    var wa = String((site && site.wa) || '').replace(/\D/g, '');
    box.innerHTML = P.groups.map(function (g) {
      var cards = g.items.map(function (it) {
        var msg = encodeURIComponent('Halo AIFesta Digital Hub, saya tertarik dengan ' + it.name + '. Boleh tanya detailnya?');
        var cta = wa ? '<a class="btn btn-sm" href="https://wa.me/' + wa + '?text=' + msg + '" target="_blank" rel="noopener noreferrer">Tanya lewat WhatsApp</a>' : '';
        return '<article class="pk' + (it.pop ? ' pop' : '') + '">' + (it.pop ? '<span class="pk-flag">Paling dipilih</span>' : '') +
          '<h4>' + esc(it.name) + '</h4>' +
          '<div class="pk-price">' + (it.from ? '<small class="pk-from">mulai dari</small>' : '<small class="pk-from">harga</small>') +
          '<div class="pk-amt"><b>' + rp(it.price) + '</b>' + (it.was > it.price ? '<s class="pk-was">' + rp(it.was) + '</s><span class="pk-off">-' + Math.round((1 - it.price / it.was) * 100) + '%</span>' : '') + '</div>' +
          '<small class="pk-unit">' + esc(it.unit) + '</small></div>' +
          '<p class="pk-desc">' + esc(it.desc) + '</p>' +
          '<ul>' + (it.bullets || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
          (it.detail ? '<details class="pk-det"><summary>Lihat detail</summary><dl>' + it.detail.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl></details>' : '') + cta + '</article>';
      }).join('');
      return '<div class="pk-group"><h3 class="h-sm">' + esc(g.title) + '</h3><p class="pk-gnote">' + esc(g.note || '') + '</p><div class="pk-grid">' + cards + '</div></div>';
    }).join('');
    renderHitung(P, wa);
    var li = function (a) { return (a || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join(''); };
    var ar = $('aturanRevisi'); if (ar) ar.innerHTML = li(P.aturanRevisi);
    var ab = $('aturanBayar'); if (ab) ab.innerHTML = li(P.aturanBayar);
    var n = $('paketNote'); if (n) n.innerHTML = (P.catatan || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
  }

  /* ---------- layar monitor 3D ---------- */
  var swapTok = 0, preloaded = false, cache = {};
  function ready(u) {
    if (cache[u]) return cache[u];
    return cache[u] = new Promise(function (res) { var i = new Image(); i.onload = i.onerror = function () { res(); }; i.src = u; });
  }
  function showScreen(i, manual) {
    if (!items.length) return;
    cur = (i + items.length) % items.length;
    var p = items[cur], scr = $('screen');
    $('ms-h').textContent = p.short || p.title;
    var d = String(p.desc || '');
    $('ms-p').textContent = (STATUS[p.status] || 'Rencana') + '. ' + (d.length > 78 ? d.slice(0, 76) + '…' : d);
    var im = $('ms-img'), src = p.imgD || p.img, safe = src && /^(assets\/|\.\/assets\/)[\w\-./]+$/.test(src);
    var pm = $('pm-img'), ps = $('pscreen');
    var mok = !!(pm && p.imgM && /^assets\/[\w\-./]+$/.test(p.imgM));
    var tok = ++swapTok;
    /* tampilkan monitor dan HP sekaligus setelah keduanya siap, supaya HP tidak telat */
    Promise.all([safe ? ready(src) : 0, mok ? ready(p.imgM) : 0]).then(function () {
      if (tok !== swapTok) return;
      if (safe) { im.src = src; im.alt = 'Tampilan situs ' + p.title; im.hidden = false; } else { im.hidden = true; im.removeAttribute('src'); }
      scr.classList.toggle('hasimg', !!safe);
      if (pm) { if (mok) { pm.src = p.imgM; pm.alt = 'Tampilan HP ' + p.title; pm.hidden = false; } else { pm.hidden = true; pm.removeAttribute('src'); } ps.classList.toggle('hasimg', mok); }
      if (!reduce) { scr.classList.remove('swap'); void scr.offsetWidth; scr.classList.add('swap'); }
    });
    if (!preloaded) { preloaded = true; setTimeout(function () { items.forEach(function (q) { [q.imgD || q.img, q.imgM].forEach(function (u) { if (u && /^assets\/[\w\-./]+$/.test(u)) ready(u); }); }); }, 1200); }
    $('now').textContent = p.title;
    document.querySelectorAll('.tab').forEach(function (t, k) { t.setAttribute('aria-pressed', k === cur ? 'true' : 'false'); });
    if (manual && auto) { clearInterval(auto); auto = null; }
  }
  function buildTabs() {
    var box = $('tabs');
    box.innerHTML = items.map(function (p, k) {
      return '<button type="button" class="tab" data-i="' + k + '" aria-pressed="' + (k === 0) + '">' + esc(p.short || p.title) + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.tab'); if (b) showScreen(+b.getAttribute('data-i'), true);
    });
  }

  /* ---------- putar monitor dengan geser, atau ikuti kursor ---------- */
  function initStage() {
    var stage = $('stage'), scene = $('scene'), hero = $('herosec');
    if (!stage || !scene) return;
    var rx = 7, ry = -16, vel = 0, drag = false, lx = 0, ly = 0, raf = 0, moved = 0;
    function apply() { scene.style.setProperty('--rx', rx.toFixed(1) + 'deg'); scene.style.setProperty('--ry', ry.toFixed(1) + 'deg'); }
    function spin() {
      if (drag) return;
      ry = clamp(ry + vel, -70, 70); vel *= 0.9; apply();
      if (Math.abs(vel) > 0.05) raf = requestAnimationFrame(spin);
    }
    stage.addEventListener('pointerdown', function (e) {
      drag = true; moved = 0; lx = e.clientX; ly = e.clientY; vel = 0; cancelAnimationFrame(raf);
      stage.classList.add('drag');
      try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
      ry = clamp(ry + dx * 0.45, -70, 70); rx = clamp(rx - dy * 0.25, -22, 24); vel = dx * 0.12; apply();
    });
    function end() { if (!drag) return; drag = false; stage.classList.remove('drag'); if (!reduce) raf = requestAnimationFrame(spin); }
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
    stage.addEventListener('dblclick', function () { rx = 7; ry = -16; vel = 0; apply(); });
    /* kursor di atas hero: miringkan pelan, hanya saat tidak sedang menggeser */
    if (hero && canHover && !reduce) hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (drag || vel) return;
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      ry = -16 + x * 22; rx = 7 - y * 14; apply();
    });
  }

  /* ---------- Fesa: mata mengikuti kursor, klik untuk sapa dan konfeti ---------- */
  var MSG = [
    'Halo, aku Fesa!',
    'Mau bikin web? Klik "Hubungi kami".',
    'Coba geser monitornya, bisa diputar.',
    'Aku sambil dengar musik.',
    'Pilih layar di bawah monitor untuk lihat karya.',
    'Festa dimulai!',
    'Mau tanya soal karya? Tekan Tanya Fesa di pojok.'
  ];
  var COL = ['#0052FF', '#00E5FF', '#F8FAFC', '#8994A5'];
  function confetti(x, y, n) {
    if (reduce) return;
    for (var i = 0; i < n; i++) {
      var el = document.createElement('i'); el.className = 'confetti';
      el.style.background = COL[i % COL.length];
      document.body.appendChild(el);
      var a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 150;
      var anim = el.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0deg)', opacity: 1 },
        { transform: 'translate(' + (x + Math.cos(a) * d) + 'px,' + (y + Math.sin(a) * d - 60) + 'px) rotate(' + (Math.random() * 720) + 'deg)', opacity: 1, offset: 0.55 },
        { transform: 'translate(' + (x + Math.cos(a) * d * 1.15) + 'px,' + (y + Math.sin(a) * d + 160) + 'px) rotate(' + (Math.random() * 900) + 'deg)', opacity: 0 }
      ], { duration: 1100 + Math.random() * 600, easing: 'cubic-bezier(.2,.7,.3,1)' });
      anim.onfinish = (function (e) { return function () { e.remove(); }; })(el);
    }
  }
  var festiSay = function () {};
  var KMSG = ['Halo! Aku Festi, penjaga AIFesta LearnHub.', 'Latihan soal dari TK sampai tes kerja, gratis dan tanpa akun.', 'Mau coba simulasi CPNS atau bikin CV ATS? Ada di LearnHub.', 'Aku jago soal pola bilangan lho!'];
  function initFesti() {
    var b = $('festi'), bub = $('bubbleK'), t;
    if (!b || !bub) return;
    festiSay = function (txt) {
      bub.textContent = txt; bub.classList.add('on'); b.classList.remove('hop'); void b.offsetWidth; if (!reduce) b.classList.add('hop');
      clearTimeout(t); t = setTimeout(function () { bub.classList.remove('on'); }, 3800);
    };
    b.addEventListener('click', function () {
      festiSay(KMSG[Math.floor(Math.random() * KMSG.length)]);
      setTimeout(function () { fesaSay && fesaSay('Festi, kenalan sama tamunya dong!'); }, 900);
      setTimeout(function () { tidoSay('Hoaam… hai Festi.'); }, 2000);
    });
    setTimeout(function () { festiSay('Halo! Aku Festi si Kancil.'); }, 6600);
  }
  var tidoSay = function () {};
  function initTido() {
    var b = $('tido'), bub = $('bubbleT'), t;
    if (!b || !bub) return;
    tidoSay = function (txt) {
      bub.textContent = txt; bub.classList.add('on'); b.classList.remove('hop'); void b.offsetWidth; if (!reduce) b.classList.add('hop');
      clearTimeout(t); t = setTimeout(function () { bub.classList.remove('on'); }, 3600);
    };
    b.addEventListener('click', function () {
      tidoSay(TMSG[Math.floor(Math.random() * TMSG.length)]);
      setTimeout(function () { fesaSay && fesaSay('Tido, jangan tidur lagi!'); }, 900);
    });
    setTimeout(function () { tidoSay('Hoaam… hai Fesa.'); }, 2600);
  }
  var TMSG = ['Hoaam… aku jaga EwoksAcademy.', 'Belajar investasi pelan-pelan aja ya.', 'Ini edukasi, bukan saran beli atau jual.', 'Fesa yang bangun situs, aku yang jaga kelas.'];
  var fesaSay;
  function initFesa() {
    var btn = $('fesa'), bub = $('bubble'), eyes = $('eyes'), n = 0, t1, t2;
    if (!btn) return;
    if (canHover && !reduce) document.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect(); if (!r.width) return;
      var cx = r.left + r.width / 2, cy = r.top + r.height * 0.42;
      var dx = e.clientX - cx, dy = e.clientY - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      eyes.style.transform = 'translate(' + (dx / d * 8 * k).toFixed(1) + 'px,' + (dy / d * 6 * k).toFixed(1) + 'px)';
    }, { passive: true });
    function say(txt) {
      bub.textContent = txt; bub.classList.add('on');
      clearTimeout(t1); t1 = setTimeout(function () { bub.classList.remove('on'); }, 3800);
    }
    fesaSay = say;
    btn.addEventListener('click', function () {
      n++;
      var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 3;
      say(MSG[n % MSG.length]);
      if (n % 2 === 0) setTimeout(function () { tidoSay('Hai juga, Fesa!'); }, 1100);
      btn.classList.add('happy'); clearTimeout(t2); t2 = setTimeout(function () { btn.classList.remove('happy'); }, 1300);
      confetti(x, y, 26);
      if (n % 5 === 0) {
        confetti(x, y, 40); setTimeout(function () { confetti(window.innerWidth * 0.7, 140, 40); }, 250);
        document.body.classList.add('party'); setTimeout(function () { document.body.classList.remove('party'); }, 2600);
        say('Mode pesta!');
      }
    });
    setTimeout(function () { say(MSG[0]); }, 1400);
  }

  /* ---------- kartu miring, tombol magnet, muncul saat scroll ---------- */
  function initTilt() {
    var grid = $('grid');
    if (!grid || reduce || !canHover) return;
    grid.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.pc'); if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--tx', ((y - 0.5) * -8).toFixed(1) + 'deg'); c.style.setProperty('--ty', ((x - 0.5) * 10).toFixed(1) + 'deg');
      c.style.setProperty('--gx', (x * 100).toFixed(0) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
    });
    grid.addEventListener('pointerout', function (e) {
      var c = e.target.closest && e.target.closest('.pc');
      if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--tx'); c.style.removeProperty('--ty'); }
    });
  }
  function initMagnet() {
    if (reduce || !canHover) return;
    document.querySelectorAll('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.12).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.2).toFixed(1) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }
  function initReveal() {
    var els = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () { els.forEach(function (e) { e.classList.add('in'); }); }, 4000); /* jaga-jaga: konten tidak boleh tetap tersembunyi */
  }

  /* taman bermain: maskot diseret ke perosotan, jungkat-jungkit, atau ayunan; bola bisa ditendang */
  function initPlay() {
    var area = $('play'); if (!area) return;
    var slide = area.querySelector('.eq-slide'), see = area.querySelector('.eq-see'), swing = area.querySelector('.eq-swing'), ground = area.querySelector('.park-ground'), ball = $('ball');
    var IDS = ['fesa', 'festi', 'tido'];
    var SAY = { fesa: function (t) { fesaSay && fesaSay(t); }, festi: function (t) { festiSay(t); }, tido: function (t) { tidoSay(t); } };
    var PAIR = {
      'fesa-festi': [['fesa', 'Festi, ajarin aku pola bilangan dong!'], ['festi', 'Boleh! Siapkan pensilmu.']],
      'fesa-tido': [['fesa', 'Tido, bangun, ada tamu!'], ['tido', 'Hoaam… lima menit lagi.']],
      'festi-tido': [['festi', 'Tido, mau latihan soal bareng?'], ['tido', 'Nanti ya, aku lagi mimpi chart.']]
    };
    var ON = { fesa: ['Wiii, tinggi banget!', 'Seru! Lagi, lagi!'], festi: ['Pegangan yang kuat ya!', 'Hup! Naik ayunan.'], tido: ['Hoaam… empuk juga.', 'Ayunannya bikin ngantuk…'] };
    var st = {}, last = 0, tilt = 0, occ = { left: null, right: null }, swingOcc = null, seat = null;
    function rel(el) { var a = area.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - a.left, t: r.top - a.top, w: r.width, h: r.height }; }
    function W(id) { return $(id).parentNode; }
    function put(w, x, y, snap) {
      var A = area.getBoundingClientRect(), r = w.getBoundingClientRect();
      x = Math.max(0, Math.min(A.width - r.width, x)); y = Math.max(0, Math.min(A.height - r.height, y));
      if (snap && !reduce) { w.classList.add('snap'); setTimeout(function () { w.classList.remove('snap'); }, 700); }
      w.style.left = x + 'px'; w.style.top = y + 'px';
    }
    function gy(w) { return rel(ground).t - w.getBoundingClientRect().height + 12; }
    function release(id) {
      var w = W(id);
      if (occ.left === id) occ.left = null; if (occ.right === id) occ.right = null;
      if (swingOcc === id) { swingOcc = null; w.classList.remove('swinging'); w.style.transformOrigin = ''; swing.classList.remove('on'); }
      if (!occ.left && !occ.right) setTilt(0); else if (!occ.left || !occ.right) setTilt(occ.left ? -12 : 12);
      delete st[id];
    }
    function setTilt(d) { tilt = d; see.style.setProperty('--tilt', d + 'deg'); }
    function seatSee() {
      var s = rel(see), a = tilt * Math.PI / 180, L = 0.4 * s.w, cx = s.l + s.w / 2, cy = s.t + s.h * 0.55;
      ['left', 'right'].forEach(function (side) {
        var id = occ[side]; if (!id) return; var sg = side === 'left' ? -1 : 1, w = W(id), r = w.getBoundingClientRect();
        put(w, cx + sg * L * Math.cos(a) - r.width / 2, cy + sg * L * Math.sin(a) - r.height - 4, true);
      });
    }
    function onSwing(id) {
      var s = rel(swing), w = W(id), r = w.getBoundingClientRect(), top = s.t + s.h * 0.64 - r.height;
      if (swingOcc && swingOcc !== id) release(swingOcc);
      swingOcc = id; st[id] = 'swing';
      put(w, s.l + s.w / 2 - r.width / 2, top, true);
      if (!reduce) { w.style.transformOrigin = (r.width / 2) + 'px ' + (s.t + s.h * 0.1 - top) + 'px'; w.classList.add('swinging'); swing.classList.add('on'); }
    }
    function onSee(id, cx) {
      var s = rel(see), side = cx < s.l + s.w / 2 ? 'left' : 'right';
      if (occ[side] && occ[side] !== id) release(occ[side]);
      occ[side] = id; st[id] = 'see'; setTilt(side === 'left' ? -12 : 12); seatSee();
    }
    function onSlide(id) {
      var s = rel(slide), w = W(id), r = w.getBoundingClientRect(); st[id] = 'slide';
      put(w, s.l + s.w * 0.18 - r.width / 2, s.t + s.h * 0.34 - r.height, true);
      setTimeout(function () { if (st[id] === 'slide') { put(w, s.l + s.w * 0.86 - r.width / 2, gy(w), true); st[id] = 'ground'; } }, reduce ? 0 : 650);
    }
    function settle(id) {
      var w = W(id), r = rel(w), cx = r.l + r.w / 2, cy = r.t + r.h / 2, sl = rel(slide), se = rel(see), sw = rel(swing), hit = null;
      function inside(q, fx0, fy0, fx1, fy1) { return cx > q.l + q.w * fx0 && cx < q.l + q.w * fx1 && cy > q.t + q.h * fy0 && cy < q.t + q.h * fy1 + r.h * 0.3; }
      if (inside(sw, 0, -0.4, 1, 1)) hit = 'swing'; else if (inside(se, 0, -0.5, 1, 1)) hit = 'see'; else if (inside(sl, 0, -0.5, 0.45, 0.7)) hit = 'slide';
      if (hit === 'swing') onSwing(id); else if (hit === 'see') onSee(id, cx); else if (hit === 'slide') onSlide(id);
      else { st[id] = 'ground'; put(w, r.l, Math.min(r.t, gy(w)) < r.t ? gy(w) : r.t, true); if (r.t < gy(w) - 4) put(w, r.l, gy(w), true); }
      if (hit && ON[id]) SAY[id](ON[id][Math.floor(Math.random() * 2)]);
    }
    function near(id) {
      if (Date.now() - last < 5000) return;
      var w = W(id), a = w.getBoundingClientRect(), cx = a.left + a.width / 2, cy = a.top + a.height / 2;
      IDS.forEach(function (k) {
        if (k === id) return; var o = W(k).getBoundingClientRect();
        if (Math.hypot(cx - (o.left + o.width / 2), cy - (o.top + o.height / 2)) < 120) {
          var ln = PAIR[[id, k].sort().join('-')]; if (!ln) return; last = Date.now();
          SAY[ln[0][0]](ln[0][1]); setTimeout(function () { SAY[ln[1][0]](ln[1][1]); }, 1300);
        }
      });
    }
    function init() {
      var A = area.getBoundingClientRect();
      [['fesa', 0.27], ['festi', 0.35], ['tido', 0.7]].forEach(function (p) {
        var w = W(p[0]), r = w.getBoundingClientRect(); st[p[0]] = 'ground'; put(w, A.width * p[1] - r.width / 2, rel(ground).t - r.height + 12, false);
      });
    }
    IDS.forEach(function (id) {
      var b = $(id), w = b.parentNode, sx, sy, ox, oy, moved = false, drag = false;
      b.addEventListener('pointerdown', function (e) {
        if (e.button > 0) return; drag = true; moved = false; sx = e.clientX; sy = e.clientY;
        var r = rel(w); ox = r.l; oy = r.t; b.setPointerCapture(e.pointerId);
      });
      b.addEventListener('pointermove', function (e) {
        if (!drag) return; var dx = e.clientX - sx, dy = e.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 6) return;
        if (!moved) { moved = true; release(id); w.classList.remove('swinging'); w.style.transformOrigin = ''; b.classList.add('drag'); w.classList.add('drag-wrap'); }
        put(w, ox + dx, oy + dy, false);
      });
      function end() {
        if (!drag) return; drag = false;
        if (moved) { b.classList.remove('drag'); w.classList.remove('drag-wrap'); settle(id); setTimeout(function () { near(id); }, 700); }
      }
      b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
      b.addEventListener('click', function (e) { if (moved) { e.stopImmediatePropagation(); moved = false; } }, true);
      b.addEventListener('keydown', function (e) {
        var d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -40], ArrowDown: [0, 16] }[e.key]; if (!d) return;
        e.preventDefault(); var r = rel(w); release(id); put(w, r.l + d[0], r.t + d[1], false); settle(id); near(id);
      });
    });
    if (ball) ball.addEventListener('click', function () {
      ball.classList.remove('kick'); void ball.offsetWidth; if (!reduce) ball.classList.add('kick');
      var who = IDS[Math.floor(Math.random() * 3)]; SAY[who](['Gol!', 'Tendangan bagus!', 'Tangkap bolanya!'][Math.floor(Math.random() * 3)]);
    });
    /* hanya satu gelembung ucapan yang tampil */
    if (window.MutationObserver) new MutationObserver(function (ms) {
      ms.forEach(function (r) { var el = r.target; if (el.classList && el.classList.contains('on')) area.querySelectorAll('.bubble.on').forEach(function (o) { if (o !== el) o.classList.remove('on'); }); });
    }).observe(area, { attributes: true, attributeFilter: ['class'], subtree: true });
    var rt; window.addEventListener('resize', function () {
      clearTimeout(rt); rt = setTimeout(function () {
        IDS.forEach(function (id) { var s0 = st[id]; if (s0 === 'swing') onSwing(id); else if (s0 === 'see') seatSee(); else if (s0 !== 'slide') { var w = W(id), r = rel(w); put(w, r.l, gy(w), false); } });
      }, 150);
    });
    init(); setTimeout(init, 600);
  }

  function initDuo() {
    if (!$('duo')) return;
    /* [pembicara f=Fesa k=Festi t=Tido, teks, Tido berbaju profesor?, papan] */
    var L = [
      ['f', 'Halo semuanya! Ada tamu yang lagi lihat karya kita. Festi, Tido, kenalan yuk.', 0, ''],
      ['k', 'Halo! Aku Festi si Kancil, penjaga AIFesta LearnHub. Di situsku orang latihan soal dari TK sampai tes kerja, gratis dan tanpa akun.', 0, ''],
      ['t', 'Hoaam… aku Tido, jaga EwoksAcademy. Aku tadi mimpi chart naik terus.', 0, ''],
      ['f', 'Festi, coba kasih contoh soal latihan ke tamu.', 0, ''],
      ['k', 'Siap! 81, 27, 9, 3, berikutnya berapa? Polanya dibagi 3 tiap langkah, jadi jawabannya 1.', 0, 'kuis'],
      ['f', 'Pas! Tido, sekarang giliranmu. IHSG itu apa sih?', 0, ''],
      ['t', 'Baik, perhatikan! IHSG itu indeks gabungan seluruh saham di Bursa Efek Indonesia. Naik turunnya menggambarkan arah pasar secara umum.', 1, 'ihsg'],
      ['t', 'Ingat, indeks bukan satu saham. IHSG naik tidak berarti semua saham ikut naik.', 1, 'ihsg'],
      ['k', 'Kalau angka BI Rate atau kurs, boleh asal ambil dari mana saja?', 1, ''],
      ['t', 'Jangan. Cek ke sumber resmi seperti BI atau BEI, dan catat tanggal datanya.', 1, 'cek'],
      ['f', 'Kalau bagianku: bikin web yang rapi, cepat di HP, dan tampilannya konsisten. Tiga situs kalian lahir di sini.', 0, ''],
      ['t', 'Dan aku bantu edukasinya, bukan saran beli atau jual. Hoaam… tim yang pas.', 0, ''],
      ['k', 'Yuk, mampir ke LearnHub atau EwoksAcademy lewat tombol di bawah!', 0, '']
    ];
    var NAME = { f: 'Fesa', k: 'Festi', t: 'Tido' };
    var box = $('duoB'), who = $('duoWho'), txt = $('duoTxt'), sr = $('duoSr'), btn = $('duoNext'), bd = $('duoBd'), tn = $('duoTn');
    var fig = { f: $('duoF'), k: $('duoK'), t: $('duoT') }, ct = fig.t, i = -1, typing = null, wait = null, full = '', pos = 0, vis = false;
    if (!box || !btn || !fig.f || !fig.k || !ct) return;
    function stopSpeak() { for (var k in fig) fig[k].classList.remove('speak'); box.classList.remove('caret'); }
    function done() { clearInterval(typing); typing = null; txt.textContent = full; stopSpeak(); sr.textContent = full; schedule(); }
    function schedule() { clearTimeout(wait); if (!reduce && vis) wait = setTimeout(function () { show(i + 1); }, 6500); }
    function show(n) {
      clearInterval(typing); clearTimeout(wait);
      i = (n + L.length) % L.length; var l = L[i], s = l[0];
      var prof = !!l[2];
      if (ct.classList.contains('prof') !== prof) { ct.classList.toggle('prof', prof); tn.textContent = prof ? 'Prof. Tido' : 'Tido'; if (!reduce) { ct.classList.remove('pf'); void ct.offsetWidth; ct.classList.add('pf'); } }
      bd.dataset.b = l[3]; bd.classList.toggle('on', !!l[3]);
      who.textContent = s === 't' && prof ? 'Prof. Tido' : NAME[s];
      box.classList.toggle('t', s === 't'); box.classList.toggle('k', s === 'k');
      stopSpeak(); full = l[1]; pos = 0;
      if (reduce) { txt.textContent = full; sr.textContent = full; return; }
      fig[s].classList.add('speak'); box.classList.add('caret'); txt.textContent = '';
      typing = setInterval(function () { pos += 1; txt.textContent = full.slice(0, pos); if (pos >= full.length) done(); }, 48);
    }
    btn.addEventListener('click', function () { if (typing) done(); else show(i + 1); });
    show(0);
    if ('IntersectionObserver' in window && !reduce) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (!vis) { clearTimeout(wait); } else if (!typing) schedule(); }).observe($('duo'));
  }

  if ($('yr')) $('yr').textContent = new Date().getFullYear();
  bindFilters(); initStage(); initFesa(); initTido(); initFesti(); initPlay(); initTilt(); initMagnet(); initReveal(); initDuo();
  if ($('grid')) loadJson('data/projects.json').then(function (j) {
    items = (j && j.items) || []; render();
    if (items.length) {
      buildTabs(); showScreen(0, false);
      if (!reduce) auto = setInterval(function () { showScreen(cur + 1, false); }, 4200);
    }
  }).catch(function () {
    $('grid').innerHTML = '<p class="empty">Daftar karya gagal dimuat. Buka situs ini lewat GitHub Pages atau server lokal, bukan dengan klik dua kali file HTML.</p>';
  });
  function renderCvStrip(D) {
    var S = $('cvStrip'); if (!S || !D || !D.items) return;
    var its = D.items.filter(function (x) { return x.strip; });
    if (!its.length) { S.parentNode.hidden = true; return; }
    var set = its.map(function (x) {
      return '<figure class="cvs-i" tabindex="0" role="button" aria-label="Buka ' + esc(x.title) + '" data-studi="' + esc(x.studi) + '"><img src="' + esc(x.img) + '" alt="' + esc(x.title) + '" loading="lazy" width="420" height="594"><figcaption>' + esc(x.title) + '</figcaption></figure>';
    }).join('');
    S.innerHTML = '<div class="cvs-t"><div class="cvs-s">' + set + '</div><div class="cvs-s" data-dup aria-hidden="true">' + set.replace(/tabindex="0" role="button"/g, 'tabindex="-1"') + '</div></div>';
    S.querySelector('.cvs-t').style.setProperty('--n', its.length);
  }
  loadJson('data/contoh.json').then(renderCvStrip).catch(function () {});
  loadJson('data/contoh.json').then(renderContoh).catch(function () { var g = $('contohG'); if (g) g.innerHTML = '<p class="empty">Contoh hasil belum bisa dimuat.</p>'; });
  loadJson('data/site.json').then(function (s) {
    renderContact(s);
    return loadJson('data/paket.json').then(function (P) { renderPaket(P, s); }).catch(function () {
      var b = $('paket'); if (b) b.innerHTML = '<p class="empty">Daftar harga belum bisa dimuat. Hubungi kami lewat bagian Kontak.</p>';
    });
  }).catch(function () { renderContact({}); });
})();
