// Isi tulisan halaman. Tokoh, jurus, kasus, dan tombolnya sama dengan di permainan.

// warna: isian lalu tulisan, sama dengan warna panggungnya di game/tools/panggung_web.gd
export const adhyaksa = [
  {
    id: 'bima', warna: ['#ff9a24', '#ffc25a'], nama: 'Feggy', peran: 'Pedang, jarak dekat',
    cerita: 'Feggy maju paling depan. Ia menembus barisan preman, mematahkan serangan, lalu menyeret tersangka dengan rantai borgol.',
    jurus: [
      ['Keberatan!', 'Teriakan yang menghantam semua musuh di depan.'],
      ['Hantaman Gempa!', 'Melompat, lalu memecah lantai dengan sekali tebas.'],
      ['Rantai Borgol!', 'Melilit musuh dan menarik semuanya sekaligus.'],
      ['Pedang Keadilan', 'Pedang raksasa jatuh dari langit.'],
    ],
  },
  {
    id: 'septi', warna: ['#2f8cff', '#8cc8ff'], nama: 'Septi', peran: 'Berkas bukti, jarak jauh',
    cerita: 'Septi tidak perlu mendekat. Setiap lembar bukti di tangannya mengejar tersangka sampai tidak ada lagi tempat bersembunyi.',
    jurus: [
      ['Badai Berkas!', 'Pusaran berkas perkara menyapu musuh di sekitar.'],
      ['Perisai Keadilan!', 'Kubah cahaya yang menahan serangan.'],
      ['Investigasi!', 'Kaca pembesar raksasa membuka kelemahan musuh.'],
      ['Hujan Keadilan', 'Cahaya turun menghujani arena.'],
    ],
  },
  {
    id: 'dewa', warna: ['#18d69a', '#7affd2'], nama: 'Dewa', peran: 'Hologram, jarak menengah',
    cerita: 'Dewa adalah pranata komputer kejaksaan. Tanpa laptop, ia melacak jejak uang dan menyerang lewat hologram dari sarung tangannya.',
    jurus: [
      ['Firewall!', 'Tembok cahaya yang menahan musuh dan peluru.'],
      ['Drone Elang!', 'Elang terbang di sampingmu dan menembaki musuh.'],
      ['Retas Sistem!', 'Musuh di sekitar macet dan mudah dipukul.'],
      ['Mata Satelit', 'Satelit membidik, lalu menembakkan cahaya.'],
    ],
  },
  {
    id: 'putri', warna: ['#ff3a7c', '#ff9cc4'], nama: 'Putri', peran: 'Kujang kembar, paling cepat',
    cerita: 'Dua kujang Putri menyayat lebih cepat dari kedipan mata, dan combonya bisa berlanjut di udara.',
    jurus: [
      ['Langkah Kilat!', 'Melesat menembus barisan sambil menyayat.'],
      ['Tarian Kujang!', 'Berputar di tengah kepungan, semua terkena.'],
      ['Bayangan Kembar!', 'Dua bayangan Putri ikut menyerang.'],
      ['Tarian Seribu Kujang', 'Lingkaran kujang menukik bersamaan.'],
    ],
  },
  {
    id: 'kurnia', warna: ['#ff6420', '#ffb070'], nama: 'Kurnia', peran: 'Tameng dan palu',
    cerita: 'Kurnia adalah benteng tim. Pukulan yang mengenai tamengnya kembali ke pemiliknya, dan tidak ada yang bisa melewatinya.',
    jurus: [
      ['Terjang Tameng!', 'Menerjang lurus dan membawa semua yang menghalangi.'],
      ['Benteng Berjalan!', 'Lapisan baja menahan serangan sambil terus maju.'],
      ['Surat Panggilan!', 'Rantai emas menarik musuh. Wajib hadir!'],
      ['Benteng Negeri', 'Enam tameng raksasa menghunjam bumi.'],
    ],
  },
  {
    id: 'sifa', warna: ['#8a5cff', '#c4b0ff'], nama: 'Sifa', peran: 'Busur dan penyembuhan',
    cerita: 'Sifa melihat lebih jauh dari siapa pun. Panahnya selalu sampai, jebakannya menunggu, dan cahayanya memulihkan seluruh tim.',
    jurus: [
      ['Hujan Panah!', 'Panah naik ke langit, lalu turun menghujani musuh.'],
      ['Jerat Hukum!', 'Jebakan rantai yang mengikat siapa pun yang lewat.'],
      ['Lingkar Pemulih!', 'Lingkaran cahaya yang memulihkan HP.'],
      ['Panah Fajar', 'Satu panah raksasa membelah langit.'],
    ],
  },
  {
    id: 'sinar', warna: ['#ff2c34', '#ff9a8e'], nama: 'Sinar', peran: 'Belati, serangan senyap',
    cerita: 'Sinar bertugas di operasi senyap. Ia melompat dua kali di udara, muncul di belakang musuh, dan memukul paling keras dari sana.',
    jurus: [
      ['Tebasan Senyap!', 'Melesat menembus barisan dalam satu cabutan.'],
      ['Bom Asap!', 'Tirai asap membuat musuh kehilangan jejaknya.'],
      ['Titik Lumpuh!', 'Totokan ke tiga titik saraf. Musuh berhenti bergerak.'],
      ['Malam Seribu Bayangan', 'Bayangannya menebas dari segala arah.'],
    ],
  },
  {
    id: 'aurel', warna: ['#9ade24', '#d2f88a'], nama: 'Aurel', peran: 'Sains forensik',
    cerita: 'Aurel meneliti barang bukti di laboratorium forensik. Labu reaksinya meledak mengenai banyak musuh, dan energinya terisi lebih cepat.',
    jurus: [
      ['Nitrogen Cair!', 'Uap beku menjalar dan mengunci semua di depannya.'],
      ['Ruang Hampa!', 'Bola tekanan rendah yang menyedot musuh ke satu titik.'],
      ['Serum Pemulih!', 'Serum racikannya mengembalikan HP.'],
      ['Reaksi Inti', 'Inti cahaya memadat, lalu meledak.'],
    ],
  },
];

