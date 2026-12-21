(function() {
  // Form submission handling
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      // Check for spam field (honeypot)
      const websiteField = form.querySelector('input[name="website"]');
      if (websiteField && websiteField.value.trim() !== '') {
        // Honeypot filled - silent rejection
        e.preventDefault();
        return;
      }

      // Check consent checkbox
      const consentField = form.querySelector('input[name="consent"]:checked');
      if (!consentField) {
        e.preventDefault();
        alert('Please check the box to consent to be contacted about the Chasing Stars Initiative.');
        return;
      }

      // If we get here, form appears valid
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Submitting...';
      }

      // Show confirmation message after submission
      const confirmation = form.querySelector('.confirmation-message');
      if (confirmation) {
        confirmation.style.display = 'block';
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Mobile menu toggle
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.querySelector('.main-nav');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function() {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      mobileMenu.style.display = expanded ? 'none' : 'block';
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', targetId);
        }
      }
    });
  });
})();