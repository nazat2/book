/* Efek saat halaman dibuka. Tiap bukaan punya efek sendiri:
   1 hati, 2 sakura, 3 bintang, 4 gelembung, 5 kupu-kupu, akhir: konfeti hati. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const acak = (a, b) => a + Math.random() * (b - a);
  const pilih = (a, i) => a[i % a.length];
  const lapis = document.createElement("div");
  lapis.className = "efek";
  lapis.setAttribute("aria-hidden", "true");
  document.body.append(lapis);

  const svg = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  const HATI = svg("M12 21C5 16 1 12 1 7.500a5.600 5.600 0 0 1 11-2 5.600 5.600 0 0 1 11 2C23 12 19 16 12 21z");
  const KELOPAK = svg("M12 23C4 18 2 9 7 2l5 4 5-4c5 7 3 16-5 21z");
  const BINTANG = svg("M12 0c1.500 8 4 10.500 12 12-8 1.500-10.500 4-12 12-1.500-8-4-10.500-12-12C8 10.500 10.500 8 12 0z");
  const KUPU = '<span class="bfly"><i></i><i></i><i></i></span>';

  // satu butir: isi, posisi awal, ukuran, warna, dan lintasannya
  function butir(isi, x, y, lebar, warna, gerak, durasi, jeda = 0, kelas = "") {
    if (lapis.childElementCount > 60) return;
    const el = document.createElement("i");
    el.className = kelas;
    el.innerHTML = isi;
    el.style.cssText = `left:${x}px;top:${y}px;width:${lebar}px;color:${warna}`;
    lapis.append(el);
    el.animate(gerak, { duration: durasi, delay: jeda, easing: "ease-out", fill: "both" }).onfinish = () => el.remove();
  }
  const geser = (dx, dy, skala = 1, putar = 0) => `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${skala}) rotate(${putar}deg)`;

  const EFEK = {
    hati(r) {
      for (let i = 0; i < 16; i++) {
        const dx = acak(-35, 35), naik = acak(90, 210), m = acak(-25, 25);
        butir(HATI, r.left + r.width * acak(.08, .92), r.top + r.height * acak(.45, .95), acak(14, 30), pilih(["#c2305f", "#e8628c", "#f08fab"], i), [
          { transform: geser(0, 0, 0), opacity: 0 },
          { transform: geser(dx * .4, -naik * .3, 1.15, m), opacity: 1, offset: .25 },
          { transform: geser(-dx * .3, -naik * .7, 1, -m), opacity: .85, offset: .65 },
          { transform: geser(dx, -naik, .8, m), opacity: 0 }
        ], acak(1400, 2100), i * 45);
      }
    },
    sakura(r) {
      for (let i = 0; i < 26; i++) {
        const jatuh = r.height * acak(.8, 1.5), angin = acak(40, 140), p = acak(120, 420);
        butir(KELOPAK, r.left + r.width * acak(-.1, .9), r.top - acak(0, 40), acak(12, 22), pilih(["#f4a9c0", "#fbd0dc", "#e8809f"], i), [
          { transform: geser(0, 0, .6), opacity: 0 },
          { transform: geser(angin * .6, jatuh * .3, 1, p * .3), opacity: 1, offset: .2 },
          { transform: geser(angin * .2, jatuh * .65, .9, p * .65), opacity: 1, offset: .6 },
          { transform: geser(angin, jatuh, .8, p), opacity: 0 }
        ], acak(2000, 3000), i * 40);
      }
    },
    bintang(r) {
      for (let i = 0; i < 22; i++) {
        butir(BINTANG, r.left + r.width * acak(0, 1), r.top + r.height * acak(-.08, 1.08), acak(14, 34), pilih(["#f4b53a", "#e39a12", "#ffd66b"], i), [
          { transform: geser(0, 0, 0, 0), opacity: 0 },
          { transform: geser(0, 0, 1.2, 45), opacity: 1, offset: .35 },
          { transform: geser(0, 0, .5, 70), opacity: .5, offset: .6 },
          { transform: geser(0, 0, 1, 100), opacity: 1, offset: .8 },
          { transform: geser(0, -10, 0, 135), opacity: 0 }
        ], acak(1100, 1600), acak(0, 700));
      }
    },
    gelembung(r) {
      for (let i = 0; i < 18; i++) {
        const naik = acak(r.height * .7, r.height * 1.4), dx = acak(-30, 30);
        butir("", r.left + r.width * acak(.05, .95), r.top + r.height * acak(.8, 1.1), acak(16, 40), "#c2668a", [
          { transform: geser(0, 0, .3), opacity: 0 },
          { transform: geser(dx, -naik * .4, 1), opacity: 1, offset: .25 },
          { transform: geser(-dx, -naik * .85, 1.05), opacity: .9, offset: .85 },
          { transform: geser(-dx, -naik, 1.5), opacity: 0 }
        ], acak(1900, 2700), i * 60, "gelembung");
      }
    },
    kupu(r) {
      for (let i = 0; i < 7; i++) {
        const sisi = i % 2 ? 1 : -1, dx = sisi * acak(40, innerWidth * .4), naik = acak(r.height * .8, r.height * 1.6);
        butir(KUPU, r.left + r.width * acak(.3, .7), r.top + r.height * acak(.5, .9), acak(34, 60), "", [
          { transform: geser(0, 0, .3, 0), opacity: 0 },
          { transform: geser(dx * .5, -naik * .2, 1, sisi * 28), opacity: 1, offset: .2 },
          { transform: geser(dx * .25, -naik * .6, 1, -sisi * 8), opacity: 1, offset: .6 },
          { transform: geser(dx, -naik, .8, sisi * 24), opacity: 0 }
        ], acak(2600, 3400), i * 120);
      }
    },
    konfeti() {
      for (let i = 0; i < 46; i++) {
        const dx = acak(-60, 60);
        butir(i % 3 ? HATI : KELOPAK, acak(0, innerWidth), -30, acak(12, 26), pilih(["#c2305f", "#e8628c", "#f4b53a", "#a83e63"], i), [
          { transform: geser(0, 0), opacity: 1 },
          { transform: geser(dx, innerHeight + 60, 1, acak(-300, 300)), opacity: .8 }
        ], acak(2600, 4200), i * 45);
      }
    }
  };
  const URUTAN = ["hati", "sakura", "bintang", "gelembung", "kupu"];

  let sebelum = 0;
  document.addEventListener("halaman", (e) => {
    const page = e.detail;
    if (page === sebelum) return;
    sebelum = page;
    if (!page) return; // sampul depan tertutup
    const buku = document.getElementById("book");
    lapis.replaceChildren(); // efek halaman sebelumnya langsung dibersihkan
    const nama = buku.dataset.where === "back" ? "konfeti" : URUTAN[(Math.ceil(page / 2) - 1) % URUTAN.length];
    EFEK[nama](buku.getBoundingClientRect());
  });
})();
