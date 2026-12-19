// Mang Berto's Auto Repair mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'SERVICES',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'services.html', text: 'Our Services', current: page === 'services' },
        { href: 'reviews.html', text: 'Reviews', current: page === 'reviews' }
      ]
    },
    {
      label: 'ABOUT',
      links: [
        { href: 'about.html', text: 'Our Story', current: page === 'about' },
        { href: 'membership.html', text: 'Service Reminders', current: page === 'membership' }
      ]
    },
    {
      label: 'VISIT',
      links: [
        { href: 'visit.html', text: 'Location & Hours', current: page === 'visit' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/mangbertosauto', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/mangbertosauto/', text: 'Instagram', current: false },
        { href: 'tel:+14085550199', text: 'Call Us', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'MB',
        name: "Mang Berto's",
        tagline: 'Auto Repair',
        href: 'index.html',
        ariaLabel: "Mang Berto's Auto Repair - home"
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Schedule Service', href: 'visit.html' },
      note: 'Family-owned since 1995 · San Jose, CA · Honest repairs, fair prices',
      headerSelector: 'header nav'
    });
  }
})();