/* =====================================================
   EDIT DI SINI SAJA. Nama, teks, foto, lagu, gambar.
   Semua alamat file dihitung dari index.html.
   ===================================================== */
const CONFIG = {
  dari: "Nazat",
  untuk: "Jessica",
  tanggalJadian: "2026-10-24",
  judulBuku: "My Favorite",

  // Gambar tampilan (bukan foto orang)
  gambar: {
    latar: "assets/images/latar/bg-paper.svg",
    halamanHijau: "assets/images/latar/halaman-hijau-pusaran.webp",
    halamanZaitun: "assets/images/latar/halaman-zaitun-emas.webp",
    halamanPink: "assets/images/latar/halaman-pink-krem.webp",
    halamanKrem: "assets/images/latar/page-cream.svg",
    kandil: "assets/images/pembuka/chandelier.svg",
    balerina: "assets/images/pembuka/ballerina.png",
    sampul: "assets/images/latar/sampul.webp",
    pojok: "assets/images/emas/sudut-emas-kiri-bawah.webp", // hiasan di sudut layar
    kupuHidup: "assets/images/stiker/hewan/kupu.webp" // kupu-kupu yang terbang di layar
  },

  // Posisi sumbu lilin pada gambar kandil, dalam persen [kiri, atas].
  // Ubah kalau gambar kandilmu beda.
  lilin: [[13.3, 60], [26.7, 44.3], [50, 65.7], [73.3, 44.3], [86.7, 60]],
  rasioKandil: "600 / 700", // lebar / tinggi gambar kandil

  // FOTO ORANG ada di assets/photos. Ganti foto = timpa file dengan nama yang sama.
  // Lihat panduan-foto.jpg untuk tahu file mana ada di halaman mana.
  folderFoto: "assets/photos/",

  // Kalau wajah kurang pas, geser di sini: "nama-file": "kiri% atas%".
  // Contoh: "hal-2-1": "50% 20%"  (angka atas makin kecil = yang tampak makin ke atas)
  posisiFoto: {},

  // ketukanAwal = detik ketukan pertama, bpm = tempo. Lilin menyala pas di ketukan.
  lagu: { file: "assets/audio/lagu.mp3", judul: "Love", artis: "for you", bpm: 98, ketukanAwal: 0.58 },

  // Video: isi salah satu, atau kosongkan dua-duanya untuk menyembunyikan.
  video: { file: "", youtubeId: "" }, // file: "assets/video/kita.mp4"

  surat: [
    "Jessica,",
    "Dari sekian banyak orang, aku bersyukur ketemunya sama kamu.",
    "Kamu nggak perlu ngapa-ngapain buat bikin aku seneng. Ada kamu aja udah cukup.",
    "Kalau lagi sama kamu, waktu rasanya cepet banget. Kalau lagi nggak sama kamu, kepikirannya kamu lagi.",
    "Aku suka kamu yang lagi ceria, yang lagi diem, bahkan yang lagi ngambek. Semuanya tetep kamu.",
    "Jadi jangan ke mana-mana, ya. Aku masih pengen bikin banyak cerita bareng kamu.",
    "Sayang,\nNazat"
  ]
};
