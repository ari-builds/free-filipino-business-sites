(function(){
  // Mobile hamburger menu
  var burger = document.querySelector('.burger');
  var mnav = document.getElementById('mnav');
  var closeBtn = mnav.querySelector('.x');
  var links = mnav.querySelectorAll('.mlink');
  function openMenu(){ burger.setAttribute('aria-expanded','true'); mnav.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function closeMenu(){ burger.setAttribute('aria-expanded','false'); mnav.setAttribute('aria-hidden','true'); document.body.style.overflow=''; }
  burger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);
  links.forEach(function(l){ l.addEventListener('click', closeMenu); });
  mnav.querySelector('.scrim').addEventListener('click', closeMenu);

  // Scroll reveal (IntersectionObserver, replays down and up)
  var reveals = document.querySelectorAll('.rv');
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) entry.target.classList.add('in');
      else entry.target.classList.remove('in');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  reveals.forEach(function(el){ obs.observe(el); });

  // Sticky contact bar on phones: show after hero clears the viewport
  var callbar = document.querySelector('.callbar');
  var hero = document.querySelector('.hero');
  var heroObs = new IntersectionObserver(function(entries){
    var isVisible = entries[0].isIntersecting;
    if (callbar) callbar.classList.toggle('show', !isVisible);
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  if (callbar && hero) heroObs.observe(hero);

  // Footer year
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
