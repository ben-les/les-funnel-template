# Build Your Own Webinar Funnel (Without GoHighLevel)

A complete, self-hosted webinar-funnel platform: branded landing pages that
capture registrations with full marketing attribution, feed a real email
tool, drive to a thank-you page, and roll up into a private dashboard — for a
fraction of GoHighLevel's monthly cost. This is the exact build order that
worked, with the decisions and the gotchas.

---

## What you're building (in plain terms)

- A **landing page** at your own web address that reads tracking tags from the
  URL, shows your event details, and has a registration form.
- A **server "middleman"** that receives each registration and adds the person
  to your email tool — keeping your secret API key safe.
- A **thank-you page** that confirms and points people to the next step.
- A **private dashboard** showing who registered and where they came from.
- Optional extras: multiple clients/events, per-client branding, client-owned
  domains, ad-spend tracking, a Meta Pixel, and booking-call tracking.

## What it costs (the honest number)

| Piece | Tool | Cost |
|---|---|---|
| The code framework | Next.js + React + Tailwind | Free (open source) |
| Code storage / version history | GitHub (private repo) | Free |
| Hosting | Vercel | Free for personal; **Pro ~$20/mo once it's commercial** |
| Email + contacts | MailerLite | Free to 1,000 subscribers (API included) |
| Booking calls | Cal.com | Free (payments + webhooks included) |
| Ad-conversion tracking | Meta Pixel | Free |
| Domain name | any registrar (e.g. GoDaddy) | ~$10–15/year |

So: **~$0 to launch**, and ~$20/mo + a domain once you're doing this
commercially. GoHighLevel is ~$97–$497/mo.

## Accounts to create first

GitHub, Vercel, MailerLite, and a domain registrar. (Cal.com and a Meta
Business/Ads account only when you need booking and ads.) Sign up for Vercel
**with your GitHub account** so they're already connected.

---

## Phase 1 — The walking skeleton (get *something* live)

The goal here is a blank site deployed to a real URL. Don't build features yet.

1. **Install the tools.** You need **Node.js** (the engine that runs the
   framework) and **npm** (its package installer). Install Node from
   nodejs.org; npm comes with it.
2. **Create the project** in a sensible folder (NOT `/Applications`):
   ```
   mkdir -p ~/Projects
   npx create-next-app@latest ~/Projects/webinar-funnel --ts --tailwind --app --eslint --src-dir --import-alias "@/*"
   ```
   - **TypeScript** catches mistakes early; **Tailwind** styles with short
     class names; **App Router** is the modern page structure.
3. **Run it locally** to confirm it works:
   ```
   cd ~/Projects/webinar-funnel
   npm run dev
   ```
   Open `localhost:3000` — you should see the starter page. (`localhost` =
   your own computer; port `3000` is just its "door number".)
4. **Put it on GitHub.** Install the GitHub CLI (`gh`), then:
   ```
   gh auth login
   gh repo create webinar-funnel --private --source=. --remote=origin --push
   ```
   Commit after every working step — these are your save points / undo history.
5. **Deploy to Vercel.** Go to vercel.com/new → import the `webinar-funnel`
   repo → Deploy. In ~2 minutes you have a live `…vercel.app` URL. From now
   on, **every push to GitHub auto-deploys** the live site.

You now have the whole pipeline (code → GitHub → live) working. Everything
else is filling it in.

---

## Phase 2 — The landing page

**Key idea: keep all your words in ONE settings file**, separate from the code.
You edit the settings file per event; you never touch the page code.

1. Create a config file (e.g. `src/config/event.ts`) — a plain object holding
   headline, date/time, description, benefits, host bio, testimonial, and your
   community/booking links, each with a comment explaining it.
2. Build the page to *read from* that file. A landing structure that converts
   (validated at 25–30% opt-in): **sticky nav → problem-led headline →
   registration form → hero image → "what you get" → why/who → host bio →
   final call-to-action → footer.**
3. **Lead the headline with the OUTCOME the visitor wants**, not a clever hook.
   Cold visitors decide in ~3 seconds. Save the hook for the sub-line.
4. **Mobile matters:** never crop a hero image that has text baked into it —
   show the whole frame on phones.

Preview locally (`npm run dev`), then push to deploy.

---

## Phase 3 — Capture registrations (the core)

This is where a form actually saves people into your email tool.

