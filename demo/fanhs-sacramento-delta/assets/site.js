(function(){
  const bar = document.querySelector('.prog');
  if(bar){
    window.addEventListener('scroll',()=>{
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h>0 ? window.scrollY/h*100 : 0) + '%';
    }, {passive:true});
  }

  const forms = document.querySelectorAll('form[data-netlify="true"]');
  forms.forEach(form=>{
    form.addEventListener('submit', function(e){
      const btn = form.querySelector('button[type="submit"]');
      if(btn){
        btn.disabled = true;
        btn.textContent = 'Sending...';
        setTimeout(()=>{ btn.disabled = false; btn.textContent = 'Send Message'; }, 3000);
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const id = this.getAttribute('href');
      if(id.length > 1){
        const target = document.querySelector(id);
        if(target){
          e.preventDefault();
          target.scrollIntoView({ behavior:'smooth', block:'start' });
          history.pushState(null, '', id);
        }
      }
    });
  });
})();