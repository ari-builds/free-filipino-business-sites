// FANHS National mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About FANHS', current: page === 'about' },
        { href: 'programs.html', text: 'Programs', current: page === 'programs' },
        { href: 'conference.html', text: 'National Conference', current: page === 'conference' },
        { href: 'chapters.html', text: 'Find a Chapter', current: page === 'chapters' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'archives.html', text: 'National Archives', current: page === 'archives' },
        { href: 'fahm.html', text: 'Filipino American History Month', current: page === 'fahm' },
        { href: 'membership.html', text: 'Join FANHS', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSNational', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_national/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_National', text: 'Twitter', current: false },
        { href: 'https://www.ohs.org/research-and-library/', text: 'Oregon Historical Society', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FN',
        name: 'FANHS',
        tagline: 'National',
        href: 'index.html',
        ariaLabel: 'FANHS National - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1982 · Seattle, Washington · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();