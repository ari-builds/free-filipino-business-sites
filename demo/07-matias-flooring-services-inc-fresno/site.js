(function(){
var mq=window.matchMedia('(prefers-reduced-motion: reduce)');
function watch(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){e.target.classList.add('in')}
    else{e.target.classList.remove('in')}
  })},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
}
if(mq.matches){document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}
else{watch();if(mq.addEventListener)mq.addEventListener('change',watch)}
document.querySelectorAll('[data-count]').forEach(function(el){var o=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;o.disconnect();var end=+el.dataset.count,t0=null,suf=el.dataset.suf||'';function s(t){t0=t0||t;var p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString()+suf;if(p<1)requestAnimationFrame(s)}requestAnimationFrame(s)});o.observe(el)});
var pr=document.querySelector('.prog');addEventListener('scroll',function(){var h=document.documentElement;pr.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
var b=document.querySelector('.burger'),m=document.querySelector('.mobileNav');b&&b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('form.contact-form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('.ok').style.display='block'})});
})();