// Lima kasus utama
export const kasus = [
  { nama: 'Sekolah Harapan', gambar: 'level-sekolah', bos: 'Ketua Komite', cerita: 'Dana sekolah raib dan bangku kelas tidak pernah dibeli. Telusuri lorong dan kelas sampai pelakunya terpojok.' },
  { nama: 'Pelabuhan Malam', gambar: 'level-pelabuhan', bos: 'Don Elite', cerita: 'Barang mewah diselundupkan di tengah hujan. Kumpulkan bukti di antara peti kemas.' },
  { nama: 'Istana Raja Korupsi', gambar: 'level-istana', bos: 'Raja Korupsi', cerita: 'Istana yang dibangun dari uang rakyat, dengan pengawal di setiap pintu.' },
  { nama: 'Menara Sang Dalang', gambar: 'level-menara', bos: 'Sang Dalang', cerita: 'Kejar mobil hitam menembus kota, lalu selamatkan saksi di atap gedung.' },
  { nama: 'Kereta Malam', gambar: 'level-kereta', bos: 'Masinis Hitam', cerita: 'Kereta tahanan dibajak. Lompati gerbongnya dan rebut lokomotif.' },
];

// Delapan misi khusus dari ruang pimpinan
export const misi = [
  { nama: 'Rumah Sakit', gambar: 'misi-6', tema: 'Pengadaan alat kesehatan' },
  { nama: 'Desa Terpencil', gambar: 'misi-7', tema: 'Dana pembangunan desa' },
  { nama: 'Tambang Ilegal', gambar: 'misi-8', tema: 'Tambang tanpa izin' },
  { nama: 'Gedung Perbankan', gambar: 'misi-9', tema: 'Pencucian uang' },
  { nama: 'Bandara', gambar: 'misi-10', tema: 'Pelarian buronan' },
  { nama: 'Penjara', gambar: 'misi-11', tema: 'Pelarian tahanan' },
  { nama: 'Pulau Pribadi', gambar: 'misi-12', tema: 'Persembunyian mafia' },
  { nama: 'Gedung Pemerintahan', gambar: 'misi-13', tema: 'Konspirasi pejabat' },
];

