(function(){
  const html = document.documentElement;
  const groups = [
    {
      label: 'DISCOVER',
      items: [
        { href: '#about', label: 'Our Story', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16z"/><path d="M12 6v6l4 2"/></svg>' },
        { href: '#history', label: 'Central Coast History', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6"/><path d="M3 14v6a2 2 0 0 0 2 2h4"/><path d="M17 14h4"/><path d="M12 14v6"/><path d="M21 14v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"/></svg>' },
        { href: '#archives', label: 'Archives & Research', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"/><path d="M3 16h18"/><path d="M3 8v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>' },
        { href: '#communities', label: 'Coastal Communities', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>' },
      ]
    },
    {
      label: 'ENGAGE',
      items: [
        { href: '#symposium', label: 'FAH Symposium', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
        { href: '#fah-month', label: 'FAH Month', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/><path d="M10 14h4"/></svg>' },
        { href: '#filipino-festival', label: 'Filipino Cultural Festival', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2v20"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' },
        { href: '#volunteer', label: 'Volunteer', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="5" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
      ]
    },
    {
      label: 'CONNECT',
      items: [
        { href: '#contact', label: 'Contact Us', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' },
        { href: '#donate', label: 'Donate', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
        { href: 'https://fanhs-national.org', label: 'FANHS National', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' },
        { href: '#newsletter', label: 'Newsletter', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6L12 13 2 6"/></svg>' },
      ]
    }
  ];

  const panel = document.querySelector('.mobile-menu-panel');
  if(!panel) return;
  const inner = panel.querySelector('.mmp-inner');
  if(!inner) return;
  const cta = panel.querySelector('.mmp-cta');

  let htmlStr = '';
  groups.forEach(g => {
    htmlStr += `<div class="mmp-group"><span class="mmp-group-label">${g.label}</span>`;
    g.items.forEach(it => {
      htmlStr += `<a class="mmp-item" href="${it.href}">${it.icon}<span>${it.label}</span></a>`;
    });
    htmlStr += '</div>';
  });
  const insertPoint = cta || inner.lastElementChild;
  if(insertPoint) insertPoint.insertAdjacentHTML('beforebegin', htmlStr);
  else inner.insertAdjacentHTML('beforeend', htmlStr);

  const ctaBtn = panel.querySelector('.mmp-cta .btn');
  if(ctaBtn){
    ctaBtn.href = '#membership';
    ctaBtn.textContent = 'Become a Member';
    ctaBtn.classList.add('btn-gold');
  }
})();