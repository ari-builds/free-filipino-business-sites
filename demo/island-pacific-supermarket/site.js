(function(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in')}else{e.target.classList.remove('in')}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
  var pr=document.querySelector('.prog');if(pr){addEventListener('scroll',function(){var h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true})}
  var b=document.querySelector('.burger'),m=document.querySelector('.mobileNav');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});m.addEventListener('click',function(e){if(e.target.tagName==='A')m.classList.remove('open')})}
})();