// klip: rekaman pendek di public/klip. lebar: rekaman bergaris hitam yang dipotong di halaman
export const permainan = [
  { gambar: 'main-tarung', klip: 'tarung', lebar: true, judul: 'Bertarung', ket: 'Combo di darat dan di udara, tangkisan, lalu borgol musuh yang menyerah.' },
  { gambar: 'main-bukti', klip: 'bukti', lebar: true, judul: 'Membongkar bukti', ket: 'Periksa rekaman CCTV, sidik jari, dokumen palsu, dan aliran dana.' },
  { gambar: 'main-sita', klip: 'sita', lebar: true, judul: 'Menyita aset', ket: 'Temukan peti aset di tiap kasus, segel, lalu pulihkan uangnya lewat putusan.' },
  { gambar: 'main-sidang', klip: 'sidang', lebar: true, judul: 'Menuntut di sidang', ket: 'Patahkan dalih terdakwa dengan bukti yang tepat, lalu bacakan tuntutan.' },
  { gambar: 'main-markas', klip: 'markas', lebar: true, judul: 'Menjelajahi markas', ket: 'Pilih kasus, latihan, perkuat senjata, dan mengobrol dengan rekan.' },
  { gambar: 'main-tim', klip: 'tim', lebar: true, judul: 'Bermain bersama', ket: 'Panggil dua rekan dalam Serangan Bertiga, atau main berdua di satu PC.' },
];

// Yang baru di versi ini
export const baru = [
  { nama: 'Delapan wajah baru', ket: 'Kedelapan adhyaksa tampil dengan wajah, rambut, dan seragam yang dibuat ulang dari awal.' },
  { nama: 'Tempat yang lebih hidup', ket: 'Hujan datang lalu reda, angin menggoyang pohon, dan guru, siswa, serta satpam bisa diajak bicara.' },
  { nama: 'Gerak dan pukulan baru', ket: 'Badan condong saat menikung, lawan terdorong sesuai arah pukulan, dan kamera mendekat saat duel.' },
  { nama: 'Lebih ringan di Android', ket: 'Efek dan musuh disiapkan lebih dulu di layar memuat, supaya pertarungan tidak tersendat di tengah jalan.' },
];
// Unsur ketiga: kode tombol keyboard, supaya barisnya menyala saat ditekan di halaman
export const kontrolPc = [
  ['W A S D', 'Bergerak', 'KeyW KeyA KeyS KeyD'],
  ['J atau klik kiri', 'Pukul, tekan berulang untuk combo', 'KeyJ'],
  ['Spasi', 'Lompat', 'Space'],
  ['Shift', 'Berguling menghindar', 'ShiftLeft ShiftRight'],
  ['V', 'Menangkis', 'KeyV'],
  ['E', 'Menangkap, mengangkat, atau memeriksa', 'KeyE'],
  ['1 2 3', 'Jurus tokoh', 'Digit1 Digit2 Digit3'],
  ['F', 'Jurus senjata', 'KeyF'],
  ['Q', 'Ganti tokoh', 'KeyQ'],
  ['T', 'Panggil rekan. Tambah arah untuk memberi perintah', 'KeyT'],
  ['R', 'Ultimate, saat POWER penuh', 'KeyR'],
  ['Esc', 'Jeda', 'Escape'],
];

export const kontrolHp = [
  ['Tuas kiri', 'Bergerak'],
  ['Tombol merah', 'Pukul, tahan untuk combo'],
  ['Tombol biru', 'Lompat'],
  ['Tombol hijau', 'Berguling, atau menangkis saat tuas dilepas'],
  ['Tombol borgol', 'Muncul saat ada yang bisa ditangkap atau diangkat'],
  ['Tombol bergambar', 'Jurus tokoh dan jurus senjata'],
  ['Potret kecil', 'Ganti tokoh, atau serangan bersama saat menyala'],
  ['Lambang emas', 'Ultimate, saat POWER penuh'],
];
