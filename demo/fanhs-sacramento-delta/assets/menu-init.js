// FANHS Sacramento Delta Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About', current: page === 'about' },
        { href: 'little-manila.html', text: 'Little Manila', current: page === 'little-manila' },
        { href: 'archives.html', text: 'Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events', current: page === 'events' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'symposium.html', text: 'Central Valley Symposium', current: page === 'symposium' },
        { href: 'membership.html', text: 'Join FANHS Sacramento Delta', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSSacramentoDelta', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_sacramentodelta/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_SacDelta', text: 'Twitter', current: false },
        { href: 'https://www.pacific.edu', text: 'University of the Pacific', current: false },
        { href: 'https://www.littlemanilarising.org', text: 'Little Manila Rising', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FS',
        name: 'FANHS',
        tagline: 'Sacramento Delta',
        href: 'index.html',
        ariaLabel: 'FANHS Sacramento Delta - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1999 · Stockton, California · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();
