(() => {
  'use strict';
  const launch = document.getElementById('video-launch');
  const dialog = document.getElementById('video-dialog');
  const player = document.getElementById('presentation-player');
  const close = document.getElementById('video-close');
  const direct = document.getElementById('video-direct');
  const title = document.getElementById('video-dialog-title');
  const error = document.getElementById('video-error');
  const choices = [...document.querySelectorAll('[data-video-lang]')];
  let language = document.documentElement.lang === 'en' ? 'en' : 'fr';
  const source = () => `assets/video/presentation-${language}.mp4`;
  function select(lang) {
    language = lang;
    launch.href = direct.href = source();
    launch.setAttribute('aria-label', lang === 'fr' ? 'Lire la présentation en français' : 'Play the English presentation');
    choices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.videoLang === lang)));
    title.textContent = lang === 'fr' ? 'Présentation — Français' : 'Presentation — English';
    close.textContent = lang === 'fr' ? 'Fermer' : 'Close';
    direct.textContent = lang === 'fr' ? 'Ouvrir la vidéo' : 'Open the video';
  }
  choices.forEach(button => button.addEventListener('click', () => select(button.dataset.videoLang)));
  document.addEventListener('portfolio:language', event => {if (dialog.open) dialog.close(); select(event.detail);});
  launch.addEventListener('click', event => {
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    error.hidden = true;
    player.src = source();
    dialog.showModal();
    document.body.classList.add('video-open');
    player.play().catch(() => { /* Native play control stays available. */ });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {if (event.target === dialog) {const box = dialog.getBoundingClientRect();if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();}});
  dialog.addEventListener('close', () => {player.pause();player.removeAttribute('src');player.load();document.body.classList.remove('video-open');launch.focus();});
  player.addEventListener('error', () => {if (!player.hasAttribute('src')) return;error.textContent = language === 'fr' ? 'La vidéo ne peut pas être lue ici. Utilisez le lien ci-dessous pour l’ouvrir.' : 'The video cannot be played here. Use the link below to open it.';error.hidden = false;});
  select(language);
})();
