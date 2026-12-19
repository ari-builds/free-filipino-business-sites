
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


// FANHS Santa Clara - Tabbed program explorer, count-up metrics
document.addEventListener('DOMContentLoaded', function() {
  // Tab switching
  const tabs = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');
  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      tabs.forEach(function(t) { t.classList.remove('active'); });
      panels.forEach(function(p) { p.classList.remove('active'); });
      tab.classList.add('active');
      const panel = document.getElementById(tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });

  // Count-up metrics
  const metrics = document.querySelectorAll('.metric strong');
  const metricObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        const text = entry.target.textContent;
        const target = parseInt(text.replace(/[^0-9]/g, ''), 10);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(function() {
          current += increment;
          if (current >= target) { current = target; clearInterval(timer); }
          entry.target.textContent = Math.floor(current) + (text.includes('+') ? '+' : '');
        }, 30);
      }
    });
  }, { threshold: 0.5 });
  metrics.forEach(function(m) { metricObserver.observe(m); });
});
