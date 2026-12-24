/* Susunan isi buku. Semua angka dalam persen halaman.
   bingkai : [nama bingkai (lihat assets/images/bingkai), kiri, atas, lebar, putar, [foto...]]
   foto    : [nama file, kiri, atas, lebar, tinggi, putar, "polaroid"]
   hias    : [nama stiker, kiri, atas, lebar, putar, jeda gerak]
   latar   : "sage" (hijau) | "zaitun" (zaitun emas)
             Satu latar membentang di dua halaman, jadi pasangan (2-3, 4-5, dst) harus sama. */
const HALAMAN = [
  { bingkai: [["tiket", 20, 28, 61, -2, ["hal-1-1", "hal-1-2"]]],
    hias: [["today-dump", 19, 2, 62, -2], ["pita-satin-sedang", 2, 34, 19, -8], ["ranting-bunga", 4, 50, 17, -6, 1],
           ["pita-satin-kecil", 78, 52, 20, 8, 2], ["lili", 2, 74, 24, -10], ["photos", 68, 88, 30, -4], ["peri-bunga", 76, 24, 22, 0]] },
  { bingkai: [["bintang", 5, 7, 54, -4, ["hal-2-1"]], ["renda", 5, 43, 46, 6, ["hal-2-3"]], ["bintang", 43, 68, 52, -5, ["hal-2-4"]]],
    foto: [["hal-2-2", 51, 31, 41, 20, -7, "polaroid"]],
    hias: [["matahari", 79, 2, 17, 0], ["bulan", 62, 7, 13, -8], ["dreamy", 6, 32, 34, -5], ["peri-hijau", 73, 49, 23, 0, 1], ["rusa", 3, 76, 36, 0]] },
  { bingkai: [["bulat", 59, 4, 35, 0, ["hal-3-1"]]],
    foto: [["hal-3-2", 12, 32, 34, 29.6, 2, "polaroid"], ["hal-3-3", 53, 33, 34, 29.2, -2, "polaroid"],
           ["hal-3-4", 12, 65, 34, 30.4, -2, "polaroid"], ["hal-3-5", 53, 66, 34, 29.1, 3, "polaroid"]],
    hias: [["peri-tulip", 29, 4, 26, 0], ["sweet-moments", 2, 8, 30, -6], ["klip-kertas-2", 46, 27, 7, 8],
           ["ranting-tegak-1", 86, 52, 13, 8], ["bunga-putih", 1, 58, 14, 0, 2], ["kupu", 40, 87, 18, -12, 1]] },
  { bingkai: [["ombak", 5, 5, 48, -4, ["hal-4-1"]], ["oval-ukir", 54, 33, 43, 5, ["hal-4-2"]]],
    foto: [["hal-4-3", 11, 57, 40, 37, -4, "polaroid"]],
    hias: [["peri-duduk", 58, 2, 36, 0], ["lovely-day", 2, 48, 27, -8], ["macaron", 55, 70, 12, -6], ["cupcake", 74, 72, 21, 6], ["pita-tali", 1, 1, 15, -14]] },
  { latar: "zaitun",
    bingkai: [["renda", 6, 33, 46, -7, ["hal-5-1"]], ["bintang", 8, 66, 54, -5, ["hal-5-3"]]],
    foto: [["hal-5-2", 56, 38, 38, 21, 7, "polaroid"]],
    hias: [["tangan", 6, 4, 22, -8], ["kartu-kelinci", 68, 4, 25, 5], ["golden-hour", 29, 12, 40, -3], ["kupu", 36, 23, 25, -10],
           ["bunga-putih", 70, 62, 23, 0, 1], ["batu", 66, 86, 30, 0]] },
  { latar: "zaitun",
    bingkai: [["oval-ukir", 14, 12, 74, 0, ["hal-6-1"]]],
    hias: [["fairy-tale", 4, 3, 46, -5], ["peri-pink", 64, 1, 33, 4], ["lili", 70, 72, 27, 10], ["krokus", 3, 68, 16, -10, 1],
           ["peri-ceria", 30, 80, 23, 0, 2]] },
  { foto: [["hal-7-1", 9, 26, 38, 27, -4, "polaroid"], ["hal-7-2", 53, 27, 39, 26, 6, "polaroid"], ["hal-7-3", 13, 61, 74, 25, 0, "polaroid"]],
    hias: [["a-little-magic", 26, 3, 48, -3], ["capung", 2, 4, 22, -16], ["peri-ceria", 77, 3, 21, 6], ["kilau-emas-datar", 3, 53, 34, 0], ["jamur", 1, 80, 24, 0], ["kupu", 68, 84, 24, 12]] }
];
