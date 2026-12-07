/* NetClicks site tracker. Add to a client site: <script src="https://ari-builds.github.io/free-filipino-business-sites/nc-track.js" data-site="SLUG" defer></script>
   Cookieless. Counts page views and taps on call, directions, email, social, order and forms. */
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
