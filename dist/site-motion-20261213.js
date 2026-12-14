(() => {
  const app = document.getElementById('app');
  if (!app || !('IntersectionObserver' in window)) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const selectors = [
    '.ref-intro > span', '.ref-intro > h1', '.ref-intro > p', '.ref-buttons',
    '.ref-pain h2', '.ref-pain-card', '.ref-tutor-sticky h2',
    '.ref-product-copy > p', '.ref-features article', '.ref-social-inner > h2',
    '.ref-final .ref-price', '.ref-final .ref-download',
    '.about-hero-grid > div:first-child > h1', '.about-hero-grid > div:first-child > p',
    '.about-hero-visual > img', '.story-heading', '.about-purpose > .wrap > h2',
    '.about-purpose-intro', '.about-purpose-grid > article', '.about-philosophy > .wrap > h2',
    '.about-audience-heading > h2', '.about-audience-heading > div', '.about-audience-grid > article',
    '.brief-hero h1', '.brief-hero-grid > div > p', '.brief-hero-grid > img', '.brief-hero-actions',
    '.tutor-intro', '#features .section-heading',
    '.brief-support-hero .wrap > p', '.brief-support-hero h1', '.brief-search',
    '.brief-section > .wrap > h2', '.brief-section > .wrap > p', '.brief-grid > article',
    '.preview-plans > .plan', '.brief-section .table-wrap', '.blog-grid > article',
    '.brief-close h2', '.brief-close p'
  ].join(',');
  const parallaxSelector = '.ref-stage .ref-composition, .ref-small-cloud, .about-hero-visual';
  let observer;
  let scheduled = false;
  let scrollScheduled = false;

  function revealEntries(entries) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }
  function updateParallax() {
    scrollScheduled = false;
    if (reduced.matches || window.innerWidth < 768) return;
    app.querySelectorAll('.narra-parallax').forEach(element => {
      const parent = element.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const offset = Math.max(0, Math.min(18, -rect.top * 0.035));
      element.style.setProperty('--narra-parallax-y', `${offset.toFixed(1)}px`);
    });
  }
  function scheduleParallax() {
    if (!scrollScheduled) {
      scrollScheduled = true;
      requestAnimationFrame(updateParallax);
    }
  }
  function setup() {
    scheduled = false;
    if (document.documentElement.classList.contains('is-loading')) return;
    if (reduced.matches) {
      app.querySelectorAll('.narra-reveal').forEach(el => el.classList.add('is-revealed'));
      app.querySelectorAll('.narra-parallax').forEach(el => el.style.removeProperty('--narra-parallax-y'));
      return;
    }
    if (!observer) observer = new IntersectionObserver(revealEntries, { rootMargin: '0px 0px -5% 0px', threshold: 0.04 });
    app.querySelectorAll(selectors).forEach(element => {
      if (element.classList.contains('narra-reveal')) return;
      const siblings = Array.from(element.parentElement.children).filter(sibling => sibling.matches(selectors));
      element.style.setProperty('--narra-reveal-delay', `${Math.min(siblings.indexOf(element), 3) * 75}ms`);
      element.classList.add('narra-reveal');
      observer.observe(element);
    });
    app.querySelectorAll(parallaxSelector).forEach(element => element.classList.add('narra-parallax'));
    scheduleParallax();
  }
  function scheduleSetup() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(setup);
    }
  }
  new MutationObserver(scheduleSetup).observe(app, { childList: true, subtree: true });
  window.addEventListener('narra:loading-complete', scheduleSetup);
  window.addEventListener('scroll', scheduleParallax, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth < 768) app.querySelectorAll('.narra-parallax').forEach(el => el.style.removeProperty('--narra-parallax-y'));
    scheduleParallax();
  }, { passive: true });
  reduced.addEventListener('change', scheduleSetup);
  scheduleSetup();
})();
