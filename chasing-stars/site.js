(function() {
  // Chasing Stars Initiative - form submission
  // Submits the application to the NetClicks lead backend (Base44 siteLead
  // function), which stores the contact and tags it chasing-stars in HighLevel.

  const forms = document.querySelectorAll('form');
  forms.forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      // Honeypot spam field - filled by bots, silently rejected
      var websiteField = form.querySelector('input[name="website"]');
      if (websiteField && websiteField.value.trim() !== '') {
        return;
      }

      // Consent checkbox is required
      var consentField = form.querySelector('input[name="consent"]:checked');
      if (!consentField) {
        alert('Please check the box to consent to be contacted about the Chasing Stars Initiative.');
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      var oldLabel = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Submitting...'; }

      var formData = new FormData(form);
      var raw = {};
      for (var pair of formData.entries()) {
        raw[pair[0]] = pair[1];
      }

      var entryPage = '';
      try { entryPage = window.location.href; } catch (e) {}

      // Map form fields to the NetClicks lead backend (Base44 siteLead) schema.
      var data = {
        name: raw.owner_first_name || '',
        business: raw.business_name || '',
        email: raw.email || '',
        phone: raw.phone || '',
        location: raw.location || '',
        business_type: raw.business_type || '',
        current_website: raw.current_website || '',
        customer_value: raw.customer_value || '',
        consent: raw.consent ? true : false,
        source: 'chasing-stars',
        tag: 'chasing-stars',
        // NetClicks tracking custom fields (forwarded to HighLevel with the contact)
        netclicks_campaign: 'chasing-stars',
        netclicks_prospect_type: 'free-website-applicant',
        netclicks_geo: raw.location || '',
        netclicks_entry_page: entryPage,
        netclicks_variant: 'chasing-stars-cohort-2027-01',
        netclicks_original_medium: 'website-form',
        netclicks_batch_id: 'chasing-stars-2027-01'
      };

      var action = form.getAttribute('action');
      if (!action || action.indexOf('http') !== 0) {
        alert('The application endpoint is not configured. Please try again later.');
        if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
        return;
      }

      fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      .then(function(response) {
        if (!response.ok) { throw new Error('Server returned ' + response.status); }
        return response.json();
      })
      .then(function() {
        var confirmation = form.parentElement.querySelector('.confirmation-message');
        if (confirmation) {
          confirmation.style.display = 'block';
          confirmation.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        form.reset();
        if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      })
      .catch(function(err) {
        console.error('Submit error:', err);
        alert('There was an error submitting your application. Please try again.');
        if (btn) { btn.disabled = false; btn.textContent = oldLabel; }
      });
    });
  });

  // Mobile menu toggle
  var menuBtn = document.querySelector('.menu-btn');
  var mobileMenu = document.querySelector('.main-nav');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function() {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      mobileMenu.style.display = expanded ? 'none' : 'block';
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        var targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', targetId);
        }
      }
    });
  });
})();
