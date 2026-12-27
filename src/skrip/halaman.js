// Perilaku halaman: tab, tombol utama sesuai perangkat, video, panggung adhyaksa, dan animasi gulir.
const $ = (s, a = document) => a.querySelector(s);
const $$ = (s, a = document) => [...a.querySelectorAll(s)];

const diam = matchMedia('(prefers-reduced-motion: reduce)').matches; // pengunjung minta gerakan dikurangi
const hemat = navigator.connection?.saveData === true;
const layarKecil = matchMedia('(max-width: 700px)');
const klip = (nama, kecil) => `/klip/${nama}${kecil ? '-kecil' : ''}.mp4`;
const main = (v) => v.play().catch(() => {}); // peramban boleh menolak putar otomatis; gambar diamnya tetap ada

// ---------- Tab (pilihan tokoh dan pilihan perangkat) ----------
function tampilkan(t, fokus) {
  for (const x of $$(`[data-kelompok="${t.dataset.kelompok}"]`)) {
    const ya = x === t;
    x.setAttribute('aria-selected', String(ya));
    x.tabIndex = ya ? 0 : -1;
    $('#' + x.getAttribute('aria-controls')).hidden = !ya;
  }
  if (t.dataset.orang) naikPanggung(t.dataset.orang);
  if (fokus) t.focus();
}
for (const t of $$('[role="tab"]')) {
  t.addEventListener('click', () => tampilkan(t));
  t.addEventListener('keydown', (e) => {
    const maju = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!maju) return;
    e.preventDefault();
    const semua = $$(`[data-kelompok="${t.dataset.kelompok}"]`);
    tampilkan(semua[(semua.indexOf(t) + maju + semua.length) % semua.length], true);
  });
}
if (matchMedia('(pointer: coarse)').matches) tampilkan($('#tab-hp'));

// ---------- Unduhan yang cocok ditaruh lebih dulu ----------
if (/android/i.test(navigator.userAgent)) {
  for (const baris of [$('.awal .aksi'), $('.unduh-baris')]) baris.prepend($('[data-untuk="android"]', baris));
}

// ---------- Bilah atas ----------
const bilah = $('.atas');
new IntersectionObserver(([d]) => bilah.classList.toggle('gelap', !d.isIntersecting), { rootMargin: '-72px 0px 0px' }).observe($('.awal h1'));

// ---------- Trailer dan pita babaknya ----------
const video = $('#video');
const babak = $$('[data-mulai]');
const mulaiBabak = babak.map((b) => Number(b.dataset.mulai));
function putar(detik) {
  video.closest('.layar').classList.add('main');
  video.controls = true;
  const lompat = () => { video.currentTime = detik; };
  if (detik !== undefined) {
    if (video.readyState >= 1) lompat();
    else video.addEventListener('loadedmetadata', lompat, { once: true });
  }
  main(video);
}
$('#putar').addEventListener('click', () => {
  putar();
  video.focus();
});
for (const [i, b] of babak.entries()) {
  b.addEventListener('click', () => {
    putar(mulaiBabak[i]);
    if (layarKecil.matches) video.scrollIntoView({ block: 'center', behavior: diam ? 'auto' : 'smooth' });
  });
}
video.addEventListener('timeupdate', () => {
  const t = video.currentTime;
  const n = mulaiBabak.findLastIndex((m) => t >= m - 0.05);
  for (const [i, b] of babak.entries()) {
    if (b.classList.toggle('nyala', i === n)) b.style.setProperty('--maju', Math.min(1, (t - mulaiBabak[i]) / ((mulaiBabak[i + 1] ?? video.duration) - mulaiBabak[i])).toFixed(3));
  }
});
new IntersectionObserver(([d]) => !d.isIntersecting && !video.paused && video.pause()).observe(video);

// ---------- Delapan adhyaksa: poster hidup, layar jurus, dan tombolnya ----------
const tokoh = $('#tokoh');
const panggung = $('#panggung'); // layar jurus
const seru = $('.seru', tokoh);
const data = JSON.parse(tokoh.dataset.panggung);
const bergerak = !diam && !hemat;
let kini = Object.keys(data)[0];

