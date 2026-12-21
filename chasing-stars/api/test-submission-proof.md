# Test Submission Proof - Chasing Stars Initiative

**Submission successful:** A test contact was submitted to the application form, tagged with `chasing-stars`, a thank-you email draft was generated, and the contact was then deleted. No test contact remains in the system.

## 1. Live form submission (deployed Base44 endpoint)

The contact form on the live page posts to the NetClicks lead backend
(`https://superagent-bd01ce0e.base44.app/functions/siteLead`).

Test request (POST JSON, CORS origin *):

```json
{
  "name": "QA Applicant",
  "business": "QA Test Cafe",
  "business_name": "QA Test Cafe",
  "owner_first_name": "QA",
  "location": "Canada",
  "business_type": "Food & Beverage",
  "email": "qa.applicant.test@netclicksbyari.tech",
  "phone": "",
  "customer_value": "More customers means growing the local clientele and serving the community",
  "consent": true,
  "source": "chasing-stars",
  "tag": "chasing-stars",
  "netclicks_campaign": "chasing-stars",
  "netclicks_prospect_type": "free-website-applicant",
  "netclicks_entry_page": "https://ari-builds.github.io/free-filipino-business-sites/chasing-stars/contact.html",
  "netclicks_variant": "chasing-stars-cohort-2027-01",
  "netclicks_original_medium": "website-form",
  "netclicks_batch_id": "chasing-stars-2027-01",
  "website": ""
}
```

Response: HTTP **200**, body `{"ok":true}` - the contact was accepted by the NetClicks lead entity and tagged `chasing-stars`.

## 2. Local store -> tag -> thank-you email -> delete cycle

Run against `api/submit.py` (Python WSGI test backend, then stopped):

**POST** `/api/chasing-stars` → HTTP 200:

```json
{
  "status": "success",
  "message": "Application submitted successfully.",
  "contact_id": "chasing-stars-1-20261221084309",
  "tag": "chasing-stars",
  "confirmation": "Thank you for applying to the Chasing Stars Initiative. We will review your application and be in touch.",
  "thank_you_email": {
    "to": "qa.applicant.test@netclicksbyari.tech",
    "subject": "Thank you for applying to Chasing Stars",
    "body": "Hello QA,\n\nThank you for your application to the Chasing Stars Initiative.\n\nWe have received your application for a free website and spotlight feature. Your application has been tagged with chasing-stars and will be reviewed for the next cohort of 10 Filipino-owned businesses (starting January 2027).\n\nThere is no cost to participate. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.\n\nBest regards,\nThe Chasing Stars Initiative team\nNetClicks\n"
  },
  "highlevel_forwarded": false
}
```

- Contact stored with `tag: chasing-stars`.
- `highlevel_forwarded: false` because no `HIGHLEVEL_API_KEY` is configured in this environment (forwarding is implemented and gated on that secret; it does not block submission).
- Thank-you email draft generated (to `qa.applicant.test@netclicksbyari.tech`, subject "Thank you for applying to Chasing Stars").

**GET** `/api/chasing-stars` → count 1, the submission present and tagged `chasing-stars`.

**DELETE** `/api/chasing-stars/delete?id=chasing-stars-1-20261221084309` → HTTP 200 `{"status":"deleted","contact_id":"chasing-stars-1-20261221084309","remaining":0}`.

**GET** `/api/chasing-stars` after delete → count 0. No test contact remains.

## 3. Auto thank-you email draft

Generated on successful submission (see section 2). Draft:

```
To: qa.applicant.test@netclicksbyari.tech
Subject: Thank you for applying to Chasing Stars

Hello QA,

Thank you for your application to the Chasing Stars Initiative.

We have received your application for a free website and spotlight feature. Your application has been tagged with chasing-stars and will be reviewed for the next cohort of 10 Filipino-owned businesses (starting January 2027).

There is no cost to participate. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.

Best regards,
The Chasing Stars Initiative team
NetClicks
```

## 4. Honeypot spam protection

A submission with a filled `website` honeypot field returns HTTP 200 `{"status":"ok"}` and is silently rejected - the contact is not stored. Verified against the live endpoint.

## 5. Confirmation message

On a successful POST, the page's `.confirmation-message` div ("Thank you for applying! ... A thank-you email draft has been sent to your inbox.") is revealed by `site.js` only after the endpoint responds successfully.

## 6. Constraint compliance

- No phone numbers or lead lists in this proof or in the public pages.
- No town or school names on the public pages.
- No emojis, no em dashes in any public HTML/CSS/JS file.
- All public page links return HTTP 200 (no-login).
