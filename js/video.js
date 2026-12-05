(() => {
  'use strict';
  const launch = document.getElementById('video-launch');
  const player = document.getElementById('presentation-player');
  const stage = launch.closest('.video-stage');
  const error = document.getElementById('video-error');
  let language = document.documentElement.lang === 'en' ? 'en' : 'fr';
  function select(lang) {
    language = lang === 'en' ? 'en' : 'fr';
    player.pause();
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
  player.addEventListener('error', () => {
    if (!player.hasAttribute('src')) return;
    error.textContent = language === 'fr' ? 'Lecture indisponible. Vérifiez votre connexion et réessayez.' : 'Playback unavailable. Check your connection and try again.';
    error.hidden = false;
  });
  select(language);
})();
