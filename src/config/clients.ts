// ---------------------------------------------------------------------------
// CLIENTS & FUNNELS  —  the heart of your funnel platform.
// ---------------------------------------------------------------------------
// Structure:  clients  →  each client has funnels  →  each funnel has:
//   - slug:  the web address piece. slug "acme-webinar" means the page lives
//            at  your-site.com/f/acme-webinar   (lowercase, dashes, no spaces)
//   - mailerLiteGroupId: which MailerLite group registrants get added to
//   - content: every word shown on that funnel's landing + thank-you pages
//
// The landing page follows the validated Signature Talk layout, top to bottom:
//   sticky nav → hero (label, headline, sub) → registration card → hero image
//   → outcomes grid → why/audience split cards → about-the-host card
//   → final call-to-action (with a second registration card) → footer.
//
// STYLE TIP: in any text below, wrap words in *asterisks* to show them in the
// brand's italic terracotta serif — e.g. "Building your *signature talk.*"
//
// To add a new funnel: copy an existing funnel block (from its opening { to
// its closing },) and edit. To add a new client: copy a whole client block.
// Ask Claude to create the MailerLite group — or create one in MailerLite
// and paste its ID here.
// ---------------------------------------------------------------------------

import type { FunnelTheme } from "@/lib/theme";

