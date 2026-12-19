// FANHS Santa Clara Valley Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'history.html', text: 'Valley History', current: page === 'history' },
        { href: 'archives.html', text: 'Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'Bay Area Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS Santa Clara Valley', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSSantaClaraValley', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_santaclara/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_SCValley', text: 'Twitter', current: false },
        { href: 'https://www.sjsu.edu', text: 'San Jose State University', current: false },
        { href: 'https://www.sclibrary.org', text: 'Santa Clara City Library', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FC',
        name: 'FANHS',
        tagline: 'Santa Clara Valley',
        href: 'index.html',
        ariaLabel: 'FANHS Santa Clara Valley - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1996 · San Jose, California · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();
