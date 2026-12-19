// Tita Linda's Bakery mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'BAKERY',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'menu.html', text: 'Our Menu', current: page === 'menu' },
        { href: 'catering.html', text: 'Catering & Custom Cakes', current: page === 'catering' }
      ]
    },
    {
      label: 'ABOUT',
      links: [
        { href: 'about.html', text: 'Our Story', current: page === 'about' },
        { href: 'events.html', text: 'Seasonal Specials', current: page === 'events' }
      ]
    },
    {
      label: 'VISIT',
      links: [
        { href: 'visit.html', text: 'Location & Hours', current: page === 'visit' },
        { href: 'membership.html', text: 'Mailing List', current: page === 'membership' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/titalindasbakery', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/titalindasbakery/', text: 'Instagram', current: false },
        { href: 'tel:+15105550199', text: 'Call Us', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'TL',
        name: "Tita Linda's",
        tagline: 'Bakery',
        href: 'index.html',
        ariaLabel: "Tita Linda's Bakery - home"
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Order Online', href: 'menu.html' },
      note: 'Family recipes since 1987 · Oakland, CA · Fresh baked daily',
      headerSelector: 'header nav'
    });
  }
})();