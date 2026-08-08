import Image from "next/image";
import type { FunnelContent } from "@/config/clients";
import { UTM_KEYS } from "@/lib/utm";
import Accent from "@/components/Accent";
import TimeBlock, { StatsStrip } from "@/components/TimeBlock";

type FormHandlers = {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  submitting: boolean;
  error: string;
  utms: Record<string, string>;
};

type LandingPageProps = FormHandlers & {
  content: FunnelContent;
};

// Small uppercase label in the brand's accent color.
function Label({ text }: { text: string }) {
  return (
    <span className="block text-xs font-medium uppercase tracking-[0.06em] text-accent">
      {text}
    </span>
  );
}

// The registration card — used twice: after the hero, and in the final CTA.
function WorkshopCard({
  form,
  anchorId,
  onSubmit,
  submitting,
  error,
  utms,
}: FormHandlers & {
  form: FunnelContent["form"];
  anchorId?: string;
}) {
  return (
    <form
      id={anchorId}
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-[480px] rounded-2xl border border-line bg-surface p-6 text-left shadow-[0_1px_2px_rgba(0,0,0,0.02),0_8px_24px_rgba(26,24,20,0.04)] sm:p-8"
    >
      <header className="mb-5">
        <h2 className="text-[17px] font-semibold tracking-[-0.01em] text-ink">
          {form.title}
        </h2>
        <p className="mt-1 text-sm text-ink-soft">{form.subtitle}</p>
      </header>

      {/* Hidden fields carrying the captured UTM tracking tags along
          with the name + email when the form is submitted. */}
      {UTM_KEYS.map((key) => (
        <input key={key} type="hidden" name={key} value={utms[key] ?? ""} />
      ))}

      <label className="block text-sm font-medium text-ink-soft">
        First name
        <input
          type="text"
          name="name"
          required
          placeholder="Jane"
          className="mt-1 w-full rounded-[10px] border border-line bg-surface px-3 py-2.5 text-ink outline-none placeholder:text-ink-faint focus:border-accent focus:ring-2 focus:ring-accent-soft"
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-ink-soft">
        Email
        <input
          type="email"
          name="email"
          required
          placeholder="jane@example.com"
          className="mt-1 w-full rounded-[10px] border border-line bg-surface px-3 py-2.5 text-ink outline-none placeholder:text-ink-faint focus:border-accent focus:ring-2 focus:ring-accent-soft"
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-ink-soft">
        Mobile number
        <input
          type="tel"
          name="phone"
          required
          inputMode="tel"
          autoComplete="tel"
          placeholder="+1 555 123 4567"
          className="mt-1 w-full rounded-[10px] border border-line bg-surface px-3 py-2.5 text-ink outline-none placeholder:text-ink-faint focus:border-accent focus:ring-2 focus:ring-accent-soft"
        />
      </label>

      {error && <p className="mt-3 text-sm text-accent">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-accent px-5 py-3.5 text-base font-semibold text-white transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Registering…" : form.buttonLabel}
      </button>

      {form.footer && (
        <p className="mt-4 text-center text-xs text-ink-faint">{form.footer}</p>
      )}
    </form>
  );
}

export default function LandingPage({
  content,
  onSubmit,
  submitting,
  error,
  utms,
}: LandingPageProps) {
  const c = content;
  const handlers = { onSubmit, submitting, error, utms };

  return (
    <div>
      {/* ---- Sticky top bar ---- */}
      <nav className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-[rgba(250,250,247,0.88)] px-5 py-3.5 backdrop-blur-[20px] sm:px-8 sm:py-[18px]">
        <div className="flex items-center gap-3">
          {c.brand.logoUrl && (
            <Image
              src={c.brand.logoUrl}
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
          )}
          <span className="font-serif text-[19px] font-medium tracking-[-0.01em] text-ink">
            <Accent text={c.brand.wordmark} />
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden text-[13px] text-ink-soft sm:block">
            <span
              aria-hidden
              className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle"
            />
            {c.dateShort}
          </div>
          <a
            href="#register"
            className="rounded-lg bg-accent px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-white hover:bg-accent-strong"
          >
            {c.navCta ?? "Save my seat"}
          </a>
        </div>
      </nav>

      {/* ---- DEV-ONLY readout of captured UTM tags (never shows in production) ---- */}
      {process.env.NODE_ENV === "development" && (
        <div className="mx-auto mt-6 max-w-[880px] px-6">
          <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800">
            <strong>Dev only — captured tracking tags:</strong>{" "}
            {Object.keys(utms).length === 0
              ? "none in the URL yet"
              : Object.entries(utms)
                  .map(([k, v]) => `${k}=${v}`)
                  .join(", ")}
          </div>
        </div>
      )}

      {/* ---- Hero ---- */}
      <section className="mx-auto max-w-[880px] px-6 pb-10 pt-14 text-center sm:pt-20">
        <div className="mb-6">
          <Label text={c.hero.label} />
        </div>
        <h1 className="font-serif text-[clamp(36px,5.5vw,64px)] font-medium leading-[1.06] tracking-[-0.025em] text-ink">
          <Accent text={c.hero.headline} />
        </h1>
        <p className="mx-auto mt-6 max-w-[620px] text-[19px] leading-relaxed text-ink-soft">
          <Accent text={c.hero.sub} />
        </p>
      </section>

      {/* ---- Volume proof strip (optional) ---- */}
      {c.timing?.stats && <StatsStrip stats={c.timing.stats} />}

      {/* ---- Time card + registration card (ABOVE the hero image) ----
          Side by side on desktop, stacked on phones with the date first. */}
      {c.timing ? (
        <div className="mx-auto mt-10 grid max-w-[1024px] items-stretch gap-5 px-6 md:grid-cols-2 md:gap-6">
          <TimeBlock timing={c.timing} />
          <WorkshopCard form={c.form} anchorId="register" {...handlers} />
        </div>
      ) : (
        <div className="px-6">
          <WorkshopCard form={c.form} anchorId="register" {...handlers} />
        </div>
      )}

      {/* ---- Hero image ---- */}
      <div className="mx-auto mt-12 max-w-[1080px] px-6 sm:mt-16">
        <div className="overflow-hidden rounded-[20px] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_60px_rgba(26,24,20,0.12)]">
          <Image
            src={c.heroImage.url}
            alt={c.heroImage.alt}
            width={1200}
            height={675}
            className="h-auto w-full"
            priority
          />
        </div>
      </div>

      {/* ---- Outcomes (simple takeaway list) ---- */}
      {c.outcomes && (
        <section className="mx-auto max-w-[1080px] px-6 py-16 sm:py-24">
          <div className="mb-4">
            <Label text={c.outcomes.label} />
          </div>
          <h2 className="mb-10 max-w-[700px] font-serif text-[clamp(28px,3.5vw,42px)] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:mb-14">
            <Accent text={c.outcomes.heading} />
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {c.outcomes.items.map((item, i) => (
              <div
                key={i}
                className="rounded-[14px] border border-line bg-surface p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(26,24,20,0.06)]"
              >
                <span className="mb-3 block font-serif text-lg font-medium italic text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-[17px] font-medium leading-[1.45] text-ink">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Framework: each part tied to what you walk away with ---- */}
      {c.framework && (
        <section className="mx-auto max-w-[1080px] px-6 py-16 sm:py-24">
          <div className="mb-4">
            <Label text={c.framework.label} />
          </div>
          <h2 className="mb-10 max-w-[760px] font-serif text-[clamp(28px,3.5vw,42px)] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:mb-14">
            <Accent text={c.framework.heading} />
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {c.framework.parts.map((part, i) => (
              <div
                key={part.name}
                className="flex flex-col rounded-[14px] border border-line bg-surface p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(26,24,20,0.06)]"
              >
                <span className="font-serif text-lg font-medium italic text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-medium tracking-[-0.015em] text-ink">
                  {part.name}
                </h3>
                <p className="mt-3 flex-1 text-[15px] leading-[1.55] text-ink-soft">
                  <Accent text={part.what} />
                </p>
                <div className="mt-6 border-t border-line pt-4">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.06em] text-ink-faint">
                    {c.framework!.outcomeLabel}
                  </span>
                  <p className="mt-1.5 text-[15px] font-medium leading-[1.45] text-ink">
                    <Accent text={part.outcome} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Proof (only shows if this funnel has signed-off results) ---- */}
      {c.proof && (
        <section className="mx-auto max-w-[1080px] px-6 pb-16 sm:pb-24">
          <div className="mb-4">
            <Label text={c.proof.label} />
          </div>
          <h2 className="mb-10 max-w-[700px] font-serif text-[clamp(28px,3.5vw,42px)] font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:mb-12">
            <Accent text={c.proof.heading} />
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.proof.items.map((item, i) => (
              <div
                key={i}
                className="flex flex-col rounded-[14px] border border-line bg-surface p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(26,24,20,0.06)]"
              >
                <div className="mb-3 font-serif text-xl font-medium italic leading-tight text-accent">
                  {item.stat}
                </div>
                <p className="flex-1 text-[15px] leading-[1.55] text-ink-soft">
                  {item.story}
                </p>
                {item.attribution && (
                  <p className="mt-4 border-t border-line pt-3 text-[12px] font-medium uppercase tracking-[0.06em] text-ink-faint">
                    {item.attribution}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ---- Why / Who cards (side by side when both exist) ---- */}
      <section className="mx-auto max-w-[1080px] px-6 pb-16 sm:pb-24">
        <div className={`grid gap-6 ${c.why ? "md:grid-cols-2" : ""}`}>
          {c.why && (
            <div className="rounded-2xl border border-line bg-surface p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:p-10">
              <div className="mb-4">
                <Label text={c.why.label} />
              </div>
              <h3 className="mb-5 font-serif text-2xl font-medium leading-[1.2] tracking-[-0.015em] text-ink">
                <Accent text={c.why.heading} />
              </h3>
              <p className="text-base leading-[1.6] text-ink-soft">
                <Accent text={c.why.body1} />
              </p>
              <div className="my-4 inline-block rounded-full bg-accent-soft px-4 py-2 font-serif text-[17px] font-medium italic text-accent">
                {c.why.proofPill}
              </div>
              <p className="text-base leading-[1.6] text-ink-soft">
                <Accent text={c.why.body2} />
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-line bg-surface p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:p-10">
            <div className="mb-4">
              <Label text={c.audience.label} />
            </div>
            <h3 className="mb-6 font-serif text-2xl font-medium leading-[1.2] tracking-[-0.015em] text-ink">
              <Accent text={c.audience.heading} />
            </h3>

            {/* Prose version */}
            {c.audience.paragraphs?.map((para, i) => (
              <p
                key={i}
                className={`text-base leading-[1.6] text-ink-soft ${i > 0 ? "mt-4" : ""}`}
              >
                <Accent text={para} />
              </p>
            ))}

            {/* Two-sided bullet version */}
            {(c.audience.forYou || c.audience.notForYou) && (
              <div className="grid gap-8 sm:grid-cols-2">
                {c.audience.forYou && (
                  <div>
                    <h4 className="mb-3 text-[11px] font-medium uppercase tracking-[0.06em] text-accent">
                      {c.audience.forYouLabel ?? "This is for you if"}
                    </h4>
                    <ul className="space-y-2.5">
                      {c.audience.forYou.map((item, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span
                            aria-hidden
                            className="mt-1 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-accent-soft text-[9px] font-bold text-accent"
                          >
                            ✓
                          </span>
                          <span className="text-[15px] leading-[1.5] text-ink-soft">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {c.audience.notForYou && (
                  <div>
                    <h4 className="mb-3 text-[11px] font-medium uppercase tracking-[0.06em] text-ink-faint">
                      {c.audience.notForYouLabel ?? "This isn't for you if"}
                    </h4>
                    <ul className="space-y-2.5">
                      {c.audience.notForYou.map((item, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span
                            aria-hidden
                            className="mt-1 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-line text-[9px] font-bold text-ink-faint"
                          >
                            ✕
                          </span>
                          <span className="text-[15px] leading-[1.5] text-ink-faint">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---- About the host ---- */}
      <section className="mx-auto max-w-[1080px] px-6 pb-16 sm:pb-24">
        <div className="mb-6">
          <Label text={c.about.label} />
        </div>
        {/* With credits: photo column beside the prose. Without them (the numbers
            already live in the proof strip up top) the photo becomes a header
            beside the name, and the prose runs full width underneath. */}
        {c.about.credits.length > 0 ? (
          <div className="grid items-start gap-10 rounded-3xl border border-line bg-surface p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:p-16 md:grid-cols-[280px_1fr] md:gap-16">
            <div>
              <Image
                src={c.about.photoUrl}
                alt={c.about.name}
                width={400}
                height={400}
                className="mb-6 aspect-square w-[200px] rounded-[14px] object-cover object-top shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              />
              <div className="font-serif text-[28px] font-medium tracking-[-0.02em] text-ink">
                {c.about.name}
              </div>
              {c.about.role && (
                <div className="mt-1 text-sm text-ink-soft">{c.about.role}</div>
              )}
              <ul className="mt-8">
                {c.about.credits.map((credit) => (
                  <li
                    key={credit.label}
                    className="flex items-baseline justify-between border-t border-line py-3 text-[13px] text-ink-soft"
                  >
                    <span>{credit.label}</span>
                    <span className="font-serif text-lg font-medium italic text-accent">
                      {credit.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              {c.about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={`mb-[18px] text-[18px] leading-[1.6] ${
                    i === c.about.paragraphs.length - 1
                      ? "text-ink-soft"
                      : "text-ink"
                  }`}
                >
                  <Accent text={para} />
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-line bg-surface p-8 shadow-[0_1px_2px_rgba(0,0,0,0.02)] sm:p-12">
            <div className="flex items-center gap-5">
              <Image
                src={c.about.photoUrl}
                alt={c.about.name}
                width={400}
                height={400}
                className="aspect-square w-[88px] shrink-0 rounded-[14px] object-cover object-top shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:w-[104px]"
              />
              <div>
                <div className="font-serif text-[26px] leading-tight font-medium tracking-[-0.02em] text-ink sm:text-[28px]">
                  {c.about.name}
                </div>
                {c.about.role && (
                  <div className="mt-1 text-sm text-ink-soft">
                    {c.about.role}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-7 border-t border-line pt-7">
              {c.about.paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={`mb-[18px] max-w-[68ch] text-[18px] leading-[1.6] last:mb-0 ${
                    i === c.about.paragraphs.length - 1
                      ? "text-ink-soft"
                      : "text-ink"
                  }`}
                >
                  <Accent text={para} />
                </p>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ---- Final call-to-action (full-width band with a second card) ---- */}
      <section className="border-y border-line bg-surface px-6 py-20 text-center sm:py-28">
        <div className="mb-4">
          <Label text={c.finalCta.label} />
        </div>
        <h2 className="mx-auto mb-4 max-w-[600px] font-serif text-[clamp(28px,3.5vw,42px)] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
          <Accent text={c.finalCta.heading} />
        </h2>
        <p className="mx-auto mb-10 max-w-[520px] text-[18px] text-ink-soft">
          <Accent text={c.finalCta.sub} />
        </p>
        <WorkshopCard form={c.form} {...handlers} />
      </section>

      {/* ---- Footer ---- */}
      <footer className="px-6 py-10 text-center text-[13px] text-ink-faint">
        {c.footerLines.map((line, i) => (
          <p key={i} className="mb-1.5">
            {line}
          </p>
        ))}
      </footer>
    </div>
  );
}
