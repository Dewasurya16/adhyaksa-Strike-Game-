// Lembar contoh dari rekaman trailer (AVI Godot) untuk memilih detik gambar di potong-klip.mjs.
// Jalankan: node scripts/lembar-rekaman.mjs "D:/rekaman.avi" "D:/folder" [jarak detik] [dari] [sampai]
import { open, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const [avi, ke, tiap = '0.5', dari = '0', sampai = '999'] = process.argv.slice(2);
await mkdir(ke, { recursive: true });
const f = await open(avi, 'r');
const besar = (await f.stat()).size;
const bingkai = [];
const kepala = Buffer.alloc(12);
async function jalan(a, akhir) {
  while (a + 8 <= akhir) {
    await f.read(kepala, 0, 12, a);
    const id = kepala.toString('latin1', 0, 4);
    const n = kepala.readUInt32LE(4) || (id === 'RIFF' || id === 'LIST' ? besar : 0); // 0 = masih direkam
    if (id === 'RIFF' || id === 'LIST') await jalan(a + 12, Math.min(akhir, a + 8 + n));
    else if (id.endsWith('db') || id.endsWith('dc')) bingkai.push([a + 8, n]);
    a += 8 + n + (n & 1);
  }
}
await jalan(0, besar);
const lama = bingkai.length / 60;
console.log(bingkai.length, 'gambar,', lama.toFixed(2), 'detik');
let isi = [];
let lembar = 0;
async function simpan() {
  if (!isi.length) return;
  await sharp({ create: { width: 1920, height: 1350, channels: 3, background: '#000' } }).composite(isi).jpeg({ quality: 85 }).toFile(join(ke, `lembar_${String(lembar++).padStart(2, '0')}.jpg`));
  isi = [];
}
for (let t = Number(dari); t < Math.min(lama, Number(sampai)); t += Number(tiap)) {
  const b = bingkai[Math.round(t * 60)];
  if (!b) break;
  const data = Buffer.alloc(b[1]);
  await f.read(data, 0, b[1], b[0]);
  const kecil = await sharp(data).resize(480, 270).composite([{ input: Buffer.from(`<svg width="90" height="22"><rect width="90" height="22" fill="#000a"/><text x="5" y="17" font-size="17" fill="#6f6" font-family="Arial">${t.toFixed(2)}</text></svg>`), left: 0, top: 0 }]).toBuffer();
  isi.push({ input: kecil, left: (isi.length % 4) * 480, top: Math.floor(isi.length / 4) * 270 });
  if (isi.length === 20) await simpan();
}
await simpan();
await f.close();
