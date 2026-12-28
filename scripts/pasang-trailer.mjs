// Memasang trailer terbaru di web: videonya, gambar sampul, gambar tiap babak, dan potongan pendek untuk halaman.
// Sumbernya hasil rekam_trailer.ps1: Adhyaksa_Trailer.mp4 (1080p) dan Adhyaksa_Trailer_720p.mp4.
// Jalankan: node scripts/pasang-trailer.mjs [folder trailer]
// Kalau filmnya berubah, sesuaikan detik di bawah ini dan daftar babak di src/pengaturan.js.
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { depankan, keMp4 } from './mp4.mjs';

const web = dirname(dirname(fileURLToPath(import.meta.url)));
const asal = resolve(process.argv[2] ?? join(dirname(web), 'hasil', 'Trailer'));
const film = join(asal, 'Adhyaksa_Trailer.mp4');
const ringan = join(asal, 'Adhyaksa_Trailer_720p.mp4');
const keKlip = join(web, 'public', 'klip');
const keGambar = join(web, 'src', 'gambar');

// nama: [mulai, lama, detik gambar diam]. "sita" dan "markas" tidak ada di film ini; keduanya dibuat oleh scripts/potong-klip.mjs.
const KLIP = {
  tarung: [55.45, 4.6, 56.0],
  bukti: [38.4, 2.35, 40.1],
  sidang: [94.05, 3.85, 96.3],
  tim: [86.1, 5.1, 86.6],
};
// Latar pembuka halaman: delapan adhyaksa berjajar, lalu wajah Feggy
const AWAL = { potongan: '27.1-29.7,32.4-33.93', diam: 29.4 };
const BABAK = [11.4, 46.4, 64.5, 81.5, 97.6]; // urutannya sama dengan src/pengaturan.js
const SAMPUL = 33;
const KERETA = 65.0; // gambar kasus "Kereta Malam"

const ps = (skrip, ...isi) => execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', skrip, ...isi].map(String), { stdio: ['ignore', 'pipe', 'inherit'] });

// Video utama
await mkdir(join(web, 'public', 'trailer'), { recursive: true });
await mkdir(keKlip, { recursive: true });
await writeFile(join(web, 'public', 'trailer', 'adhyaksa.mp4'), depankan(await readFile(ringan)));
console.log('trailer terpasang');

// Gambar diam. Garis hitam atas-bawah dibuang.
const wadah = await mkdtemp(join(tmpdir(), 'adhyaksa-'));
const detik = [AWAL.diam, ...Object.values(KLIP).map((k) => k[2]), ...BABAK, SAMPUL, KERETA];
ps(join(web, 'scripts', 'ambil-bingkai.ps1'), '-In', film, '-Ke', wadah, '-Detik', detik.map((d) => d.toFixed(2)).join(','));
const simpan = (d, nama, kiri = 0, lebar = 1920) => sharp(join(wadah, d.toFixed(2) + '.png')).extract({ left: kiri, top: 140, width: lebar, height: 800 }).jpeg({ quality: 90, chromaSubsampling: '4:4:4' }).toFile(join(keGambar, nama + '.jpg'));
await simpan(AWAL.diam, 'awal');
for (const [nama, [, , d]] of Object.entries(KLIP)) await simpan(d, 'main-' + nama);
for (const [i, d] of BABAK.entries()) await simpan(d, 'babak-' + (i + 1));
await simpan(SAMPUL, 'trailer', 140, 1422);
await simpan(KERETA, 'level-kereta', 330, 1422);
await rm(wadah, { recursive: true, force: true });
console.log('gambar selesai');

// Potongan pendek
async function selesaikan(nama) {
  const ke = join(keKlip, nama + '.mp4');
  await writeFile(ke, depankan(await readFile(ke)));
  console.log('klip', nama);
}
for (const [nama, l, t, mbps] of [['awal', 1920, 1080, 4.5], ['awal-kecil', 1280, 720, 1.8]]) {
  ps(join(web, 'scripts', 'rangkai-klip.ps1'), '-In', film, '-Out', join(keKlip, nama + '.mp4'), '-Potongan', AWAL.potongan, '-W', l, '-H', t, '-Mbps', mbps);
  await selesaikan(nama);
}
// 60 fps walaupun filmnya 30: kalau dua video 30 fps terlihat bersamaan, Chrome dan Edge menurunkan laju seluruh halaman.
for (const [nama, [mulai, lama]] of Object.entries(KLIP)) {
  await keMp4(film, join(keKlip, nama + '.mp4'), 960, 540, 1.6, 60, [mulai, lama]);
  console.log('klip', nama);
}
console.log('selesai');