// Poster: gerakan andalan sekali ("masuk"), lalu berdiri siaga yang berulang tanpa putus ("putar")
const dunia = $('.dunia', tokoh);
const lakon = Object.fromEntries($$('.lakon', dunia).map((v) => [v.dataset.bagian, v]));
const tegak = matchMedia('(max-width: 599px)'); // di HP rekamannya tegak dan lebih kecil
let bagian = ''; // yang sedang tampil: masuk, putar, atau kosong (gambar diam)
let posterTampak = false;
let giliran = 0; // naik setiap kali urutannya berubah, supaya langkah lama yang masih menunggu berhenti sendiri
let pergantian = 0;

const tunda = (ms) => new Promise((ya) => setTimeout(ya, ms));
function muat(nama) {
  const v = lakon[nama];
  const alamat = `/pentas/${kini}-${nama}${tegak.matches ? '-kecil' : ''}.mp4`;
  if (v.dataset.alamat !== alamat) {
    v.dataset.alamat = alamat;
    v.preload = 'auto';
    v.src = alamat;
  }
  return v;
}
// Menunggu videonya siap diputar, paling lama sekian milidetik
const siap = (v, lama) => new Promise((ya) => {
  if (v.readyState >= 3) return ya(true);
  const selesai = (x) => {
    clearTimeout(jam);
    v.removeEventListener('canplay', ada);
    ya(x);
  };
  const ada = () => selesai(true);
  const jam = setTimeout(selesai, lama, false);
  v.addEventListener('canplay', ada);
});
function perlihat(nama) {
  bagian = nama;
  for (const [n, v] of Object.entries(lakon)) {
    v.classList.toggle('jalan', n === nama);
    if (n !== nama) setTimeout(() => n !== bagian && v.pause(), 350);
  }
}
async function mainkan(nama, tunggu) {
  const g = ++giliran;
  const v = muat(nama);
  if (!(await siap(v, tunggu)) || g !== giliran || !posterTampak) return false;
  v.currentTime = 0;
  await main(v);
  if (g !== giliran || v.paused) return false;
  perlihat(nama);
  return true;
}
async function masuk() {
  if (await mainkan('masuk', 6000)) muat('putar');
  else if (posterTampak && !bagian) mainkan('putar', 15000);
}
lakon.masuk.addEventListener('ended', () => mainkan('putar', 15000));

let termuat = ''; // tokoh yang rekaman jurusnya sudah dipasang
let tampak = false; // layar jurus sedang terlihat
let henti = 0; // berhenti di detik ini (hanya kalau gerakan dikurangi)
function pasang(mulai = 0) {
  if (termuat !== kini) {
    termuat = kini;
    panggung.preload = 'auto'; // dengan preload none, peramban tidak pernah membaca letak detiknya
    panggung.src = klip(kini, layarKecil.matches);
  }
  const lompat = () => {
    panggung.currentTime = mulai;
    main(panggung);
  };
  if (panggung.readyState >= 1) lompat();
  else panggung.addEventListener('loadedmetadata', lompat, { once: true });
}

async function naikPanggung(id) {
  if (id === kini) return;
  const g = ++pergantian;
  giliran++;
  tandai(-1, 0);
  $('#jurus-' + kini).hidden = true;
  $('#jurus-' + id).hidden = false;
  kini = id;
  const d = data[id];
  tokoh.style.setProperty('--isian', d.warna[0]);
  tokoh.style.setProperty('--sorot', d.warna[1]);
  panggung.pause();
  panggung.removeAttribute('src');
  termuat = '';
  panggung.poster = d.layar;
  panggung.load();
  if (tampak && bergerak) pasang();
  const gambar = $('.diam', dunia);
  if (diam) {
    perlihat('');
    gambar.src = d.diam;
    return;
  }
  tokoh.classList.remove('bertukar');
  dunia.classList.remove('buka');
  void tokoh.offsetWidth; // supaya animasinya mulai dari awal lagi
  tokoh.classList.add('bertukar');
  dunia.classList.add('tutup');
  const tunggu = [tunda(360)];
  if (bergerak) tunggu.push(siap(muat('masuk'), 1600));
  await Promise.all(tunggu);
  if (g !== pergantian) return; // sudah pindah ke tokoh lain lagi
  perlihat('');
  gambar.src = d.diam;
  dunia.classList.add('buka');
  dunia.classList.remove('tutup');
  if (bergerak && posterTampak) masuk();
}