// ---- The shapes of the data (you can ignore this part) ----
export type FunnelContent = {
  // Browser-tab title, e.g. "Building Your Signature Talk — The Live Event Studio"
  pageTitle: string;

  // Sticky top bar: small logo image + wordmark text. Leave logoUrl "" for none.
  brand: { logoUrl: string; wordmark: string };

  // Short date shown in the top bar, e.g. "August 5".
  dateShort: string;

  // Big opening section.
  hero: { label: string; headline: string; sub: string };

  // Optional TIME BLOCK, rendered beside the registration card (stacked on
  // phones). `startUtc` is the event's exact instant in UTC; the browser uses
  // it to show the visitor their own local time in the big line. List `zones`
  // WEST TO EAST: the last one is the canonical time, shown before the browser
  // reports a timezone. `tz` is an IANA name. `stats` is the proof strip above.
  timing?: {
    date: string; // "Wednesday, August 12"
    meta: string; // "60 minutes · Live only · No replay"
    startUtc: string; // "2026-08-13T00:00:00Z"
    zones: { label: string; time: string; tz: string }[];
    ctaLabel: string;
    stats?: { value: string; label: string }[];
  };

  // Optional label for the permanent button in the sticky top bar.
  // Falls back to "Save my seat" when absent.
  navCta?: string;

  // The registration card (appears twice: after the hero, and in the final CTA).
  form: { title: string; subtitle: string; footer: string; buttonLabel: string };

  // The big picture under the registration card.
  heroImage: { url: string; alt: string };

  // A funnel uses EITHER `outcomes` (a simple numbered list of takeaways)
  // OR `framework` (a named mechanism broken into parts, each tied to an
  // outcome). A simple workshop funnel uses `outcomes`; a named-method funnel uses
  // `framework`. Pick whichever suits the offer — don't use both.
  outcomes?: { label: string; heading: string; items: string[] };

  // A named framework, broken into parts. Each part says what it IS and what
  // you WALK AWAY WITH — so the mechanism is tied to a real outcome.
  framework?: {
    label: string;
    heading: string;
    outcomeLabel: string; // e.g. "You walk away with"
    parts: { name: string; what: string; outcome: string }[];
  };

  // Optional PROOF strip — real results/testimonials, shown right after the
  // takeaways so the promise is immediately backed up. `stat` is the headline
  // shift or hook; `story` is the quote or context; `attribution` names the
  // person (format: "Andrea D. — Coach").
  // ONLY use results the client has signed off on, and never publish a claim
  // her own material flags as unverified.
  proof?: {
    label: string;
    heading: string;
    items: { stat: string; story: string; attribution?: string }[];
  };

  // Optional "why" card, with a proof pill in the middle. When both `why`
  // and `audience` exist they sit side by side; alone, each goes full width.
  why?: { label: string; heading: string; proofPill: string; body1: string; body2: string };

  // Who it's for. Use EITHER `paragraphs` (prose) or the two bullet lists
  // (`forYou` / `notForYou`) — the lists read faster and make the filter
  // explicit, which suits offers that deliberately exclude people.
  audience: {
    label: string;
    heading: string;
    paragraphs?: string[];
    forYouLabel?: string;
    forYou?: string[];
    notForYouLabel?: string;
    notForYou?: string[];
  };

  // About-the-host card with photo and credibility list.
  about: {
    label: string;
    photoUrl: string;
    name: string;
    role: string;
    credits: { label: string; value: string }[];
    paragraphs: string[];
  };

  // Final call-to-action section (a second registration card renders below it).
  finalCta: { label: string; heading: string; sub: string };

  // Small footer lines at the very bottom.
  footerLines: string[];

  // What visitors see AFTER they register (its own page).
  //
  // TWO SHAPES, both supported:
  //  (a) SIMPLE — badge → timing → timeline steps → one "Start here" card.
  //      The simpler of the two. Set `timelineEyebrow` + `steps` + `primary`.
  //  (b) SELLING — badge → timing → video → offer → bonuses → scarcity →
  //      proof → who-should-book → objections → final CTA. Use this when
  //      the thank-you page carries a paid offer.
  //      Set any of the optional sections below; each one renders only if present.
  //
  // A funnel can mix them. Sections render in the order listed here.
  thankYou: {
    pageTitle: string;
    badge: string;
    heading: string;
    subheading: string;
    timing: {
      eyebrow: string;
      date: string;
      zones: { label: string; time: string }[];
      // Optional. Omit it and the line simply does not render.
      calendarNote?: string;
      // Optional AddCal add-to-calendar links, rendered inside the timing
      // card. This is the event id from an AddCal event URL
      // (addcal.co/e/<id>), NOT the data-calendar-uid, which is their
      // full-calendar widget and a different thing entirely.
      addToCalendarEventId?: string;
    };

    // ---- (a) SIMPLE shape ----
    timelineEyebrow?: string;
    steps?: { title: string; desc: string }[];
    primary?: {
      badge: string;
      headline: string;
      body: string;
      proofQuote: string;
      proofAttr: string;
      buttonLabel: string;
      buttonUrl: string;
    };

    // ---- (b) SELLING shape ----

    // The video, directly under the timing card. `embedUrl` is the src of an
    // iframe (YouTube/Vimeo/Loom "embed" link). Leave it out and a placeholder
    // box shows instead — safe to ship before the video is recorded.
    // Set EITHER `videoUrl` (a file served from /public, e.g. "/byst-vsl.mp4")
    // OR `embedUrl` (a YouTube/Vimeo/Loom embed src). videoUrl wins if both are
    // present. With neither, a placeholder box renders, which is safe to ship
    // before the video exists. `posterUrl` is the still frame shown before play.
    vsl?: {
      eyebrow: string;
      heading: string;
      sub: string;
      videoUrl?: string;
      posterUrl?: string;
      embedUrl?: string;
    };

    // The paid offer. Price goes in the headline, not at the end.
    // `guarantee` is the risk reversal, shown in its own bordered panel.
    offer?: {
      eyebrow: string;
      headline: string;
      body: string;
      guaranteeLabel: string;
      guarantee: string;
    };

    // What ALSO comes with it. Deliberately longer than the offer itself.
    bonuses?: {
      heading: string;
      items: { title: string; body: string }[];
      footnote: string;
    };

    // Urgency. Keep it true — the dashboard can't verify these numbers for you.
    scarcity?: { headline: string; body: string };

    // Same shape as the landing page's proof strip. 3 or 6 items.
    // Order matters: real event/funnel results FIRST, craft testimonials after.
    thankYouProof?: {
      heading: string;
      items: { stat: string; story: string; attribution?: string }[];
    };

    // Two-sided filter for the OFFER (not the event).
    qualification?: {
      heading: string;
      forYouLabel: string;
      forYou: string[];
      notForYouLabel: string;
      notForYou: string[];
    };

    // Objections, answered before they're asked.
    objections?: { heading: string; items: { q: string; a: string }[] };

    // Closing call-to-action. `buttonUrl` is the booking link.
    finalCta?: {
      headline: string;
      sub: string;
      buttonLabel: string;
      buttonUrl: string;
    };

    contactEmail: string;
  };
};

