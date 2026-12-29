# Rangkuman proyek AIFesta Digital Hub
Per 28 Des 2026. Situs: https://rdsptwn.github.io/porto_AIFesta_Digitalhub/ (sementara di GitHub Pages, nanti pindah ke Hostinger). Commit terakhir sebelum berkas ini: `3fcdba6`.

## 1. Yang sudah berjalan (sudah dites di Chromium, lebar 1280 dan 375)
**Halaman:** beranda, layanan, harga, maskot, tentang, brand, 404. Semuanya tanpa galat konsol, tanpa gambar rusak, tanpa geser horizontal.

**Karya (8):** EwoksAcademy, AIFesta LearnHub, Kampus AIFesta (tayang), identitas brand AIFesta, Serra Studio, Santai Coffee, PT Metal Trindo Jaya, PPMT Al Kautsar Tambun. RW SUPER sudah dihapus. Tiap kartu menampilkan nama brand, judul karya, dan deskripsi.

**Contoh hasil:** 34 item galeri dengan filter kategori dan modal detail "Penjelasan desain". Termasuk 10 CV klien (11 halaman) dengan data diri diburamkan, dan strip CV yang bergeser otomatis di beranda (berhenti saat disorot, patuh pada reduced motion).

**Ulasan:** 14 ulasan atas nama klien (4 klien brand, 10 klien CV).

**Harga:** 8 grup paket, semuanya punya rincian, aturan revisi dan aturan pembayaran dipisah, kalkulator estimasi dengan tambahan (maskot Rp 1 jt). Grup baru: aplikasi UMKM dan sekolah (kasir warung, kasir kafe, PPDB, aplikasi database).

**Maskot:** empat (Fesa, Festi, Tido, Ayu). Obrolan maskot diperlambat.

**Fesa (asisten):** menjawab dari `data/knowledge.json`, termasuk aplikasi UMKM dan PPDB, dan tidak menyebut kota.

**Teknis:** mode terang dan gelap, SEO dasar (og, canonical, sitemap, robots, 404, gambar og 1200x630), kontak (WhatsApp, email, Instagram, LinkedIn), cache-bust `?v=58`.

**Dokumen dan bahan promosi:** template surat perjanjian kerja (artifact Docs, belum ditinjau pengacara), laporan status dan bug di `docs/`, teks LinkedIn dan WhatsApp, 5 gambar carousel LinkedIn.

## 2. Hasil pengecekan hari ini
- 7 halaman x 2 lebar: tidak ada galat JS, respons 4xx, gambar rusak atau tanpa alt, tautan lokal mati, atau tombol tanpa nama. Tiap halaman punya satu h1.
- 6 berkas JSON valid. Git bersih, sinkron dengan remote.
- Satu pengecualian: 404.html memakai alamat absolut GitHub Pages (lihat bug 1).

## 3. Bug dan risiko yang masih ada
| # | Temuan | Saran |
|---|---|---|
| 1 | 404.html menaut ke `/porto_AIFesta_Digitalhub/` (rusak di domain sendiri) | Ganti ke `/` saat pindah Hostinger, bersama og, canonical, sitemap, robots |
| 2 | `data/site.json` masih berisi `"kota": "Bekasi"` | Kosongkan bila kota tidak mau tampil |
| 3 | Sitemap tidak punya `lastmod` | Tambahkan tanggal agar mesin pencari tahu pembaruan |
| 4 | Teks TENTANG asli belum terpasang | Kirim teks atau file `.txt` |
| 5 | Tulisan tombol WhatsApp (poin 14) belum diganti | Kirim wording-nya |
| 6 | Harga baru (kasir Rp 3,5 jt dan Rp 5 jt, PPDB Rp 7,5 jt, database Rp 5 jt, maskot Rp 1 jt) hanya perkiraan; data pesaing Tambun dan Bekasi tidak ditemukan | Putuskan angka final atau minta penawaran 2–3 penyedia lokal |
| 7 | Web Custom "mulai Rp 10 jt" jauh di bawah kisaran pasar | Naikkan atau batasi lingkup |
| 8 | Ulasan ditulis AI atas nama klien | Minta persetujuan tertulis tiap klien atas kalimatnya |
| 9 | Pemburaman CV otomatis lalu dicek mata; satu nomor HP pernah lolos (sudah ditutup) | Periksa sendiri 11 halaman sekali lagi |
| 10 | Ayu digambar dari sprite piksel game Kampus; warna mengikuti kode | Ganti bila ada ilustrasi resmi |
| 11 | Worker Fesa AI belum dideploy (`chatApi` kosong) | Deploy sendiri; kunci hanya di Cloudflare Secrets |
| 12 | Surat perjanjian belum ditinjau pengacara | Tinjau sebelum dipakai |
| 13 | Gambar LinkedIn memakai Montserrat, bukan Unbounded (font tidak tersedia) | Buat ulang bila ingin persis brand |

## 4. Belum dites
Safari, Firefox, HP asli, pratinjau og:image di WhatsApp dan Facebook, pembaca layar, Lighthouse atau kecepatan di jaringan lambat, serta tampilan cetak. Situs live di github.io tidak bisa kujangkau dari lingkungan ini, jadi hasil di atas dari salinan lokal.

## 5. Saran upgrade
1. Perawatan bulanan opsional (hosting, cadangan, perbaikan kecil) untuk paket kasir dan PPDB, sebagai pemasukan rutin.
2. Halaman detail per layanan UMKM dengan alur, contoh tangkapan layar, dan FAQ.
3. Demo kasir dan PPDB yang bisa dicoba dengan data contoh.
4. Tombol WhatsApp dengan pesan terisi sesuai paket yang dilihat.
5. Pindah ke Hostinger dan perbarui URL dasar.
6. Galeri foto dari Instagram (foto dari kamu, tanpa scraping) dan papan brand resolusi tinggi dari berkas asli.
7. Analitik yang ramah privasi (Cloudflare Web Analytics atau Plausible).
8. Fesa: dukungan obrolan Ayu dan log pertanyaan yang gagal dijawab untuk memperkaya `knowledge.json`.
9. Skrip audit Playwright disimpan di repo agar cek bug bisa diulang.
10. Kurangi bobot gambar terbesar (sekitar 400 KB) dengan `srcset`.
11. Jadwal pembaruan awal atau akhir bulan: karya baru, ulasan, dan harga.

## 6. Menunggu keputusan atau bahan darimu
Teks TENTANG asli, wording tombol WhatsApp, harga final, persetujuan klien untuk ulasan dan CV, ilustrasi Ayu (bila ada), dan jadwal deploy Worker serta pindah ke Hostinger.
