(() => {
  const nav = document.querySelector('header nav');
  const app = document.querySelector('#app');
  if (!nav || !app) return;
  const marker = document.createElement('span');
  marker.className = 'nav-highlight';
  marker.setAttribute('aria-hidden', 'true');
  nav.prepend(marker);
  const update = () => {
    const hash = location.hash || '#/';
    const route = hash.startsWith('#/') ? hash.split('?')[0] : (document.querySelector('.reference-home') ? '#/' : hash);
    const active = [...nav.querySelectorAll('a')].find(link => link.getAttribute('href') === route);
    nav.querySelectorAll('a').forEach(link => {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (!active || !active.offsetWidth) { nav.style.setProperty('--nav-visible', '0'); return; }
    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    nav.style.setProperty('--nav-x', `${activeRect.left - navRect.left}px`);
    nav.style.setProperty('--nav-y', `${activeRect.top - navRect.top}px`);
    nav.style.setProperty('--nav-width', `${activeRect.width}px`);
    nav.style.setProperty('--nav-height', `${activeRect.height}px`);
    nav.style.setProperty('--nav-visible', '1');
  };
  window.addEventListener('hashchange', () => {
    update();
    if ((location.hash || '#/').startsWith('#/')) {
      app.classList.remove('route-enter');
      void app.offsetWidth;
      app.classList.add('route-enter');
    }
  });
  window.addEventListener('resize', update);
  document.fonts?.ready.then(update);
  new MutationObserver(update).observe(app, { childList: true });
  document.querySelector('header .menu')?.addEventListener('click', () => requestAnimationFrame(update));
  requestAnimationFrame(update);
})();
