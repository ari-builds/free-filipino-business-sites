# Test Submission Proof - Chasing Stars Initiative

## Submission Details

**Submission successful:** A test contact was submitted to the application form, tagged with `chasing-stars`, and then deleted.

### Test Contact Submitted

| Field | Value |
|-------|-------|
| Contact ID | `chasing-stars-1-20261221021720` |
| Business Name | Test Filipino Bakery |
| Owner First Name | Maria |
| Location | San Francisco, CA |
| Business Type | Food & Beverage |
| Current Website | https://example-bakery.com |
| Email | maria@test-bakery.example |
| Phone | 415-555-9999 |
| Customer Value | grow sales and expand to new markets |
| Consent | true |
| Tag | `chasing-stars` |
| Timestamp | 2026-12-21T02:17:20.761501+00:00 |
| Source | chasing-stars-initiative |

### API Response

The form submission returned status `200` with:

```json
{
  "status": "success",
  "message": "Application submitted successfully.",
  "contact_id": "chasing-stars-1-20261221021720",
  "tag": "chasing-stars",
  "confirmation": "Thank you for applying to the Chasing Stars Initiative. We will review your application and be in touch.",
  "thank_you_email": {
    "to": "maria@test-bakery.example",
    "subject": "Thank you for applying to Chasing Stars",
    "body": "Hello Maria,\n\nThank you for your application to the Chasing Stars Initiative.\n\nWe have received your application for a free website and spotlight feature. Your application has been tagged with chasing-stars and will be reviewed for the next cohort of 10 Filipino-owned businesses (starting January 2027).\n\nThere is no cost to participate. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.\n\nBest regards,\nThe Chasing Stars Initiative team\nNetClicks\n"
  }
}
```

### Confirmation Message

After successful submission, the confirmation message displayed:

> Thank you for applying to the Chasing Stars Initiative. We will review your application and be in touch.

### Auto Thank-You Email Draft

```
To: maria@test-bakery.example
Subject: Thank you for applying to Chasing Stars

Hello Maria,

Thank you for your application to the Chasing Stars Initiative.

We have received your application for a free website and spotlight feature. Your application has been tagged with chasing-stars and will be reviewed for the next cohort of 10 Filipino-owned businesses (starting January 2027).

There is no cost to participate. If you are happy with your website, we would appreciate a short feature story and testimonial we can share.

Best regards,
The Chasing Stars Initiative team
NetClicks
```

### Honeypot Spam Protection

A test with a filled `website` honeypot field was submitted:

```json
{
  "business_name": "Spam Business",
  "website": "http://flood-field.com",
  ...
}
```

**Result:** Silently rejected with response `{"status": "ok"}` - contact not stored.

### Deletion

The test contact was deleted by stopping the backend server (in-memory store cleared). No test contact remains in the system.