/* Dibuat otomatis: daftar stiker dan bingkai.
   STIKER  : [tinggi/lebar, folder di assets/images, pangkal sayap (peri)]
   BINGKAI : r = tinggi/lebar, lubang = [tengah x, tengah y, lebar, tinggi, putar] dalam persen */
const STIKER = {
 "sulur-pojok": [
  0.853,
  "daun"
 ],
 "sudut-emas-kanan-atas": [
  1.0,
  "emas"
 ],
 "ranting-lengkung-panjang": [
  0.72,
  "daun"
 ],
 "klip-jepit-2": [
  1.096,
  "aksesori"
 ],
 "sudut-emas-kecil": [
  1.218,
  "emas"
 ],
 "klip-jepit-1": [
  1.096,
  "aksesori"
 ],
 "ranting-kuncup-1": [
  1.359,
  "daun"
 ],
 "sulur-ganda": [
  0.395,
  "daun"
 ],
 "klip-kertas-2": [
  1.925,
  "aksesori"
 ],
 "kilau-emas-tegak": [
  1.233,
  "kilau"
 ],
 "selotip-tumpuk": [
  0.366,
  "selotip"
 ],
 "ranting-bergerigi": [
  1.383,
  "daun"
 ],
 "tag-garis": [
  1.575,
  "label"
 ],
 "perangko-bunga": [
  1.241,
  "label"
 ],
 "label-cherish": [
  0.45,
  "label"
 ],
 "ranting-mini-1": [
  1.057,
  "daun"
 ],
 "ranting-tegak-1": [
  1.792,
  "daun"
 ],
 "pita-satin-sedang": [
  0.799,
  "pita"
 ],
 "pembatas-emas": [
  0.293,
  "emas"
 ],
 "ranting-mini-2": [
  0.928,
  "daun"
 ],
 "tiket-kosong": [
  0.512,
  "label"
 ],
 "ranting-bunga": [
  1.345,
  "daun"
 ],
 "tag-pink-panjang": [
  1.913,
  "label"
 ],
 "ranting-buah-1": [
  1.274,
  "daun"
 ],
 "pita-satin-besar": [
  0.985,
  "pita"
 ],
 "tag-pink-kecil": [
  1.376,
  "label"
 ],
 "pita-satin-kecil": [
  0.604,
  "pita"
 ],
 "sulur-kecil": [
  0.354,
  "daun"
 ],
 "ranting-tegak-2": [
  1.844,
  "daun"
 ],
 "ranting-panjang-1": [
  0.469,
  "daun"
 ],
 "pita-tali-kilau": [
  0.477,
  "pita"
 ],
 "ranting-kuncup-2": [
  1.867,
  "daun"
 ],
 "pita-tali": [
  1.113,
  "pita"
 ],
 "ranting-panjang-2": [
  0.435,
  "daun"
 ],
 "sudut-emas-kanan-bawah": [
  1.0,
  "emas"
 ],
 "sudut-emas-kiri-bawah": [
  1.0,
  "emas"
 ],
 "selotip-pink": [
  0.358,
  "selotip"
 ],
 "ranting-kuncup-3": [
  0.534,
  "daun"
 ],
 "ranting-buah-2": [
  0.848,
  "daun"
 ],
 "kilau-emas-datar": [
  0.6,
  "kilau"
 ],
 "selotip-daun": [
  0.308,
  "selotip"
 ],
 "karangan-bawah": [
  0.383,
  "daun"
 ],
 "bingkai-oval-ukir": [
  1.354,
  "bingkai"
 ],
 "bingkai-tiket": [
  1.529,
  "bingkai"
 ],
 "bingkai-klip-empat": [
  1.558,
  "bingkai"
 ],
 "bingkai-renda": [
  1.0,
  "bingkai"
 ],
 "bingkai-ombak": [
  1.155,
  "bingkai"
 ],
 "bingkai-bintang": [
  0.763,
  "bingkai"
 ],
 "bingkai-bulat": [
  0.993,
  "bingkai"
 ],
 "bingkai-polaroid-ganda": [
  0.902,
  "bingkai"
 ],
 "papan-gelombang-emas": [
  0.746,
  "bingkai"
 ],
 "today-dump": [
  0.574,
  "tulisan"
 ],
 "today-dump-ketik": [
  0.514,
  "tulisan"
 ],
 "a-little-magic-label": [
  0.66,
  "tulisan"
 ],
 "a-little-magic": [
  0.589,
  "tulisan"
 ],
 "cherish-pita": [
  0.388,
  "tulisan"
 ],
 "cherish-hijau": [
  0.302,
  "tulisan"
 ],
 "photos": [
  0.506,
  "tulisan"
 ],
 "memories": [
  0.41,
  "tulisan"
 ],
 "sweet-moments-2": [
  0.444,
  "tulisan"
 ],
 "sweet-moments": [
  0.491,
  "tulisan"
 ],
 "lovely-day": [
  0.618,
  "tulisan"
 ],
 "dreamy": [
  0.393,
  "tulisan"
 ],
 "golden-hour": [
  0.221,
  "tulisan"
 ],
 "fairy-tale": [
  0.325,
  "tulisan"
 ],
 "today": [
  0.455,
  "tulisan"
 ],
 "little-things": [
  0.302,
  "tulisan"
 ],
 "batu": [
  0.543,
  "stiker/hewan"
 ],
 "bulan": [
  1.078,
  "stiker/benda"
 ],
 "bunga-matahari": [
  1.017,
  "stiker/bunga"
 ],
 "bunga-putih": [
  0.997,
  "stiker/bunga"
 ],
 "capung": [
  0.711,
  "stiker/hewan"
 ],
 "cupcake": [
  1.521,
  "stiker/benda"
 ],
 "ikan": [
  0.611,
  "stiker/hewan"
 ],
 "jamur": [
  1.189,
  "stiker/bunga"
 ],
 "kartu-kelinci": [
  1.289,
  "stiker/hewan"
 ],
 "krokus": [
  1.476,
  "stiker/bunga"
 ],
 "kupu": [
  0.613,
  "stiker/hewan"
 ],
 "lili": [
  1.176,
  "stiker/bunga"
 ],
 "macaron": [
  1.442,
  "stiker/benda"
 ],
 "matahari": [
  1.018,
  "stiker/benda"
 ],
 "peri-bunga": [
  1.4,
  "stiker/peri",
  [
   [
    45,
    34.3
   ]
  ]
 ],
 "peri-ceria": [
  1.291,
  "stiker/peri",
  [
   [
    37.2,
    34.4
   ],
   [
    64,
    34.4
   ]
  ]
 ],
 "peri-duduk": [
  1.153,
  "stiker/peri",
  [
   [
    63.7,
    42.1
   ]
  ]
 ],
 "peri-hijau": [
  1.542,
  "stiker/peri",
  [
   [
    49.5,
    36.1
   ]
  ]
 ],
 "peri-pink": [
  1.192,
  "stiker/peri",
  [
   [
    41.2,
    44.4
   ],
   [
    71.3,
    40.2
   ]
  ]
 ],
 "peri-tulip": [
  1.121,
  "stiker/peri"
 ],
 "rusa": [
  0.851,
  "stiker/hewan"
 ],
 "tangan": [
  1.568,
  "stiker/hewan"
 ]
};
const BINGKAI = {"oval-ukir": {"r": 1.354, "bulat": true, "lubang": [[50.09, 52.54, 64.09, 60.66, 0]]}, "tiket": {"r": 1.529, "bulat": false, "lubang": [[49.29, 26.29, 61.25, 25.22, -3.71], [51.71, 62.75, 60.65, 25.45, 4.21]]}, "klip-empat": {"r": 1.558, "bulat": false, "lubang": [[26.65, 39.18, 41.91, 34.21, 0.0], [72.89, 39.18, 41.91, 34.21, 0.0], [26.65, 78.58, 41.91, 34.06, 0.0], [72.89, 78.58, 41.91, 34.06, 0.0]]}, "renda": {"r": 1.0, "bulat": false, "lubang": [[50.11, 50.0, 63.58, 63.37, 0.0]]}, "ombak": {"r": 1.155, "bulat": false, "lubang": [[49.53, 49.3, 57.13, 66.18, -3.43]]}, "bintang": {"r": 0.763, "bulat": false, "lubang": [[49.9, 49.6, 81.98, 72.15, 0.0]]}, "bulat": {"r": 0.993, "bulat": true, "lubang": [[50.0, 49.89, 82.65, 82.31, 0]]}, "polaroid-ganda": {"r": 0.902, "bulat": false, "lubang": [[31.92, 37.15, 50.47, 58.16, -6.88], [68.27, 56.38, 50.17, 57.84, 6.05]]}};
