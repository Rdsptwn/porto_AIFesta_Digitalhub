# Prompt untuk generator gambar

Dipakai untuk membuat gambar realistis (mockup foto, maskot 3D) di generator gambar AI seperti Gemini. Gambar seperti itu tidak bisa dibuat dengan vektor, jadi dibuat di sana lalu dipasang ke situs lewat `data/projects.json` (kolom `img`).

Tips umum:
- Lampirkan `assets/brand/aifesta-ikon-gelap.svg` (atau screenshot logonya) di tiap permintaan supaya bentuk F miringnya ditiru.
- Hasil generator sering salah mengeja teks. Cek tulisannya, atau tempel logo asli di aplikasi desain setelahnya.
- Simpan hasil di `assets/img/`, format WebP, lebar maksimal 1600 px.

## Identitas singkat (tempel di awal setiap prompt)

```
Brand: AIFesta Digital Hub, studio web, desain, dan karya kreatif.
Logo: huruf F miring ke kanan, batang dan lengan atas putih, lengan tengah cyan.
Gaya: restrained futurism, bersih, minimal, geometris.
Warna: Obsidian #0D1117, Pure Oxygen #F8FAFC, Cobalt #0052FF, Cyan #00E5FF, Graphite #8994A5.
Huruf: Unbounded Bold untuk wordmark AIFESTA, Montserrat untuk teks, JetBrains Mono untuk label.
```

## 1. Papan mockup brand

```
Buat papan presentasi identitas brand, rasio 4:5, latar gelap #0D1117 dengan kisi tipis.
Isi: (1) wordmark "AIFESTA" huruf Unbounded Bold putih dengan ikon F miring di kirinya, subjudul "DIGITAL HUB" huruf monospace berjarak lebar; (2) kartu nama hitam di atas meja gelap, difoto dari atas dengan sudut miring; (3) kop surat A4 putih dengan logo; (4) kaos hitam dan tote bag abu gelap dengan ikon F kecil di dada; (5) laptop dan HP menampilkan situs gelap dengan judul "Pusat inovasi digital"; (6) deretan lima kotak warna dengan nama dan kode hex.
Cahaya studio lembut, bayangan halus, fotografi produk realistis, resolusi tinggi.
```

## 2. Mockup situs 3D di monitor dan HP

```
Foto produk realistis: monitor melengkung hitam dan HP di atas meja gelap berpola segitiga halus.
Layar monitor menampilkan halaman beranda gelap bertuliskan "AIFESTA" besar dan "DIGITAL HUB" di bawahnya, tiga kartu fitur berbingkai biru cobalt. Layar HP menampilkan ikon F miring di tengah.
Pencahayaan dramatis dengan sedikit pendar cyan di tepi layar. Sudut kamera tiga perempat. Tanpa tulisan lain.
```

## 3. Maskot Fesa, kucing robot chibi

```
Karakter maskot 3D gaya chibi: kucing robot putih mengilap dengan kepala besar (sekitar 60% tinggi tubuh), dua telinga kucing dengan bagian dalam cyan, layar wajah hitam berbentuk persegi membulat, mata cyan bercahaya dengan pupil vertikal seperti kucing, hidung segitiga kecil, kumis tipis cyan.
Memakai headphone hitam besar dengan cincin cyan di tiap sisi. Badan kecil dengan huruf F miring di dada. Ekor robot melengkung dengan ujung bercahaya cyan.
Latar biru cobalt polos #0052FF. Render 3D bersih, lembut, gaya mainan vinyl. Tampak depan.
```

Varian lembar karakter (turntable):
```
Lembar karakter maskot yang sama: tampak depan, samping, dan belakang berderet; di bawahnya empat ekspresi wajah (netral, senang, kedip, kaget) dan empat pose (melambai, merayakan, mengetik di laptop, mendengar musik). Latar cobalt polos, tata letak rapi dengan label kecil.
```

## 4. Souvenir dan media

```
Kolase mockup merek, rasio 3:4: tote bag putih gading dengan wordmark AIFESTA hitam dan ikon F kecil, mug putih dengan strip cobalt di bibir, stiker bulat berisi wajah kucing robot Fesa, lanyard dengan kartu ID, dan mobil van putih dengan strip cobalt dan cyan di sisi.
Latar abu terang, bayangan lembut, fotografi produk realistis.
```

## 5. Posting Instagram

```
Dua posting Instagram persegi bersebelahan di ponsel. Posting kiri: latar obsidian, judul putih "Karya kreatif, tayang rapi." dengan huruf Unbounded Bold. Posting kanan: latar cobalt, judul "Websitemu sudah tayang." dan kucing robot Fesa kecil di pojok. Tampilan antarmuka Instagram dengan nama akun @aifesta.digitalhub.
```

Catatan: handle `@aifesta.digitalhub` hanya contoh. Ganti dengan akun yang sebenarnya.
