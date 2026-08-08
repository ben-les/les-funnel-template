# Client Landing Page Playbook

_How to build a fantastic, conversion-ready landing page for a client on this
platform. Distilled from building the client's "Second-Act Comeback" funnel
(July 2026). Read this fully before building the next client's page._

---

## 1. The three criteria every page must pass (Ben's standard)

Audit every page against these, in this order, before calling it done:

1. **The outcome the person wants** — stated in the headline, not buried in a
   sub-paragraph. The visitor decides in ~3 seconds. A clever hook is allowed
   only AFTER the outcome is clear (hook goes in the sub, supporting the
   promise).
2. **What the person learns and/or gets** — concrete, scannable, tied to the
   session. Use the `framework` section: a named mechanism broken into parts,
   each part split into *what it is* + *"You walk away with…"*. Every outcome
   must be deliverable inside the session itself — no vague "reach your
   potential", no income promises the client doesn't make.
3. **Proof it works** — by volume. Six boxes beats three. Verbatim
   testimonials beat paraphrase. Real attributions in the format
   `First L. — Role` (e.g. "Andrea D. — Coach"); anonymise as
   "Senior consultant — name withheld" when required.

## 2. Hard rules (learned the expensive way)

- **NEVER publish a claim the client's own material flags as unverified.**
  the client's script contained a proof story her backbone doc explicitly marked
  "numbers were never confirmed; do not use without verification" — and it
  briefly went live. Cross-check EVERY claim against ALL source documents,
  not just the one it came from. If sources conflict, the more cautious one
  wins.
- **Never invent proof, stats, credentials, timeframes, or testimonials.**
  Blanks in a client's script (`＿＿`, "[verify]") stay blank until the client
  fills them. Mark gaps `[TBC — what's needed]` in the config and list them
  for Ben.
- **Match the audience's actual starting point.** the client's ICP had already
  earned and already had clients → "your **next** client", never "your first
  client". Check the whole page for accidental beginner language; the page
  must not contradict its own proof section ("not one was a beginner").
- **Client sign-off gates promotion.** Testimonials lifted from a community
  feed, client results, prices — the client must confirm permission/accuracy
  before ads or links go out. Keep the standing rule: never promote a URL
  that still shows `[TBC]` or placeholder images.
- **The webinar and the landing page have different jobs.** A contrarian
  webinar open earns attention over 60 minutes; a landing page has 3 seconds.
  Don't transplant the script's opening onto the page — transplant its
  *promise*, and compress the hook.
- **Bullets beat essays.** Long prose cards ("too descriptive") got replaced
  with: framework cards, two-sided audience bullets, proof boxes. If a
  section is 3+ sentences of argument, restructure it into parts.
- **Voice is sacred.** Draft only from the client's own words (scripts,
  posts, calls, books). Reuse their phrases. Respect their language rules
  (a client: "self-medication" never "addiction"; warmth with a spine; honest
  round numbers; no pricing tricks).

## 3. What to collect from the client before building

From the onboarding checklist, plus what the client's build proved vital:

1. **Source material in their voice** — webinar script, backbone/strategy
   doc, book excerpts, community posts. The more verbatim material, the
   better the page. (the client's page is ~90% her own sentences, rearranged.)
2. **Event name, date & time + timezone** (the #1 blocker — it appears in
   ~5 places including the thank-you timing card).
3. **Brand guide**: palette hex codes, fonts, any slide-system conventions.
4. **Images**: hero graphic branded for THIS event (not a previous one —
   check the baked-in text!), plus a portrait for the bio card.
5. **Testimonials/results** — dated, verbatim, with permission status.
6. **Links**: community/offer URL for the thank-you CTA, contact email.
7. **ICP definition** — who it's for AND who it's explicitly not for (the
   exclusion often IS the positioning).
8. **Their no-go rules** — words they never use, claims they don't make.

## 4. How the platform expresses all this (src/config/clients.ts)

One funnel block per client event. Key fields:

- `slug` + `vanitySlug` + `customDomains` — e.g. a client:
  `vanitySlug: "my-page"` + `customDomains: ["register.client-domain.com"]`
  → page at `register.client-domain.com/my-page`, thank-you at
  `/my-page-thankyou`. Middleware redirects everything else on the client
  domain to their landing (UTMs preserved) and hides the platform/dashboard.
  Subdomain go-live: add domain in Vercel → CNAME `<name>` →
  `cname.vercel-dns.com` at GoDaddy → list in `customDomains` → push.
- `theme` — the client's palette/fonts (CSS variable overrides; see
  `src/lib/theme.ts`). Without it, pages render in LES brand. the client's:
  paper #FBF8F3, teal ink #0F6973, burnt-orange accent #D2600F, peach
  #FBE2D1, Georgia serif.
- `content` sections (all render in the shared LandingPage component; every
  section is optional unless noted):
  - `hero` — label ("Free live webinar · 60 minutes"), OUTCOME-led headline
    (use `*asterisks*` for the accent-serif words), sub carrying the hook.
  - `form` — registration card title/subtitle/footer/button (used twice:
    top + final CTA).
  - `heroImage` — event graphic, never cropped on mobile.
  - `framework` (OR `outcomes` for a simple list) — named mechanism, parts
    with `what` + `outcome`, each card footed "You walk away with".
  - `proof` — 3 or 6 boxes ({stat, story, attribution}); 3×2 grid on desktop.
  - `audience` — `forYou` / `notForYou` two-sided bullets (or `paragraphs`
    for prose). ~5 ✓ and ~4 ✕ worked well.
  - `why` — optional prose card with proof pill; the client's page doesn't use
    it (merged into framework). Ben's page still does.
  - `about` — portrait, name, role, credits list (label/value), bio
    paragraphs in first person.
  - `finalCta` + `footerLines` + `thankYou` (badge → timing card with
    timezone grid → timeline steps → "Start here" card with proof quote →
    community CTA).
- `adCampaigns` — register the ads campaign name (utm_campaign ending
  `-ads`) so the dashboard shows cost per registration.
- MailerLite: one group per funnel (create via API), id in
  `mailerLiteGroupId`. Registrations carry UTMs automatically.

## 5. The build process that worked

1. **Read every source document fully** before writing anything (including
   appendices — that's where the verified proof and the do-not-use flags
   live).
2. Extract: promise, mechanism, ICP (for/not-for), voice rules, proof
   (verified only), brand tokens.
3. Build the funnel block with real copy + `[TBC]` markers for genuine gaps.
4. Verify locally (type-check + curl + browser), confirm the client theme
   doesn't leak onto other funnels' pages.
5. Push (auto-deploys). The live page IS the mockup — review at the real URL.
6. Audit against the three criteria in §1. Iterate with Ben.
7. Hand Ben the `[TBC]` list — date, images, links, sign-offs.
8. Only after all `[TBC]`s are resolved and the client signs off: promote.

## 6. Current state (as of 15 July 2026)

- **the client** — page live at https://register.client-domain.com/my-page
  (+ /my-page-thankyou). Copy optimized and approved in structure. Still
  `[TBC]`: date/time (+timezones), Second-Act hero graphic, her portrait,
  Skool community URL, her contact email, thank-you testimonial, and her
  sign-off on the six proof boxes (community-post republication permission).
  ALL placeholder. Next up: collect his source material and run this
  playbook. His MailerLite group exists (id in config). Decide: vanity
  path + subdomain (like the client), and his brand theme.
- **Ben's own funnel** — untouched by all of this; still the validated
  Signature Talk layout at /st-workshop.