export type Funnel = {
  slug: string;
  name: string;
  mailerLiteGroupId: string;
  // Optional "vanity" web address at the top level of the site, e.g.
  // vanitySlug "st-workshop" puts the page at /st-workshop and its
  // thank-you at /st-workshop-thankyou. Without it, funnels live at
  // /f/<slug> and /f/<slug>/thanks.
  vanitySlug?: string;
  // Optional WHITE-LABEL domains: the client's own web addresses that show
  // this funnel, e.g. ["register.jacquelinehollows.com"]. Their landing page
  // is at the domain root ("/") and the thank-you at "/thanks".
  // Setup: add the domain to the Vercel project, have the client add the
  // CNAME record Vercel shows, then list the domain here. See NEW-CLIENT.md.
  customDomains?: string[];
  // Optional PAID-ADS tracking, shown on the funnel's dashboard page.
  // `campaign` must exactly match the utm_campaign used in the ad's links
  // (use a campaign name reserved for ads, e.g. "aug5-workshop-ads").
  // Update `spend` as money goes out — the dashboard divides spend by
  // registrations to show cost per registration.
  adCampaigns?: { platform: string; campaign: string; spend: number }[];
  // Optional Meta (Facebook) Pixel ID. When set, the pixel loads and fires a
  // PageView on THIS funnel's landing + thank-you pages only — never on the
  // dashboard or other clients' pages. Each client uses their OWN pixel.
  metaPixelId?: string;
  // Optional per-funnel BRAND THEME. Without this, the funnel renders in The
  // Live Event Studio's colours. With it, the funnel's pages use the client's
  // own palette/fonts. See src/lib/theme.ts for the full list of settings.
  theme?: FunnelTheme;
  content: FunnelContent;
};

export type Client = {
  id: string;
  name: string;
  funnels: Funnel[];
};

