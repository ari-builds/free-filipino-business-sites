// FANHS Metro New York Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'history.html', text: 'Metro NY History', current: page === 'history' },
        { href: 'archives.html', text: 'Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'Northeast Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS Metro NY', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSMetroNY', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_metrony/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_MetroNY', text: 'Twitter', current: false },
        { href: 'https://www.nyu.edu', text: 'NYU Tamiment Library', current: false },
        { href: 'https://www.brooklynhistory.org', text: 'Center for Brooklyn History', current: false },
        { href: 'https://www.queenslibrary.org', text: 'Queens Library Archives', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FM',
        name: 'FANHS',
        tagline: 'Metro NY',
        href: 'index.html',
        ariaLabel: 'FANHS Metro NY - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1994 · New York, New York · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();