let nyala = -1; // jurus yang sedang diperagakan
function tandai(nomor, maju) {
  for (const t of $$(`#jurus-${kini} [data-jurus]`)) {
    const ya = Number(t.dataset.jurus) === nomor;
    t.classList.toggle('nyala', ya);
    if (ya) t.style.setProperty('--maju', maju.toFixed(3));
    if (ya && nyala !== nomor) {
      // Nama jurusnya menghantam layar
      seru.textContent = $('strong', t).textContent;
      seru.classList.remove('muncul-seru');
      void seru.offsetWidth;
      seru.classList.add('muncul-seru');
    }
  }
  nyala = nomor;
}
let denyut = 0;
function ikuti() {
  denyut = 0;
  if (panggung.paused || termuat !== kini) return;
  const { jurus, lama } = data[kini];
  const t = panggung.currentTime;
  const n = jurus.findLastIndex((m) => t >= m - 0.05);
  tandai(n, n < 0 ? 0 : Math.min(1, (t - jurus[n]) / ((jurus[n + 1] ?? lama) - jurus[n])));
  if (henti && t >= henti) return panggung.pause();
  denyut = requestAnimationFrame(ikuti);
}
panggung.addEventListener('playing', () => { denyut ||= requestAnimationFrame(ikuti); });
tokoh.addEventListener('click', (e) => {
  const t = e.target.closest('[data-jurus]');
  if (!t) return;
  const { jurus, lama } = data[kini];
  const n = Number(t.dataset.jurus);
  henti = diam ? (jurus[n + 1] ?? lama) - 0.1 : 0;
  nyala = -1;
  pasang(jurus[n]);
  // Di layar kecil rekamannya bisa sudah tergulir ke atas
  if (panggung.getBoundingClientRect().top < 64) panggung.scrollIntoView({ block: 'center', behavior: diam ? 'auto' : 'smooth' });
});
new IntersectionObserver(([d]) => {
  tampak = d.isIntersecting;
  if (!tampak) panggung.pause();
  else if (bergerak) termuat === kini ? main(panggung) : pasang();
}, { threshold: 0.25 }).observe(panggung);
new IntersectionObserver(([d]) => {
  posterTampak = d.isIntersecting;
  if (!posterTampak) {
    giliran++;
    for (const v of Object.values(lakon)) v.pause();
  } else if (bergerak) {
    if (bagian) main(lakon[bagian]);
    else masuk();
  }
}, { threshold: 0.3 }).observe(dunia);
// Gambar diam tokoh lain disiapkan begitu bagian ini mendekat, supaya pergantiannya langsung tampil
if (!hemat) {
  new IntersectionObserver(([d], mata) => {
    if (!d.isIntersecting) return;
    mata.disconnect();
    for (const x of Object.values(data)) new Image().src = x.diam;
  }, { rootMargin: '300px' }).observe(tokoh);
}
// Kartunya miring halus mengikuti penunjuk
if (bergerak && matchMedia('(hover: hover) and (min-width: 861px)').matches) {
  const kartu = $('.kartu', tokoh);
  let x = 0, y = 0, kx = 0, ky = 0, jalan = 0;
  const miring = () => {
    x += (kx - x) * 0.08;
    y += (ky - y) * 0.08;
    kartu.style.setProperty('--tx', x.toFixed(3));
    kartu.style.setProperty('--ty', y.toFixed(3));
    jalan = Math.abs(kx - x) + Math.abs(ky - y) > 0.003 ? requestAnimationFrame(miring) : 0;
  };
  const tuju = (a, b) => {
    kx = a;
    ky = b;
    jalan ||= requestAnimationFrame(miring);
  };
  const wadah = $('.poster', tokoh);
  wadah.addEventListener('pointermove', (e) => {
    const k = wadah.getBoundingClientRect();
    tuju(((e.clientX - k.left) / k.width) * 2 - 1, ((e.clientY - k.top) / k.height) * 2 - 1);
  }, { passive: true });
  wadah.addEventListener('pointerleave', () => tuju(0, 0));
}
// ---------- Rekaman pendek: dimuat dan diputar hanya saat terlihat ----------
if (!diam && !hemat) {
  const mata = new IntersectionObserver((daftar) => {
    for (const { target: v, isIntersecting } of daftar) {
      if (!isIntersecting) {
        v.pause();
        continue;
      }
      if (!v.src) {
        v.addEventListener('playing', () => v.classList.add('jalan'), { once: true });
        v.src = klip(v.dataset.klip, 'kecil' in v.dataset && layarKecil.matches);
      }
      main(v);
    }
  }, { threshold: 0.35 });
  for (const v of $$('video[data-klip]')) mata.observe(v);
}

