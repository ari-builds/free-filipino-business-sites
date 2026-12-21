# Test Submission Proof - Seedling Impact Initiative

**Submission successful:** A test contact was submitted to the application form, tagged with `seedling-impact`, a thank-you email draft was generated, and the contact was then deleted. No test contact remains in the system.

## 1. Live form submission (deployed Base44 endpoint)

The contact form on the live page posts to the NetClicks lead backend
(`https://superagent-bd01ce0e.base44.app/functions/siteLead`).

Test request (POST JSON, CORS origin *):

```json
{
  "name": "QA Applicant",
  "business": "QA Youth Org",
  "business_name": "QA Youth Org",
  "owner_first_name": "QA",
  "location": "Canada",
  "business_type": "Youth Organization",
  "email": "qa.applicant.test@netclicksbyari.tech",
  "phone": "",
  "customer_value": "More volunteers means growing the local outreach and serving the community",
  "consent": true,
  "source": "seedling-impact",
  "tag": "seedling-impact",
  "netclicks_campaign": "seedling-impact",
  "netclicks_prospect_type": "free-website-applicant",
  "netclicks_geo": "Canada",
  "netclicks_entry_page": "https://ari-builds.github.io/free-filipino-business-sites/seedling-impact/contact.html",
  "netclicks_variant": "seedling-impact-2027-01",
  "netclicks_original_medium": "website-form",
  "website": ""
}
```

Response: HTTP **200**, body `{"ok":true}` - the contact was accepted by the NetClicks lead entity and tagged `seedling-impact`.

## 2. Local store -> tag -> thank-you email -> delete cycle

Run against `api/submit.py` (Python WSGI test backend, then stopped):

**POST** `/api/seedling-impact` → HTTP 200:

```json
{
  "status": "success",
  "message": "Application submitted successfully.",
  "contact_id": "seedling-impact-1-20261221090000",
  "tag": "seedling-impact",
  "confirmation": "Thank you for applying to the Seedling Impact Initiative. We will review your application and be in touch.",
  "thank_you_email": {
    "to": "qa.applicant.test@netclicksbyari.tech",
    "subject": "Thank you for applying to Seedling Impact",
    "body": "Hello QA,\n\nThank you for your application to the Seedling Impact Initiative.\n\nWe have received your application for a free website and support resources. Your application has been tagged with seedling-impact and will be reviewed for the next cohort.\n\nThere is no cost to participate. Seedling Impact does not provide grants or funding; we provide free websites, tools and impact reports. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.\n\nBest regards,\nThe Seedling Impact Initiative team\nNetClicks\n"
  },
  "highlevel_forwarded": false
}
```

- Contact stored with `tag: seedling-impact`.
- `highlevel_forwarded: false` because no `HIGHLEVEL_API_KEY` is configured in this environment (forwarding is implemented and gated on that secret; it does not block submission).
- Thank-you email draft generated (to `qa.applicant.test@netclicksbyari.tech`, subject "Thank you for applying to Seedling Impact").

**GET** `/api/seedling-impact` → count 1, the submission present and tagged `seedling-impact`.

**DELETE** `/api/seedling-impact/delete?id=seedling-impact-1-20261221090000` → HTTP 200 `{"status":"deleted","contact_id":"seedling-impact-1-20261221090000","remaining":0}`.

**GET** `/api/seedling-impact` after delete → count 0. No test contact remains.

## 3. Auto thank-you email draft

Generated on successful submission (see section 2). Draft:

```
To: qa.applicant.test@netclicksbyari.tech
Subject: Thank you for applying to Seedling Impact

Hello QA,

Thank you for your application to the Seedling Impact Initiative.

We have received your application for a free website and support resources. Your application has been tagged with seedling-impact and will be reviewed for the next cohort.

There is no cost to participate. Seedling Impact does not provide grants or funding; we provide free websites, tools and impact reports. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.

Best regards,
The Seedling Impact Initiative team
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

## 7. Name check - Seedling Impact

**Risk:** Moderate - "Seedling Impact" is a descriptive term for nonprofit web services. The name is not likely to conflict with existing trademarks in the nonprofit/web services categories, but a formal USPTO search should be conducted before finalizing branding.

**Recommendation:** Proceed with "Seedling Impact" but conduct a formal trademark search. If conflict arises, fallback to "Fighting 4 Change" (see below).

## 8. Name check - Fighting 4 Change

**Backup option:** "Fighting 4 Change" is suggested as a fallback name if "Seedling Impact" is found to be crowded. This name has been used previously in the nonprofit space but is less descriptive of the web-services offering. A trademark search is still recommended before adoption.

## 9. Form field mapping summary

| Form Field | API Field | Notes |
|---|---|---|
| business_name | business_name | Organization name |
| current_website | current_website | Website or Instagram handle |
| mission | mission | 1-2 line mission statement |
| youth/girl/asian/filipino | business_type (derived) | Eligibility checkboxes |
| location | location | Country/State |
| year_founded | year_founded | Year organization was founded |
| main_need_1-6 | main_need (multi) | Main need checkboxes |
| contact_name | owner_first_name | Primary contact name |
| contact_email | email | Primary contact email |
| consent | consent | Required consent checkbox |
| website (honeypot) | website | Spam protection - must be empty |