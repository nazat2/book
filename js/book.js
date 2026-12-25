/* Buku: selalu terbuka dua halaman, juga di HP (sampul tertutup diperbesar).
   Lembaran melengkung memakai StPageFlip (js/vendor, lisensi MIT). */
const Book = (() => {
  const el = document.getElementById("book");
  const stage = document.getElementById("stage");
  const tilt = document.getElementById("tilt");
  const label = document.getElementById("pageLabel");
  const prev = document.getElementById("prevBtn");
  const next = document.getElementById("nextBtn");
  const RATIO = 3 / 4;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const sentuh = matchMedia("(pointer: coarse)").matches; // HP/tablet: dibuat lebih ringan
  const last = Pages.count - 1;
  let pf = null, host = null, spread = true, pw = 0, ph = 0, page = 0, g = null;

  const sheets = () => Array.from({ length: Pages.count }, (_, i) => {
    const s = document.createElement("div");
    s.className = "sheet";
    s.append(Pages.create(i));
    return s;
  });

  // Mode dua halaman: satu "view" = sepasang halaman
  const viewCount = () => (spread ? Math.ceil(last / 2) + 1 : Pages.count);
  const viewOf = (p) => (spread ? Math.ceil(p / 2) : p);

  // Sampul tertutup digeser ke tengah
  function place(p) {
    const where = !spread ? "single" : p <= 0 ? "front" : p >= last ? "back" : "open";
    el.dataset.where = where;
  }

  function updateNav(p) {
    const at = viewOf(p), n = viewCount();
    label.textContent = p === 0 ? "Cover" : p >= last ? "The end" : spread ? `${at * 2}–${at * 2 + 1}` : `${p + 1}`;
    const dots = document.getElementById("dots");
    if (dots.childElementCount !== n) dots.replaceChildren(...Array.from({ length: n }, () => document.createElement("i")));
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i === at));
    prev.disabled = at === 0;
    next.disabled = at === n - 1;
  }

  // nomor halaman tujuan kalau maju / mundur satu lembar
  function target(dir) {
    const v = Math.max(0, Math.min(viewCount() - 1, viewOf(page) + dir));
    return spread ? (v === 0 ? 0 : Math.min(last, v * 2 - 1)) : v;
  }

  function create() {
    host = document.createElement("div");
    el.replaceChildren(host);
    size();
    pf = new St.PageFlip(host, {
      width: pw, height: ph, size: "fixed", autoSize: false, showCover: true, usePortrait: true,
      useMouseEvents: false, showPageCorners: true, maxShadowOpacity: sentuh ? 0.2 : 0.3, flippingTime: sentuh ? 900 : 1300
    });
    const items = sheets();
    host.append(...items);
    pf.loadFromHTML(items);
    size();
    // sampul ikut melengkung seperti kertas, tidak kaku seperti papan
    pf.getPage(0).setDensity("soft");
    pf.getPage(last).setDensity("soft");
    pf.on("flip", (e) => { page = e.data; place(page); updateNav(page); document.dispatchEvent(new CustomEvent("halaman", { detail: page })); });
    pf.on("changeState", (e) => { if (e.data === "read") { place(page); updateNav(page); } });
  }

  function size() {
    host.style.width = `${spread ? pw * 2 : pw}px`;
    host.style.height = `${ph}px`;
    host.style.minWidth = host.style.minHeight = "0";
  }

  function layout() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    spread = true;
    pw = Math.floor(Math.min(w / (spread ? 2 : 1), h * RATIO, 520));
    ph = Math.floor(pw / RATIO);
    el.style.setProperty("--pw", `${pw}px`);
    el.style.setProperty("--ph", `${ph}px`);
    stage.classList.toggle("spread", spread);
    // HP tegak: sampul tertutup diperbesar supaya tidak terlihat mungil
    const tegak = w / h <= 1.05;
    stage.classList.toggle("tegak", tegak);
    el.style.setProperty("--besar", tegak ? Math.min(1.7, w * 0.92 / pw, h / ph).toFixed(3) : 1);
    g = null;
    el.style.transition = "none";
    if (!pf) create();
    else {
      const s = pf.getSettings();
      Object.assign(s, { width: pw, height: ph, minWidth: pw, maxWidth: pw, minHeight: ph, maxHeight: ph });
      size();
      pf.getRender().update();
      pf.turnToPage(page);
      // mode satu halaman bisa berhenti di halaman mana saja; samakan setelah ganti mode
      page = pf.getCurrentPageIndex();
    }
    place(page);
    updateNav(page);
    el.offsetWidth; // terapkan posisi tanpa animasi
    el.style.transition = "";
  }

  function go(dir) {
    if (!pf) return;
    pf.getRender().finishAnimation(); // ketukan beruntun: selesaikan lembar sebelumnya dulu
    if ((dir < 0 ? prev : next).disabled) return;
    const to = target(dir);
    if (reduce.matches) {
      pf.turnToPage(to);
      page = pf.getCurrentPageIndex();
      place(page);
      updateNav(page);
      return;
    }
    place(to);
    updateNav(to);
    if (dir > 0) pf.flipNext("bottom");
    else pf.flipPrev("bottom");
  }

  /* Gerakan:
     - geser mendatar = sudut halaman ikut jari lalu dibalik
     - geser tegak, atau geser di luar buku (mode 3D) = buku diputar
     - ketuk halaman = perbesar; ketuk dua kali di luar buku = luruskan lagi */
  let rx = 0, ry = 0, is3d = true, lastTap = 0;

  function applyTilt() {
    tilt.style.transform = is3d && (rx || ry) ? `rotateX(${rx}deg) rotateY(${ry}deg)` : "none";
  }
  function set3d(on) { is3d = on; rx = 0; ry = 0; applyTilt(); }
  const clamp = (v, max) => Math.max(-max, Math.min(max, v));

  // posisi kursor di dalam area buku
  function local(e) {
    const block = pf.getUI().getDistElement(), r = block.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (block.offsetWidth / r.width), y: (e.clientY - r.top) * (block.offsetHeight / r.height) };
  }

  // mulai melipat dari sudut yang sesuai arah geser
  function grab(e) {
    if (!pf || reduce.matches || (g.dir > 0 ? next : prev).disabled || pf.getState() === "flipping") return false;
    const block = pf.getUI().getDistElement();
    const bottom = g.start.y > ph / 2;
    g.corner = { x: g.dir > 0 ? block.offsetWidth - 4 : 4, y: bottom ? ph - 4 : 4 };
    pf.startUserTouch(g.corner);
    return true;
  }

  stage.addEventListener("pointerdown", (e) => {
    if (e.button || !e.isPrimary || g || !pf) return;
    g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), target: e.target, start: local(e),
          onBook: !!e.target.closest(".sheet"), mode: "", rx, ry };
  });

  window.addEventListener("pointermove", (e) => {
    if (!pf) return;
    if (!g) {
      // sudut halaman terangkat saat kursor mendekat
      if (e.pointerType === "mouse" && !reduce.matches && !document.querySelector("dialog[open]") && !document.getElementById("app").inert) pf.userMove(local(e), false);
      return;
    }
    if (e.pointerId !== g.id) return;
    const dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.mode) {
      if (Math.hypot(dx, dy) < 9) return;
      const sideways = Math.abs(dx) > Math.abs(dy);
      if (sideways && (g.onBook || !is3d)) {
        g.mode = "flip";
        g.dir = dx < 0 ? 1 : -1;
        g.held = grab(e);
      } else {
        g.mode = is3d ? "turn" : "none";
        stage.classList.add("grabbing");
      }
    }
    if (g.mode === "turn") {
      ry = clamp(g.ry + dx * 0.18, 34);
      rx = clamp(g.rx - dy * 0.15, 30);
      applyTilt();
    } else if (g.mode === "flip" && g.held) {
      pf.userMove({ x: g.corner.x + dx * (spread ? 1.15 : 1.7), y: clamp(g.corner.y + dy * 0.6, ph - 2) }, true);
    }
  });

  function release(s, e, cancelled) {
    const dx = (e.clientX - s.x) * -s.dir, quick = performance.now() - s.t < 350;
    const commit = !cancelled && (dx > pw * 0.25 || (quick && dx > 30));
    const flip = pf.getFlipController(), calc = flip.getCalculation();
    pf.userStop(s.corner, true); // selesai menyentuh; animasinya ditentukan di bawah
    if (!calc) return;
    const from = calc.getPosition(), y = calc.getCorner() === "bottom" ? ph : 0;
    if (commit) place(target(s.dir));
    flip.animateFlippingTo(from, { x: commit ? -pw : pw, y }, commit);
  }

  function end(e, cancelled) {
    if (!g || e.pointerId !== g.id) return;
    const s = g;
    g = null;
    stage.classList.remove("grabbing");
    if (s.mode === "flip") {
      if (s.held) release(s, e, cancelled);
      else if (!cancelled && reduce.matches) go(s.dir);
      return;
    }
    if (s.mode || cancelled) return;
    if (!s.onBook) {
      if (performance.now() - lastTap < 350) set3d(is3d);
      lastTap = performance.now();
      return;
    }
    if (pf.getState() === "flipping" || s.target.closest("[data-open-drawer]")) return; // tombol ditangani event click
    const p = s.target.closest(".sheet .page");
    if (p) document.dispatchEvent(new CustomEvent("zoompage", { detail: +p.dataset.page }));
  }
  window.addEventListener("pointerup", (e) => end(e, false));
  window.addEventListener("pointercancel", (e) => end(e, true));

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));

  function reset() {
    page = 0;
    set3d(is3d);
    if (pf) pf.turnToPage(0);
    place(0);
    updateNav(0);
  }

  return { layout, go, set3d, reset };
})();