// ---------- Muncul saat digulir (tanpa skrip, semuanya langsung terlihat) ----------
if (!diam) {
  document.documentElement.classList.add('hidup');
  const mata = new IntersectionObserver((daftar) => {
    for (const { target, isIntersecting } of daftar) {
      if (!isIntersecting) continue;
      target.classList.add('tampak');
      mata.unobserve(target);
    }
  }, { rootMargin: '0px 0px -12% 0px' });
  for (const x of $$('.muncul, .pilih-orang')) mata.observe(x);
}

// ---------- Baris tombol menyala saat ditekan ----------
const baris = $$('[data-tombol]');
let kontrolTampak = false;
let terakhir = -1e9;
new IntersectionObserver(([d]) => { kontrolTampak = d.isIntersecting; }, { threshold: 0.4 }).observe($('#kontrol'));
addEventListener('keydown', (e) => {
  if (!kontrolTampak || e.ctrlKey || e.metaKey || e.altKey) return;
  const b = baris.find((x) => x.dataset.tombol.split(' ').includes(e.code));
  if (!b) return;
  // Spasi baru berhenti menggulir halaman kalau pengunjung memang sedang mencoba tombol lain
  if (e.code === 'Space' && e.target === document.body && e.timeStamp - terakhir < 6000) e.preventDefault();
  terakhir = e.timeStamp;
  b.classList.add('ditekan');
});
addEventListener('keyup', () => setTimeout(() => baris.forEach((b) => b.classList.remove('ditekan')), 140));

// ---------- Bara emas: ringan, hanya digambar saat bagiannya terlihat ----------
function bara(kanvas) {
  const c = kanvas.getContext('2d');
  const butir = [];
  let l = 0, t = 0, dulu = 0, hidup = false, angin = 0, bidik = 0, warna = '', hitung = 0;
  const lahir = (y) => ({ x: Math.random() * l, y, r: 0.6 + Math.random() * 1.7, v: 14 + Math.random() * 34, f: Math.random() * 6.3, k: 0.4 + Math.random() * 0.6 });
  const ukur = () => {
    const s = Math.min(devicePixelRatio, 1.5);
    l = kanvas.clientWidth;
    t = kanvas.clientHeight;
    kanvas.width = l * s;
    kanvas.height = t * s;
    c.setTransform(s, 0, 0, s, 0, 0);
    butir.length = 0;
    for (let i = 0; i < Math.min(46, l / 26); i++) butir.push(lahir(Math.random() * t));
  };
  const gambar = (kini) => {
    if (!hidup) return;
    const d = Math.min(0.05, (kini - dulu) / 1000);
    dulu = kini;
    angin += (bidik - angin) * d * 2;
    c.clearRect(0, 0, l, t);
    if ((hitung = (hitung + 1) % 20) === 1) warna = getComputedStyle(kanvas).color; // di poster, warnanya ikut tokohnya
    c.fillStyle = warna;
    for (const b of butir) {
      b.y -= b.v * d;
      b.x += (Math.sin(kini / 900 + b.f) * 9 + angin * 46 * b.k) * d;
      if (b.y < -6 || b.x < -20 || b.x > l + 20) Object.assign(b, lahir(t + 6));
      c.globalAlpha = b.k * Math.min(1, b.y / (t * 0.55)) * (0.65 + 0.35 * Math.sin(kini / 260 + b.f * 3));
      c.beginPath();
      c.arc(b.x, b.y, b.r, 0, 6.3);
      c.fill();
    }
    requestAnimationFrame(gambar);
  };
  new ResizeObserver(ukur).observe(kanvas);
  kanvas.parentElement.addEventListener('pointermove', (e) => { bidik = (e.clientX / innerWidth) * 2 - 1; }, { passive: true });
  new IntersectionObserver(([d]) => {
    const lama = hidup;
    hidup = d.isIntersecting;
    if (hidup && !lama) {
      dulu = performance.now();
      requestAnimationFrame(gambar);
    }
  }).observe(kanvas);
}
if (!diam) $$('.bara').forEach(bara);
