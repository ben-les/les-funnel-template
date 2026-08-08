# LES Funnel Template

The webinar funnel platform from The Live Event Studio's Cold-Audience
Webinar course: landing pages, thank-you pages, a registration API wired
to MailerLite, and a private dashboard. Config-driven: every word on every
page lives in one file, built to be edited with Claude Code.

This is the exact platform the course's system runs on. Fork it on Day 1
of the playbook; Claude fills it in on Day 3.

## What's inside

- **One config file** (`src/config/clients.ts`) holding every funnel's
  content. No page editing, ever: change the config, the site changes.
- **Landing + thank-you pages** in a validated workshop layout, with a
  timezone-aware timing block, registration form, proof sections, and an
  optional paid-offer thank-you page.
- **Registration API** (`/api/register`): form submissions go straight
  into a MailerLite group.
- **Add-to-calendar links** (AddCal) and optional Meta Pixel per funnel.
- **A dashboard** (`/dashboard`, password-protected) showing
  registrations and cost per registration.

## Quick start

1. **Fork this repo** (top right), then clone your fork.
2. `cp .env.example .env.local` and fill in your MailerLite API key and a
   dashboard password.
3. `npm install`, then `npm run dev`. The demo funnel is at
   `http://localhost:3000/workshop`.
4. Open the folder in **Claude Code** and say:
   "Read campaign-brief.md and src/config/clients.ts, then replace the
   demo funnel's content with my campaign."
   (The course's Day 2 shows you how to write `campaign-brief.md`.)
5. Deploy: push to GitHub, import the repo on
   [vercel.com](https://vercel.com), add the two environment variables,
   connect your domain.

## The course

This template is Day 1 of the 30-day Cold-Audience Webinar playbook inside
[The Live Event Studio](https://www.skool.com/studio), which walks you
from this fork to a live, ad-driven webinar step by step.

## Docs in this repo

- `BUILD-GUIDE.md`: how the platform is put together.
- `LANDING-PAGE-PLAYBOOK.md`: what makes these pages convert, learned
  from real client builds.
