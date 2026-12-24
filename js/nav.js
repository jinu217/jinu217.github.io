(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  var openLabel = toggle.dataset.openLabel || 'Open menu';
  var closeLabel = toggle.dataset.closeLabel || 'Close menu';
  var mobile = window.matchMedia('(max-width: 700px)');

  function setMenu(isOpen) {
    var collapsed = mobile.matches && !isOpen;
    if (collapsed && nav.contains(document.activeElement)) toggle.focus();
    nav.inert = collapsed;
    nav.classList.toggle('is-open', isOpen);
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? closeLabel : openLabel);
  }

  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });

  nav.addEventListener('click', function (event) {
    if (mobile.matches && event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !nav.classList.contains('is-open')) return;
    setMenu(false);
    toggle.focus();
  });

  function syncViewport() {
    setMenu(false);
  }

  // The toggle can lose focus before the media-query change event fires.
  toggle.addEventListener('blur', function (event) {
    if (mobile.matches || event.relatedTarget) return;
    nav.inert = false;
    (nav.querySelector('.is-current') || nav.querySelector('a')).focus();
  });
  mobile.addEventListener('change', syncViewport);
  syncViewport();
})();
