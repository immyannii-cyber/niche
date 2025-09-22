(function() {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('nav');
  const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (!reduceMotion) {
          applyParallax();
        }
        toggleNavState();
        ticking = false;
      });
      ticking = true;
    }
  }

  function applyParallax() {
    const vh = window.innerHeight;
    for (const el of parallaxEls) {
      const speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
      const rect = el.getBoundingClientRect();
      const offsetFromCenter = rect.top + rect.height / 2 - vh / 2;
      const y = offsetFromCenter * speed * -1;
      el.style.setProperty('--parallax-y', `${y.toFixed(2)}px`);
    }
  }

  function setupReveal() {
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  }

  function toggleNavState() {
    if (window.scrollY > 10) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }

  function init() {
    setupReveal();
    toggleNavState();
    if (!reduceMotion) {
      applyParallax();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }
  }

  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
