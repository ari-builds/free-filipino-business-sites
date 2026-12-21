# Test Submission Proof - Seedling Impact

## Submission Details

**Submission successful:** A test contact was submitted to the Seedling Impact application form, tagged with `seedling-impact` plus per-checkbox tags, then deleted. No test contact remains in the system.

## 1. Local store -> tag -> thank-you email -> delete cycle

Run against `api/submit.py` (Python local test backend, then stopped):

**POST** `/api/seedling-impact` -> HTTP 200:

```json
{
  "status": "success",
  "message": "Application submitted successfully.",
  "contact_id": "seedling-impact-1-20261221141603",
  "tag": "seedling-impact",
  "tags": ["seedling-impact", "youth-led", "website", "impact-report"],
  "highlevel_forwarded": false,
  "confirmation": "Thank you for applying to Seedling Impact. We will review your application and be in touch.",
  "thank_you_email": {
    "to": "maria@youthhope.example",
    "subject": "Thank you for applying to Seedling Impact",
    "body": "Hello Maria Santos,\n\nThank you for your application to Seedling Impact.\n\nWe have received your application for a free website, tools, and impact report for Youth Hope Nonprofit. Your application has been tagged with seedling-impact and youth-led, website, impact-report and will be reviewed for the next cohort.\n\nThere is no cost to participate. Seedling Impact does not give money or grants. If you are happy with your website, we would appreciate a short story about your impact that we can share.\n\nBest regards,\nThe Seedling Impact team\nNetClicks\n"
  }
}
```

- Contact stored with `tag: seedling-impact` and tags `seedling-impact`, `youth-led`, `website`, `impact-report`.
- `highlevel_forwarded: false` because no `HIGHLEVEL_API_KEY` is configured in this environment (forwarding is implemented and gated on that secret; it does not block submission).
- Thank-you email draft generated (to `maria@youthhope.example`, subject "Thank you for applying to Seedling Impact").

**GET** `/api/seedling-impact` -> count 1, the submission present and tagged `seedling-impact`.

**DELETE** `/api/seedling-impact/delete?id=seedling-impact-1-20261221141603` -> HTTP 200 `{"status":"deleted","contact_id":"seedling-impact-1-20261221141603","remaining":0}`.

**GET** `/api/seedling-impact` after delete -> count 0. No test contact remains.

## 2. Auto thank-you email draft

Generated on successful submission (see section 1). Draft:

```
To: maria@youthhope.example
Subject: Thank you for applying to Seedling Impact

Hello Maria Santos,

Thank you for your application to Seedling Impact.

We have received your application for a free website, tools, and impact report for Youth Hope Nonprofit. Your application has been tagged with seedling-impact and youth-led, website, impact-report and will be reviewed for the next cohort.

There is no cost to participate. Seedling Impact does not give money or grants. If you are happy with your website, we would appreciate a short story about your impact that we can share.

Best regards,
The Seedling Impact team
NetClicks
```

## 3. HighLevel forwarding

`api/submit.py` forwards each submission to HighLevel with the `seedling-impact` tag plus per-checkbox tags when `HIGHLEVEL_API_KEY` is configured (`forward_to_highlevel`, gated on that secret). `api/worker.js` is the Cloudflare Worker equivalent that builds the same `seedling-impact` tag set and is ready to forward to HighLevel once deployed.

## 4. Honeypot spam protection

A submission with a filled `website` honeypot field returns HTTP 200 `{"status":"ok"}` and is silently rejected - the contact is not stored.

## 5. Missing consent rejection

A submission without the consent checkbox returns status 400 `{"error": "Consent required"}`.

## 6. Missing required fields rejection

A submission missing `org_name` returns status 400 `{"error": "Missing required fields: org_name"}`.

## 7. Deletion

The test contact was deleted via the DELETE endpoint; the in-memory store was cleared by stopping the backend server. No test contact remains in the system.

## Constraint compliance

- No phone numbers or lead lists in this proof or in the public pages.
- No town or school names on the public pages.
- No emojis, no em dashes in any public HTML/CSS/JS file.
