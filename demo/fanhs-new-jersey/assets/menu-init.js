// FANHS New Jersey Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'history.html', text: 'NJ History', current: page === 'history' },
        { href: 'archives.html', text: 'Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'Tri-State Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS New Jersey', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSNewJersey', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_nj/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_NJ', text: 'Twitter', current: false },
        { href: 'https://www.libraries.rutgers.edu', text: 'Rutgers Special Collections', current: false },
        { href: 'https://www.jclibrary.org', text: 'Jersey City Free Public Library', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FN',
        name: 'FANHS',
        tagline: 'New Jersey',
        href: 'index.html',
        ariaLabel: 'FANHS New Jersey - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1998 · Jersey City, New Jersey · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();
