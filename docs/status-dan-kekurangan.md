# Status dan kekurangan porto AIFesta Digital Hub

Diperiksa 27 Des 2026 pada commit `8460f74` (branch main). Yang tertulis "sudah" berarti sudah dites di Chromium headless. Safari, Firefox, dan HP asli belum pernah dites.

## Sudah beres
- Situs multi-halaman (index, layanan, harga, maskot, tentang), mode terang/gelap, palet ungu-pink.
- Harga dari `data/paket.json` + kalkulator + tambahan. Maskot sudah jadi tambahan berbayar (Rp 1.000.000, angka usulan), bukan bagian paket Profile Plus.
- Kartu harga Web Custom sudah rapi (angka tidak keluar kartu di 1280, 1024, 390 px).
- Karya: 8 item, galeri "Contoh hasil" 24 desain, modal "Detail karya" per halaman dengan penjelasan "Kenapa desainnya begini".
- 4 ulasan klien (Ira, Uly, Adit, Niko), tanpa catatan AI.
- Kontak: WhatsApp, Email, Instagram, LinkedIn, semua tombol seragam dan berlabel; teks kota dibuang dari halaman.
- Fesa menjawab dari data situs (kontak, karya, harga, maskot).

## Selesai (27 Des 2026)
- RW SUPER dihapus dari Karya. Kampus AIFesta tayang dengan gambar desktop dan HP serta deskripsi.
- SEO dasar: og:image, canonical, twitter:card, sitemap.xml, robots.txt, 404.html.
- brand.html: tombol tema dan warna situs mode terang dan gelap.
- Rincian "Lihat detail" untuk semua item hosting, desain, cetak, CV, dan foto.
- Fesa tidak lagi menyebut kota. CSS tabel pembanding dihapus. README diperbarui.
- Template surat perjanjian kerja pembuatan website (11 pasal) dibuat sebagai dokumen terpisah, belum ditinjau pengacara. Isi bagian [kurung siku] sebelum dipakai ke klien.

## Masih menunggu dari kamu
1. Isi `Revisi web porto.txt` (yang masuk hanya pintasan .lnk, isinya tidak terbaca).
2. Foto Instagram pilihan untuk galeri "Foto" (tidak di-scraping).
3. File asli papan brand (Serra, Santai, AIFesta) untuk hasil UHD sungguhan.
4. Konfirmasi kalimat ulasan ke tiap klien.
5. Keputusan harga: Web Custom "mulai Rp 10 jt" jauh di bawah pasar; harga tambahan maskot Rp 1 jt masih tebakan.
6. Deploy Worker Fesa AI di Cloudflare (secret dipasang di sana), lalu isi `chatApi` di `data/site.json`.
7. Rencana pindah ke Hostinger dan domain sendiri (kontrak 10 tahun dan batas paket belum diverifikasi). Setelah pindah, ganti alamat dasar di og/canonical/sitemap/robots.

## Catatan
- Template surat perjanjian belum ditinjau pengacara; klausul pembatalan, hak cipta, dan penyelesaian perselisihan adalah usulan umum.
- Kartu Karya sekarang 8 item: Ewoks, LearnHub, Kampus AIFesta, tiga brand (AIFesta, Serra, Santai), serta MTJ dan Al Kautsar (RW SUPER dihapus).

## Belum dites
Safari, Firefox, HP asli, dan pratinjau og:image di WhatsApp atau Facebook. Audit pembaca layar juga belum.

## Update 27 Des 2026 (malam)
- Selesai: revisi 26 poin (commit a136fe7); 10 CV klien (11 halaman) dengan data diri diburamkan, tampil sebagai strip geser di halaman depan, galeri "CV dan lamaran", modal detail, dan 10 ulasan atas nama klien; Ayu (Humas Kampus AIFesta) jadi maskot ke-4 di maskot.html dan tentang.html.
- Perlu dari kamu: konfirmasi izin tertulis tiap klien CV beserta kalimat ulasannya (teks ulasan ditulis oleh AI, tanpa klaim hasil seperti "diterima kerja"); teks TENTANG asli (kirim lewat paste atau file .txt); kata-kata tombol WhatsApp (poin 14); fungsi file Identitas_Brand_AIFESTA_Digital_Hub.pdf.
- Catatan: gambar Ayu dirender dari sprite piksel di kode game Kampus (warna kulit dan rambut mengikuti kode, bukan ilustrasi resmi). Belum dites di Safari, Firefox, dan HP asli.
- (27 Des malam) Tentang: ditambah bagian "Di balik identitas AIFesta" dari PDF identitas brand. Layanan: ditambah kartu "Aplikasi untuk UMKM" dan grup harga kasir warung/toko (mulai Rp 3,5 jt), kasir kafe (mulai Rp 5 jt), web dan aplikasi database (mulai Rp 5 jt). Harga ini perkiraan awal dari AI, belum riset pasar, perlu kamu putuskan. p2db = PPDB (penerimaan peserta didik baru): paket "Aplikasi PPDB sekolah" mulai Rp 7,5 jt (perkiraan AI, belum riset). Fesa sudah dibekali entri aplikasi UMKM dan PPDB.

- (31 Des) Karya baru: Demo aplikasi PPDB sekolah (https://rdsptwn.github.io/ppdb-demo/). Deskripsi ditulis dari tangkapan layar yang kamu kirim; isi halamannya belum kucek langsung karena github.io tidak terjangkau dari sini. Demo kasir menyusul.
