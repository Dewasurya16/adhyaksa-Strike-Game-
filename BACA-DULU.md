# Web ADHYAKSA: Justice Strikes

Halaman unduhan permainan, dibuat dengan Astro.

## Membuka

Klik dua kali salah satu file ini:

| File | Gunanya |
|---|---|
| `LIHAT-WEB.bat` | Membuka web di browser |
| `EDIT-WEB.bat` | Sama, tetapi langsung berubah setiap kali file disimpan |
| `BANGUN-WEB.bat` | Mengambil EXE dan APK terbaru dari folder `hasil/13.0`, lalu membuat folder `dist` yang siap diunggah |

## Mengubah isi

| Yang diubah | File |
|---|---|
| Alamat unduhan, ukuran file, trailer | `src/pengaturan.js` |
| Tulisan tokoh, jurus, kasus, kontrol, dan bagian "Yang baru" | `src/isi.js` |
| Susunan halaman dan langkah pemasangan | `src/pages/index.astro` |
| Warna, huruf, dan ukuran | `src/gaya/utama.css` |
| Gambar | `src/gambar/` |
| Klip video pendek dan rekaman jurus | `public/klip/` |
| Poster hidup tiap adhyaksa | `public/pentas/` |

## Menaruh di internet

1. **Unggah EXE dan APK ke tempat yang menerima file besar**, misalnya GitHub Releases atau itch.io.
   Banyak hosting web gratis membatasi ukuran satu file: Cloudflare Pages 25 MB dan GitHub Pages 100 MB.
   Periksa lagi batasnya di situs hosting, karena bisa berubah.
2. Buka `src/pengaturan.js`. Ganti `alamat` untuk PC dan Android dengan tautan tadi, lalu isi `alamatSitus`.
3. Pindahkan folder `public/unduh` ke luar folder `web`, supaya kedua file besar itu tidak ikut terunggah.
4. Trailer berukuran 56 MB. Kalau hosting menolaknya, unggah juga ke tempat yang sama
   dan ganti `alamat` trailer dengan tautan langsung ke file MP4 (bukan tautan YouTube).
5. Klik dua kali `BANGUN-WEB.bat`, lalu unggah **isi** folder `dist`. Selama folder `public/unduh` tidak ada,
   EXE dan APK tidak akan disalin ke web lagi.

Biarkan `cssMinify: false` di `astro.config.mjs`. Pemadat CSS merusak `animation-timeline`, sehingga gerak yang mengikuti gulir (garis di bilah atas, latar pembuka, layar trailer yang mendekat) mati di hasil `dist`.

Video pendek harus 60 fps. Kalau dua video 30 fps terlihat bersamaan, Chrome dan Edge menurunkan laju seluruh halaman.

Taruh web di alamat utama (`contoh.com`), bukan di subfolder (`contoh.com/adhyaksa`).

## Kalau permainannya diperbarui

1. Ekspor EXE dan APK dari Godot ke folder `hasil/13.0` (kalau folder versinya berganti, ubah di `scripts/pasang-game.mjs`).
2. Klik dua kali `BANGUN-WEB.bat`.
3. Sesuaikan ukuran file di `src/pengaturan.js`.

Gambar halaman diambil dari enam tempat:

- **Trailer.** Sesudah trailer direkam ulang (`game/tools/rekam_trailer.ps1`), jalankan `node scripts/pasang-trailer.mjs`.
  Videonya diambil dari `hasil/Trailer`, lalu gambar sampul, gambar babak, dan klip pendek dari film itu ikut dibuat ulang.
  Kalau susunan filmnya berubah, sesuaikan detik di file itu dan daftar babak di `src/pengaturan.js`.
- **Poster hidup tiap adhyaksa** di bagian "Delapan adhyaksa" (gerakan andalan, lalu sikap siaga yang berulang). Rekam, lalu potong:

```
godot --path "D:\Game\GPT\adhyaksa-pembaruan\game" --resolution 1920x1080 --write-movie D:/pentas.avi --fixed-fps 60 --log-file D:/pentas.log -- --trailer --pentas-web
node scripts/potong-pentas.mjs "D:/pentas.avi" "D:/pentas.log"
```

  Rekam satu per satu, jangan beberapa sekaligus: memori kartu grafisnya penuh dan semuanya jadi lambat.
- **Rekaman keempat jurus tiap adhyaksa.** Rekam dari permainan, lalu potong menjadi klip:

```
godot --path "D:\Game\GPT\adhyaksa-pembaruan\game" --resolution 1920x1080 --write-movie D:/klip.avi --fixed-fps 60 --log-file D:/klip.log -- --trailer --panggung-web --bagian=tokoh
node scripts/potong-klip.mjs "D:/klip.avi" "D:/klip.log"
```

  Tambahkan `--siapa=putri,sinar` di kedua perintah untuk mengulang sebagian tokoh saja.
- **Menyita aset dan markas** (`sita.mp4`, `markas.mp4`, `main-sita.jpg`, `main-markas.jpg`). Sama seperti di atas, dengan `--bagian=sita,markas`.
- **Wajah tokoh** di barisan pilihan (`muka-*.webp`, latarnya bening):

```
godot --path "D:\Game\GPT\adhyaksa-pembaruan\game" res://tools/potret_web.tscn -- --web=D:/potret
node scripts/pasang-potret.mjs "D:/potret"
```
- **Kasus, misi, dan aksi.** Dipotret langsung dari permainan ke folder `D:/foto`. Pilih yang terbaik, lalu salin ke `src/gambar`:

```
godot --path "D:\Game\GPT\adhyaksa-pembaruan\game" --resolution 1920x1080 --fixed-fps 60 -- --trailer --foto-web=D:/foto
```
