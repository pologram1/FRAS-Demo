// Play the two demo clips in order after 60 seconds without interaction.
(() => {
  const clips = ['assets/videos/screensaver-1.mp4', 'assets/videos/screensaver-2.mp4'];
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#000;display:none;align-items:center;justify-content:center;cursor:pointer';
  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.style.cssText = 'width:100%;height:100%;object-fit:contain';
  overlay.append(video);
  const hint = document.createElement('span');
  hint.textContent = 'Click or press any key to return to FRAS';
  hint.style.cssText = 'position:absolute;bottom:20px;color:white;background:#0009;padding:10px 16px;border-radius:6px';
  overlay.append(hint);
  document.body.append(overlay);
  let timer, index = 0, active = false;
  function reset() {
    clearTimeout(timer);
    if (active) {
      active = false;
      video.pause();
      overlay.style.display = 'none';
    }
    timer = setTimeout(start, 60000);
  }
  async function play() {
    video.src = clips[index];
    try { await video.play(); } catch { if (active) reset(); }
  }
  function start() {
    if (document.hidden) { reset(); return; }
    active = true;
    index = 0;
    overlay.style.display = 'flex';
    play();
  }
  video.addEventListener('ended', () => {
    if (!active) return;
    index = (index + 1) % clips.length;
    play();
  });
  video.addEventListener('error', () => { if (active) reset(); });
  ['pointerdown','pointermove','keydown','touchstart','wheel'].forEach(event =>
    document.addEventListener(event, reset, {passive:true}));
  document.addEventListener('visibilitychange', reset);
  reset();
})();
