/* Membuat isi tiap halaman dari susunan di layout.js */
const Pages = (() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const box = ([l, t, w, h, r = 0]) =>
    `left:${l}%;top:${t}%;width:${w}%;${h ? `height:${h}%;` : ""}rotate:${r}deg`;
  const src = (name) => esc(`${CONFIG.folderFoto}${name}.jpg`);
  const focus = (name) => (CONFIG.posisiFoto[name] ? ` style="object-position:${esc(CONFIG.posisiFoto[name])}"` : "");
  const img = (name, alt = "Memory photo") => `<img src="${src(name)}" alt="${alt}"${focus(name)} draggable="false">`;
  const photo = (name, pos, style = "") => `<figure class="photo ${style}" style="${box(pos)}">${img(name)}</figure>`;
  const snap = ([name, l, t, w, h, r, frame]) =>
    `<figure class="snap ${frame}" style="${box([l, t, w, h, r])}">${img(name)}</figure>`;
  // foto di lubang bingkai, gambar bingkai ditaruh di atasnya
  const bingkai = ([nama, l, t, w, r, fotos]) => {
    const b = BINGKAI[nama];
    const isi = b.lubang.map(([x, y, lw, lh, a], i) => !fotos[i] ? "" :
      `<span class="lubang${b.bulat ? " bulat" : ""}" style="left:${x - lw / 2}%;top:${y - lh / 2}%;width:${lw}%;height:${lh}%;rotate:${a}deg">${img(fotos[i])}</span>`).join("");
    return `<figure class="bk" style="left:${l}%;top:${t}%;width:${w}%;aspect-ratio:1/${b.r};rotate:${r}deg">${isi}` +
      `<img class="kayu" src="assets/images/bingkai/bingkai-${nama}.webp" alt="" draggable="false"></figure>`;
  };
  const GERAK = { kupu: "kepak", "pita-satin-sedang": "ayun", "pita-satin-kecil": "ayun", "pita-tali": "ayun", "ranting-bunga": "goyang", "ranting-tegak-1": "goyang", capung: "kepak", ikan: "renang", rusa: "napas", matahari: "putar", bulan: "ayun", "peri-tulip": "goyang",
    lili: "goyang", "bunga-matahari": "goyang", "bunga-putih": "goyang", krokus: "goyang", jamur: "napas", cupcake: "goyang", macaron: "goyang" };
  const pic = (file, cls = "", style = "") =>
    `<img class="${cls}" src="assets/images/${STIKER[file.replace(/-sayap\d$/, "")][1]}/${file}.webp" alt="" draggable="false"${style}>`;
  // peri: sayap dipisah supaya bisa mengepak; kupu & capung: dibelah dua
  const stiker = ([name, l, t, w, r = 0, delay = 0]) => {
    const [ratio, , wings = []] = STIKER[name];
    const gerak = name.startsWith("peri-") && !GERAK[name] ? "terbang" : GERAK[name] || "";
    const isi = name === "kupu" ? "<span class=\"bfly\"><i></i><i></i><i></i></span>"
      : gerak === "kepak" ? pic(name, "kiri") + pic(name, "kanan")
      : wings.map(([x, y], i) => pic(`${name}-sayap${i + 1}`, "sayap", ` style="transform-origin:${x}% ${y}%"`)).join("") + pic(name, "badan");
    return `<span class="st ${gerak}" style="left:${l}%;top:${t}%;width:${w}%;aspect-ratio:1/${ratio};rotate:${r}deg;--jeda:-${delay * 1.3}s"><span>${isi}</span></span>`;
  };
  const halaman = (h) => ({ cls: h.latar || "sage", html: () =>
    (h.bingkai || []).map(bingkai).join("") + (h.foto || []).map(snap).join("") + h.hias.map(stiker).join("") });

  const list = [
    { cls: "cover front", html: () =>
      bingkai(["oval-ukir", 20, 24, 60, 0, ["sampul"]]) +
      `<h1 class="cover-title">${esc(CONFIG.judulBuku)}</h1>` +
      `<div class="cover-names">${esc(CONFIG.untuk)}</div>` +
      [["lili", 1, 70, 28, -14], ["bunga-matahari", 74, 19, 21, 0], ["kupu", 74, 73, 22, -18], ["peri-ceria", 2, 19, 23, -6]].map(stiker).join("") },

    ...HALAMAN.map(halaman),

    { cls: "sage", html: () =>
      `<h2 class="title" style="top:4%">Just you</h2>` +
      bingkai(["klip-empat", 21, 15, 59, -2, ["just-you-1", "just-you-2", "just-you-3", "just-you-4"]]) +
      stiker(["kupu", 77, 3, 19, 14]) + stiker(["peri-bunga", 3, 2, 17, 0, 1]) + stiker(["memories", 27, 85, 46, -2]) },

    { cls: "rose", html: () =>
      `<div class="letter" lang="id"><h2>Surat kecil untukmu</h2>${CONFIG.surat.map((p) => `<p>${esc(p)}</p>`).join("")}</div>` +
      stiker(["karangan-bawah", 24, 87, 52, 0]) },

    { cls: "rose", html: () =>
      `<div class="pieces"><h2>A song for you</h2><div class="vinyl">${img("lagu", "")}</div>` +
      `<div class="row">♫ ${esc(CONFIG.lagu.judul)}</div><button type="button" data-open-drawer>Play it</button></div>` +
      stiker(["peri-hijau", 1, 14, 21, 0]) + stiker(["kupu", 75, 3, 21, 12, 1]) },

    { cls: "cover back-cover", html: () =>
      snap(["sampul-belakang", 27, 27, 46, 36, -4, "polaroid"]) +
      `<div class="cover-names">To be continued…</div>` +
      stiker(["peri-duduk", 3, 60, 29, 0]) + stiker(["rusa", 64, 65, 31, 0]) + stiker(["pita-satin-besar", 39, 11, 22, 4]) + stiker(["kupu", 72, 10, 20, 14]) }
  ];

  function create(i) {
    const el = document.createElement("div");
    // halaman 1, 3, 5.. ada di kiri; latarnya separuh kiri gambar melebar
    el.className = `page ${list[i].cls} ${i % 2 ? "kiri" : "kanan"}`;
    el.dataset.page = i;
    el.innerHTML = list[i].html();
    return el;
  }
  return { create, count: list.length };
})();
