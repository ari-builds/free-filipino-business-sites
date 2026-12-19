// FANHS Greater Chicago Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'history.html', text: 'Chicago History', current: page === 'history' },
        { href: 'archives.html', text: 'Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'Midwest Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS Chicago', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSChicago', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_chicago/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_Chicago', text: 'Twitter', current: false },
        { href: 'https://www.newberry.org', text: 'Newberry Library', current: false },
        { href: 'https://www.lib.uic.edu', text: 'UIC Library', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FC',
        name: 'FANHS',
        tagline: 'Chicago',
        href: 'index.html',
        ariaLabel: 'FANHS Chicago - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1996 · Chicago, Illinois · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();
