#!/usr/bin/env python3
"""
Chasing Stars Initiative - Form Submission Endpoint (Test Version)

Accepts POST requests from the application form, stores submissions,
tags contacts with 'chasing-stars', and returns confirmation response.

For production, deploy as a Cloudflare Worker or Base44 endpoint that
forwards to HighLevel with the chasing-stars tag applied.
"""

import json
import os
import sys
from datetime import datetime, timezone

# In-memory store for test submissions (cleared on restart)
submissions = []

def handle_request(method, path, body=None):
    """Handle incoming HTTP requests."""

    is_delete = method == 'DELETE' and path.startswith('/api/chasing-stars')
    if not is_delete and path != '/api/chasing-stars':
        return 404, {'error': 'Not found'}

    if method == 'POST':
        return handle_form_submission(body)
    elif method == 'GET':
        return handle_get_submissions()
    elif is_delete:
        return handle_delete_submission(path)
    else:
        return 405, {'error': 'Method not allowed'}


def handle_form_submission(body):
    """Process a form submission from the Chasing Stars application."""

    try:
        data = json.loads(body) if body else {}
    except (json.JSONDecodeError, TypeError):
        return 400, {'error': 'Invalid JSON body'}

    # Honeypot check - if the website field is filled, it's spam
    if data.get('website') and data.get('website').strip():
        # Silent spam rejection
        return 200, {'status': 'ok'}

    # Required field validation
    required_fields = ['business_name', 'owner_first_name', 'location',
                       'business_type', 'email', 'customer_value']
    missing = [f for f in required_fields if not data.get(f)]
    if missing:
        return 400, {'error': f'Missing required fields: {", ".join(missing)}'}

    # Consent check
    if not data.get('consent'):
        return 400, {'error': 'Consent required'}

    # Build contact record
    contact = {
        'id': f'chasing-stars-{len(submissions) + 1}-{datetime.now(tz=timezone.utc).strftime("%Y%m%d%H%M%S")}',
        'timestamp': datetime.now(tz=timezone.utc).isoformat(),
        'source': 'chasing-stars-initiative',
        'tag': 'chasing-stars',
        'business_name': data.get('business_name'),
        'owner_first_name': data.get('owner_first_name'),
        'location': data.get('location'),
        'business_type': data.get('business_type'),
        'current_website': data.get('current_website', ''),
        'email': data.get('email'),
        'phone': data.get('phone', ''),
        'customer_value': data.get('customer_value'),
        'consent': bool(data.get('consent')),
    }

    submissions.append(contact)

    # Forward to HighLevel with the chasing-stars tag when credentials are configured.
    # Gated on HIGHLEVEL_API_KEY so the endpoint works (and returns ok) without it.
    highlevel_forwarded = forward_to_highlevel(contact)

    response = {
        'status': 'success',
        'message': 'Application submitted successfully.',
        'contact_id': contact['id'],
        'tag': 'chasing-stars',
        'confirmation': 'Thank you for applying to the Chasing Stars Initiative. We will review your application and be in touch.',
        'thank_you_email': {
            'to': data.get('email'),
            'subject': 'Thank you for applying to Chasing Stars',
            'body': f'''Hello {data.get("owner_first_name")},

Thank you for your application to the Chasing Stars Initiative.

We have received your application for a free website and spotlight feature. Your application has been tagged with chasing-stars and will be reviewed for the next cohort of 10 Filipino-owned businesses (starting January 2027).

There is no cost to participate. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.

Best regards,
The Chasing Stars Initiative team
NetClicks
'''
        },
        'highlevel_forwarded': bool(highlevel_forwarded),
    }
    return 200, response


def handle_get_submissions():
    """Return all submissions (for testing/verification)."""
    return 200, {
        'count': len(submissions),
        'submissions': submissions
    }


def forward_to_highlevel(contact):
    """Forward the contact to HighLevel with the chasing-stars tag.

    Gated on HIGHLEVEL_API_KEY. Returns True on success, False when credentials
    are not configured or the forward fails (the submission is still stored
    locally and tagged chasing-stars regardless).
    """
    api_key = __import__('os').environ.get('HIGHLEVEL_API_KEY')
    if not api_key:
        return False
    try:
        import urllib.request, json as _json
        payload = {
            'email': contact.get('email'),
            'phone': contact.get('phone') or '',
            'firstName': contact.get('owner_first_name') or '',
            'businessName': contact.get('business_name') or '',
            'tags': ['chasing-stars'],
            'customFields': {
                'netclicks_campaign': 'chasing-stars',
                'netclicks_prospect_type': 'free-website-applicant',
                'netclicks_geo': contact.get('location') or '',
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
    # path like /api/chasing-stars/delete/<contact_id> or /api/chasing-stars?id=<contact_id>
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
        print(f"Chasing Stars API running on port {PORT}")
        httpd.serve_forever()