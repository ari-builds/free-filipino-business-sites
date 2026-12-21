/**
 * Chasing Stars Initiative - Cloudflare Workers Endpoint
 *
 * Accepts POST requests from the application form, tags contacts with
 * 'chasing-stars', and returns confirmation response.
 *
 * Deploy to Cloudflare Workers and update form action URL accordingly.
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Health check
    if (request.method === 'GET' && url.pathname === '/api/chasing-stars') {
      return new Response(JSON.stringify({
        status: 'ok',
        endpoint: 'chasing-stars-form-handler',
        tag: 'chasing-stars'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Handle form submission
    if (request.method === 'POST' && url.pathname === '/api/chasing-stars') {
      try {
        const data = await request.json();

        // Honeypot check - if the website field is filled, it's spam
        if (data.website && data.website.trim()) {
          return new Response(JSON.stringify({ status: 'ok' }), {
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Required field validation
        const required = ['business_name', 'owner_first_name', 'location',
          'business_type', 'email', 'customer_value'];
        const missing = required.filter(f => !data[f]);
        if (missing.length > 0) {
          return new Response(JSON.stringify({
            error: 'Missing required fields: ' + missing.join(', ')
          }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Consent check
        if (!data.consent) {
          return new Response(JSON.stringify({ error: 'Consent required' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Build contact record with chasing-stars tag
        const contact = {
          id: 'chasing-stars-' + Date.now(),
          timestamp: new Date().toISOString(),
          source: 'chasing-stars-initiative',
          tag: 'chasing-stars',
          business_name: data.business_name,
          owner_first_name: data.owner_first_name,
          location: data.location,
          business_type: data.business_type,
          current_website: data.current_website || '',
          email: data.email,
          phone: data.phone || '',
          customer_value: data.customer_value,
          consent: Boolean(data.consent)
        };

        // Forward to HighLevel with tag chasing-stars (NetClicks lead pipeline)
        // Configure HIGHLEVEL_API_KEY and HIGHLEVEL_LOCATION_ID as worker secrets.
        var hlForwarded = false;
        var hlError = null;
        try {
          if (env.HIGHLEVEL_API_KEY && env.HIGHLEVEL_LOCATION_ID) {
            const hlPayload = {
              locationId: env.HIGHLEVEL_LOCATION_ID,
              firstName: data.owner_first_name || '',
              lastName: data.business_name || '',
              email: data.email,
              phone: data.phone || '',
              addressCity: '',
              addressState: data.location || '',
              addressCountry: '',
              source: 'Chasing Stars Initiative',
              customField: {
                netclicks_campaign: 'chasing-stars',
                netclicks_prospect_type: 'free-website-applicant',
                netclicks_geo: data.location || '',
                netclicks_entry_page: 'https://ari-builds.github.io/free-filipino-business-sites/chasing-stars/contact.html',
                netclicks_variant: 'chasing-stars-2027',
                netclicks_original_medium: 'website-form',
                netclicks_batch_id: 'cohort-2027-january'
              },
              tags: ['chasing-stars', 'netclicks-chasing-stars']
            };
            const hlResp = await fetch('https://rest.gohighlevel.com/v1/contacts/', {
              method: 'POST',
              headers: {
                'Authorization': 'Bearer ' + env.HIGHLEVEL_API_KEY,
                'Content-Type': 'application/json',
                'Version': '2021-07-28'
              },
              body: JSON.stringify(hlPayload)
            });
            if (!hlResp.ok) {
              hlError = 'HighLevel returned ' + hlResp.status;
            } else {
              hlForwarded = true;
            }
          }
        } catch (hlErr) {
          hlError = hlErr.message;
        }

        const response = {
          status: 'success',
          message: 'Application submitted successfully.',
          contact_id: contact.id,
          tag: 'chasing-stars',
          highlevel_forwarded: hlForwarded,
          highlevel_error: hlError,
          confirmation: 'Thank you for applying to the Chasing Stars Initiative. We will review your application and be in touch.',
          thank_you_email: {
          status: 'success',
          message: 'Application submitted successfully.',
          contact_id: contact.id,
          tag: 'chasing-stars',
          confirmation: 'Thank you for applying to the Chasing Stars Initiative. We will review your application and be in touch.',
          thank_you_email: {
            to: data.email,
            subject: 'Thank you for applying to Chasing Stars',
            body: 'Hello ' + data.owner_first_name + ',\n\nThank you for your application to the Chasing Stars Initiative.\n\nWe have received your application for a free website and spotlight feature. Your application has been tagged with chasing-stars and will be reviewed for the next cohort of 10 Filipino-owned businesses (starting January 2027).\n\nThere is no cost to participate. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.\n\nBest regards,\nThe Chasing Stars Initiative team\nNetClicks'
          }
        };

        return new Response(JSON.stringify(response), {
          headers: { 'Content-Type': 'application/json' }
        });

      } catch (err) {
        return new Response(JSON.stringify({ error: 'Invalid request' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    }

    return new Response(JSON.stringify({ error: 'Not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};