/* Shared demo site JS: mobile menu, scroll reveal (replays down + up), form stub. */
(function(){
  var d=document;
  /* ---- mobile menu ---- */
  var burger=d.querySelector('.burger'), mnav=d.querySelector('.mnav');
  if(burger&&mnav){
    var open=function(o){
      mnav.classList.toggle('open',o);
      d.body.classList.toggle('menu-open',o);
      burger.setAttribute('aria-expanded',o?'true':'false');
      d.body.style.overflow=o?'hidden':'';
    };
    burger.addEventListener('click',function(){open(!mnav.classList.contains('open'))});
    mnav.querySelector('.scrim').addEventListener('click',function(){open(false)});
    var x=mnav.querySelector('.x'); if(x)x.addEventListener('click',function(){open(false)});
    mnav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){open(false)})});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mnav.classList.contains('open'))open(false)});
  }
  /* ---- reveal: early trigger, replays when a block fully leaves viewport ---- */
  var els=[].slice.call(d.querySelectorAll('.reveal'));
  if(els.length){
    if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){
      els.forEach(function(e){e.classList.add('in')});
    }else{
      var fullyOut=function(el){var r=el.getBoundingClientRect();return r.bottom<=0||r.top>=window.innerHeight};
      var io=new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting){e.target.classList.add('in')}
          else if(fullyOut(e.target)){e.target.classList.remove('in')}
        });
      },{threshold:0.1,rootMargin:'0px 0px -5% 0px'});
      els.forEach(function(e){io.observe(e)});
      setTimeout(function(){
        els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in')});
      },0);
      setTimeout(function(){els.forEach(function(e){e.classList.add('in')})},3000);
    }
  }
  /* ---- preview forms: confirm locally, never send ---- */
  d.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var ok=f.querySelector('.ok');
      if(ok){ok.textContent='Thanks. This is a free preview site, so nothing was sent. Call us and we will help right away.';}
    });
  });
})();
