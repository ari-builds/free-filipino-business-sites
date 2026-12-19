
// Shared: Mobile menu + IntersectionObserver reveal (replays on scroll back)
(function() {
  var burger = document.querySelector('.menu-btn');
  var panel = document.querySelector('.mobile-menu');
  if (!burger || !panel) return;
  burger.addEventListener('click', function() {
    var open = panel.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  panel.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') panel.classList.remove('open');
  });
})();

(function() {
  var els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(function(el) { el.classList.add('visible'); }); return; }
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(en) {
      if (en.isIntersecting) { en.target.classList.add('visible'); }
      else { en.target.classList.remove('visible'); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  els.forEach(function(el) { io.observe(el); });
})();


// FANHS Sacramento Delta - River timeline scroll draw, map points
document.addEventListener('DOMContentLoaded', function() {
  // River timeline scroll progress
  const river = document.querySelector('.river-timeline');
  const points = document.querySelectorAll('.river__point');
  if (river && points.length) {
    const riverObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });
    points.forEach(function(p) { riverObserver.observe(p); });
  }
});
