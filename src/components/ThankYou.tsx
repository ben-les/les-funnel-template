"use client";

import type { FunnelContent } from "@/config/clients";
import Accent from "@/components/Accent";
import AddCalLinks from "@/components/AddCalLinks";

// Fire a Meta Pixel event, but only if a pixel is actually loaded on this page.
// Funnels without a `metaPixelId` simply do nothing here.
function track(event: string) {
  const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
  fbq?.("track", event);
}

export default function ThankYou({ content }: { content: FunnelContent }) {
  const t = content.thankYou;

  return (
    <div className="mx-auto w-full max-w-[640px] px-6 pb-16 pt-8 sm:pt-12">
      {/* ---- Hero: success badge + heading ---- */}
      <section className="mb-10 text-center">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E1F5EE] px-3.5 py-1.5 text-[13px] font-medium text-[#085041]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="h-3.5 w-3.5"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {t.badge}
        </span>
        <h1 className="font-serif text-[30px] font-medium leading-[1.15] text-ink sm:text-[38px]">
          <Accent text={t.heading} />
        </h1>
        <p className="mt-2 text-base text-ink-soft">{t.subheading}</p>
      </section>

      {/* ---- Timing card ---- */}
      <section className="mb-8 rounded-xl border border-line bg-surface p-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-faint">
          {t.timing.eyebrow}
        </p>
        <p className="mt-1.5 font-serif text-[21px] font-medium text-ink sm:text-2xl">
          {t.timing.date}
        </p>
        <div className="mt-3.5 grid grid-cols-2 gap-3.5 border-t border-line pt-3.5 sm:grid-cols-4 sm:gap-3">
          {t.timing.zones.map((zone) => (
            <div key={zone.label}>
              <p className="text-[11px] uppercase tracking-[0.06em] text-ink-faint">
                {zone.label}
              </p>
              <p className="mt-0.5 text-[17px] font-medium text-ink">
                {zone.time}
              </p>
            </div>
          ))}
        </div>
        {t.timing.calendarNote && (
          <p className="mt-3.5 border-t border-line pt-3.5 text-center text-xs text-ink-faint">
            {t.timing.calendarNote}
          </p>
        )}

        {/* Add-to-calendar links, inside the same card so it reads as one
            block rather than a bolted-on widget. */}
        {t.timing.addToCalendarEventId && (
          <div className="mt-3.5 border-t border-line pt-4">
            <AddCalLinks eventId={t.timing.addToCalendarEventId} />
          </div>
        )}
      </section>

      {/* ---- Video ---- */}
      {t.vsl && (
        <section className="mb-10">
          <p className="mb-2 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-ink-faint">
            {t.vsl.eyebrow}
          </p>
          <h2 className="mb-2 text-center font-serif text-[24px] font-medium leading-[1.2] text-ink sm:text-[28px]">
            <Accent text={t.vsl.heading} />
          </h2>
          <p className="mx-auto mb-5 max-w-[520px] text-center text-[15px] leading-relaxed text-ink-soft">
            {t.vsl.sub}
          </p>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            {t.vsl.videoUrl ? (
              // Self-hosted file. Click to play: browsers block autoplay with
              // sound, so an autoplaying sales video would start muted and
              // most people would never unmute it.
              <video
                src={t.vsl.videoUrl}
                poster={t.vsl.posterUrl}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full bg-black"
              />
            ) : t.vsl.embedUrl ? (
              <div className="relative aspect-video">
                <iframe
                  src={t.vsl.embedUrl}
                  title={t.vsl.heading.replace(/\*/g, "")}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center bg-accent-soft">
                <p className="px-6 text-center text-sm text-ink-faint">
                  Video coming shortly.
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ---- The offer ---- */}
      {t.offer && (
        <section className="relative mb-8 rounded-xl border-2 border-accent bg-surface p-6 sm:p-7">
          <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white">
            {t.offer.eyebrow}
          </span>
          <h2 className="mb-3 mt-2 font-serif text-[26px] font-medium leading-[1.2] text-ink sm:text-[30px]">
            <Accent text={t.offer.headline} />
          </h2>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            <Accent text={t.offer.body} />
          </p>

          <div className="mt-5 rounded-lg bg-accent-soft px-4 py-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-accent-strong">
              {t.offer.guaranteeLabel}
            </p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink">
              {t.offer.guarantee}
            </p>
          </div>

          {/* Book here, at the moment of highest intent. Someone convinced by
              the guarantee should not have to scroll past the bonuses, the
              proof and the objections to find a button. */}
          {t.finalCta?.buttonUrl && (
            <a
              href={t.finalCta.buttonUrl}
              className="mt-5 block rounded-full bg-accent px-5 py-3.5 text-center text-base font-semibold text-white transition-colors hover:bg-accent-strong"
            >
              {t.finalCta.buttonLabel}
            </a>
          )}
        </section>
      )}

      {/* ---- Bonuses ---- */}
      {t.bonuses && (
        <section className="mb-8">
          <h2 className="mb-5 font-serif text-[22px] font-medium leading-[1.25] text-ink sm:text-[26px]">
            <Accent text={t.bonuses.heading} />
          </h2>
          <div className="space-y-3">
            {t.bonuses.items.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-4 sm:p-5"
              >
                <div className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-accent-soft text-[13px] font-medium text-accent-strong">
                  {i + 1}
                </div>
                <div>
                  <p className="text-[15px] font-medium text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-line pt-4 text-[15px] leading-relaxed text-ink-soft">
            {t.bonuses.footnote}
          </p>
        </section>
      )}

      {/* ---- Scarcity ---- */}
      {t.scarcity && (
        <section className="mb-10 rounded-xl bg-ink px-6 py-6 text-center">
          <p className="font-serif text-[21px] font-medium leading-[1.25] text-bg sm:text-[24px]">
            <Accent text={t.scarcity.headline} />
          </p>
          <p className="mx-auto mt-2.5 max-w-[480px] text-sm leading-relaxed text-bg/70">
            {t.scarcity.body}
          </p>
        </section>
      )}

      {/* ---- Proof ---- */}
      {t.thankYouProof && (
        <section className="mb-10">
          <h2 className="mb-5 text-center font-serif text-[22px] font-medium leading-[1.25] text-ink sm:text-[26px]">
            <Accent text={t.thankYouProof.heading} />
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {t.thankYouProof.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <p className="font-serif text-[17px] font-medium leading-snug text-accent-strong">
                  {item.stat}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.story}
                </p>
                {item.attribution && (
                  <p className="mt-2.5 text-[12px] font-medium text-ink-faint">
                    {item.attribution}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Who should book ---- */}
      {t.qualification && (
        <section className="mb-10">
          <h2 className="mb-5 font-serif text-[22px] font-medium leading-[1.25] text-ink sm:text-[26px]">
            <Accent text={t.qualification.heading} />
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-accent-strong">
                {t.qualification.forYouLabel}
              </p>
              <ul className="space-y-2">
                {t.qualification.forYou.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className="mt-[2px] text-[13px] font-medium text-accent"
                    >
                      ✓
                    </span>
                    <span className="text-sm leading-relaxed text-ink-soft">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.08em] text-ink-faint">
                {t.qualification.notForYouLabel}
              </p>
              <ul className="space-y-2">
                {t.qualification.notForYou.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className="mt-[2px] text-[13px] font-medium text-ink-faint"
                    >
                      ✕
                    </span>
                    <span className="text-sm leading-relaxed text-ink-soft">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ---- Objections ---- */}
      {t.objections && (
        <section className="mb-10">
          <h2 className="mb-5 font-serif text-[22px] font-medium leading-[1.25] text-ink sm:text-[26px]">
            <Accent text={t.objections.heading} />
          </h2>
          <div className="space-y-3">
            {t.objections.items.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <p className="text-[15px] font-medium text-ink">
                  &ldquo;{item.q}&rdquo;
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Final CTA ---- */}
      {t.finalCta && (
        <section className="mb-8 rounded-xl border-2 border-accent bg-surface p-6 text-center sm:p-7">
          <h2 className="font-serif text-[26px] font-medium leading-[1.2] text-ink sm:text-[30px]">
            <Accent text={t.finalCta.headline} />
          </h2>
          <p className="mt-2 text-[15px] text-ink-soft">{t.finalCta.sub}</p>
          <a
            href={t.finalCta.buttonUrl}
            onClick={() => track("InitiateCheckout")}
            className="mt-5 block rounded-lg bg-accent px-5 py-3.5 text-center text-[15px] font-medium text-white transition-colors hover:bg-accent-strong"
          >
            {t.finalCta.buttonLabel}
          </a>
        </section>
      )}

      {/* ---- Timeline steps (simple shape) ---- */}
      {t.timelineEyebrow && t.steps && (
        <section className="mb-10">
          <p className="mb-4 text-center text-[11px] font-medium uppercase tracking-[0.08em] text-ink-faint">
            {t.timelineEyebrow}
          </p>
          {t.steps.map((step, i) => (
            <div key={i} className="mb-3.5 flex items-start gap-3.5 last:mb-0">
              <div className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-accent-soft text-sm font-medium text-accent-strong">
                {i + 1}
              </div>
              <div className="pt-1.5">
                <p className="text-[15px] font-medium text-ink">{step.title}</p>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* ---- "Start here" primary card (simple shape) ---- */}
      {t.primary && (
        <section className="relative mb-8 rounded-xl border-2 border-accent bg-surface p-6 sm:p-7">
          <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-[11px] font-medium uppercase tracking-[0.06em] text-white">
            {t.primary.badge}
          </span>
          <h2 className="mb-3 mt-2 font-serif text-[22px] font-medium leading-[1.25] text-ink sm:text-[26px]">
            <Accent text={t.primary.headline} />
          </h2>
          <p className="mb-5 text-[15px] leading-relaxed text-ink-soft">
            <Accent text={t.primary.body} />
          </p>

          <blockquote className="mb-6 border-l-[3px] border-accent bg-accent-soft px-4 py-3.5">
            <p className="font-serif text-base italic leading-normal text-ink">
              &ldquo;{t.primary.proofQuote}&rdquo;
            </p>
            {t.primary.proofAttr && (
              <p className="mt-2.5 text-[13px] font-medium text-accent-strong">
                {t.primary.proofAttr}
              </p>
            )}
          </blockquote>

          <a
            href={t.primary.buttonUrl}
            className="block rounded-lg bg-accent px-5 py-3.5 text-center text-[15px] font-medium text-white transition-colors hover:bg-accent-strong"
          >
            {t.primary.buttonLabel}
          </a>
        </section>
      )}

      {/* ---- Footer ---- */}
      <footer className="border-t border-line pt-6 text-center">
        <p className="mb-2 font-serif text-lg font-medium text-ink">
          <Accent text={content.brand.wordmark} />
        </p>
        <p className="text-xs text-ink-faint">
          Questions? Email{" "}
          <a
            href={`mailto:${t.contactEmail}`}
            className="text-ink-soft underline"
          >
            {t.contactEmail}
          </a>
        </p>
      </footer>
    </div>
  );
}
