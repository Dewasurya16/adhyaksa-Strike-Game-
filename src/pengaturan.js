// ============================================================
//  PENGATURAN WEB: ubah alamat unduhan dan data umum DI SINI SAJA
// ============================================================

/** Alamat situs setelah online, misalnya 'https://adhyaksa.com'. Boleh dikosongkan. */
export const alamatSitus = '';

/**
 * Alamat file unduhan.
 * Sekarang memakai file di folder public/unduh. Kalau EXE dan APK sudah diunggah ke tempat lain
 * (itch.io, GitHub Releases, Google Drive), ganti isi "alamat" dengan tautannya.
 */
export const unduhan = {
  pc: {
    alamat: 'https://dewasurya16.itch.io/jaksa-pemberani',
    ukuran: '463 MB',
    syarat: 'Windows 64-bit',
  },
  android: {
    alamat: 'https://dewasurya16.itch.io/jakdro',
    ukuran: '280 MB',
    syarat: 'Android 7 ke atas, 64-bit',
  },
};

/** Video trailer (MP4). Bisa diganti dengan alamat lain. Babak: detik mulai dan namanya, dipakai pita gambar di bawah layar. */
export const trailer = {
  alamat: '/trailer/adhyaksa.mp4',
  lama: '1 menit 56 detik',
  babak: [
    { mulai: 0, nama: 'Satu berkas', gambar: 'babak-1' },
    { mulai: 36, nama: 'Delapan orang', gambar: 'babak-2' },
    { mulai: 53, nama: 'Semua pintu', gambar: 'babak-3' },
    { mulai: 78, nama: 'Aula Raja', gambar: 'babak-4' },
    { mulai: 94, nama: 'Putusan', gambar: 'babak-5' },
  ],
};

export const pembuat = 'DEWA SINAR';
