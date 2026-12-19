(function(){
  const html = document.documentElement;
  const btn = document.querySelector('.mobile-menu-toggle');
  const panel = document.querySelector('.mobile-menu-panel');
  const overlay = document.getElementById('mobileMenuOverlay');

  function lockBody(v){ document.body.style.overflow = v ? 'hidden' : ''; html.style.overflow = v ? 'hidden' : ''; }
  function trapFocus(e){
    const focusable = panel.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])');
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if(e.key !== 'Tab') return;
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
  function open(){
    btn.setAttribute('aria-expanded','true');
    panel.classList.add('open');
    overlay.classList.add('visible');
    html.classList.add('menu-open');
    lockBody(true);
    panel.addEventListener('keydown', trapFocus);
    const first = panel.querySelector('.mmp-item, .mmp-cta .btn');
    first?.focus();
    document.dispatchEvent(new CustomEvent('menu:open'));
  }
  function close(){
    btn.setAttribute('aria-expanded','false');
    panel.classList.remove('open');
    overlay.classList.remove('visible');
    html.classList.remove('menu-open');
    lockBody(false);
    panel.removeEventListener('keydown', trapFocus);
    btn.focus();
    document.dispatchEvent(new CustomEvent('menu:close'));
  }
  function toggle(){ panel.classList.contains('open') ? close() : open(); }
  btn?.addEventListener('click', toggle);
  overlay?.addEventListener('click', close);
  panel?.querySelectorAll('.mmp-item').forEach(a=>a.addEventListener('click', close));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape' && panel?.classList.contains('open')) close(); });
})();