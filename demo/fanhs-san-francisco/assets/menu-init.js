// FANHS San Francisco Chapter mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'DISCOVER',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'about.html', text: 'About FANHS SF', current: page === 'about' },
        { href: 'manilatown.html', text: 'Manilatown History', current: page === 'manilatown' },
        { href: 'ihotel.html', text: 'I-Hotel Legacy', current: page === 'ihotel' },
        { href: 'pistahan.html', text: 'Pistahan Festival', current: page === 'pistahan' }
      ]
    },
    {
      label: 'ENGAGE',
      links: [
        { href: 'archives.html', text: 'Community Archives', current: page === 'archives' },
        { href: 'events.html', text: 'Events & Tours', current: page === 'events' },
        { href: 'membership.html', text: 'Join FANHS SF', current: page === 'membership' },
        { href: 'contact.html', text: 'Contact Us', current: page === 'contact' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/FANHSSanFrancisco', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/fanhs_sf/', text: 'Instagram', current: false },
        { href: 'https://twitter.com/FANHS_SF', text: 'Twitter', current: false },
        { href: 'https://sfpl.org/locations/main/sf-history-center', text: 'SF History Center', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'FS',
        name: 'FANHS',
        tagline: 'San Francisco',
        href: 'index.html',
        ariaLabel: 'FANHS San Francisco Chapter - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Become a Member', href: 'membership.html' },
      note: 'Founded 1990 · San Francisco · 501(c)(3) nonprofit',
      headerSelector: 'header nav'
    });
  }
})();