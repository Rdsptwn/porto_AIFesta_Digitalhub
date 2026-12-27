# Laporan menyeluruh: bug dan usulan upgrade
AIFesta Digital Hub (porto), diaudit 27 Des 2026. Situs: https://rdsptwn.github.io/porto_AIFesta_Digitalhub/

## Cara audit
Chromium headless (Playwright), lebar 1280 dan 375, tanpa request eksternal (font dan CDN diblokir, itu normal). Dicek di 7 halaman: galat konsol, respons 4xx, gambar rusak atau tanpa alt, jumlah h1, tombol tanpa nama, ukuran target sentuh, tautan lokal mati, lebar halaman, dan validitas 6 berkas JSON.

## Hasil singkat
- Konsol bersih, tidak ada galat JS di 7 halaman.
- Tidak ada gambar rusak atau tanpa alt, tidak ada tautan lokal mati, tiap halaman punya tepat satu h1.
- Tidak ada geser horizontal di 375 px (scrollWidth sama dengan lebar layar).
- Semua JSON valid. Sitemap berisi 6 halaman.
- Tombol CV di strip depan bisa dibuka dan modalnya jalan.

## Bug yang ditemukan dan sudah diperbaiki
| # | Temuan | Perbaikan |
|---|---|---|
| 1 | Jawaban Fesa soal maskot masih "ada tiga maskot" | Diubah jadi empat, Ayu ditambahkan |
| 2 | Obrolan Fesa-Festi-Tido menyebut "dua situs" | Jadi "tiga situs" |
| 3 | Tautan unduh di brand.html dan tautan "Kembali ke beranda" setinggi 19–22 px (target sentuh terlalu kecil) | Diberi tinggi minimal 44 px |
| 4 | Gambar CV di strip terpotong karena atribut height | Sudah diperbaiki lebih awal (height:auto) |

## Bug atau risiko yang belum selesai
| # | Temuan | Dampak | Saran |
|---|---|---|---|
| 1 | 404.html memakai tautan absolut `/porto_AIFesta_Digitalhub/` | Rusak setelah pindah ke Hostinger (domain sendiri) | Ganti ke `/` saat migrasi, bersama canonical, og:url, sitemap, robots |
| 2 | `data/site.json` masih berisi `"kota": "Bekasi"` | Tidak ditampilkan, tapi Fesa bisa saja mengutipnya | Kosongkan bila kota memang tidak mau ditampilkan |
| 3 | Teks TENTANG asli dari kamu belum terpasang | Isi Tentang masih tulisan AI | Kirim teksnya lewat paste atau file .txt |
| 4 | Tulisan tombol WhatsApp/kontak (poin 14) belum diganti | Menunggu kata-katamu | Kirim wording-nya |
| 5 | Harga paket baru (kasir warung Rp 3,5 jt, kasir kafe Rp 5 jt, PPDB Rp 7,5 jt, database Rp 5 jt) dan maskot Rp 1 jt adalah perkiraan | Bisa terlalu rendah atau tinggi | Putuskan angka final. Pembanding terbuka ada di percakapan, data lokal Tambun dan Bekasi belum ditemukan |
| 6 | Web Custom "mulai Rp 10 jt" jauh di bawah kisaran pasar | Memancing permintaan yang tidak sepadan | Naikkan atau tulis "mulai dari" dengan batasan lingkup |
| 7 | Ulasan klien (10 CV dan 4 klien lain) ditulis AI atas nama klien | Risiko kepercayaan bila klien tidak setuju | Minta persetujuan tertulis tiap klien atas kalimatnya |
| 8 | Gambar Ayu dirender dari sprite piksel game Kampus; warna kulit dan rambut mengikuti kode | Mungkin beda dari bayangan kamu | Kalau ada ilustrasi resmi Ayu, ganti |
| 9 | Pemburaman CV dilakukan otomatis lalu dicek mata | Satu kebocoran sempat lolos (nomor HP Fathur) dan sudah ditutup | Cek sendiri sekali lagi 11 halaman sebelum dipromosikan |
| 10 | Worker Fesa AI belum dideploy (`chatApi` kosong) | Fesa menjawab dari data, bukan AI | Deploy sendiri, kunci hanya di Cloudflare Secrets |
| 11 | Surat perjanjian (artifact Docs) belum ditinjau pengacara | Risiko hukum bila dipakai apa adanya | Minta tinjau sebelum dipakai |

## Belum dites
Safari, Firefox, HP asli, pratinjau og:image di WhatsApp dan Facebook, pembaca layar, kecepatan di jaringan lambat (Lighthouse tidak dijalankan), dan keluaran cetak halaman.

## Usulan upgrade (urut manfaat)
1. **Perawatan bulanan opsional** untuk paket kasir dan PPDB (hosting, cadangan data, perbaikan kecil). Pesaing langganan seperti Majoo memberi pemasukan rutin; paket beli putus kita tidak.
2. **Halaman detail per layanan UMKM** (kasir toko, kafe, PPDB) dengan alur, tangkapan layar contoh, dan pertanyaan umum. Sekarang hanya muncul sebagai kartu dan baris harga.
3. **Demo kasir dan PPDB yang bisa dicoba** (data contoh). Calon klien UMKM lebih yakin kalau bisa mencoba.
4. **Tombol WhatsApp dengan pesan terisi** sesuai paket yang dilihat atau hasil kalkulator.
5. **Pindah ke Hostinger** dengan domain sendiri, lalu perbarui URL dasar di og, canonical, sitemap, robots, dan 404.
6. **Galeri Foto** dari Instagram (kamu yang menyediakan fotonya, tanpa scraping).
7. **Papan brand beresolusi tinggi** dari berkas asli, bukan hasil ekspor.
8. **Pengukuran kunjungan** yang menghargai privasi (misalnya Plausible atau Cloudflare Web Analytics) untuk tahu halaman mana yang dibuka.
9. **Dukungan Fesa untuk Ayu** di obrolan maskot, dan daftar pertanyaan Fesa yang paling sering gagal dijawab (`miss`) untuk memperkaya `knowledge.json`.
10. **Kompresi gambar lanjutan**: gambar terbesar sekitar 400 KB (serra.webp, aif-ui.webp); masih aman, tapi bisa dipangkas dengan lazy-load yang sudah ada plus ukuran responsif (srcset).
11. **Tes otomatis ringan** (skrip Playwright audit ini disimpan di repo) supaya cek bug bisa diulang setiap perubahan besar.
12. **Pembaruan konten berkala**: ganti ulasan dan karya baru tiap awal bulan, sesuai catatan proyek.

## Catatan kejujuran
Semua hasil "bersih" di atas hanya berlaku untuk Chromium dan situs lokal. Harga pesaing berasal dari situs penyedia nasional dan artikel (HashMicro, Majoo, MySCH.id, teknologi.id), bukan penyedia di Tambun atau Bekasi.
