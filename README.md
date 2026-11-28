# AIFesta Digital Hub

Situs company profile dan portofolio AIFesta Digital Hub (web, desain, karya kreatif). Statis, tanpa build: HTML, CSS, dan JavaScript biasa. Adegan 3D di beranda dibuat dengan CSS 3D, tanpa library.

## Isi

| Berkas | Fungsi |
|---|---|
| `index.html` | Beranda: hero 3D, karya, layanan, tentang, kontak |
| `brand.html` | Panduan brand dan lembar maskot Fesa (depan, samping, belakang, ekspresi, pose) |
| `data/projects.json` | Daftar karya. Tambah karya di sini |
| `data/site.json` | Kontak (WhatsApp, email, Instagram, kota). Kolom kosong tidak ditampilkan |
| `assets/brand/` | Ikon dan maskot dalam SVG |
| `docs/prompt-gambar.md` | Prompt untuk membuat gambar realistis di generator gambar AI |

## Interaksi di beranda

- Monitor 3D bisa digeser untuk diputar (klik dua kali untuk mengembalikan). Pada layar sentuh, geser horizontal memutar dan geser vertikal tetap menggulir halaman.
- Tombol di bawah monitor mengganti isi layar sesuai karya di `data/projects.json` (nama pendek dari kolom `short`).
- Klik Fesa untuk sapaan dan konfeti. Klik lima kali memicu mode pesta. Matanya mengikuti kursor di perangkat dengan mouse.
- Kartu karya miring mengikuti kursor, tombol sedikit tertarik ke kursor, dan bagian bawah muncul saat digulir.
- Di hero, Tido ikut mampir di sisi kanan: klik Fesa dua kali, Tido membalas; klik Tido, Fesa menimpali.
- Bagian "Fesa & Tido": obrolan dua maskot (Fesa milik AIFesta Digital Hub, Tido milik Ewoks Academy, `assets/brand/tido.svg` diambil dari `mascot.js` Ewoks). Teks diketik, maskot yang bicara bergerak dan mulutnya membuka, Tido berganti baju profesor (toga, kacamata, penunjuk) saat menjelaskan IHSG dan sumber data, dengan papan mini. Lanjut otomatis atau lewat tombol; bila "kurangi gerakan", teks langsung tampil tanpa animasi.
- Pengguna dengan pengaturan "kurangi gerakan" mendapat versi tanpa animasi, konfeti, dan putaran otomatis.

## Menambah karya

Salin satu blok di `data/projects.json`, ubah isinya, simpan.

- `cat`: `web`, `app`, `desain`, atau `video` (menentukan tombol saringan).
- `status`: `live` (Tayang), `dev` (Dikerjakan), `plan` (Rencana). Jangan tulis `live` kalau belum tayang.
- `img`: path gambar di dalam `assets/`, misalnya `assets/img/ewoks.webp`. Boleh kosong.
- `url` dan `repo`: harus diawali `https://`. Boleh kosong.

Kategori Desain dan Video sekarang kosong dan menampilkan pesan "belum ada karya". Pesan itu hilang sendiri setelah ada karya dengan `cat` tersebut.

## Mengisi kontak

Isi `data/site.json`. `wa` berupa nomor tanpa tanda plus (contoh `628123456789`), `instagram` tanpa `@`. Selama kosong, bagian Kontak menampilkan pesan bahwa kontak belum diisi.

## Menjalankan dan menayangkan

Lokal: `python3 -m http.server 8000`, lalu buka `http://localhost:8000`. Jangan klik dua kali `index.html`, karena data JSON tidak bisa dimuat dari `file://`.

Tayang gratis: di GitHub, Settings, Pages, pilih branch `main` dan folder `/ (root)`. Alternatif: Cloudflare Pages.

## Belum diverifikasi

- Isi obrolan Fesa dan Tido hanya skrip tulisan, bukan AI sungguhan. Gambar `assets/img/ewoks.webp` adalah tangkapan layar tanggal 28 Nov 2026, perbarui bila tampilan Ewoks berubah.
- Tampilan hanya dites di Chromium (desktop 1280 px dan HP 375 px) tanpa jaringan, jadi huruf Google Fonts tidak ikut termuat saat tes. Cek di browser dan HP asli.
- Geser di layar sentuh asli dan kinerja animasi di HP murah belum dicoba; dites hanya dengan mouse di Chromium.
- Tampilan di Safari dan Firefox belum dicoba. CSS 3D dan properti `scale` modern didukung, tetapi belum diuji.
- Tidak memakai Three.js karena server paket diblokir di lingkungan pembuatnya. Kalau mau adegan 3D sungguhan (model, pencahayaan), Three.js bisa ditambahkan nanti.
- Gambar produk di panduan brand adalah ilustrasi vektor, bukan foto. Foto realistis dibuat lewat `docs/prompt-gambar.md`.

## Brand

Warna: Obsidian `#0D1117`, Pure Oxygen `#F8FAFC`, Cobalt `#0052FF`, Cyan `#00E5FF`, Graphite `#8994A5`. Huruf: Unbounded 700 (wordmark dan judul), Montserrat (teks), JetBrains Mono (label). Aturan lengkap ada di `brand.html`.
