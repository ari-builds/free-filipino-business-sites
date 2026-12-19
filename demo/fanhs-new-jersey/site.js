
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


// FANHS New Jersey - Chapter flip interaction, volunteer form
document.addEventListener('DOMContentLoaded', function() {
  // Chapter card flip
  document.querySelectorAll('.chapter').forEach(function(chapter) {
    chapter.addEventListener('click', function() {
      this.classList.toggle('flipped');
    });
  });

  // Volunteer form progressive reveal
  const formSections = document.querySelectorAll('.form-section');
  const formObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() { entry.target.classList.add('visible'); }, index * 200);
      }
    });
  }, { threshold: 0.3 });
  formSections.forEach(function(s) { formObserver.observe(s); });
});
