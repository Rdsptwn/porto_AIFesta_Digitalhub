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
| `data/knowledge.json` | Basis pengetahuan Fesa (tanya jawab). Tambah entri di sini |
| `assets/js/fesa-chat.js` | Chat "Tanya Fesa" |
| `worker/` | Worker AI opsional untuk Fesa (belum di-deploy), lihat `worker/README.md` |
| `docs/prompt-gambar.md` | Prompt untuk membuat gambar realistis di generator gambar AI |

## Interaksi di beranda

- Monitor 3D bisa digeser untuk diputar (klik dua kali untuk mengembalikan). Pada layar sentuh, geser horizontal memutar dan geser vertikal tetap menggulir halaman.
- Tombol di bawah monitor mengganti isi layar sesuai karya di `data/projects.json` (nama pendek dari kolom `short`).
- Taman bermain (lebar penuh, tepat di bawah hero): ada perosotan, jungkat-jungkit, ayunan, dan bola. Fesa, Festi, dan Tido bisa diseret (mouse, sentuh, atau tombol panah saat difokus). Dilepas di udara mereka jatuh ke tanah; dilepas di perosotan mereka meluncur, di jungkat-jungkit papannya miring, di ayunan mereka berayun. Dua maskot yang didekatkan saling menyapa, dan klik bola menendangnya.
- Klik Fesa untuk sapaan dan konfeti. Klik lima kali memicu mode pesta. Matanya mengikuti kursor di perangkat dengan mouse.
- Kartu karya miring mengikuti kursor, tombol sedikit tertarik ke kursor, dan bagian bawah muncul saat digulir.
- Di hero, Tido ikut mampir di sisi kanan: klik Fesa dua kali, Tido membalas; klik Tido, Fesa menimpali.
- Bagian "Fesa, Festi & Tido": obrolan tiga maskot (Fesa milik AIFesta Digital Hub, Festi si Kancil milik AIFesta LearnHub, Tido milik EwoksAcademy). `assets/brand/tido.svg` diambil dari `mascot.js` EwoksAcademy dan `assets/brand/festi.svg` dari `js/mascot.js` LearnHub. Teks diketik, maskot yang bicara bergerak dan mulutnya membuka, Tido berganti baju profesor (toga, kacamata, penunjuk) saat menjelaskan IHSG dan sumber data, dengan papan mini. Lanjut otomatis atau lewat tombol; bila "kurangi gerakan", teks langsung tampil tanpa animasi.
- Pengguna dengan pengaturan "kurangi gerakan" mendapat versi tanpa animasi, konfeti, dan putaran otomatis.

## Tanya Fesa (chatbot)

Tombol "Tanya Fesa" di pojok kanan bawah membuka obrolan. Fesa menjawab dari `data/projects.json`, `data/knowledge.json`, dan `data/site.json`, jadi karya baru yang ditambahkan ikut terjawab otomatis. Hal yang tidak ada di data dijawab "belum tahu", bukan dikarang. Kontak dan harga dijawab apa adanya: selama kosong, Fesa bilang belum diisi.

Mode ini memakai pencocokan kata kunci, bukan AI, jadi pertanyaan yang bunyinya jauh dari kata kunci bisa meleset. Untuk jawaban AI yang lebih luwes, deploy `worker/fesa-chat.js` lalu isi `chatApi` di `data/site.json` (langkah di `worker/README.md`). Bila Worker gagal, Fesa kembali ke mode kata kunci.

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

