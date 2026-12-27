// Memasang potret dari game/tools/potret_web.gd ke halaman: dipotong seragam, lalu disimpan sebagai WebP tembus pandang.
// Jalankan: node scripts/pasang-potret.mjs "D:/potret"
import { readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const [dari] = process.argv.slice(2);
if (!dari) {
  console.error('Beri folder hasil potret_web.gd.');
  process.exit(1);
}
const ke = join(dirname(dirname(fileURLToPath(import.meta.url))), 'src', 'gambar');
const LEBAR = 0.76; // bagian lebar gambar yang diambil; semua tokoh memakai ukuran yang sama supaya tinggi badannya tetap sebanding
const ATAS = 0.04;

for (const nama of await readdir(dari)) {
  const [, jenis, id] = nama.match(/^(sosok|muka)-(\w+)\.png$/) ?? [];
  if (!id) continue;
  let gambar = sharp(join(dari, nama));
  const { width: w, height: h } = await gambar.metadata();
  if (jenis === 'sosok') {
    // Jendela potong bergeser ke tengah antara badan (tengah gambar) dan senjatanya
    const { info } = await sharp(join(dari, nama)).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
    const kiri = -info.trimOffsetLeft / w;
    const tengah = 0.35 * 0.5 + 0.65 * (kiri + info.width / w / 2);
    const l = Math.round(w * LEBAR);
    const kanan = kiri + info.width / w;
    const x = Math.round(Math.min(Math.max(tengah * w - l / 2, (kanan + 0.01) * w - l, 0), w - l)); // senjatanya tidak pernah terpotong
    console.log(id, 'tampak', kiri.toFixed(2), (kiri + info.width / w).toFixed(2), 'jendela', (x / w).toFixed(2), ((x + l) / w).toFixed(2));
    gambar = sharp(join(dari, nama)).extract({ left: x, top: Math.round(h * ATAS), width: l, height: h - Math.round(h * ATAS) }).resize({ width: 1200 });
  } else {
    gambar = gambar.resize({ width: 400 });
  }
  await gambar.webp({ quality: 88, alphaQuality: 95, effort: 6 }).toFile(join(ke, `${jenis}-${id}.webp`));
}
console.log('selesai');
