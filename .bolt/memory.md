# Project memory

## Product intent & audience

- Website for **Skywash Innovations** (skywashinnovations.com), a residential/exterior cleaning services company.
- Service pages include professional window cleaning under `/residential/` and solar panel cleaning under `/campaigns/holiday-solar-cleaning`; there is also a holiday window cleaning campaign at `/campaigns/holiday-window-cleaning`.
- Audience: homeowners seeking professional cleaning services; some campaign traffic arrives from Meta ads (paid social), so campaign pages are tuned as ad landing pages.

## Brand personality & voice

- Trustworthy, professional service brand.
- Copy uses direct, benefit-oriented headings (e.g., "Why Homeowners Trust Our Team").
- Seasonal promotions with countdown timers are an established pattern.
- Ad-matching pattern: landing page messaging echoes the live ad's exact offer and phrasing (current Meta ad: "Get a Clearer View This Winter — 3 windows cleaned FREE with every booking").

## Visual design & UX direction

- Vite + React with JSX, Tailwind CSS, and Lucide React icons.
- Page structure: top promo banner → hero → trust/value proposition sections.
- Campaign pages mirror existing service pages in look, layout, and form placement.
- Lead form fields: First Name, Email, Property Address, Service Required dropdown (scoped per page).
- Window cleaning campaign pages offer tiered service levels (Basic, Professional, Premium) as selectable package cards beside the form; card selection and a matching Service Level dropdown stay in sync (with a "not sure yet" option) and are included in submissions.
- Top banner includes a countdown timer with a graceful "offer ended" message after expiry.
- Mobile-first expectations for ad-driven pages: responsive hero text/buttons, full-width tap targets, form placed above package cards on phones, tightened paddings for fast scroll-to-offer.
- Conversion flow for ad traffic: repeat the ad's offer near the form (e.g., yellow "3 Windows Cleaned Free with Every Booking" badge; form headline "Claim Your Free Windows").
- Production-quality, distinctive designs expected; avoid generic templates.
- No additional UI/theme packages unless explicitly requested.

## Decisions, constraints & rationale

- Main page banner promotes the December special: 50% off sill cleaning with a window cleaning booking (user reverted from an earlier "50% off 2nd cleaning" version). Countdown targets end of December 31, then shows "offer has ended".
- Holiday window cleaning page was rewritten to match the active Meta ad (winter "3 windows free" offer) and optimized for mobile since traffic comes from that ad — form-before-cards on mobile, full-width CTA.
- Solar campaign page at `/campaigns/holiday-solar-cleaning` modeled on the window cleaning page with solar-focused benefits.
- Form submissions route to the same lead system and emails as other forms.
- Previously removed back-to-school banner from `/residential/professional-window-cleaning`.
- Prefer editing existing components for content changes; create new files for new campaign/service pages.
- Build passes after changes.

## Open questions & assumptions

- Leads table must be recreated in the live database for form submissions to succeed; awaiting user go-ahead.
- Browser error observed re: image failing to load from photo storage — possibly an image library connection issue; user hasn't confirmed if images are broken.
- Whether other Meta ads drive traffic to other pages is unknown; ad-match treatment so far applied only to the holiday window cleaning page.
- User asked to verify mobile form placement on a real phone; confirmation pending.
- Full routing structure and complete list of service/campaign pages not yet mapped; whether a shared promotional banner component exists across pages is unconfirmed.