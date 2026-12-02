(function () {
  /* Signals the inline watchdog in index.html that this script actually ran. */
  window.__revealReady = true;

  var nav = document.getElementById('nav');

  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var still = /[?&]still=1/.test(window.location.search);
  var items = document.querySelectorAll('.reveal');

  function showAll() {
    for (var i = 0; i < items.length; i++) items[i].classList.add('is-in');
  }

  if (still) document.documentElement.classList.add('still');

  /* Any uncaught error leaves the page usable rather than half hidden. */
  window.addEventListener('error', showAll);

  if (reduce || still || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    try {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

      items.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
        io.observe(el);
      });

      /* Fail-safe: if the observer never reveals anything, show the content anyway. */
      window.setTimeout(function () {
        if (!document.querySelector('.reveal.is-in')) showAll();
      }, 1500);
    } catch (e) {
      showAll();
    }
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