// ---------------------------------------------------------------------------
// YOUR CLIENTS  (you are the first one!)
// ---------------------------------------------------------------------------
export const clients: Client[] = [
  {
    id: "my-studio",
    name: "My Studio",
    funnels: [
      {
        slug: "demo-workshop",
        name: "Demo Workshop",
        // Ask Claude to create a MailerLite group for this event, then paste
        // its ID here. Registrations flow into that group.
        mailerLiteGroupId: "PASTE_YOUR_MAILERLITE_GROUP_ID",
        vanitySlug: "workshop",
        // Paste your Meta Pixel (dataset) ID here when you have one.
        // metaPixelId: "0000000000000000",
        adCampaigns: [],
        content: {
          pageTitle: "The Clarity Workshop — My Studio",
          brand: { logoUrl: "/logo-mark.png", wordmark: "My Studio" },
          dateShort: "January 1",
          hero: {
            label: "Free live workshop for coaches",
            headline: "Walk out with your *message, decided.*",
            sub: "Sixty minutes, live. You do the work in the room and leave with something finished, on paper, in your own words.",
          },
          timing: {
            date: "Wednesday, January 1",
            meta: "60 minutes · Live only · No replay",
            startUtc: "2026-01-02T01:00:00Z",
            zones: [
              { label: "Pacific (Los Angeles)", time: "5:00 PM", tz: "America/Los_Angeles" },
              { label: "Mountain (Denver)", time: "6:00 PM", tz: "America/Denver" },
              { label: "Central (Chicago)", time: "7:00 PM", tz: "America/Chicago" },
              { label: "Eastern (New York)", time: "8:00 PM", tz: "America/New_York" },
            ],
            ctaLabel: "Save my seat",
          },
          form: {
            title: "Save your seat",
            subtitle: "Free. Live. One hour.",
            footer: "Your details go to the host and nowhere else.",
            buttonLabel: "Save my seat",
          },
          heroImage: {
            url: "/hero.svg",
            alt: "Workshop preview",
          },
          outcomes: {
            label: "What you leave with",
            heading: "By the end of the hour",
            items: [
              "The one thing you came for, finished and written down.",
              "A method you can rerun on your own, any time.",
              "A clear next step, and exactly one of them.",
            ],
          },
          audience: {
            label: "Who it's for",
            heading: "This is built for a specific person.",
            forYouLabel: "This is for you if",
            forYou: [
              "You're a coach with a real offer at a real price.",
              "You're better live than you are online.",
              "You'll do the work in the room, not just watch.",
            ],
            notForYouLabel: "This is not for you if",
            notForYou: [
              "You want a template instead of your own words.",
              "You'd rather collect information than decide.",
            ],
          },
          about: {
            label: "Who's running this",
            photoUrl: "/globe.svg",
            name: "Your Name",
            role: "Founder · My Studio",
            credits: [
              { label: "Clients coached", value: "100+" },
              { label: "Workshops run", value: "50+" },
            ],
            paragraphs: [
              "Two or three sentences about you, in your voice. What you do, who you do it for, and the one fact that makes you the person to teach this.",
              "Keep credits above honest and verifiable. Real numbers beat big ones.",
            ],
          },
          finalCta: {
            label: "Ready",
            heading: "One hour. *Your message, decided.*",
            sub: "Free. Live only. You leave with it on paper.",
          },
          footerLines: [
            "My Studio",
            "Free. 60 minutes. Live only.",
          ],
          thankYou: {
            pageTitle: "You're registered — The Clarity Workshop",
            badge: "You're registered",
            heading: "See you on January 1.",
            subheading: "Add it to your calendar, then read the two minutes below.",
            timing: {
              eyebrow: "Workshop timing",
              date: "Wednesday, January 1",
              zones: [
                { label: "Pacific (Los Angeles)", time: "5:00 PM" },
                { label: "Mountain (Denver)", time: "6:00 PM" },
                { label: "Central (Chicago)", time: "7:00 PM" },
                { label: "Eastern (New York)", time: "8:00 PM" },
              ],
              // Create an AddCal event (with your Zoom link in its location
              // field), then paste the id from addcal.co/e/<id> here.
              // addToCalendarEventId: "your-addcal-event-id",
            },
            timelineEyebrow: "What happens next",
            steps: [
              {
                title: "Check your inbox",
                desc: "Your confirmation email has the joining link. Save it.",
              },
              {
                title: "Add it to your calendar",
                desc: "The calendar entry carries the link too.",
              },
              {
                title: "Show up live, with paper",
                desc: "This is a working session. You'll be writing.",
              },
            ],
            primary: {
              badge: "Start here",
              headline: "Want a head start?",
              body: "One or two sentences about your next step: a call, a community, a resource. This card is where your thank-you page earns its keep.",
              proofQuote: "A short real quote from a real client goes here.",
              proofAttr: "First L. — Role",
              buttonLabel: "Take the next step",
              buttonUrl: "#",
            },
            contactEmail: "you@your-domain.com",
          },
        },
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Helpers (used by the pages and dashboard — no need to edit)
// ---------------------------------------------------------------------------

// Every funnel across every client, with its client attached.
export function getAllFunnels(): { client: Client; funnel: Funnel }[] {
  return clients.flatMap((client) =>
    client.funnels.map((funnel) => ({ client, funnel }))
  );
}

// Look one funnel up by its slug (the /f/... address piece).
export function getFunnel(slug: string): Funnel | undefined {
  return getAllFunnels().find(({ funnel }) => funnel.slug === slug)?.funnel;
}

// Look one funnel up by its top-level vanity address (e.g. "st-workshop").
export function getFunnelByVanity(vanity: string): Funnel | undefined {
  return getAllFunnels().find(({ funnel }) => funnel.vanitySlug === vanity)
    ?.funnel;
}

// Look one funnel up by a white-label client domain
// (e.g. "register.jacquelinehollows.com").
export function getFunnelByDomain(host: string): Funnel | undefined {
  const wanted = host.toLowerCase();
  return getAllFunnels().find(({ funnel }) =>
    (funnel.customDomains ?? []).some(
      (domain) => domain.toLowerCase() === wanted
    )
  )?.funnel;
}

// The public address of a funnel's landing page.
export function getLandingPath(funnel: Funnel): string {
  return funnel.vanitySlug ? `/${funnel.vanitySlug}` : `/f/${funnel.slug}`;
}

// The public address of a funnel's thank-you page.
export function getThankYouPath(funnel: Funnel): string {
  return funnel.vanitySlug
    ? `/${funnel.vanitySlug}-thankyou`
    : `/f/${funnel.slug}/thanks`;
}

// The funnel the site's front page ("/") sends visitors to.
export const homeFunnelSlug = "demo-workshop";
