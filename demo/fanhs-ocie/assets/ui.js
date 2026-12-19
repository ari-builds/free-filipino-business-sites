(function(){
  const brandColor = getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() || '#1b5e20';
  document.documentElement.style.setProperty('--nc-brand-color', brandColor);

  // Chat Widget
  const chatBtn = document.querySelector('.chat-toggle');
  const chatBox = document.querySelector('.chat-box');
  const chatClose = document.querySelector('.chat-close');
  const chatForm = document.querySelector('.chat-form');
  const chatInput = document.querySelector('.chat-input');
  const chatLog = document.querySelector('.chat-log');
  let chatOpen = false;

  function openChat(){
    chatBox.hidden = false;
    chatBtn.setAttribute('aria-expanded','true');
    chatInput.focus();
    document.documentElement.classList.add('chat-open');
    chatOpen = true;
  }
  function closeChat(){
    chatBox.hidden = true;
    chatBtn.setAttribute('aria-expanded','false');
    document.documentElement.classList.remove('chat-open');
    chatOpen = false;
  }
  chatBtn?.addEventListener('click', ()=> chatOpen ? closeChat() : openChat());
  chatClose?.addEventListener('click', closeChat);
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && chatOpen) closeChat(); });
  chatForm?.addEventListener('submit', e=>{
    e.preventDefault();
    const txt = chatInput.value.trim();
    if(!txt) return;
    appendMsg('You', txt, 'user');
    chatInput.value = '';
    setTimeout(()=> appendMsg('FANHS Greater Seattle', "Thanks for reaching out! We'll get back to you within 24 hours.", 'bot'), 600);
  });
  function appendMsg(name, text, cls){
    const row = document.createElement('div');
    row.className = 'chat-msg ' + cls;
    row.innerHTML = `<strong>${name}</strong><p>${text}</p>`;
    chatLog.appendChild(row);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  // Lenis smooth scroll
  const lenisScript = document.createElement('script');
  lenisScript.src = 'https://cdn.jsdelivr.net/npm/@studio-freight/lenis@1.0.42/bundled/lenis.min.js';
  lenisScript.onload = ()=>{
    const lenis = new Lenis({ duration:1.1, easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)), smoothWheel:true, smoothTouch:false });
    function raf(t){ lenis.raf(t); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  };
  document.head.appendChild(lenisScript);

  // Flip cards
  document.querySelectorAll('.flip-card').forEach(card=>{
    card.addEventListener('click',()=> card.classList.toggle('flipped'));
    card.addEventListener('keydown',e=>{ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); card.classList.toggle('flipped'); } });
    card.setAttribute('tabindex','0');
  });

  // Global scroll reveal with replay
  const prefersReduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  const rvEls = document.querySelectorAll('.rv, .rv-map, .rv-gauge, .rv-letter, .rv-case, .rv-steps, .rv-flip, .rv-city, .rv-review');
  if(!prefersReduced && 'IntersectionObserver' in window && rvEls.length){
    const obs = new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){
          en.target.classList.add('in');
        }else{
          en.target.classList.remove('in');
        }
      });
    }, { rootMargin:'0px 0px -10% 0px', threshold:0.12 });
    rvEls.forEach(el=> obs.observe(el));
    const safe = setTimeout(()=>{ rvEls.forEach(el=> el.classList.add('in')); }, 3000);
    window.addEventListener('load',()=> clearTimeout(safe), {once:true});
  }else{
    rvEls.forEach(el=> el.classList.add('in'));
  }

  // Scroll fade hero
  const hero = document.querySelector('.hero-parallax');
  if(hero && !prefersReduced){
    window.addEventListener('scroll',()=>{
      const y = window.scrollY;
      hero.style.opacity = Math.max(0, 1 - y / 600);
    }, {passive:true});
  }

  // Progress bar
  const bar = document.querySelector('.prog');
  if(bar && !prefersReduced){
    window.addEventListener('scroll',()=>{
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h>0 ? window.scrollY/h*100 : 0) + '%';
    }, {passive:true});
  }
})();