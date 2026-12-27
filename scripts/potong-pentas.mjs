// Menyiapkan poster hidup tiap adhyaksa untuk bagian "Delapan adhyaksa".
// Rekamannya dari game/tools/pentas_web.gd. Beri pasangan rekaman dan catatannya, boleh beberapa sekaligus:
// node scripts/potong-pentas.mjs D:/a.avi D:/a.log D:/b.avi D:/b.log [--siapa=putri,sinar] [--hanya-diam]
// Hasil di public/pentas: <id>-masuk.mp4 (gerakan andalan) dan <id>-putar.mp4 (berulang tanpa putus), masing-masing
// dengan versi -kecil yang tegak untuk HP, serta gambar diam src/gambar/pentas-<id>.jpg.
import { mkdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { bukaAvi, keMp4, keMp4Ringan, tulisAvi, web } from './mp4.mjs';

const pilihan = process.argv.slice(2);
const siapa = pilihan.find((x) => x.startsWith('--siapa='))?.slice(8).split(',');
const hanyaDiam = pilihan.includes('--hanya-diam');
const berkas = pilihan.filter((x) => !x.startsWith('--'));
if (!berkas.length || berkas.length % 2) {
  console.error('Beri pasangan rekaman dan catatannya.');
  process.exit(1);
}
const LUMER = 36; // bingkai terakhir putaran dilebur ke bingkai sebelum putarannya mulai
const [L, T] = [1920, 1080];
const TEGAK = { left: 114, top: 0, width: 864, height: 1080 }; // 4:5, tokohnya di 28% lebar gambar
const ke = join(web, 'public', 'pentas');
await mkdir(ke, { recursive: true });

for (let i = 0; i < berkas.length; i += 2) {
  const p = await bukaAvi(berkas[i]);
  const mentah = (n) => sharp(n).removeAlpha().raw().toBuffer();
  for (const [, id, ...x] of (await readFile(berkas[i + 1], 'utf8')).matchAll(/^PENTAS (\w+) (\d+) (\d+) (\d+)/gm)) {
    if (id === 'semua' || (siapa && !siapa.includes(id))) continue;
    const [mulai, putar, selesai] = x.map((n) => Number(n) + 2);
    const lama = selesai - putar;
    await sharp(await p.ambil(putar)).linear(255 / 219, (-16 * 255) / 219).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(join(web, 'src', 'gambar', `pentas-${id}.jpg`));
    if (hanyaDiam) continue;
    // Bagian yang berulang: ujungnya melebur ke gambar tepat sebelum putarannya mulai
    const ujung = [];
    for (let j = 0; j < LUMER; j++) {
      const k = (j + 1) / (LUMER + 1);
      const u = k * k * (3 - 2 * k);
      const [a, b] = await Promise.all([mentah(await p.ambil(selesai - LUMER + j)), mentah(await p.ambil(putar - LUMER + j))]);
      for (let n = 0; n < a.length; n++) a[n] = a[n] * (1 - u) + b[n] * u + 0.5;
      ujung.push(await sharp(a, { raw: { width: L, height: T, channels: 3 } }).jpeg({ quality: 95 }).toBuffer());
    }
    const bagian = { putar: [lama, (n) => (n < lama - LUMER ? p.ambil(putar + n) : ujung[n - lama + LUMER])] };
    if (putar > mulai) bagian.masuk = [putar - mulai, (n) => p.ambil(mulai + n)];
    for (const [nama, [jumlah, ambil]] of Object.entries(bagian)) {
      const sementara = join(tmpdir(), `pentas-${id}-${nama}.avi`);
      await tulisAvi(sementara, L, T, 60, jumlah, ambil);
      await keMp4(sementara, join(ke, `${id}-${nama}.mp4`), 1600, 900, 4.5, 60);
      await keMp4Ringan(ambil, jumlah, join(ke, `${id}-${nama}-kecil.mp4`), 720, 900, 1.3, TEGAK);
      await rm(sementara);
      console.log(id, nama, jumlah, 'bingkai');
    }
  }
  await p.tutup();
}
console.log('selesai');