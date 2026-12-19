// Tita Linda's Bakery - Site-specific JavaScript
(function () {
  'use strict';

  // FAQ Accordion
  document.addEventListener('DOMContentLoaded', function () {
    var faqItems = document.querySelectorAll('.faq__item');
    faqItems.forEach(function (item) {
      var question = item.querySelector('.faq__question');
      if (!question) return;
      question.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        // Close all others
        faqItems.forEach(function (other) {
          other.classList.remove('open');
        });
        // Toggle this one
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    });
  });

  // Smooth scroll for anchor links
  document.addEventListener('click', function (e) {
    var anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    var targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    var target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      target.focus({ preventScroll: true });
    }
  });

  // Active nav highlighting on scroll
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
  if (sections.length && navLinks.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('current', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-50% 0px -50% 0px', threshold: 0.1 });
    sections.forEach(function (s) { observer.observe(s); });
  });

  // Parallax hero image (subtle)
  var hero = document.querySelector('.hero');
  if (hero && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var heroBg = hero.querySelector('::before') || hero;
    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY;
      var heroHeight = hero.offsetHeight;
      if (scrollY < heroHeight) {
        hero.style.setProperty('--hero-parallax', (scrollY * 0.3) + 'px');
      }
    }, { passive: true });
  }

  // Current year in footer
  var yearEl = document.getElementById('current-year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // Mailing list form demo
  var form = document.getElementById('mailing-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.form-submit');
      var original = btn.textContent;
      btn.textContent = 'Subscribed! Check your email.';
      btn.style.background = '#28a745';
      btn.disabled = true;
      setTimeout(function() {
        btn.textContent = original;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  }
})();