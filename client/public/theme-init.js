/* Resolve the theme before first paint. Kept as an external file so the production CSP can stay strict. */
(function () {
  try {
    var stored = null;
    try {
      stored = window.localStorage.getItem('sa-theme');
    } catch (error) {
      stored = null;
    }
    var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : prefersLight ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f1ece0' : '#06080f');
  } catch (error) {
    /* leave the default dark theme in place */
  }
})();
