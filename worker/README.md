# Worker Fesa (opsional)

Tanpa Worker, Fesa tetap menjawab dari `data/*.json` (pencocokan kata kunci, tanpa AI). Worker menambah jawaban AI yang lebih luwes, tetap hanya dari data situs.

Status: belum di-deploy dan belum dites. Tidak ada kunci API yang perlu ditulis; AI dipasang sebagai binding Cloudflare Workers AI.

1. `cd worker && npx wrangler deploy` (atau tempel `fesa-chat.js` di dashboard Workers, lalu tambah binding Workers AI bernama `AI`).
2. Salin alamat Worker (`https://fesa-chat.<akun>.workers.dev`) ke `chatApi` di `data/site.json`.
3. Cek `SITE_BASE` di `wrangler.toml` sesuai alamat GitHub Pages, dan `ORIGINS` di `fesa-chat.js`.

Batasan: belum ada pembatasan laju per pengunjung. Pasang Rate Limiting di dashboard Cloudflare sebelum ramai.
