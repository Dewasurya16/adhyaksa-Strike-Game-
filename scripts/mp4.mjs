// Alat bersama untuk rekaman permainan: membaca dan menulis AVI Godot, mengubahnya ke MP4 lewat Windows, dan merapikan MP4-nya untuk web.
import { execFileSync } from 'node:child_process';
import { open, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

export const web = dirname(dirname(fileURLToPath(import.meta.url)));
const pengubah = join(dirname(web), 'game', 'tools', 'avi_ke_mp4.ps1');

// Letak semua gambar JPEG di dalam AVI Godot
export async function bukaAvi(avi) {
  const f = await open(avi, 'r');
  const besar = (await f.stat()).size;
  const bingkai = [];
  const kepala = Buffer.alloc(12);
  async function jalan(a, akhir) {
    while (a + 8 <= akhir) {
      await f.read(kepala, 0, 12, a);
      const id = kepala.toString('latin1', 0, 4);
      const n = kepala.readUInt32LE(4) || (id === 'RIFF' || id === 'LIST' ? besar : 0);
      if (id === 'RIFF' || id === 'LIST') await jalan(a + 12, Math.min(akhir, a + 8 + n));
      else if (id.endsWith('db') || id.endsWith('dc')) bingkai.push([a + 8, n]);
      a += 8 + n + (n & 1);
    }
  }
  await jalan(0, besar);
  return {
    jumlah: bingkai.length,
    async ambil(i) {
      const isi = Buffer.alloc(bingkai[i][1]);
      await f.read(isi, 0, isi.length, bingkai[i][0]);
      return isi;
    },
    tutup: () => f.close(),
  };
}

// Menulis deretan gambar JPEG menjadi AVI tanpa suara. ambil(i) memberi isi JPEG ke-i.
export async function tulisAvi(ke, l, t, fps, jumlah, ambil) {
  const f = await open(ke, 'w');
  const s = (x) => Buffer.from(x, 'latin1');
  const angka = (...x) => { const b = Buffer.alloc(x.length * 4); x.forEach((v, i) => b.writeUInt32LE(v >>> 0, i * 4)); return b; };
  const ptg = (id, isi) => Buffer.concat([s(id), angka(isi.length), isi]);
  const daftar = (id, isi) => Buffer.concat([s('LIST'), angka(isi.length + 4), s(id), isi]);
  const avih = ptg('avih', angka(Math.round(1e6 / fps), 0, 0, 0x10, jumlah, 0, 1, l * t * 3, l, t, 0, 0, 0, 0));
  const strh = ptg('strh', Buffer.concat([s('vidsMJPG'), angka(0, 0, 0, 1, fps, 0, jumlah, l * t * 3, 0xffffffff, 0), Buffer.from(new Uint16Array([0, 0, l, t]).buffer)]));
  const strf = ptg('strf', Buffer.concat([angka(40, l, t), Buffer.from(new Uint16Array([1, 24]).buffer), s('MJPG'), angka(l * t * 3, 0, 0, 0, 0)]));
  const kepala = daftar('hdrl', Buffer.concat([avih, daftar('strl', Buffer.concat([strh, strf]))]));
  let a = 12 + kepala.length;
  const awalFilm = a;
  await f.write(kepala, 0, kepala.length, 12);
  a += 12;
  const indeks = [];
  for (let i = 0; i < jumlah; i++) {
    const isi = await ambil(i);
    const b = Buffer.concat([s('00dc'), angka(isi.length), isi, Buffer.alloc(isi.length & 1)]);
    indeks.push(Buffer.concat([s('00dc'), angka(0x10, a - awalFilm - 8, isi.length)]));
    await f.write(b, 0, b.length, a);
    a += b.length;
  }
  const idx = ptg('idx1', Buffer.concat(indeks));
  await f.write(idx, 0, idx.length, a);
  await f.write(Buffer.concat([s('LIST'), angka(a - awalFilm - 8), s('movi')]), 0, 12, awalFilm);
  await f.write(Buffer.concat([s('RIFF'), angka(a + idx.length - 8), s('AVI ')]), 0, 12, 0);
  await f.close();
}

// AVI ke MP4 tanpa suara. potong: [detik mulai, lama], kosong = seluruhnya.
export async function keMp4(dari, ke, l, t, mbps, fps, potong = [0, 0]) {
  execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', pengubah, '-In', dari, '-Out', ke, '-W', l, '-H', t, '-Fps', fps, '-Mbps', mbps, '-Mulai', potong[0].toFixed(3), '-Lama', potong[1].toFixed(3), '-Bisu'].map(String), { stdio: ['ignore', 'pipe', 'inherit'] });
  await writeFile(ke, depankan(tandaiWarna(await readFile(ke))));
}

// Versi ringan untuk HP dari deretan gambar 60 fps: hanya 30 gambar berbeda tiap detik, masing-masing ditampilkan dua kali.
// Filenya tetap bertanda 60 fps, karena Chrome dan Edge menurunkan laju seluruh halaman kalau dua video 30 fps terlihat bersamaan.
export async function keMp4Ringan(ambil, jumlah, ke, l, t, mbps, potong) {
  const sementara = join(tmpdir(), `ringan-${process.pid}.avi`);
  await tulisAvi(sementara, l, t, 30, Math.floor(jumlah / 2), async (n) => {
    const g = sharp(await ambil(n * 2));
    return (potong ? g.extract(potong) : g).resize(l, t).jpeg({ quality: 94 }).toBuffer();
  });
  await keMp4(sementara, ke, l, t, mbps, 60);
  await rm(sementara);
}
// Memecah isi berkas menjadi kotak-kotak penyusunnya
function kotak(b) {
  const semua = [];
  for (let a = 0; a + 8 <= b.length; ) {
    let n = b.readUInt32BE(a);
    if (n === 1) n = Number(b.readBigUInt64BE(a + 8));
    if (n === 0) n = b.length - a;
    semua.push({ jenis: b.toString('latin1', a + 4, a + 8), isi: b.subarray(a, a + n) });
    a += n;
  }
  return semua;
}

// Daftar isi MP4 (moov) dipindah ke depan, supaya video langsung bisa diputar sebelum selesai diunduh
export function depankan(b) {
  const isi = kotak(b);
  const moov = isi.findIndex((k) => k.jenis === 'moov');
  const mdat = isi.findIndex((k) => k.jenis === 'mdat');
  if (moov < mdat) return b;
  const m = Buffer.from(isi[moov].isi);
  const telusur = (a, akhir) => {
    while (a + 8 <= akhir) {
      const n = m.readUInt32BE(a);
      const jenis = m.toString('latin1', a + 4, a + 8);
      if (['trak', 'mdia', 'minf', 'stbl'].includes(jenis)) telusur(a + 8, a + n);
      else if (jenis === 'stco') for (let i = 0; i < m.readUInt32BE(a + 12); i++) m.writeUInt32BE(m.readUInt32BE(a + 16 + i * 4) + m.length, a + 16 + i * 4);
      else if (jenis === 'co64') for (let i = 0; i < m.readUInt32BE(a + 12); i++) m.writeBigUInt64BE(m.readBigUInt64BE(a + 16 + i * 8) + BigInt(m.length), a + 16 + i * 8);
      a += n;
    }
  };
  telusur(8, m.length);
  isi.splice(moov, 1);
  isi.splice(mdat, 0, { isi: m });
  return Buffer.concat(isi.map((k) => k.isi));
}

// Rekaman Godot memakai hitungan warna BT.601, tetapi tidak ditandai, sehingga peramban menebak BT.709 untuk ukuran 720p ke atas
// dan ronanya bergeser. Di sini videonya diberi kotak "colr" yang menyebutkannya. Dipanggil sebelum depankan().
export function tandaiWarna(b) {
  const isi = kotak(b);
  const letak = isi.findIndex((k) => k.jenis === 'moov');
  if (letak < isi.findIndex((k) => k.jenis === 'mdat')) throw new Error('tandaiWarna harus dipanggil sebelum depankan');
  const colr = Buffer.concat([Buffer.from([0, 0, 0, 19]), Buffer.from('colrnclx', 'latin1'), Buffer.from([0, 1, 0, 1, 0, 6, 0])]);
  const rakit = (m) => {
    const jenis = m.toString('latin1', 4, 8);
    const kepala = { moov: 8, trak: 8, mdia: 8, minf: 8, stbl: 8, stsd: 16, avc1: 86 }[jenis];
    if (!kepala) return m;
    const dalam = kotak(m.subarray(kepala)).map((k) => rakit(k.isi));
    if (jenis === 'avc1' && !dalam.some((k) => k.toString('latin1', 4, 8) === 'colr')) dalam.push(colr);
    const hasil = Buffer.concat([m.subarray(0, kepala), ...dalam]);
    hasil.writeUInt32BE(hasil.length, 0);
    return hasil;
  };
  isi[letak].isi = rakit(isi[letak].isi);
  return Buffer.concat(isi.map((k) => k.isi));
}
