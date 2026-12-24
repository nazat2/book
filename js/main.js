(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;

  // Pasang gambar dari config
  for (const [key, path] of Object.entries(CONFIG.gambar)) {
    root.style.setProperty(`--${key}`, `url("${new URL(path, document.baseURI).href}")`);
  }
  document.querySelectorAll("[data-img]").forEach((i) => (i.src = CONFIG.gambar[i.dataset.img]));
  document.title = `${CONFIG.judulBuku} · ${CONFIG.untuk}`;

  const [y, m, d] = CONFIG.tanggalJadian.split("-").map(Number);
  const start = new Date(y, m - 1, d), now = new Date();
  const date = start.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
  $("since").textContent = `Since ${date}.`;

  $("brandTitle").textContent = CONFIG.judulBuku;

  // Kelopak jatuh
  $("petals").append(...Array.from({ length: 9 }, (_, i) => {
    const p = document.createElement("i");
    p.style.cssText = `left:${(i * 37 + 8) % 100}%;animation-duration:${11 + (i % 4) * 3}s;animation-delay:-${i * 2.3}s;scale:${0.6 + (i % 3) * 0.25}`;
    return p;
  }));

  // Muat gambar halaman lebih dulu supaya tidak berkedip saat dibalik
  const fotos = HALAMAN.flatMap((h) => [...(h.foto || []).map(([n]) => n), ...(h.bingkai || []).flatMap((b) => b[5])])
    .map((n) => `${CONFIG.folderFoto}${n}.jpg`);
  const dipakai = HALAMAN.flatMap((h) => h.hias.map(([n]) => n));
  const stikers = [...new Set(dipakai)].flatMap((n) => {
    const [, folder, sayap = []] = STIKER[n];
    return [n, ...sayap.map((_, i) => `${n}-sayap${i + 1}`)].map((f) => `assets/images/${folder}/${f}.webp`);
  });
  [...fotos, ...stikers].forEach((src) => { const i = new Image(); i.src = src; i.decode().catch(() => {}); });

  // Dialog
  const open = (dlg) => { if (!dlg.open) dlg.showModal(); };
  document.querySelectorAll("dialog").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) return dlg.close();
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (outside || dlg.id === "zoom") dlg.close();
    });
  });
  $("drawer").addEventListener("close", Extras.stopAll);

  const openDrawer = () => open($("drawer"));
  $("moreBtn").addEventListener("click", openDrawer);
  $("helpBtn").addEventListener("click", () => open($("help")));
  // klik dari halaman buku atau halaman yang diperbesar
  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-open-drawer]")) return;
    if ($("zoom").open) $("zoom").close();
    openDrawer();
  });

  // Ditunda satu giliran supaya "klik" sisa sentuhan tidak langsung menutup dialog
  document.addEventListener("zoompage", (e) => setTimeout(() => {
    const p = Pages.create(e.detail);
    p.classList.add("full");
    $("zoomBody").replaceChildren(p);
    open($("zoom"));
  }, 30));

  $("replayBtn").addEventListener("click", () => {
    $("help").close();
    Book.reset();
    Intro.replay();
  });

  // Datar / 3D
  const stage = $("stage");
  let is3d = true;
  stage.classList.add("is3d");
  $("viewBtn").addEventListener("click", () => {
    is3d = !is3d;
    $("viewBtn").textContent = is3d ? "3D" : "Flat";
    stage.classList.toggle("is3d", is3d);
    Book.set3d(is3d);
  });

  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]") || $("app").inert) return;
    if (e.key === "ArrowRight") Book.go(1);
    if (e.key === "ArrowLeft") Book.go(-1);
  });

  // Simpan PDF
  const fillPrint = () => $("printArea").replaceChildren(...Array.from({ length: Pages.count }, (_, i) => {
    const p = Pages.create(i);
    p.classList.add("full");
    return p;
  }));
  $("printBtn").addEventListener("click", async () => {
    fillPrint();
    await Promise.all([...$("printArea").querySelectorAll("img")].map((i) => i.decode().catch(() => {})));
    window.print();
  });
  window.addEventListener("beforeprint", () => { if (!$("printArea").childElementCount) fillPrint(); });

  new ResizeObserver(() => Book.layout()).observe(stage);
})();
