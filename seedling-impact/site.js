(function() {
  // Reveal animations on scroll - fade in early
  function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    var windowHeight = window.innerHeight;
    var elementVisible = 100;
    for (var i = 0; i < reveals.length; i++) {
      var element = reveals[i];
      var elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add('visible');
      }
    }
  }
  window.addEventListener('scroll', reveal);
  // Run once on load so above-the-fold content fades in early
  reveal();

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

  // Form submission handling
  var forms = document.querySelectorAll('form');
  forms.forEach(function(form) {
    form.addEventListener('submit', function(e) {
      // Check for spam field (honeypot)
      var websiteField = form.querySelector('input[name="website"]');
      if (websiteField && websiteField.value.trim() !== '') {
        // Honeypot filled - silent rejection
        e.preventDefault();
        return;
      }

      // Check consent checkbox
      var consentField = form.querySelector('input[name="consent"]:checked');
      if (!consentField) {
        e.preventDefault();
        alert('Please check the box to consent to be contacted about Seedling Impact.');
        return;
      }

      // If we get here, form appears valid - submit to the NetClicks lead
      // backend (HighLevel) with the seedling-impact tag
      var btn = form.querySelector('button[type="submit"]');
      var msg = form.querySelector('.confirmation-message');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Submitting...';
      }
      var data = {};
      new FormData(form).forEach(function(value, key) {
        data[key] = value;
      });
      data.tag = 'seedling-impact';
      data.source = 'seedling-impact';
      data.netclicks_campaign = 'seedling-impact';
      data.netclicks_entry_page = window.location.href;
      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function(response) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Submit Application';
        }
        if (response.ok && msg) {
          msg.style.display = 'block';
          form.reset();
        } else {
          alert('Submission failed. Please email info@netclicks.com instead.');
        }
      }).catch(function() {
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Submit Application';
        }
        alert('Submission failed. Please email info@netclicks.com instead.');
      });
    });
  });
})();
