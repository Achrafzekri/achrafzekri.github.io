(() => {
  'use strict';
  const launch = document.getElementById('video-launch');
  const player = document.getElementById('presentation-player');
  const stage = launch.closest('.video-stage');
  const error = document.getElementById('video-error');
  let language = document.documentElement.lang === 'en' ? 'en' : 'fr';
  const reached = new Set();
  let started = false;
  const track = (name, extra = {}) => {
    if (typeof window.gtag === 'function' && location.hostname === 'achrafzekri.github.io') {
      window.gtag('event', name, {video_id: 'presentation', video_language: language, ...extra});
    }
  };
  function select(lang) {
    language = lang === 'en' ? 'en' : 'fr';
    player.pause();
    started = false;
    reached.clear();
    player.removeAttribute('src');
    player.load();
    player.hidden = true;
    error.hidden = true;
    stage.classList.remove('is-playing');
    const label = language === 'fr' ? 'Lire la présentation en français' : 'Play the English presentation';
    launch.setAttribute('aria-label', label);
    player.setAttribute('aria-label', label);
  }
  document.addEventListener('portfolio:language', event => select(event.detail));
  launch.addEventListener('click', () => {
    error.hidden = true;
    player.src = 'assets/video/presentation-' + language + '.mp4';
    player.hidden = false;
    stage.classList.add('is-playing');
    player.focus({preventScroll:true});
    player.play().catch(() => { /* Native controls allow retrying playback. */ });
  });
  player.addEventListener('play', () => {
    if (!started) { started = true; track('video_start'); }
  });
  player.addEventListener('timeupdate', () => {
    if (!Number.isFinite(player.duration) || player.duration <= 0) return;
    const percent = Math.floor((player.currentTime / player.duration) * 100);
    for (const threshold of [25, 50, 75]) {
      if (percent >= threshold && !reached.has(threshold)) {
        reached.add(threshold);
        track('video_progress', {video_percent: threshold});
      }
    }
  });
  player.addEventListener('ended', () => {
    if (!reached.has(100)) { reached.add(100); track('video_complete'); }
  });
  player.addEventListener('error', () => {
    if (!player.hasAttribute('src')) return;
    error.textContent = language === 'fr' ? 'Lecture indisponible. Vérifiez votre connexion et réessayez.' : 'Playback unavailable. Check your connection and try again.';
    error.hidden = false;
  });
  select(language);
})();
