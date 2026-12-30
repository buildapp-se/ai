// Added by us to every saved page: in a srcdoc frame a link like #meny points at the outer page and is refused, so scroll here instead.
document.addEventListener('click', (e) => {
  const link = e.target.closest?.('a[href^="#"]');
  if (!link || e.defaultPrevented) return;
  e.preventDefault();
  const to = document.getElementById(decodeURIComponent(link.getAttribute('href').slice(1))) ?? document.documentElement;
  if (!to.hasAttribute('tabindex')) to.tabIndex = -1;
  to.focus({ preventScroll: true });
  to.scrollIntoView();
});
// Escape closes the page, as in any dialog: the key stays in this frame, so tell prova.js.
addEventListener('keydown', (e) => { if (e.key === 'Escape') parent.postMessage('prova-close', '*'); });
