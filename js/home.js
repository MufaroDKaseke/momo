/* Home page section tracking; menu behaviour lives in navigation.js. */
(() => {
  const navigation = document.querySelector('#primary-navigation');

  // The navigation is the same on every page. Here, highlight Experience or Contact while
  // that section is in the reading area, and Home the rest of the time.
  const homeLink = navigation.querySelector('a[href="/"]');
  const sectionLinks = [...navigation.querySelectorAll('a[href^="/#"]')];
  const sections = sectionLinks.map(link => document.getElementById(link.getAttribute('href').slice(2)));
  function updateNavigation() {
    const line = window.innerHeight * 0.35;
    let index = sections.findIndex(section => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= line && bounds.bottom > line;
    });
    // The last section is too short to reach the reading line at the end of the page.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) index = sections.length - 1;
    const current = sectionLinks[index] || homeLink;
    for (const link of [homeLink, ...sectionLinks]) {
      const active = link === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', link === homeLink ? 'page' : 'location');
      else link.removeAttribute('aria-current');
    }
  }
  let pending = false;
  window.addEventListener('scroll', () => {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(() => {
      updateNavigation();
      pending = false;
    });
  }, { passive: true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
})();
