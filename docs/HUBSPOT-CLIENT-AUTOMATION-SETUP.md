# HubSpot Setup: Client Buyer-Lead Automation Workflow

This is different from — and separate from — the 6-step cold-outreach
workflow you already built. That one pitches *agencies* to become
clients. This one is what a paying agency is actually paying for: it
follows up with *their* property buyers/sellers.

## Custom properties to create first
| Object | Property name | Type |
|---|---|---|
| Contact | `workflow_gate` | Dropdown: eligible, blocked |
| Contact | `lead_source_channel` | Single-line text |
| Company | `subscription_status` | Dropdown: trial, active, past_due, cancelled *(already exists from earlier setup)* |
| Company | `trial_ends_at` | Date picker |
| Company | `booking_link` | Single-line text — each agency's own Calendly/booking link, so viewings book into *their* calendar, not yours |

## Create the workflow
1. Automation → Workflows → Create workflow → **Contact-based**
2. **Enrollment trigger:** Contact property `workflow_gate` is equal to `eligible`
3. Steps (send to the buyer/seller lead, i.e. the enrolled Contact):
   - Send WhatsApp/email: "Thanks for your interest in [property] — happy to help"
   - Delay 5 minutes
   - Send qualifying question (budget/timeline) via WhatsApp
   - Branch: if they reply → send booking link; if no reply in 1 day → follow-up nudge
   - Final step: send `{{associatedcompany.booking_link}}` (this requires the
     Company association personalization token — confirm it's available in
     your HubSpot tier when building; if not, fall back to a static per-workflow
     value you update manually per client, or use a workflow branch per client
     if you only have a handful)

## Important limitation to know now
Right now, `workflow_gate` is only set **once, at lead creation** (in
`routes/client-leads.js`). If an agency's subscription lapses *after* a
lead is already enrolled, that lead's sequence will still finish running —
only *new* leads stop being enrolled. This is a deliberate simplification
to ship faster; closing this gap properly means adding a periodic check
that re-syncs `workflow_gate` to `blocked` for in-progress contacts when
`subscription_status` changes, which is a reasonable v2 item once you have
a few paying clients and this actually matters.

## Getting each client's leads into this system
Each agency needs their own way of sending leads to
`POST /api/client-leads/:companyToken` (their `companyToken` is the same
`portal_token` from their signup). In practice this means, per client:
- Their Facebook Lead Ad webhook includes their `companyToken` (needs a
  small per-client webhook config, or one shared webhook that looks up
  which client based on the Facebook Page ID that received the lead)
- Or a simple embeddable web form you give them for their own site

This part — connecting each individual client's actual lead sources —
is inherently a bit of manual setup per client, at least for your first
several clients. Automating client onboarding fully (so a new agency's
Facebook Page auto-connects with zero manual config) is a reasonable
thing to build once you have a repeatable pattern from doing it manually
a few times first.
