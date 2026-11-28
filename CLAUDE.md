# AIFesta Digital Hub (compro dan portofolio)

Situs statis: HTML, CSS, JS biasa, data di `data/*.json`. Repo: Rdsptwn/porto_AIFesta_Digitalhub.

## Cara bekerja
- Balas dan tulis teks situs dalam Bahasa Indonesia santai tapi jelas. Jujur soal apa yang belum diverifikasi; jangan klaim "sudah jalan" tanpa dites.
- Jangan pernah minta, tulis, atau commit kunci, token, atau `.env`.
- Status karya di `data/projects.json` harus jujur: `live` hanya untuk yang sungguh tayang.
- Jangan mengarang data kontak, angka, atau testimoni. Kolom kosong biarkan kosong.

## Brand
Obsidian `#0D1117`, Pure Oxygen `#F8FAFC`, Cobalt `#0052FF`, Cyan `#00E5FF`, Graphite `#8994A5`. Unbounded 700 untuk wordmark dan judul, Montserrat untuk teks, JetBrains Mono untuk label. Logo = F miring (`assets/brand/`). Maskot Fesa = kucing robot berheadphone.

## Teknis
- Tes offline: `python3 -m http.server 8124` dan Playwright dengan request eksternal di-abort (Google Fonts tidak termuat; itu normal). Server dijalankan di perintah yang sama dengan tesnya.
- Setelah mengubah CSS/JS, naikkan `?v=` di `index.html` dan `brand.html`.
- Shell tidak bisa menjangkau npm, CDN, atau situs luar. Karena itu 3D memakai CSS murni, bukan Three.js.
- Cek lebar halaman di 375 px: `document.documentElement.scrollWidth` harus 375.
