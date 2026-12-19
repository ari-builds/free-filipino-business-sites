// FANHS Hampton Roads Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'naval-heritage.html', text: 'Naval Heritage', current: page === 'naval-heritage' },
        { href: 'archives.html', text: 'Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'East Coast Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS Hampton Roads', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSHamptonRoads', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_hamptonroads/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_HR', text: 'Twitter', current: false },
        { href: 'https://www.odu.edu', text: 'Old Dominion University', current: false },
        { href: 'https://www.hrnm.navy.mil', text: 'Hampton Roads Naval Museum', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FH',
        name: 'FANHS',
        tagline: 'Hampton Roads',
        href: 'index.html',
        ariaLabel: 'FANHS Hampton Roads - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1998 · Norfolk, Virginia · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();
