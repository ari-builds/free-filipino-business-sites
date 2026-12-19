// Island Pacific Supermarket mobile menu configuration
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page') || 'home';

  var groups = [
    {
      label: 'SHOP',
      links: [
        { href: 'index.html', text: 'Home', current: page === 'home' },
        { href: 'aisles.html', text: 'Aisles & Departments', current: page === 'aisles' },
        { href: 'hotfood.html', text: 'Hot Food Counter', current: page === 'hotfood' },
        { href: 'events.html', text: 'Events & Promos', current: page === 'events' }
      ]
    },
    {
      label: 'SERVICES',
      links: [
        { href: 'membership.html', text: 'Loyalty Program', current: page === 'membership' },
        { href: 'visit.html', text: 'Locations & Hours', current: page === 'visit' }
      ]
    },
    {
      label: 'CONNECT',
      links: [
        { href: 'https://www.facebook.com/IslandPacificSupermarket', text: 'Facebook', current: false },
        { href: 'https://www.instagram.com/islandpacificmarket/', text: 'Instagram', current: false },
        { href: 'tel:+17075550199', text: 'Call Us', current: false }
      ]
    }
  ];

  if (window.NCMobileMenu) {
    window.NCMobileMenu.init({
      brand: {
        initials: 'IP',
        name: 'Island Pacific',
        tagline: 'Supermarket',
        href: 'index.html',
        ariaLabel: 'Island Pacific Supermarket - home'
      },
      currentPage: page,
      groups: groups,
      cta: { text: 'Weekly Ad', href: 'events.html' },
      note: 'Since 1986 · Vallejo & Vacaville, CA · Your Filipino Market',
      headerSelector: 'header nav'
    });
  }
})();