// Menyalin EXE dan APK terbaru dari folder "hasil" ke web, lalu memberi tahu ukurannya.
// Jalankan: npm run pasang
import { copyFile, mkdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const web = dirname(dirname(fileURLToPath(import.meta.url)));
const hasil = join(dirname(web), 'hasil', '14.1');
await mkdir(join(web, 'public', 'unduh'), { recursive: true });
for (const [dari, ke] of [
  [join('PC', 'Adhyaksa.exe'), join('unduh', 'Adhyaksa.exe')],
  [join('Android', 'Adhyaksa.apk'), join('unduh', 'Adhyaksa.apk')],
]) {
  await copyFile(join(hasil, dari), join(web, 'public', ke));
  const mb = (await stat(join(web, 'public', ke))).size / 1024 / 1024;
  console.log(ke, mb.toFixed(1), 'MB');
}
console.log('Kalau ukurannya berubah, sesuaikan angka di src/pengaturan.js.');