/* ScrollSpy for existing main navigation. No analytics calls or history changes. */
(() => {
  const header = document.querySelector('body > header');
  const nav = document.getElementById('navigation');
  if (!header || !nav) return;
  const entries = [...nav.querySelectorAll('a[href^="#"]')]
    .map(link => ({link, section: document.getElementById(link.hash.slice(1))}))
    .filter(entry => entry.section);
  let frame = 0;
  function update() {
    frame = 0;
    header.classList.toggle('is-compact', window.scrollY > 120);
    const line = header.getBoundingClientRect().bottom + 64;
    let active = null;
    for (const entry of entries) {
      if (entry.section.getBoundingClientRect().top <= line) active = entry.link;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
      active = entries.at(-1)?.link || active;
    }
    entries.forEach(({link}) => {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('load', update);
  document.addEventListener('portfolio:language', schedule);
  update();
})();
