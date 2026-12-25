# Untuk Jessica

## Cara buka
Ekstrak zip, lalu buka `index.html` di Chrome, Safari, atau Edge. Tidak perlu install apa pun.

## Susunan folder
    index.html
    panduan-foto.jpg   peta: nama file foto ada di halaman mana
    css/               tampilan dan gerakan
    js/config.js       EDIT DI SINI (teks, surat, lagu, posisi foto)
    js/layout.js       letak bingkai, foto, dan stiker di tiap halaman
    js/aset.js         daftar ukuran aset (otomatis)
    js/vendor/         efek balik halaman (StPageFlip, MIT)
    assets/
      photos/          foto orang, satu file per bingkai
      images/
        bingkai/       bingkai foto
        kupu/          sayap dan badan kupu-kupu (dikepakkan lewat css/motion.css)
        tulisan/       stiker tulisan (Today Dump, Dreamy, dll)
        daun/          ranting dan sulur
        emas/          sudut dan pembatas emas
        pita/          pita
        aksesori/      klip
        selotip/       washi tape
        label/         tiket, tag, perangko
        kilau/         percikan emas
        stiker/        peri/ hewan/ bunga/ benda/
        latar/         kertas latar, halaman, sampul
        pembuka/       kandil dan balerina
      audio/           lagu.mp3
      fonts/           huruf (LISENSI-FONT.txt biarkan saja)

File berakhiran `-sayap` adalah sayap peri yang dipisah supaya bisa mengepak.

## Ganti foto
1. Buka `panduan-foto.jpg`, cari nama file di bingkai yang mau diganti.
2. Ganti nama foto barumu persis sama (contoh `hal-3-1.jpg`), lalu timpa di `assets/photos/`.
3. Refresh. Foto otomatis mengisi bingkai, tidak gepeng, sisanya terpotong.

Format harus `.jpg`. Kalau wajah kurang pas, atur di `js/config.js`:

    posisiFoto: { "hal-3-1": "50% 20%" },

Angka pertama geser kiri-kanan, angka kedua atas-bawah (0% sampai 100%).

## Ganti isi lain
- Teks, nama, surat: `js/config.js`.
- Lagu: timpa `assets/audio/lagu.mp3`.

## Kirim ke Jessica
Kirim link, jangan zip (HP susah membukanya).
Buka https://app.netlify.com/drop lalu seret folder ini.
Siapa pun yang punya link bisa melihat isinya, termasuk foto.

## Catatan
- Video YouTube hanya tampil tertanam setelah di-hosting.
- "Simpan PDF": pilih "Simpan sebagai PDF" di dialog cetak.
