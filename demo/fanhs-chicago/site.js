(function(){
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Replayable reveal: elements fade in when entering the viewport and fade
  // back out when leaving, so motion replays on scroll down AND up.
  if('IntersectionObserver' in window && !reduced){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add('in')}
        else{e.target.classList.remove('in')}
      });
    },{threshold:0.1,rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  }else{
    document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')});
  }
  var pr=document.querySelector('.prog');
  if(pr){addEventListener('scroll',function(){var h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true})}
  document.querySelectorAll('form.contact-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.ok').style.display='block'})});
})();