**A. Set up your email tool (MailerLite):**
1. Create a **group** (MailerLite's word for a contact list) for the event.
2. Create **5 custom fields** to store the tracking tags: `utm_source`,
   `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`. (Tip: MailerLite's
   API can create these for you, and generates the field "key" automatically —
   read the key back so it matches exactly.)
3. Generate an **API key** (Integrations → MailerLite API → generate token).
   Treat it like a password.

**B. Store the key safely — never in the code:**
- Put it in a file called `.env.local` at the project root:
  `MAILERLITE_API_KEY=your-key-here`
- Confirm Git ignores this file (`.env*` is ignored by default in Next.js), so
  your secret never reaches GitHub. **This is the #1 safety rule.**

**C. Build the server "middleman" (an API route):**
- Create `src/app/api/register/route.ts`. It runs **on the server**, reads the
  secret key from the environment, receives the form's `{name, email, utm_*}`,
  and calls MailerLite's `POST /api/subscribers` to add the person to the
  group with the UTMs saved as custom fields. The browser never sees the key.

**D. Capture the UTM tags:**
- On page load, read the five `utm_*` values from the URL
  (`window.location.search`) and put them in **hidden form fields**, so they
  submit alongside name + email. This is how you know which ad/email/post
  produced each registration.

**E. Wire the form:**
- On submit, `fetch('/api/register', …)` with the form data, then send the
  visitor to the thank-you page.

**F. Test it end-to-end:** register yourself with a UTM-tagged URL like
`localhost:3000/?utm_source=facebook&utm_campaign=test`, and confirm the
contact appears in your MailerLite group with all 5 UTMs. Delete the test
contact after.

---

## Phase 4 — The thank-you page & your domain

1. **Thank-you page:** a real separate page (its own URL) that the form sends
   people to after registering. Confirm details, show timezone start times,
   list "what to do next," and point to your community/offer. A unique
   thank-you URL is also what makes ad-conversion tracking easy later.
2. **Custom domain:** in Vercel → project → Domains → add e.g.
   `events.yourdomain.com`. Vercel shows a **CNAME** record; add it at your
   domain registrar (one record, don't touch the others). Vercel issues the
   HTTPS certificate automatically. Now your funnel lives at a branded address.

---

## Phase 5 — The private dashboard

You already have all the data in MailerLite — the dashboard just reads it back.

1. A page at `/dashboard` that calls MailerLite server-side to fetch the
   group's subscribers and shows: **total registrations, a breakdown by source
   and by campaign, and a recent-registrants table.** No separate database
   needed.
2. **Password-protect it** with middleware (`src/middleware.ts`) using HTTP
   Basic Auth against a `DASHBOARD_PASSWORD` you store in `.env.local` (and in
   Vercel's env settings). Make it "fail closed" — block if no password is set.
3. Add a "quick links" launcher to your dashboard (MailerLite, Cal.com, your
   ad manager, your live site) so it becomes your operations home base.

**Gotcha:** environment variables are read when the server starts, so after
editing `.env.local` you must **restart** `npm run dev` (Ctrl+C, then rerun).
And after adding/changing a variable in Vercel, **redeploy** for it to apply.

---

## Phase 6 — Going multi-client (optional, for agencies)

If you'll run funnels for clients, restructure the config into
**clients → funnels → content**, so each funnel has its own slug, its own
MailerLite group, and its own content. Then:

- **Dynamic pages:** one page file at `src/app/f/[slug]/page.tsx` serves every
  funnel, so adding a funnel = adding a config entry = a new live page.
- **Per-client branding:** give each funnel an optional `theme` (colors + fonts
  as CSS variables). Client pages render in the client's brand; yours stays
  yours. Extract the client's palette straight from their existing site.
- **Client-owned domains (white-label):** let a funnel list `customDomains`
  (e.g. `register.client.com`). Middleware detects the host and serves that
  client's funnel at the root of their domain, redirecting everything else
  back to their landing page and hiding your dashboard. Setup: add the domain
  in Vercel → client adds one CNAME → list it in the config. (This is
  commercial use → be on Vercel Pro.)

---

## Phase 7 — Ad-spend tracking

1. **Naming conventions make tracking work.** In every ad link use
   `utm_source=meta`, `utm_medium=paid`, a `utm_campaign` reserved for ads
   (e.g. `spring-workshop-ads`), and `utm_content` naming each specific ad.
2. **Dashboard: cost per registration.** Store the campaign + spend in the
   funnel config (update spend weekly from your ad manager). The dashboard
   matches registrations to the campaign by `utm_campaign` and divides spend ÷
   registrations. No ad-platform API integration needed.
3. **Meta Pixel** (for optimizing ad delivery): add it to the landing +
   thank-you pages only (per-funnel, so it never fires on the dashboard or
   another client's page). Because your form navigates to the thank-you page
   without a full reload, fire "PageView" on both the initial load *and* that
   in-app navigation. Then in Meta Events Manager, create a **Custom
   Conversion** on the thank-you page's unique URL = "registration." Point your
   ad's optimization at that.

---

## Phase 8 — Booking calls (optional)

To let people book calls with the host's own branding while you track the
bookings:

1. Host creates a **free Cal.com account** (free plan includes taking Stripe
   payments and webhooks). Their name/face/calendar are on the booking flow.
2. Embed their Cal.com booking page in a themed page on your platform.
3. Cal.com fires a **webhook** on every booking → your API route catches it →
   marks that contact in MailerLite as "call booked." Your dashboard can then
   show registrations → calls booked → conversion rate.
- You do **not** need paid Cal.com for this — only to remove a small badge.

---

## Hard-won lessons (things that bit us)

- **Secrets never go in code or chat.** Only in `.env.local` (git-ignored) and
  the host's env settings. When pasting a very long key, put it on the
  clipboard programmatically or paste directly into the field — don't
  hand-select a 900-character token (it truncates and silently fails).
- **Restart after env changes** (dev) / **redeploy after env changes**
  (Vercel). A mangled or missing key looks like a generic "something went
  wrong" error.
- **Never publish a claim you can't verify.** Cross-check every stat and
  testimonial against ALL the source material (including appendices). If the
  source flags something "unverified," don't use it.
- **Match the audience's real starting point** in the copy (e.g. "your next
  client" vs "your first client"). The page must not contradict its own proof.
- **The live page IS the mockup.** Since it auto-deploys, review at the real
  URL rather than building separate previews.
- **One config file for content** keeps non-technical editing safe — change
  words, never code.

---

## The finished stack, at a glance

```
Visitor → [your landing page on Vercel] → captures UTMs
        → submits form → [your /api/register on Vercel] → [MailerLite group + UTM fields]
        → [thank-you page] → community / booking (Cal.com)

You     → [/dashboard, password-protected] → reads MailerLite live
        → registrations, sources, campaigns, cost-per-registration, calls booked
Ads     → Meta Pixel on landing + thank-you → Custom Conversion on thank-you URL
```

Total moving parts: a Next.js app on Vercel, a MailerLite account, a domain,
and (optionally) Cal.com + a Meta Pixel. That's the whole GoHighLevel-style
funnel — owned by you, for ~$20/month.
