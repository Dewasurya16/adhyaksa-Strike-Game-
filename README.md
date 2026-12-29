# ADHYAKSA: Justice Strikes

Game aksi 3D untuk PC dan Android. Delapan adhyaksa melawan jaringan korupsi: bertarung, bongkar bukti, lalu tuntut mereka di ruang sidang.

![Delapan adhyaksa berjalan di jalan kota saat hujan malam](src/gambar/awal.jpg)

Repo ini berisi **kode web resmi** permainannya, dibuat dengan [Astro](https://astro.build). Permainannya diunduh lewat itch.io.

## Unduh permainan

| Perangkat | Syarat | Ukuran | Unduhan |
|---|---|---|---|
| PC | Windows 64-bit | 327 MB | [itch.io: PC](https://dewasurya16.itch.io/jaksa-pemberani) |
| Android | Android 7 ke atas, 64-bit | 349 MB | [itch.io: Android](https://dewasurya16.itch.io/jakdro) |

- **PC:** ekstrak file ZIP, lalu klik dua kali `Adhyaksa.exe`. Tidak perlu dipasang.
- **Android:** buka file APK di HP, izinkan pemasangan dari sumber ini, lalu pilih Instal.

Trailer (1 menit 56 detik) ada di [`public/trailer/adhyaksa.mp4`](public/trailer/adhyaksa.mp4).

## Isi permainan

![Adegan pertarungan](src/gambar/main-tarung.jpg)

- **Bertarung** dengan combo di darat dan di udara, tangkisan, lalu borgol musuh yang menyerah.
- **Membongkar bukti** dari rekaman CCTV, sidik jari, dokumen palsu, dan aliran dana.
- **Menyita aset** di tiap kasus, lalu memulihkan uangnya lewat putusan.
- **Menuntut di sidang** dengan mematahkan dalih terdakwa.
- **Bermain bersama** dua rekan dalam Serangan Bertiga, atau berdua di satu PC.

Ada 13 kasus: lima kasus utama dan delapan misi khusus.

### Delapan adhyaksa

| Tokoh | Peran | Ultimate |
|---|---|---|
| Feggy | Pedang, jarak dekat | Pedang Keadilan |
| Septi | Berkas bukti, jarak jauh | Hujan Keadilan |
| Dewa | Hologram, jarak menengah | Mata Satelit |
| Putri | Kujang kembar, paling cepat | Tarian Seribu Kujang |
| Kurnia | Tameng dan palu | Benteng Negeri |
| Sifa | Busur dan penyembuhan | Panah Fajar |
| Sinar | Belati, serangan senyap | Malam Seribu Bayangan |
| Aurel | Sains forensik | Reaksi Inti |

### Kontrol PC

| Tombol | Gunanya |
|---|---|
| `W` `A` `S` `D` | Bergerak |
| `J` atau klik kiri | Pukul, tekan berulang untuk combo |
| `Spasi` | Lompat |
| `Shift` | Berguling menghindar |
| `V` | Menangkis |
| `E` | Menangkap, mengangkat, atau memeriksa |
| `1` `2` `3` | Jurus tokoh |
| `F` | Jurus senjata |
| `Q` | Ganti tokoh |
| `T` | Panggil rekan, tambah arah untuk memberi perintah |
| `R` | Ultimate, saat POWER penuh |
| `Esc` | Jeda |

Semua tombol bisa diganti di menu Pengaturan. Gamepad juga bisa dipakai.

## Menjalankan web di komputer sendiri

Perlu [Node.js](https://nodejs.org) 22.23.4 atau lebih baru.

```sh
git clone https://github.com/Dewasurya16/adhyaksa-Strike-Game-.git
cd adhyaksa-Strike-Game-
npm install
npm run dev
```

Buka alamat yang muncul di terminal, biasanya `http://localhost:4321`. Repo ini sekitar 200 MB karena memuat video, jadi proses clone bisa agak lama.

| Perintah | Gunanya |
|---|---|
| `npm run dev` | Menjalankan web, langsung berubah setiap kali file disimpan |
| `npm run build` | Membangun web siap unggah ke folder `dist` |
| `npm run preview` | Melihat hasil `dist` |

## Susunan folder

| Lokasi | Isi |
|---|---|
| `src/pengaturan.js` | Alamat unduhan, ukuran file, trailer |
| `src/isi.js` | Tulisan tokoh, jurus, kasus, dan kontrol |
| `src/pages/index.astro` | Susunan halaman |
| `src/gaya/utama.css` | Warna, huruf, dan ukuran |
| `src/skrip/halaman.js` | Gerak dan interaksi halaman |
| `src/gambar/` | Gambar |
| `public/` | Trailer dan klip video |
| `scripts/` | Alat untuk mengolah rekaman permainan menjadi klip dan gambar |

Panduan mengubah isi, mengunggah ke hosting, dan memperbarui rekaman ada di [BACA-DULU.md](BACA-DULU.md).

## Pembuat

Dibuat oleh **DEWA SINAR**. Tokoh dan perkara dalam permainan ini rekaan.
