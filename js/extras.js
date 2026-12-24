/* Lagu dan video. */
const Extras = (() => {
  const $ = (id) => document.getElementById(id);
  const fmt = (s) => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "–:––");
  const audios = [];
  let song = null;

  function player({ file, judul, artis }) {
    if (!file) return null;
    const box = document.createElement("div");
    box.className = "player";
    box.innerHTML = `<button type="button">▶</button><div class="player-main"><strong></strong><small></small>
      <input type="range" min="0" max="1000" value="0"></div><time>–:––</time>`;
    const [btn, title, sub, seek, time] = ["button", "strong", "small", "input", "time"].map((s) => box.querySelector(s));
    const audio = new Audio();
    audio.preload = "metadata";
    audios.push(audio);
    title.textContent = judul;
    sub.textContent = artis || "tap to listen";
    seek.setAttribute("aria-label", `Seek ${judul}`);
    const state = () => {
      btn.textContent = audio.paused ? "▶" : "❚❚";
      btn.setAttribute("aria-label", `${audio.paused ? "Play" : "Pause"} ${judul}`);
    };
    const fail = () => (sub.textContent = `Cannot play this file: ${file}`);
    audio.addEventListener("loadedmetadata", () => (time.textContent = fmt(audio.duration)));
    audio.addEventListener("timeupdate", () => {
      seek.value = audio.duration ? (audio.currentTime / audio.duration) * 1000 : 0;
      time.textContent = fmt(audio.duration - audio.currentTime);
    });
    audio.addEventListener("play", () => { audios.forEach((a) => a !== audio && a.pause()); state(); });
    audio.addEventListener("pause", state);
    audio.addEventListener("ended", () => { audio.currentTime = 0; state(); });
    audio.addEventListener("error", fail);
    btn.addEventListener("click", () => (audio.paused ? audio.play().catch(fail) : audio.pause()));
    seek.addEventListener("input", () => { if (audio.duration) audio.currentTime = (seek.value / 1000) * audio.duration; });
    state();
    audio.src = file;
    $("players").append(box);
    return audio;
  }

  function video() {
    const { file, youtubeId } = CONFIG.video;
    const box = $("videoBox");
    if (file) {
      const v = document.createElement("video");
      Object.assign(v, { src: file, controls: true, playsInline: true, preload: "metadata" });
      v.addEventListener("play", () => audios.forEach((a) => a.pause()));
      box.append(v);
    } else if (youtubeId) {
      const id = encodeURIComponent(youtubeId);
      // YouTube menolak sematan bila dibuka langsung dari file
      box.innerHTML = location.protocol === "file:"
        ? `<a href="https://youtu.be/${id}" target="_blank" rel="noopener">Watch the video on YouTube</a>`
        : `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="Our video" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    }
  }

  // Lagu tetap jalan saat laci ditutup; video berhenti
  function stopAll() {
    audios.forEach((a) => a !== song && a.pause());
    const v = document.querySelector("#videoBox video");
    if (v) v.pause();
    const f = document.querySelector("#videoBox iframe");
    if (f) f.src = f.src;
  }

  song = player(CONFIG.lagu);
  const music = $("musicBtn");
  // suara masuk pelan-pelan
  let fade = 0;
  const startMusic = () => {
    if (!song || !song.paused) return;
    clearInterval(fade);
    song.volume = 0;
    fade = setInterval(() => {
      song.volume = Math.min(1, song.volume + 0.1);
      if (song.volume >= 1) clearInterval(fade);
    }, 80);
    song.play().catch(() => clearInterval(fade));
  };
  $("vinylImg").src = `${CONFIG.folderFoto}lagu.jpg`;
  if (song) {
    song.loop = true;
    song.addEventListener("play", () => $("vinyl").classList.add("spin"));
    song.addEventListener("pause", () => $("vinyl").classList.remove("spin"));
    const sync = () => {
      music.setAttribute("aria-pressed", String(!song.paused));
      music.setAttribute("aria-label", song.paused ? "Play music" : "Stop music");
    };
    song.addEventListener("play", sync);
    song.addEventListener("pause", sync);
    music.addEventListener("click", () => (song.paused ? startMusic() : song.pause()));
  } else music.hidden = true;
  video();
  // posisi lagu (detik); null kalau belum bunyi
  const songTime = () => (song && !song.paused && song.currentTime > 0 ? song.currentTime : null);
  return { stopAll, startMusic, songTime };
})();
