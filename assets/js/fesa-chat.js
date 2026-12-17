/* Tanya Fesa: chat tentang AIFesta Digital Hub dan karyanya.
   Mode 1 (tanpa server): menjawab dari data/projects.json, data/knowledge.json, data/site.json.
   Mode 2 (opsional): bila site.json punya "chatApi" (Worker, lihat worker/), pertanyaan dikirim ke AI; bila gagal, jatuh ke mode 1. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var launcher = $('fchatBtn'), panel = $('fchat'), log = $('fchatLog'), form = $('fchatForm'), inp = $('fchatIn'), chips = $('fchatChips');
  if (!launcher || !panel) return;
  var DATA = null, loading = null, hist = [], busy = false;
  var STATUS = { live: 'Tayang', dev: 'Dikerjakan', plan: 'Rencana' };
  var STOP = 'yang di ke dari dan atau untuk apa itu ini aku kamu kak dong deh sih ya nih tuh aja saja bisa ada gak nggak tidak mau tolong jelasin jelaskan tentang soal dengan buat bikin gimana bagaimana kenapa siapa kapan'.split(' ');

  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9#+ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (loading) return loading;
    function j(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return {}; }); }
    loading = Promise.all([j('data/projects.json'), j('data/knowledge.json'), j('data/site.json'), j('data/paket.json')]).then(function (a) {
      DATA = { items: a[0].items || [], kb: a[1].entries || [], site: a[2] || {}, paket: a[3] || {} }; return DATA;
    });
    return loading;
  }
  function contactText(s) {
    var o = [];
    if (s.wa) o.push('WhatsApp ' + s.wa);
    if (s.email) o.push('email ' + s.email);
    if (s.instagram) o.push('Instagram @' + s.instagram);
    if (s.linkedin) o.push('LinkedIn ' + s.linkedin);
    if (s.kota) o.push('berbasis di ' + s.kota);
    return o.length ? 'Kamu bisa hubungi kami lewat ' + o.join(', ') + '.' : 'Kontak resmi belum diisi di situs ini, jadi aku belum bisa kasih nomor atau email. Aku tidak mau mengarang. Coba cek lagi nanti di bagian Kontak.';
  }
  function projAnswer(p) {
    var t = p.title + ' (' + (STATUS[p.status] || 'Rencana') + '). ' + p.desc;
    if (p.tags && p.tags.length) t += ' Teknologi/topik: ' + p.tags.join(', ') + '.';
    var links = [];
    if (p.url && /^https:\/\//.test(p.url)) links.push({ t: 'Buka ' + (p.short || p.title), u: p.url });
    if (p.status !== 'live') t += ' Statusnya belum tayang, jadi belum ada tautan untuk dibuka.';
    return { a: t, links: links };
  }
  /* cocok per kata: kata kunci pendek harus persis, yang panjang boleh berimbuhan di belakang (hubungi -> menghubungi tidak, tapi hubungi -> hubungimu ya) */
  function hit(n, k) { var t = ' ' + n; return k.length <= 3 ? (t + ' ').indexOf(' ' + k + ' ') >= 0 : t.indexOf(' ' + k) >= 0; }
  function rp(n) { return 'Rp ' + Number(n).toLocaleString('id-ID'); }
  function paketAnswer(n, words) {
    var gs = ((DATA.paket && DATA.paket.groups) || []).slice(), ask = /\b(harga|biaya|tarif|berapa|paket|bayar|budget)\b/.test(n), best = null, bs = 0;
    if (!gs.length) return null;
    var ad = (DATA.paket && DATA.paket.addons) || [];
    if (ad.length) gs = gs.concat([{ title: 'Tambahan', items: ad.map(function (a) { return { name: a.name, price: a.price || 0, pct: a.pct, unit: a.unit, desc: a.desc, from: a.unit === 'mulai dari', bullets: [] }; }) }]);
    gs.forEach(function (g) { g.items.forEach(function (it) {
      var hay = norm(it.name + ' ' + it.desc), nm = norm(it.name), s = 0;
      words.forEach(function (w) { if (w.length > 1 && (w.length > 2 ? hay.indexOf(w) >= 0 : (' ' + hay + ' ').indexOf(' ' + w + ' ') >= 0)) s += nm.indexOf(w) >= 0 ? 3 : 1; });
      if (s > bs) { bs = s; best = it; }
    }); });
    if (best && bs >= 3 && ask) {
      return { a: best.name + ': ' + (best.pct ? '+' + best.pct + '% ' : (best.from ? 'mulai ' : '') + rp(best.price) + ' ') + best.unit + '. ' + best.desc + (best.bullets && best.bullets.length ? ' Isinya: ' + best.bullets.slice(0, 4).join(', ') + '.' : '') + ' Harga final menyesuaikan kebutuhan.', links: [{ t: 'Lihat harga', u: '#harga' }] };
    }
    if (ask) {
      return { a: 'Garis besarnya: ' + gs.map(function (g) { var p = g.items.map(function (i) { return i.price; }); return g.title + ' mulai ' + rp(Math.min.apply(null, p)); }).join('; ') + '. Rinciannya ada di bagian Harga. Sebutkan layanannya (misalnya logo atau edit foto) kalau mau angka yang pas.', links: [{ t: 'Lihat harga', u: '#harga' }] };
    }
    return null;
  }
  function offline(q) {
    var d = DATA, n = norm(q), words = n.split(' ').filter(function (w) { return w.length > 1 && STOP.indexOf(w) < 0; });
    if (!n) return { a: 'Tulis dulu pertanyaannya ya.', links: [] };
    if (/^(hai|halo|hi|hello|hay|selamat pagi|selamat siang|selamat malam)\b/.test(n) && words.length < 3) return { a: 'Halo! Aku Fesa. Tanya apa saja soal AIFesta Digital Hub: layanan, karya, EwoksAcademy, maskot, atau cara memesan.', links: [] };
    if (/\b(makasih|terima kasih|thanks|thx)\b/.test(n)) return { a: 'Sama-sama! Kalau ada lagi yang mau ditanyakan, aku di sini.', links: [] };
    var pk = paketAnswer(n, words); if (pk) return pk;
    var best = null, bs = 0;
    d.items.forEach(function (p) {
      var hay = norm([p.title, p.short, p.desc, (p.tags || []).join(' '), p.cat, p.id].join(' ')), s = 0;
      words.forEach(function (w) { if (w.length > 2 && hay.indexOf(w) >= 0) s += (norm(p.title + ' ' + (p.short || '')).indexOf(w) >= 0 ? 3 : 1); });
      if (s > bs) { bs = s; best = { type: 'p', p: p }; }
    });
    d.kb.forEach(function (e) {
      var s = 0; (e.k || []).forEach(function (k) { if (hit(n, k)) s += 3 + (k.length > 5 ? 1 : 0); });
      if (s > bs) { bs = s; best = { type: 'k', e: e }; }
    });
    if (/\b(semua karya|daftar karya|portofolio|portfolio|proyek|project|karya)\b/.test(n) && bs < 6) {
      return { a: 'Karya yang tercatat: ' + d.items.map(function (p) { return p.title + ' (' + (STATUS[p.status] || 'Rencana') + ')'; }).join('; ') + '. Mau tahu detail yang mana?', links: [{ t: 'Lihat karya', u: '#karya' }] };
    }
    if (!best || bs < 2) return { a: 'Hmm, itu belum ada di data yang aku pegang, dan aku tidak mau menebak. Aku bisa jawab soal layanan, cara kerja, karya (' + d.items.map(function (p) { return p.short || p.title; }).join(', ') + '), maskot, brand, atau kontak.', links: [], miss: true };
    if (best.type === 'p') return projAnswer(best.p);
    var e = best.e, out = { a: e.a, links: e.links || [] };
    if (e.a === '@kontak') out.a = contactText(d.site);
    return out;
  }
  function ask(q) {
    var api = DATA.site.chatApi;
    if (api && /^https:\/\//.test(api)) {
      var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 15000);
      return fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl.signal, body: JSON.stringify({ q: q, history: hist.slice(-6) }) })
        .then(function (r) { clearTimeout(to); if (!r.ok) throw 0; return r.json(); })
        .then(function (j) { if (!j || !j.a) throw 0; return { a: String(j.a), links: [], ai: true }; })
        .catch(function () { return offline(q); });
    }
    return Promise.resolve(offline(q));
  }

  function bubble(who, text, links) {
    var el = document.createElement('div'); el.className = 'fm ' + who;
    var p = document.createElement('p'); p.textContent = text; el.appendChild(p);
    if (links && links.length) {
      var w = document.createElement('div'); w.className = 'fl';
      links.forEach(function (l) {
        var MAP = { '#tentang': 'tentang.html', '#layanan': 'layanan.html', '#contoh': 'layanan.html#contoh', '#harga': 'harga.html', '#duo': 'maskot.html', '#kontak': 'index.html#kontak', '#karya': 'index.html#karya' };
        if (MAP[l.u]) l = { t: l.t, u: MAP[l.u] };
        if (!/^(#|[a-z]+\.html(#[a-z]+)?$|https:\/\/)/.test(l.u)) return;
        var a = document.createElement('a'); a.href = l.u; a.textContent = l.t;
        if (/^https:/.test(l.u)) { a.target = '_blank'; a.rel = 'noopener'; } else a.addEventListener('click', function () { setOpen(false); });
        w.appendChild(a);
      });
      if (w.childNodes.length) el.appendChild(w);
    }
    log.appendChild(el); log.scrollTop = log.scrollHeight; return el;
  }
  function typeInto(el, text, done) {
    var p = el.querySelector('p');
    if (reduce) { p.textContent = text; done(); return; }
    var i = 0; p.textContent = '';
    var t = setInterval(function () { i += 2; p.textContent = text.slice(0, i); log.scrollTop = log.scrollHeight; if (i >= text.length) { clearInterval(t); done(); } }, 16);
  }
  function send(q) {
    q = String(q || '').trim().slice(0, 300); if (!q || busy) return;
    busy = true; bubble('u', q); hist.push({ r: 'u', t: q }); inp.value = '';
    var wait = document.createElement('div'); wait.className = 'fm f typing'; wait.innerHTML = '<span></span><span></span><span></span>'; wait.setAttribute('aria-label', 'Fesa sedang mengetik'); log.appendChild(wait); log.scrollTop = log.scrollHeight;
    document.body.classList.add('fesa-talk');
    var t0 = Date.now();
    load().then(function () { return ask(q); }).then(function (r) {
      var left = Math.max(0, 450 - (Date.now() - t0));
      setTimeout(function () {
        wait.remove();
        var el = bubble('f', '', r.links); el.querySelector('p').textContent = '';
        typeInto(el, r.a, function () { hist.push({ r: 'f', t: r.a }); busy = false; document.body.classList.remove('fesa-talk'); log.scrollTop = log.scrollHeight; if (r.miss) showChips(); });
      }, left);
    });
  }
  function showChips() { chips.hidden = false; }
  function setOpen(o) {
    panel.hidden = !o; launcher.setAttribute('aria-expanded', o ? 'true' : 'false'); document.body.classList.toggle('fchat-open', o);
    if (o) { load(); if (!log.childNodes.length) { bubble('f', 'Halo, aku Fesa! Tanya apa saja soal AIFesta Digital Hub dan karya-karyanya. Aku menjawab dari data yang ada di situs ini.'); } setTimeout(function () { inp.focus(); }, 50); }
    else launcher.focus();
  }
  launcher.addEventListener('click', function () { setOpen(panel.hidden); });
  $('fchatX').addEventListener('click', function () { setOpen(false); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  form.addEventListener('submit', function (e) { e.preventDefault(); send(inp.value); });
  chips.addEventListener('click', function (e) { var b = e.target.closest('button[data-q]'); if (b) send(b.getAttribute('data-q')); });
  window.askFesa = function (q) { setOpen(true); if (q) send(q); };
})();
