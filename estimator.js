/* NetClicks Estimator: reusable inline multi-step form.
   Usage: <div data-estimator="config-id"></div> + window.NC_ESTIMATORS[config-id] = {title, steps:[...], panel(answers)->html, submit(payload)->Promise}
   Step types: choice (single), multi, text (fields[]). One question per screen, live side panel. */
(function(){
  const css=`.nce{display:grid;grid-template-columns:1.4fr 1fr;gap:0;border:1px solid var(--nce-line,#e6e1d8);border-radius:18px;overflow:hidden;background:var(--nce-bg,#fff);font:inherit;color:inherit}
  .nce-main{padding:28px 28px 22px;min-height:420px;display:flex;flex-direction:column}
  .nce-bar{height:4px;background:var(--nce-line,#e6e1d8);border-radius:4px;margin-bottom:22px;overflow:hidden}.nce-bar i{display:block;height:100%;background:var(--nce-accent,#c2410c);transition:width .35s}
  .nce-step{font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.6;margin-bottom:6px}
  .nce-q{font-size:clamp(20px,2.4vw,26px);line-height:1.2;margin:0 0 6px;font-weight:650}
  .nce-help{opacity:.7;margin:0 0 18px;font-size:15px}
  .nce-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .nce-opt{all:unset;box-sizing:border-box;cursor:pointer;border:1.5px solid var(--nce-line,#e6e1d8);border-radius:12px;padding:14px 14px;min-height:56px;display:flex;align-items:center;gap:10px;font-size:15px;transition:.15s}
  .nce-opt:hover{border-color:var(--nce-accent,#c2410c)}.nce-opt[aria-pressed=true]{border-color:var(--nce-accent,#c2410c);background:var(--nce-soft,#fff4ec)}
  .nce-opt:focus-visible{outline:2px solid var(--nce-accent,#c2410c);outline-offset:2px}
  .nce-opt b{font-size:20px}
  .nce-f{display:block;margin-bottom:12px}.nce-f span{display:block;font-size:13px;opacity:.75;margin-bottom:4px}
  .nce-f input,.nce-f textarea{width:100%;box-sizing:border-box;border:1.5px solid var(--nce-line,#e6e1d8);border-radius:10px;padding:12px;font:inherit;font-size:16px;background:#fff;color:#111}
  .nce-nav{margin-top:auto;padding-top:20px;display:flex;justify-content:space-between;gap:10px}
  .nce-btn{all:unset;box-sizing:border-box;cursor:pointer;padding:13px 22px;border-radius:999px;font-weight:600;min-height:46px;display:inline-flex;align-items:center}
  .nce-next{background:var(--nce-accent,#c2410c);color:#fff}.nce-next[disabled]{opacity:.4;cursor:not-allowed}
  .nce-back{border:1.5px solid var(--nce-line,#e6e1d8)}
  .nce-side{background:var(--nce-side,#1c1917);color:var(--nce-side-ink,#f5f5f4);padding:28px}
  .nce-side h4{margin:0 0 14px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
  .nce-err{color:#b91c1c;font-size:14px;margin-top:8px;min-height:18px}
  @media(max-width:760px){.nce{grid-template-columns:1fr}.nce-side{order:-1;padding:18px 20px}.nce-main{padding:22px 20px;min-height:0}.nce-opts{grid-template-columns:1fr}}`;
  if(!document.getElementById('nce-css')){const s=document.createElement('style');s.id='nce-css';s.textContent=css;document.head.appendChild(s)}
  function mount(el){
    const cfg=(window.NC_ESTIMATORS||{})[el.dataset.estimator];if(!cfg)return;
    const A={},steps=cfg.steps;let i=0;
    el.innerHTML='<div class="nce"><div class="nce-main"><div class="nce-bar"><i></i></div><div class="nce-body"></div><div class="nce-err" role="alert"></div><div class="nce-nav"><button class="nce-btn nce-back" type="button">Back</button><button class="nce-btn nce-next" type="button">Next</button></div></div><aside class="nce-side" aria-live="polite"></aside></div>';
    const body=el.querySelector('.nce-body'),side=el.querySelector('.nce-side'),next=el.querySelector('.nce-next'),back=el.querySelector('.nce-back'),err=el.querySelector('.nce-err'),bar=el.querySelector('.nce-bar i');
    const ok=()=>{const s=steps[i];if(s.type==='text')return s.fields.every(f=>f.optional||(A[f.key]||'').trim())&&(!s.validate||s.validate(A));if(s.optional)return true;const v=A[s.key];return s.type==='multi'?(v||[]).length>0:!!v};
    function render(){
      const s=steps[i];bar.style.width=((i+1)/steps.length*100)+'%';err.textContent='';
      let h=`<div class="nce-step">Step ${i+1} of ${steps.length}</div><h3 class="nce-q">${s.q}</h3>${s.help?`<p class="nce-help">${s.help}</p>`:''}`;
      if(s.type==='text'){h+=s.fields.map(f=>`<label class="nce-f"><span>${f.label}${f.optional?' (optional)':''}</span>${f.long?`<textarea rows="3" data-k="${f.key}">${A[f.key]||''}</textarea>`:`<input data-k="${f.key}" type="${f.type||'text'}" autocomplete="${f.ac||'on'}" value="${(A[f.key]||'').replace(/"/g,'&quot;')}">`}</label>`).join('')+'<input type="text" name="company_fax" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">'}
      else h+='<div class="nce-opts">'+s.options.map(o=>{const v=o.v||o.label,sel=s.type==='multi'?(A[s.key]||[]).includes(v):A[s.key]===v;return `<button type="button" class="nce-opt" data-v="${v}" aria-pressed="${sel}">${o.icon?`<b aria-hidden="true">${o.icon}</b>`:''}${o.label}</button>`}).join('')+'</div>';
      body.innerHTML=h;back.style.visibility=i?'visible':'hidden';next.textContent=i===steps.length-1?(cfg.submitLabel||'Send'):'Next';next.disabled=!ok();
      body.querySelectorAll('.nce-opt').forEach(b=>b.onclick=()=>{const v=b.dataset.v;if(s.type==='multi'){const a=A[s.key]=A[s.key]||[];a.includes(v)?a.splice(a.indexOf(v),1):a.push(v)}else{A[s.key]=v;setTimeout(()=>{if(i<steps.length-1){i++;render()}},180)}render()});
      body.querySelectorAll('[data-k]').forEach(inp=>inp.oninput=()=>{A[inp.dataset.k]=inp.value;next.disabled=!ok();paint()});
      paint();
    }
    function paint(){side.innerHTML=cfg.panel(A,i)}
    back.onclick=()=>{if(i){i--;render()}};
    next.onclick=async()=>{if(!ok())return;if(i<steps.length-1){i++;render();return}
      next.disabled=true;next.textContent='Sending...';
      try{const hp=el.querySelector('[name=company_fax]');await cfg.submit(A,hp&&hp.value);}catch(e){err.textContent=e.message||'Could not send. Please try again.';next.disabled=false;next.textContent=cfg.submitLabel||'Send';}};
    render();
  }
  window.NCEstimator={mount};
  const go=()=>document.querySelectorAll('[data-estimator]').forEach(mount);
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
