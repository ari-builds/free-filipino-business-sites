// FANHS Greater Seattle Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'history.html', text: 'PNW History', current: page === 'history' },
        { href: 'archives.html', text: 'National Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'PNW Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS Seattle', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSSeattle', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_seattle/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_Seattle', text: 'Twitter', current: false },
        { href: 'https://www.lib.washington.edu', text: 'UW Libraries Special Collections', current: false },
        { href: 'https://www.alaskastatelibrary.org', text: 'Alaska State Library', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FS',
        name: 'FANHS',
        tagline: 'Greater Seattle',
        href: 'index.html',
        ariaLabel: 'FANHS Seattle - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1981 · Seattle, Washington · 501(c)(3) nonprofit · Founding Chapter',
      headerSelector: 'header nav'
    });
  }
})();
