#!/usr/bin/env python3
"""
Seedling Impact - Form Submission Endpoint (Test Version)

Accepts POST requests from the Seedling Impact application form, stores
submissions, tags contacts with 'seedling-impact' plus tags per checkbox,
and returns a confirmation response with a Kyley-style thank-you email.

For production, deploy as a Cloudflare Worker or Base44 endpoint that
forwards to HighLevel with the seedling-impact tag applied.
"""

import json
import os
import sys
from datetime import datetime, timezone

# In-memory store for test submissions (cleared on restart)
submissions = []

# Tags applied per form checkbox
LEAD_TAGS = {
    'lead_youth': 'youth-led',
    'lead_girl': 'girl-led',
    'lead_asian': 'asian-led',
    'lead_filipino': 'filipino-led',
}

NEED_TAGS = {
    'need_website': 'website',
    'need_donation_tools': 'donation-tools',
    'need_impact_report': 'impact-report',
    'need_sponsor_deck': 'sponsor-deck',
    'need_social_kit': 'social-kit',
}


def handle_request(method, path, body=None):
    """Handle incoming HTTP requests."""

    is_delete = method == 'DELETE' and path.startswith('/api/seedling-impact')
    if not is_delete and path != '/api/seedling-impact':
        return 404, {'error': 'Not found'}

    if method == 'POST':
        return handle_form_submission(body)
    elif method == 'GET':
        return handle_get_submissions()
    elif is_delete:
        return handle_delete_submission(path)
    else:
        return 405, {'error': 'Method not allowed'}


def build_tags(data):
    """Build HighLevel tags: seedling-impact plus per-checkbox tags."""
    tags = ['seedling-impact']
    for field, tag in LEAD_TAGS.items():
        if data.get(field):
            tags.append(tag)
    for field, tag in NEED_TAGS.items():
        if data.get(field):
            tags.append(tag)
    return tags


def handle_form_submission(body):
    """Process a form submission from the Seedling Impact application."""

    try:
        data = json.loads(body) if body else {}
    except (json.JSONDecodeError, TypeError):
        return 400, {'error': 'Invalid JSON body'}

    # Honeypot check - if the website field is filled, it's spam
    if data.get('website') and data.get('website').strip():
        # Silent spam rejection
        return 200, {'status': 'ok'}

    # Required field validation
    required_fields = ['org_name', 'mission', 'contact_name', 'contact_email']
    missing = [f for f in required_fields if not data.get(f)]
    if missing:
        return 400, {'error': 'Missing required fields: ' + ', '.join(missing)}

    # Consent check
    if not data.get('consent'):
        return 400, {'error': 'Consent required'}

    tags = build_tags(data)

    # Build contact record
    contact = {
        'id': 'seedling-impact-{}-{}'.format(len(submissions) + 1,
                      datetime.now(tz=timezone.utc).strftime('%Y%m%d%H%M%S')),
        'timestamp': datetime.now(tz=timezone.utc).isoformat(),
        'source': 'seedling-impact',
        'tag': 'seedling-impact',
        'tags': tags,
        'org_name': data.get('org_name'),
        'website_instagram': data.get('website_instagram', ''),
        'mission': data.get('mission'),
        'lead_youth': bool(data.get('lead_youth')),
        'lead_girl': bool(data.get('lead_girl')),
        'lead_asian': bool(data.get('lead_asian')),
        'lead_filipino': bool(data.get('lead_filipino')),
        'country': data.get('country', ''),
        'state': data.get('state', ''),
        'year_founded': data.get('year_founded', ''),
        'need_website': bool(data.get('need_website')),
        'need_donation_tools': bool(data.get('need_donation_tools')),
        'need_impact_report': bool(data.get('need_impact_report')),
        'need_sponsor_deck': bool(data.get('need_sponsor_deck')),
        'need_social_kit': bool(data.get('need_social_kit')),
        'contact_name': data.get('contact_name'),
        'contact_email': data.get('contact_email'),
        'consent': bool(data.get('consent')),
    }

    # Forward to HighLevel with the seedling-impact tag when credentials are configured.
    # Gated on HIGHLEVEL_API_KEY so the endpoint works (and returns ok) without it.
    highlevel_forwarded = forward_to_highlevel(contact, tags)

    submissions.append(contact)

    return 200, {
        'status': 'success',
        'message': 'Application submitted successfully.',
        'contact_id': contact['id'],
        'tag': 'seedling-impact',
        'tags': tags,
        'highlevel_forwarded': bool(highlevel_forwarded),
        'confirmation': 'Thank you for applying to Seedling Impact. We will review your application and be in touch.',
        'thank_you_email': {
            'to': data.get('contact_email'),
            'subject': 'Thank you for applying to Seedling Impact',
            'body': ('Hello ' + data.get('contact_name') + ',\n\n'
                     'Thank you for your application to Seedling Impact.\n\n'
                     'We have received your application for a free website, tools, and impact report for '
                     + data.get('org_name') + '. Your application has been tagged with seedling-impact and '
                     + ', '.join(tags[1:]) + ' and will be reviewed for the next cohort.\n\n'
                     'There is no cost to participate. Seedling Impact does not give money or grants. '
                     'If you are happy with your website, we would appreciate a short story about your impact '
                     'that we can share.\n\n'
                     'Best regards,\n'
                     'The Seedling Impact team\n'
                     'NetClicks\n')
        }
    }


