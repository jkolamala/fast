(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;

  const root = document.documentElement;
  root.classList.add('has-motion');
  const targets = document.querySelectorAll(
    '.intro > h2, .intro-main, .evidence-heading, .stat-card, .mission-copy, .mission-photo, .policy-copy, .cost-chart, .plan-heading, .step-item, .story > h2, .story-copy, .join-copy, .contact-card'
  );
  targets.forEach((element) => element.classList.add('reveal'));
  document.querySelectorAll('.stat-grid, .steps').forEach((group) => {
    Array.from(group.children).forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 3) * 100}ms`);
    });
  });

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      window.setTimeout(() => entry.target.classList.add('reveal-complete'), 1100);
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  targets.forEach((element) => observer.observe(element));

  const hero = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-image');
  let frame = null;
  const updateHero = () => {
    frame = null;
    const bounds = hero.getBoundingClientRect();
    if (bounds.bottom > 0) {
      const offset = Math.min(Math.max(-bounds.top * 0.07, 0), 38);
      heroImage.style.setProperty('--hero-offset', `${offset}px`);
    }
  };
  const onScroll = () => {
    if (frame === null) frame = window.requestAnimationFrame(updateHero);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  updateHero();
  preference.addEventListener('change', (event) => {
    if (!event.matches) return;
    root.classList.remove('has-motion');
    observer.disconnect();
    window.removeEventListener('scroll', onScroll);
    if (frame !== null) window.cancelAnimationFrame(frame);
    heroImage.style.removeProperty('--hero-offset');
  });
})();
