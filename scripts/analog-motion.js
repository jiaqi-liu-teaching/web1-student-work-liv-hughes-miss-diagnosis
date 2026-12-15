(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;

  // Keep the original text and inline emphasis intact, including cursive glyphs.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-settled');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: '0px 0px 24px 0px' });

  document.querySelectorAll('body > div h1, body > div h2, body > div h3, body > div p').forEach(element => {
    element.classList.add(element.tagName === 'H1' ? 'analog-script' : 'analog-ink');
    observer.observe(element);
  });
  document.querySelectorAll('body > div img:not(.partner-logo img)').forEach(element => {
    element.classList.add('analog-reveal');
    observer.observe(element);
  });

  preference.addEventListener('change', event => {
    if (event.matches) observer.disconnect();
  });
})();
