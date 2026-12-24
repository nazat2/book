/* Pembuka: kandil turun, percikan api terbang menyalakan lilin, balerina menari, lalu buku terbuka. */
const Intro = (() => {
  const $ = (id) => document.getElementById(id);
  const intro = $("intro"), holder = $("chandelier"), img = $("chandelierImg");
  const btn = $("lightBtn"), app = $("app"), title = $("introTitle"), cv = $("fx");
  const ctx = cv.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const BEAT = 60 / CONFIG.lagu.bpm, FIRST = CONFIG.lagu.ketukanAwal;
  document.documentElement.style.setProperty("--beat", `${BEAT}s`);
  let timers = [], parts = [], flyers = [], petals = [], raf = 0, last = 0, lighting = false;

  img.src = CONFIG.gambar.kandil;
  holder.style.aspectRatio = CONFIG.rasioKandil;

  const candles = CONFIG.lilin.map(([x, y], i) => {
    const c = document.createElement("button");
    c.className = "candle";
    c.style.left = `${x}%`;
    c.style.top = `${y}%`;
    c.style.setProperty("--d", `${-i * 0.9}s`);
    c.setAttribute("aria-label", `Light candle ${i + 1}`);
    c.innerHTML = `<span class="ring"></span><span class="dancer"><img src="${CONFIG.gambar.balerina}" alt=""></span><span class="flame"><i></i></span>`;
    c.addEventListener("click", () => light(c));
    holder.append(c);
    return c;
  });

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const litCount = () => candles.filter((c) => c.classList.contains("lit")).length;
  const say = (text) => {
    title.textContent = text;
    title.classList.remove("show");
    title.offsetWidth; // ulangi animasi
    title.classList.add("show");
  };

  // titik sumbu lilin di layar
  const wick = (c) => {
    const r = c.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.bottom - 8 };
  };

  function burst(x, y, n) {
    if (calm) return;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 130;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: 120, life: 0.5 + Math.random() * 0.8, age: 0, r: 0.8 + Math.random() * 1.8 });
    }
  }

  function light(c) {
    if (c.classList.contains("lit")) return;
    c.classList.add("lit");
    const p = wick(c);
    burst(p.x, p.y, 34);
    const n = litCount();
    img.style.filter = `brightness(${0.5 + 0.55 * (n / candles.length)})`;
    intro.style.setProperty("--warm", n / candles.length);
    if (n === candles.length) {
      btn.textContent = "Open the book";
      btn.disabled = false;
      say("For you, my favorite light");
      later(finish, BEAT * 8000);
    }
  }

  // percikan api terbang dari satu titik ke sumbu lilin, tiba tepat pada ketukan
  function send(source, c, arrive, dur) {
    later(() => light(c), arrive * 1000); // pakai timer supaya tetap pas walau animasi tersendat
    later(() => {
      if (calm) return;
      flyers.push({ source, c, from: null, start: performance.now(), dur: dur * 1000, lift: 60 + Math.random() * 60 });
    }, Math.max(0, arrive - dur) * 1000);
  }

  // jadwalkan lima lilin, satu per ketukan lagu
  function choreograph() {
    const now = Extras.songTime() ?? 0;
    // ketukan pertama yang masih cukup jauh untuk penerbangan api
    const k = Math.max(2, Math.ceil((now + 1 - FIRST) / BEAT));
    const at = (n) => FIRST + (k + n) * BEAT - now;
    const r = btn.getBoundingClientRect();
    const start = { x: r.left + r.width / 2, y: r.top };
    [2, 1, 3, 0, 4].forEach((i, n) => {
      const from = n === 0 ? () => start : () => wick(candles[i < 2 ? i + 1 : i - 1]);
      send(from, candles[i], at(n), n === 0 ? Math.min(0.9, at(0)) : BEAT * 0.9);
    });
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    // kelopak berjatuhan setelah semua lilin menyala
    if (petals.length < 28 && litCount() === candles.length && Math.random() < 0.08) {
      petals.push({ x: Math.random() * w, y: -12, vy: 24 + Math.random() * 26, a: Math.random() * 7, r: 4 + Math.random() * 4 });
    }
    ctx.globalCompositeOperation = "source-over";
    petals = petals.filter((p) => {
      p.y += p.vy * dt;
      p.a += dt;
      ctx.fillStyle = "rgba(246,180,196,.75)";
      ctx.beginPath();
      ctx.ellipse(p.x + Math.sin(p.a) * 22, p.y, p.r, p.r * 0.6, p.a, 0, 7);
      ctx.fill();
      return p.y < h + 12;
    });
    ctx.globalCompositeOperation = "lighter";

    // debu emas melayang
    if (parts.length < 260 && Math.random() < 0.35) {
      parts.push({ x: Math.random() * w, y: h * (0.25 + Math.random() * 0.75), vx: -6 + Math.random() * 12, vy: -8 - Math.random() * 18, g: 0, life: 3 + Math.random() * 4, age: 0, r: 0.6 + Math.random() * 1.6 });
    }

    const dot = (x, y, r, a) => {
      ctx.fillStyle = `rgba(255,190,90,${a * 0.18})`;
      ctx.beginPath(); ctx.arc(x, y, r * 3.5, 0, 7); ctx.fill();
      ctx.fillStyle = `rgba(255,232,180,${a})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    };

    flyers = flyers.filter((f) => {
      f.from = f.from || f.source();
      f.t = Math.max(0, Math.min(1, (now - f.start) / f.dur));
      const e = f.t < 0.5 ? 2 * f.t * f.t : 1 - (-2 * f.t + 2) ** 2 / 2;
      const to = wick(f.c);
      const x = f.from.x + (to.x - f.from.x) * e;
      const y = f.from.y + (to.y - f.from.y) * e - Math.sin(Math.PI * e) * f.lift;
      dot(x, y, 4, 1);
      parts.push({ x, y, vx: -12 + Math.random() * 24, vy: Math.random() * 20, g: 30, life: 0.9, age: 0, r: 2.2 });
      if (f.t < 1) return true;
      return false;
    });

    parts = parts.filter((p) => {
      p.age += dt;
      if (p.age >= p.life) return false;
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      dot(p.x, p.y, p.r, Math.sin(Math.PI * Math.min(1, p.age / p.life + 0.08)) * 0.85);
      return true;
    });
    raf = requestAnimationFrame(frame);
  }

  function run() {
    if (calm || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function halt() {
    cancelAnimationFrame(raf);
    raf = 0;
    parts = [];
    flyers = [];
    petals = [];
  }
  const clear = () => { timers.forEach(clearTimeout); timers = []; };

  function finish() {
    if (intro.classList.contains("done")) return;
    clear();
    intro.classList.add("done");
    intro.inert = true;
    app.inert = false;
    later(halt, 2000);
  }

  btn.addEventListener("click", () => {
    if (litCount() === candles.length) {
      Extras.startMusic();
      return finish();
    }
    if (lighting) return;
    lighting = true;
    btn.disabled = true;
    Extras.startMusic(); // browser hanya mengizinkan suara setelah ketukan
    // tunggu suara benar-benar keluar supaya lilin tidak mendahului lagu
    const t0 = performance.now();
    const wait = () => {
      if (Extras.songTime() === null && performance.now() - t0 < 700) return later(wait, 30);
      choreograph();
    };
    wait();
  });

  function reset() {
    clear();
    halt();
    lighting = false;
    candles.forEach((c) => c.classList.remove("lit"));
    img.style.filter = "";
    intro.style.setProperty("--warm", 0);
    btn.textContent = "Light the candles";
    btn.disabled = false;
    say(`Hi, ${CONFIG.untuk}`);
    run();
  }

  function replay() {
    intro.inert = false;
    app.inert = true;
    intro.classList.remove("done");
    reset();
  }
  reset();
  return { replay };
})();
