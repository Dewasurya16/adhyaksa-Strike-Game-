// Memotong rekaman keempat jurus tiap tokoh menjadi klip untuk layar jurus di bagian "Delapan adhyaksa", beserta gambar diamnya.
// Rekamannya dari game/tools/panggung_web.gd. Potongan dari trailer dibuat oleh scripts/pasang-trailer.mjs.
// Jalankan: node scripts/potong-klip.mjs "D:/klip.avi" "D:/catatan panggung.log" [--siapa=putri,sinar]
// Boleh dijalankan berkali-kali untuk rekaman yang berisi sebagian tokoh; tokoh lain tidak berubah.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import { bukaAvi, keMp4, keMp4Ringan, web } from './mp4.mjs';

const [panggung, catatan, pilihan = ''] = process.argv.slice(2);
if (!catatan) {
  console.error('Beri lokasi rekaman panggung dan catatannya.');
  process.exit(1);
}
const siapa = pilihan.replace('--siapa=', '').split(',').filter(Boolean);
const keKlip = join(web, 'public', 'klip');
await mkdir(keKlip, { recursive: true });

const DIAM = { bima: 28, septi: 200, dewa: 36, putri: 172, kurnia: 180, sifa: 80, sinar: 48 }; // gambar diam diambil sekian bingkai sesudah jurus pertama mulai; bawaannya 20

const semua = [...(await readFile(catatan, 'utf8')).matchAll(/^KLIP (\w+) (\d+) (\d+)(?: ([\d,]+))?/gm)].map(([, id, a, b, j]) => ({ id, a: Number(a), b: Number(b), jurus: j?.split(',').map(Number) }))
  .filter((k) => !siapa.length || siapa.includes(k.id));
const daftar = semua.filter((k) => k.jurus);
const cuplikan = semua.filter((k) => !k.jurus); // sita dan markas, untuk bagian "Yang kamu lakukan"
const berkasWaktu = join(web, 'src', 'klip.json');
const waktu = JSON.parse(await readFile(berkasWaktu, 'utf8'));
for (const { id, a, b, jurus } of daftar) waktu[id] = { lama: +((b - a) / 60).toFixed(2), jurus: jurus.map((x) => +((x - a) / 60).toFixed(2)) };
await writeFile(berkasWaktu, JSON.stringify(waktu, null, 2) + '\n');

const p = await bukaAvi(panggung);
for (const { id, jurus } of daftar) {
  // Rentang warnanya dikembalikan dari 16-235, sama seperti yang dilakukan pemutar video
  await sharp(await p.ambil(jurus[0] + (DIAM[id] ?? 20))).linear(255 / 219, (-16 * 255) / 219).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(join(web, 'src', 'gambar', 'panggung-' + id + '.jpg'));
}
for (const { id, a, b } of daftar) {
  await keMp4(panggung, join(keKlip, id + '.mp4'), 1600, 900, 4.5, 60, [a / 60, (b - a) / 60]);
  await keMp4Ringan((n) => p.ambil(a + n), b - a, join(keKlip, id + '-kecil.mp4'), 854, 480, 1.1);
  console.log('klip', id, ((b - a) / 60).toFixed(2), 'detik');
}
const DIAM_CUPLIKAN = { sita: 236, markas: 60 };
for (const { id, a, b } of cuplikan) {
  await sharp(await p.ambil(a + (DIAM_CUPLIKAN[id] ?? 30))).linear(255 / 219, (-16 * 255) / 219).extract({ left: 0, top: 140, width: 1920, height: 800 }).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(join(web, 'src', 'gambar', 'main-' + id + '.jpg'));
  await keMp4(panggung, join(keKlip, id + '.mp4'), 960, 540, 1.8, 60, [a / 60, (b - a) / 60]);
  console.log('cuplikan', id, ((b - a) / 60).toFixed(2), 'detik');
}
await p.tutup();
console.log('selesai');