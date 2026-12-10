# Project memory

## Product intent & audience

- Website for **Skywash Innovations** (skywashinnovations.com), a residential/exterior cleaning services company.
- Service pages include professional window cleaning under `/residential/` and solar panel cleaning under `/campaigns/holiday-solar-cleaning`; also a holiday window cleaning campaign at `/campaigns/holiday-window-cleaning`.
- Audience: homeowners seeking professional cleaning services; campaign traffic arrives from Meta ads, so campaign pages are tuned as ad landing pages.

## Brand personality & voice

- Trustworthy, professional service brand with playful, persuasive conversion copy.
- Direct, benefit-oriented headings; relatable homeowner framing (e.g., "honey-doo list" joke in hero copy).
- Seasonal promotions with countdown timers are an established pattern.
- Ad-matching pattern: landing page messaging echoes the live ad's exact offer (current Meta ad: "Get a Clearer View This Winter — 3 windows cleaned FREE with every booking").

## Visual design & UX direction

- Vite + React with JSX, Tailwind CSS, and Lucide React icons.
- Page structure: top promo banner → hero → trust/value proposition sections.
- Campaign pages mirror existing service pages in look, layout, and form placement.
- Lead form fields: First Name, Email, Property Address, Service Required dropdown (scoped per page).
- Window cleaning campaign pages offer tiered package cards (Basic, Professional, Premium) beside the form; card selection and Service Level dropdown stay in sync (with "not sure yet" option) and are included in submissions.
- Top banner includes a countdown timer with graceful "offer ended" message.
- Mobile-first for ad-driven pages: responsive hero text/buttons, full-width tap targets, tightened paddings.
- Conversion patterns: repeat ad offer near form (yellow "3 Windows Cleaned Free" badge), pulsing high-urgency CTA buttons, echoed CTA copy in form section and submit button ("Let Us Do It — Send My Request").
- Ad landing pages are standalone: hide site nav and footer, remove header spacing, present a single clear message and CTA flowing directly to the form; normal pages keep nav/footer.
- Production-quality, distinctive designs; no additional UI/theme packages unless requested.

## Decisions, constraints & rationale

- Holiday window page hero leads with a hard-sell "honey-doo list" pitch above a pulsing "Let Us Do It — Click Here!" button that scrolls to the form.
- Per user request, the holiday window landing page now hides the header/navigation and footer and renders as a static standalone page with one clear message and CTA (header-spacing removed); all other pages keep normal nav/footer.
- Main page banner promotes December special: 50% off sill cleaning with window cleaning booking; countdown ends Dec 31, then shows "offer has ended".
- Solar campaign page modeled on the window cleaning page with solar-focused benefits.
- Form submissions route to the same lead system and emails as other forms.
- Prefer editing existing components for content changes; create new files for new campaign/service pages.
- Build passes after changes.

## Open questions & assumptions

- Leads table must be recreated in the live database for form submissions to succeed; awaiting user go-ahead (reminded after latest change).
- Browser error re: image failing to load from photo storage — possibly an image library connection issue; unconfirmed whether images are broken.
- Whether other Meta ads drive traffic to other pages is unknown; ad-match + standalone treatment applied only to holiday window page.
- User asked to verify mobile form placement on a real phone; confirmation pending.
- Full routing structure and complete page list not yet mapped; shared promotional banner component unconfirmed.
- Footnote/countdown banner visibility on the now-standalone holiday page unconfirmed (nav/footer hidden; banner behavior unclear).