- Isi obrolan Fesa dan Tido hanya skrip tulisan, bukan AI sungguhan. Gambar `assets/img/ewoks.webp` (28 Nov 2026) dan `assets/img/learnhub.webp` (6 Des 2026) adalah tangkapan layar, perbarui bila tampilan EwoksAcademy berubah.
- Worker Fesa belum di-deploy dan belum dites; mode kata kunci sudah dites di Chromium. Fesa belum "tahu" hal di luar berkas data.
- Tampilan hanya dites di Chromium (desktop 1280 px dan HP 375 px) tanpa jaringan, jadi huruf Google Fonts tidak ikut termuat saat tes. Cek di browser dan HP asli.
- Geser di layar sentuh asli dan kinerja animasi di HP murah belum dicoba; dites hanya dengan mouse di Chromium.
- Tampilan di Safari dan Firefox belum dicoba. CSS 3D dan properti `scale` modern didukung, tetapi belum diuji.
- Tidak memakai Three.js karena server paket diblokir di lingkungan pembuatnya. Kalau mau adegan 3D sungguhan (model, pencahayaan), Three.js bisa ditambahkan nanti.
- Gambar produk di panduan brand adalah ilustrasi vektor, bukan foto. Foto realistis dibuat lewat `docs/prompt-gambar.md`.

## Brand

Warna: Obsidian `#0D1117`, Pure Oxygen `#F8FAFC`, Cobalt `#0052FF`, Cyan `#00E5FF`, Graphite `#8994A5`. Huruf: Unbounded 700 (wordmark dan judul), Montserrat (teks), JetBrains Mono (label). Aturan lengkap ada di `brand.html`.