def handle_get_submissions():
    """Return all submissions (for testing/verification)."""
    return 200, {
        'count': len(submissions),
        'submissions': submissions
    }


def forward_to_highlevel(contact, tags):
    """Forward the contact to HighLevel with the seedling-impact tag.

    Gated on HIGHLEVEL_API_KEY. Returns True on success, False when credentials
    are not configured or the forward fails (the submission is still stored
    locally and tagged seedling-impact regardless).
    """
    api_key = __import__('os').environ.get('HIGHLEVEL_API_KEY')
    if not api_key:
        return False
    try:
        import urllib.request, json as _json
        payload = {
            'email': contact.get('contact_email'),
            'phone': contact.get('phone') or '',
            'firstName': contact.get('contact_name') or '',
            'businessName': contact.get('org_name') or '',
            'tags': tags,
            'customFields': {
                'netclicks_campaign': 'seedling-impact',
                'netclicks_prospect_type': 'free-website-applicant',
                'netclicks_geo': contact.get('country') or '',
            },
        }
        req = urllib.request.Request(
            'https://api.highlevel.com/v1/contacts/',
            data=_json.dumps(payload).encode('utf-8'),
            headers={
                'Authorization': 'Bearer ' + api_key,
                'Content-Type': 'application/json',
            },
            method='POST',
        )
        with urllib.request.urlopen(req, timeout=15) as r:
            return r.status == 200 or r.status == 201
    except Exception:
        return False


def handle_delete_submission(path):
    """Delete a submission by contact id (verifiable store -> tag -> delete cycle)."""
    # path like /api/seedling-impact/delete/<contact_id> or /api/seedling-impact?id=<contact_id>
    from urllib.parse import urlparse, parse_qs
    parsed = urlparse(path)
    qs = parse_qs(parsed.query)
    contact_id = qs.get('id', [None])[0]
    if not contact_id and parsed.path.rstrip('/').count('/') >= 3:
        contact_id = parsed.path.rstrip('/').split('/')[-1]
    if not contact_id:
        return 400, {'error': 'contact id required'}
    before = len(submissions)
    submissions[:] = [s for s in submissions if s.get('id') != contact_id]
    if len(submissions) == before:
        return 404, {'error': 'contact not found'}
    return 200, {'status': 'deleted', 'contact_id': contact_id, 'remaining': len(submissions)}


if __name__ == '__main__':
    # Local test mode
    import http.server
    import socketserver

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_POST(self):
            content_length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(content_length).decode('utf-8')
            status, response = handle_request('POST', self.path, body)
            self.send_response(status)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(response).encode())

        def do_GET(self):
            status, response = handle_request('GET', self.path)
            self.send_response(status)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(response).encode())

        def do_DELETE(self):
            status, response = handle_request('DELETE', self.path)
            self.send_response(status)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps(response).encode())

        def log_message(self, format, *args):
            pass  # Suppress default logging

    PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8081
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("Seedling Impact API running on port " + str(PORT))
        httpd.serve_forever()
