/**
 * Seedling Impact - Cloudflare Workers Endpoint
 *
 * Accepts POST requests from the application form, tags contacts with
 * 'seedling-impact' plus tags per checkbox, and returns confirmation response.
 *
 * Deploy to Cloudflare Workers and update form action URL accordingly.
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Health check
    if (request.method === 'GET' && url.pathname === '/api/seedling-impact') {
      return new Response(JSON.stringify({
        status: 'ok',
        endpoint: 'seedling-impact-form-handler',
        tag: 'seedling-impact'
      }), {
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Handle form submission
    if (request.method === 'POST' && url.pathname === '/api/seedling-impact') {
      try {
        const data = await request.json();

        // Honeypot check - if the website field is filled, it's spam
        if (data.website && data.website.trim()) {
          return new Response(JSON.stringify({ status: 'ok' }), {
            headers: { 'Content-Type': 'application/json' }
          });
        }

        // Required field validation
        const required = ['org_name', 'mission', 'contact_name', 'contact_email'];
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

        // Build tags: seedling-impact plus tags per checkbox
        const leadMap = {
          lead_youth: 'youth-led',
          lead_girl: 'girl-led',
          lead_asian: 'asian-led',
          lead_filipino: 'filipino-led'
        };
        const needMap = {
          need_website: 'website',
          need_donation_tools: 'donation-tools',
          need_impact_report: 'impact-report',
          need_sponsor_deck: 'sponsor-deck',
          need_social_kit: 'social-kit'
        };

        const tags = ['seedling-impact'];
        Object.keys(leadMap).forEach(key => {
          if (data[key]) tags.push(leadMap[key]);
        });
        Object.keys(needMap).forEach(key => {
          if (data[key]) tags.push(needMap[key]);
        });

        // Build contact record with seedling-impact tag
        const contact = {
          id: 'seedling-impact-' + Date.now(),
          timestamp: new Date().toISOString(),
          source: 'seedling-impact',
          tag: 'seedling-impact',
          tags: tags,
          org_name: data.org_name,
          website_instagram: data.website_instagram || '',
          mission: data.mission,
          lead_youth: Boolean(data.lead_youth),
          lead_girl: Boolean(data.lead_girl),
          lead_asian: Boolean(data.lead_asian),
          lead_filipino: Boolean(data.lead_filipino),
          country: data.country || '',
          state: data.state || '',
          year_founded: data.year_founded || '',
          need_website: Boolean(data.need_website),
          need_donation_tools: Boolean(data.need_donation_tools),
          need_impact_report: Boolean(data.need_impact_report),
          need_sponsor_deck: Boolean(data.need_sponsor_deck),
          need_social_kit: Boolean(data.need_social_kit),
          contact_name: data.contact_name,
          contact_email: data.contact_email,
          consent: Boolean(data.consent)
        };

        // TODO: Forward to HighLevel with tag seedling-impact plus tags per checkbox
        // In production, use env.HIGHLEVEL_API_KEY and HighLevel API

        const otherTags = tags.slice(1).join(', ');
        const body = 'Hello ' + data.contact_name + ',\n\n'
          + 'Thank you for your application to Seedling Impact.\n\n'
          + 'We have received your application for a free website, tools, and impact report for '
          + data.org_name + '. Your application has been tagged with seedling-impact'
          + (otherTags ? ' and ' + otherTags : '') + ' and will be reviewed for the next cohort.\n\n'
          + 'There is no cost to participate. Seedling Impact does not give money or grants. '
          + 'If you are happy with your website, we would appreciate a short story about your impact '
          + 'that we can share.\n\n'
          + 'Best regards,\n'
          + 'The Seedling Impact team\n'
          + 'NetClicks\n';

        const response = {
          status: 'success',
          message: 'Application submitted successfully.',
          contact_id: contact.id,
          tag: 'seedling-impact',
          tags: tags,
          confirmation: 'Thank you for applying to Seedling Impact. We will review your application and be in touch.',
          thank_you_email: {
            to: data.contact_email,
            subject: 'Thank you for applying to Seedling Impact',
            body: body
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
