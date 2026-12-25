/* Penghalang salin/unduh: klik kanan, tekan lama, seret, dan pintasan inspect/simpan/cetak.
   Hanya mempersulit; screenshot dan orang yang paham browser tetap bisa. */
(() => {
  const tolak = (e) => e.preventDefault();
  for (const jenis of ["contextmenu", "dragstart", "selectstart", "copy"]) document.addEventListener(jenis, tolak, true);
  addEventListener("keydown", (e) => {
    const k = e.code, ctrl = e.ctrlKey || e.metaKey;
    const inspect = k === "F12" || (ctrl && (e.shiftKey || e.altKey) && ["KeyI", "KeyJ", "KeyC"].includes(k));
    const simpan = ctrl && ["KeyS", "KeyU", "KeyP"].includes(k);
    if (inspect || simpan) { e.preventDefault(); e.stopPropagation(); }
  }, true);
})();
