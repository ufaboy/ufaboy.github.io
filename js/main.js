// Keep the sidebar fully reachable on short screens: if it is taller than the
// window, stick it by its bottom edge instead of its top, so it never gets cut off.
(() => {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  const fit = () => {
    sidebar.style.top = '';
    const top = parseFloat(getComputedStyle(sidebar).top) || 0;
    const overflow = sidebar.offsetHeight + top * 2 - window.innerHeight;
    if (overflow > 0) sidebar.style.top = `${top - overflow}px`;
  };

  fit();
  window.addEventListener('resize', fit);
  new ResizeObserver(fit).observe(sidebar);
})();
