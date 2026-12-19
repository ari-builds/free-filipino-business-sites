// Shared: Mobile menu + IntersectionObserver reveal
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

// Count-up animation for proof numbers
const counters = document.querySelectorAll('.proof__item strong');
const counterObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      const target = parseInt(entry.target.textContent.replace(/[^0-9]/g, ''), 10);
      let current = 0;
      const increment = target / 50;
      const timer = setInterval(function() {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        entry.target.textContent = Math.floor(current) + '+';
      }, 30);
    }
  });
}, { threshold: 0.5 });
counters.forEach(function(c) { counterObserver.observe(c); });

// NetClicks site tracker
(function(){
  var me=document.currentScript,slug=me&&me.getAttribute('data-site');if(!slug||navigator.webdriver)return;
  var U='https://superagent-bd01ce0e.base44.app/functions/trackSite';
  function send(t){var b=JSON.stringify({s:slug,t:t,p:location.pathname.replace(/\/index\.html$/,'/'),r:t==='view'?(new URLSearchParams(location.search).get('src')?'https://'+new URLSearchParams(location.search).get('src').replace(/[^a-z0-9-]/gi,'')+'.src':document.referrer):''});
    try{if(navigator.sendBeacon&&navigator.sendBeacon(U,new Blob([b],{type:'text/plain'})))return}catch(e){}
    fetch(U,{method:'POST',body:b,keepalive:true,mode:'no-cors'})}
  send('view');
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a,button,[data-nc]');if(!a)return;
    var n=a.getAttribute('data-nc'),h=(a.getAttribute('href')||'').toLowerCase();
    if(n)return send(n);
    if(h.indexOf('tel:')===0||h.indexOf('sms:')===0)return send('call');
    if(/maps\.google|google\.[a-z.]+\/maps|maps\.apple|goo\.gl\/maps|waze/.test(h))return send('directions');
    if(h.indexOf('mailto:')===0)return send('email');
    if(/facebook\.com|instagram\.com|tiktok\.com/.test(h))return send('social');
    if(/doordash|ubereats|grubhub|square\.site|toasttab|order/.test(h))return send('order');
  },true);
  document.addEventListener('submit',function(){send('form')},true);
})();