// Tito Rad's Grill - Site JS
// FAQ accordion, smooth scroll, active nav highlighting, parallax, year, mailing form demo

(function() {
  'use strict';

  // Year in footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // FAQ Accordion - allow only one open at a time
  document.querySelectorAll('.faq__question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq__item');
      const isOpen = item.hasAttribute('open');
      document.querySelectorAll('.faq__item').forEach(i => i.removeAttribute('open'));
      if (!isOpen) item.setAttribute('open', '');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const header = document.querySelector('header');
        const offset = header ? header.offsetHeight : 0;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
        target.focus({ preventScroll: true });
      }
    });
  });

  // Active nav highlighting on scroll
  const navLinks = document.querySelectorAll('.desktop-nav a[href$=".html"], .mobile-menu a[href$=".html"]');
  const sections = Array.from(navLinks).map(a => {
    const href = a.getAttribute('href');
    if (href === 'index.html') return { link: a, id: 'home', el: document.querySelector('main') };
    const page = href.replace('.html', '');
    return { link: a, id: page, el: document.getElementById(page) || document.querySelector(`[data-page="${page}"]`) };
  }).filter(s => s.el);

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = sections[0];
    for (const s of sections) {
      const top = s.el.offsetTop;
      const bottom = top + s.el.offsetHeight;
      if (scrollY >= top && scrollY < bottom) current = s;
    }
    navLinks.forEach(l => l.classList.remove('current'));
    current.link.classList.add('current');
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Parallax hero
  const hero = document.querySelector('.hero');
  if (hero) {
    const heroImg = hero.querySelector('::before') || hero;
    let ticking = false;
    function onScroll() {
      const scrolled = window.scrollY;
      const rate = scrolled * 0.3;
      hero.style.backgroundPositionY = `${rate}px`;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
  }

  // Mailing list form demo
  const form = document.getElementById('signup-form');
  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const msg = document.getElementById('form-message');
      const original = btn.textContent;
      btn.textContent = 'Joining...';
      btn.disabled = true;
      msg.textContent = '';
      msg.className = 'form-note';
      await new Promise(r => setTimeout(r, 1200));
      btn.textContent = original;
      btn.disabled = false;
      msg.textContent = 'Welcome to the family! Check your inbox for a confirmation.';
      msg.className = 'form-note success';
      form.reset();
    });
  }

  // Sticky order strip on menu page
  const orderStrip = document.querySelector('.order-strip');
  if (orderStrip) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > lastScroll && scrollY > 300) {
        orderStrip.style.transform = 'translateY(100%)';
      } else {
        orderStrip.style.transform = 'translateY(0)';
      }
      lastScroll = scrollY;
    }, { passive: true });
  }

  // Kamayan gallery lightbox (delegated)
  document.addEventListener('click', e => {
    const img = e.target.closest('.kamayan-gallery img');
    if (!img) return;
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <img src="${img.src}" alt="${img.alt}">
        <button class="lightbox-close" aria-label="Close">&times;</button>
      </div>
    `;
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
    const close = () => {
      lightbox.remove();
      document.body.style.overflow = '';
      document.removeEventListener('keydown', esc);
    };
    const esc = e => { if (e.key === 'Escape') close(); };
    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', esc);
  });

  // Menu tab switching
  document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(tab.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });

  // Swipeable menu tabs
  const tabsContainer = document.querySelector('.menu-tabs');
  if (tabsContainer) {
    let isDown = false, startX, scrollLeft;
    tabsContainer.addEventListener('pointerdown', e => {
      isDown = true;
      startX = e.pageX - tabsContainer.offsetLeft;
      scrollLeft = tabsContainer.scrollLeft;
      tabsContainer.setPointerCapture(e.pointerId);
    });
    tabsContainer.addEventListener('pointermove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - tabsContainer.offsetLeft;
      tabsContainer.scrollLeft = scrollLeft - (x - startX);
    });
    tabsContainer.addEventListener('pointerup', () => { isDown = false; });
    tabsContainer.addEventListener('pointerleave', () => { isDown = false; });
  }

})();