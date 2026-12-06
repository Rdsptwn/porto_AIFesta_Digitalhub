/* Portofolio AIFesta Digital Hub. Data dari data/projects.json dan data/site.json. */
(function () {
  'use strict';
  var STATUS = { live: 'Tayang', dev: 'Dikerjakan', plan: 'Rencana' };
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
    var ul = $('contact'), out = [];
    var wa = String(s.wa || '').replace(/\D/g, '');
    if (wa) out.push('<li><a class="btn" href="https://wa.me/' + wa + '" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>');
    if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.email || '')) out.push('<li><a class="btn btn-ghost" href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></li>');
    var ig = String(s.instagram || '').replace(/[^\w.]/g, '');
    if (ig) out.push('<li><a class="btn btn-ghost" href="https://instagram.com/' + ig + '" target="_blank" rel="noopener noreferrer">@' + ig + '</a></li>');
    if (s.kota) out.push('<li>' + esc(s.kota) + '</li>');
    ul.innerHTML = out.length ? out.join('') : '<li>Kontak akan ditampilkan di sini setelah diisi.</li>';
  }

  /* ---------- layar monitor 3D ---------- */
  function showScreen(i, manual) {
    if (!items.length) return;
    cur = (i + items.length) % items.length;
    var p = items[cur], scr = $('screen');
    $('ms-h').textContent = p.short || p.title;
    var d = String(p.desc || '');
    $('ms-p').textContent = (STATUS[p.status] || 'Rencana') + '. ' + (d.length > 78 ? d.slice(0, 76) + '…' : d);
    var im = $('ms-img'), safe = p.img && /^(assets\/|\.\/assets\/)[\w\-./]+$/.test(p.img);
    if (safe) { im.src = p.img; im.alt = 'Tampilan situs ' + p.title; im.hidden = false; } else { im.hidden = true; im.removeAttribute('src'); }
    scr.classList.toggle('hasimg', !!safe);
    $('now').textContent = p.title;
    if (!reduce) { scr.classList.remove('swap'); void scr.offsetWidth; scr.classList.add('swap'); }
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

  /* taman bermain: maskot bisa diseret (mouse, sentuh, atau tombol panah) */
  function initPlay() {
    var area = $('play'); if (!area) return;
    var map = { fesa: ['fesa', function (t) { fesaSay && fesaSay(t); }], festi: ['festi', function (t) { festiSay(t); }], tido: ['tido', function (t) { tidoSay(t); }] };
    var PAIR = {
      'fesa-festi': [['fesa', 'Festi, ajarin aku pola bilangan dong!'], ['festi', 'Boleh! Siapkan pensilmu.']],
      'fesa-tido': [['fesa', 'Tido, bangun, ada tamu!'], ['tido', 'Hoaam… lima menit lagi.']],
      'festi-tido': [['festi', 'Tido, mau latihan soal bareng?'], ['tido', 'Nanti ya, aku lagi mimpi chart.']]
    };
    var last = 0;
    /* hanya satu gelembung ucapan yang tampil di taman bermain */
    if (window.MutationObserver) new MutationObserver(function (ms) {
      ms.forEach(function (r) { var el = r.target; if (el.classList.contains('on')) area.querySelectorAll('.bubble.on').forEach(function (o) { if (o !== el) o.classList.remove('on'); }); });
    }).observe(area, { attributes: true, attributeFilter: ['class'], subtree: true });
    function clamp(w, x, y) {
      var A = area.getBoundingClientRect(), r = w.getBoundingClientRect();
      return [Math.max(0, Math.min(A.width - r.width, x)), Math.max(0, Math.min(A.height - r.height, y))];
    }
    function place(w, x, y) { var c = clamp(w, x, y); w.style.left = c[0] + 'px'; w.style.top = c[1] + 'px'; }
    function near(w) {
      if (Date.now() - last < 5000) return;
      var rw = w.getBoundingClientRect(), cx = rw.left + rw.width / 2, cy = rw.top + rw.height / 2;
      ['fesa', 'festi', 'tido'].forEach(function (k) {
        var o = $(k).parentNode; if (o === w) return;
        var ro = o.getBoundingClientRect();
        if (Math.hypot(cx - (ro.left + ro.width / 2), cy - (ro.top + ro.height / 2)) < 120) {
          var me = w.firstElementChild.nextElementSibling.id, key = [me, k].sort().join('-'), ln = PAIR[key];
          if (!ln) return; last = Date.now();
          map[ln[0][0]][1](ln[0][1]); setTimeout(function () { map[ln[1][0]][1](ln[1][1]); }, 1300);
        }
      });
    }
    ['fesa', 'festi', 'tido'].forEach(function (id) {
      var b = $(id), w = b && b.parentNode, sx, sy, ox, oy, moved, drag = false;
      if (!b) return;
      b.addEventListener('pointerdown', function (e) {
        if (e.button > 0) return;
        drag = true; moved = false; sx = e.clientX; sy = e.clientY;
        var A = area.getBoundingClientRect(), r = w.getBoundingClientRect(); ox = r.left - A.left; oy = r.top - A.top;
        b.setPointerCapture(e.pointerId);
      });
      b.addEventListener('pointermove', function (e) {
        if (!drag) return;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (!moved && Math.hypot(dx, dy) < 6) return;
        if (!moved) { moved = true; b.classList.add('drag'); w.classList.add('drag-wrap'); }
        place(w, ox + dx, oy + dy);
      });
      function end() {
        if (!drag) return; drag = false;
        if (moved) { b.classList.remove('drag'); w.classList.remove('drag-wrap'); if (!reduce) { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); } near(w); }
      }
      b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
      /* klik sesudah geser jangan memicu sapaan/konfeti */
      b.addEventListener('click', function (e) { if (moved) { e.stopImmediatePropagation(); moved = false; } }, true);
      b.addEventListener('keydown', function (e) {
        var d = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]; if (!d) return;
        e.preventDefault(); var A = area.getBoundingClientRect(), r = w.getBoundingClientRect(); place(w, r.left - A.left + d[0], r.top - A.top + d[1]); near(w);
      });
    });
  }

  function initDuo() {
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
      ['f', 'Kalau bagianku: bikin web yang rapi, cepat di HP, dan tampilannya konsisten. Dua situs kalian lahir di sini.', 0, ''],
      ['t', 'Dan aku bantu edukasinya, bukan saran beli atau jual. Hoaam… tim yang pas.', 0, ''],
      ['k', 'Yuk, mampir ke LearnHub atau EwoksAcademy lewat tombol di bawah!', 0, '']
    ];
    var NAME = { f: 'Fesa', k: 'Festi', t: 'Tido' };
    var box = $('duoB'), who = $('duoWho'), txt = $('duoTxt'), sr = $('duoSr'), btn = $('duoNext'), bd = $('duoBd'), tn = $('duoTn');
    var fig = { f: $('duoF'), k: $('duoK'), t: $('duoT') }, ct = fig.t, i = -1, typing = null, wait = null, full = '', pos = 0, vis = false;
    if (!box || !btn || !fig.f || !fig.k || !ct) return;
    function stopSpeak() { for (var k in fig) fig[k].classList.remove('speak'); box.classList.remove('caret'); }
    function done() { clearInterval(typing); typing = null; txt.textContent = full; stopSpeak(); sr.textContent = full; schedule(); }
    function schedule() { clearTimeout(wait); if (!reduce && vis) wait = setTimeout(function () { show(i + 1); }, 2600); }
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
      typing = setInterval(function () { pos += 1; txt.textContent = full.slice(0, pos); if (pos >= full.length) done(); }, 24);
    }
    btn.addEventListener('click', function () { if (typing) done(); else show(i + 1); });
    show(0);
    if ('IntersectionObserver' in window && !reduce) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (!vis) { clearTimeout(wait); } else if (!typing) schedule(); }).observe($('duo'));
  }

  $('yr').textContent = new Date().getFullYear();
  bindFilters(); initStage(); initFesa(); initTido(); initFesti(); initPlay(); initTilt(); initMagnet(); initReveal(); initDuo();
  loadJson('data/projects.json').then(function (j) {
    items = (j && j.items) || []; render();
    if (items.length) {
      buildTabs(); showScreen(0, false);
      if (!reduce) auto = setInterval(function () { showScreen(cur + 1, false); }, 4200);
    }
  }).catch(function () {
    $('grid').innerHTML = '<p class="empty">Daftar karya gagal dimuat. Buka situs ini lewat GitHub Pages atau server lokal, bukan dengan klik dua kali file HTML.</p>';
  });
  loadJson('data/site.json').then(renderContact).catch(function () { renderContact({}); });
})();