## Harga (`data/paket.json`)
Bagian "Harga" di situs dan jawaban Fesa soal harga dibaca dari `data/paket.json`. Ubah angka di sana saja. Semua angka adalah **usulan awal**, belum pernah dipakai ke klien. Sebagai acuan: kisaran pasar 2026 dari [Next IT](https://next-it.co.id/blog/berapa-biaya-buat-website-profesional-di-2026-panduan-lengkap-untuk-pemilik-bisnis) (landing page Rp 3-8 jt, company profile Rp 8-25 jt, toko online Rp 25-100 jt, aplikasi custom Rp 100-500 jt) dan satu proposal agensi 2020 sebagai contoh isi paket. Harga paket web kita di bawah kisaran itu; Web Custom "mulai Rp 10 jt" hanya cocok untuk fitur sederhana. Maskot di situs adalah tambahan berbayar (Rp 1.000.000, usulan), bukan bagian paket. Biaya domain dan hosting Hostinger per klien belum diverifikasi.

### Acuan harga (dicek 16 Des 2026, harga "mulai dari" di halaman vendor)
Semua vendor ini berjualan online ke seluruh Indonesia. Tidak ada yang kuberhasilkan temukan khusus Bekasi/Tambun, jadi ini harga pasar nasional, bukan survei lokal.
- Desain (JasaDesain.co.id): banner Rp150rb, brosur Rp200rb, kartu nama Rp100rb, kemasan Rp150rb, backdrop/baliho Rp250rb, logo Rp249rb, feed IG Rp400rb per 9. Aprint Media: kartu nama Rp35rb, banner/spanduk Rp50rb, brosur Rp150rb, logo Rp500rb.
- Logo (apridesain.id): Rp350rb / Rp700rb / Rp2jt (dengan manual), maskot Rp1,5jt.
- Compro: apridesain Rp99-159rb per halaman (min. 6); nexavora Rp500rb (6 hal) / Rp1,5jt (12 hal) / Rp3jt (20 hal, PDF + presentasi).
- Edit foto (Gitech Studio): retouch ringan Rp10-25rb, edit produk Rp12-35rb, ganti background Rp15-30rb, manipulasi Rp50-150rb.
- Edit video (Kampus Creative): Rp100-150rb per video, minimal 10 video per paket.

## Contoh hasil dan ulasan (`data/contoh.json`)
12 gambar di `assets/img/contoh/*.webp` adalah **contoh gaya untuk merek fiktif** (Kopi Senja, Laundry Kilat, Rafi Pratama, dst.), dirender dari HTML/CSS, bukan karya klien. Foto sebelum/sesudah memakai ilustrasi botol, bukan foto asli. Ulasan di `contoh.json` adalah **dummy** dan sengaja tidak ditampilkan selama `"dummy": true`. Setelah ada ulasan klien asli (dengan izin), ganti isinya lalu ubah `dummy` menjadi `false`. Untuk memasang karya asli, ganti `img` dan `title` item.

### Tambahan, revisi, dan kalkulator
`data/paket.json` juga memuat `addons` (halaman tambahan, revisi, perombakan, kilat, dst.), `aturan` (kebijakan revisi dan pembayaran), dan `detail` per paket. Kalkulator "Hitung estimasi" di bagian Harga membaca `addons`. Harga tambahan dan aturan revisi adalah **usulan awal**, belum ada acuan pasar lokal. Tarif kerja per jam Rp 100.000 mengacu kisaran freelancer Rp 110-250 rb per jam (artikel Hostinger) dengan bantuan AI.

## Halaman dan tema
Situs sekarang multi-halaman: `index.html` (hero, karya, ringkasan, kontak), `layanan.html` (layanan + contoh hasil), `harga.html` (harga + kalkulator), `maskot.html` (taman bermain + Fesa, Festi, Tido), `tentang.html`. Header dan footer disalin di tiap file HTML, jadi ubah menu di kelima file sekaligus. `assets/js/main.js` dipakai bersama dan semua bagiannya aman bila elemennya tidak ada di halaman itu.

Warna ada di `assets/css/theme.css` (token terang dan gelap, dimuat setelah `style.css`). Pilihan mode disimpan di `localStorage` (`aif_theme`), awalnya mengikuti pengaturan perangkat. Monitor 3D dan taman bermain sengaja selalu bertema gelap (`data-theme="dark"`). `brand.html` memuat tema yang sama, tetapi swatch di dalamnya masih warna brand lama.

## Mockup HP dan brand
- Layar HP di hero memakai `imgM` di `data/projects.json` (`assets/img/ewoks-m.webp`, `learnhub-m.webp`). Itu tangkapan 390x844 dari salinan lokal repo, bukan dari situs yang tayang (situs tayang tidak bisa diakses dari lingkungan ini), jadi bisa sedikit beda dengan aslinya. Karya tanpa `imgM` menampilkan kerangka kosong.
- Papan brand buatan sendiri ada di `assets/img/brand/` dan dipakai di Karya (status `done` = Selesai, bukan situs tayang), galeri Contoh hasil (kategori Brand), serta strip di Harga dan Tentang.

Karya klien (Des 2026): PT Metal Trindo Jaya dan PPMT Al Kautsar Tambun. Mockup dibuat dari file klien. Nomor HP, alamat, email, dan QR di kartu nama serta halaman kontak compro PT Metal Trindo Jaya sengaja diburamkan untuk tampilan publik. Teks nama peserta di sertifikat dan ID card hanya contoh.
Ulasan klien (Ira, Uly, Adit, Niko) di data/contoh.json, sudah disetujui klien.

Detail karya: klik kartu di Karya atau galeri Contoh hasil membuka jendela per halaman. Isi di `data/studi.json` (halaman, keterangan, penjelasan "kenapa desainnya begini") dan gambarnya di `assets/img/studi/`. Penjelasan ditulis dari tampilan hasil akhir; ubah di JSON jika niat desain aslinya berbeda. Logika di `assets/js/studi.js`.

## SEO dan berbagi tautan
Semua halaman punya `canonical`, `og:*`, dan `twitter:card` (gambar `assets/img/og.jpg`, 1200x630). Ada `robots.txt`, `sitemap.xml`, dan `404.html`. Alamat dasar yang dipakai: https://rdsptwn.github.io/porto_AIFesta_Digitalhub/. Kalau situs pindah domain (mis. Hostinger), ganti alamat itu di semua halaman, `robots.txt`, dan `sitemap.xml`. Gambar og belum dites lewat pratinjau WhatsApp atau Facebook.

## Karya: Kampus AIFesta
Gambar kartu (`assets/img/kampus.webp`, `kampus-m.webp`) diambil dari repo Kampus-AIFesta-DH yang dijalankan lokal, dengan nama tamu netral. RW SUPER sudah dihapus dari daftar karya (proyek mangkrak).
