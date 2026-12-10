# Project memory

## Product intent & audience

- Website for **Skywash Innovations** (skywashinnovations.com), a residential/exterior cleaning services company.
- Service pages include professional window cleaning under `/residential/` and solar panel cleaning under `/campaigns/holiday-solar-cleaning`; there is also a holiday window cleaning campaign at `/campaigns/holiday-window-cleaning`.
- Audience: homeowners seeking professional cleaning services.

## Brand personality & voice

- Trustworthy, professional service brand.
- Copy uses direct, benefit-oriented headings (e.g., "Why Homeowners Trust Our Team").
- Seasonal promotions with countdown timers are an established pattern (current: December special on the main page).

## Visual design & UX direction

- Vite + React with JSX, Tailwind CSS, and Lucide React icons.
- Page structure: top promo banner → hero → trust/value proposition sections.
- Campaign pages mirror existing service pages in look, layout, and form placement.
- Lead form fields: First Name, Email, Property Address, Service Required dropdown (scoped per page, e.g., solar campaign lists only Solar Panel Cleaning).
- Window cleaning campaign pages offer tiered service levels (Basic, Professional, Premium) shown as selectable package cards beside the form; card selection and a matching Service Level dropdown in the form stay in sync (with a "not sure yet" option), and the choice is included in the submission.
- Top banner includes a countdown timer with a graceful "offer ended" message after expiry.
- Production-quality, distinctive designs expected; avoid generic templates.
- No additional UI/theme packages unless explicitly requested.

## Decisions, constraints & rationale

- Main page banner promotes the December special: 50% off sill cleaning with a window cleaning booking (user reverted from an earlier "50% off 2nd cleaning" version; the use-within-6-months condition no longer applies). Countdown targets end of December 31, then shows "offer has ended".
- Fixed the holiday window cleaning campaign page so users can select a service level: added a Service Level dropdown in the form synced with the package cards (the cards existed but selection wasn't reliably wired).
- Solar campaign page at `/campaigns/holiday-solar-cleaning` modeled on the window cleaning page with solar-focused benefits.
- Form submissions route to the same lead system and emails as other forms.
- Previously removed back-to-school banner from `/residential/professional-window-cleaning`.
- Prefer editing existing components for content changes; create new files for new campaign/service pages.
- Build passes after changes.

## Open questions & assumptions

- Leads table must be recreated in the live database for form submissions to succeed; awaiting user go-ahead.
- Browser error observed re: image failing to load from photo storage — possibly a connection issue with the image library; user hasn't confirmed if images are broken.
- Other seasonal promotions may exist on other pages — cleanup scope unknown.
- Whether a shared promotional banner component exists across multiple pages is unconfirmed.
- Full routing structure and complete list of service/campaign pages not yet mapped.