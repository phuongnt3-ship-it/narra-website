(() => {
  const header = document.querySelector('body > header');
  const app = document.getElementById('app');
  if (!header || !app) return;

  const nav = header.querySelector('nav');
  if (nav && !nav.querySelector('.home-mobile-download')) {
    const download = document.createElement('button');
    download.type = 'button';
    download.className = 'button download home-mobile-download';
    download.textContent = 'TẢI NARRA MIỄN PHÍ';
    download.addEventListener('click', () => {
      nav.classList.remove('open');
      const toggle = header.querySelector('.menu');
      toggle?.setAttribute('aria-expanded', 'false');
    });
    nav.prepend(download);
  }
  let lastY = Math.max(0, window.scrollY);
  let scheduled = false;

  header.classList.add('smart-header');

  function setVisible() {
    header.classList.remove('is-hidden');
  }

  function sync() {
    scheduled = false;
    const y = Math.max(0, window.scrollY);
    const delta = y - lastY;
    const homeHero = app.querySelector('.home-sky-hero');
    const overHomeHero = Boolean(homeHero);
    const pastHomeHero = overHomeHero && y >= Math.max(48, homeHero.offsetHeight - header.offsetHeight);
    const menuOpen = nav?.classList.contains('open');

    header.classList.toggle('is-home-hero-header', overHomeHero);
    header.classList.toggle('is-past-home-hero', pastHomeHero);

    if (y <= 18 || menuOpen || header.matches(':focus-within')) {
      setVisible();
    } else if (delta > 7 && y > header.offsetHeight + 24) {
      header.classList.add('is-hidden');
    } else if (delta < -5) {
      setVisible();
    }

    lastY = y;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(sync);
  }

  new MutationObserver(() => {
    lastY = Math.max(0, window.scrollY);
    setVisible();
    schedule();
  }).observe(app, { childList: true });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  header.addEventListener('focusin', setVisible);
  header.querySelector('.menu')?.addEventListener('click', () => requestAnimationFrame(setVisible));
  sync();
})();
