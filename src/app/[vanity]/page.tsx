// ---------------------------------------------------------------------------
// TOP-LEVEL VANITY ADDRESSES — e.g. /st-workshop and /st-workshop-thankyou.
// Serves any funnel that has a `vanitySlug` in src/config/clients.ts.
// "<vanity>" shows the landing page; "<vanity>-thankyou" shows the thank-you.
// Static pages (/dashboard, /f/...) always win over this route.
// ---------------------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllFunnels,
  getFunnelByVanity,
  getThankYouPath,
  type Funnel,
} from "@/config/clients";
import { themeToStyle } from "@/lib/theme";
import RegistrationFlow from "@/components/RegistrationFlow";
import ThankYou from "@/components/ThankYou";
import MetaPixel from "@/components/MetaPixel";

type Params = { params: Promise<{ vanity: string }> };

const THANKYOU_SUFFIX = "-thankyou";

// Work out which funnel (and which of its two pages) an address refers to.
function resolve(
  vanity: string
): { funnel: Funnel; page: "landing" | "thankyou" } | undefined {
  const landing = getFunnelByVanity(vanity);
  if (landing) return { funnel: landing, page: "landing" };

  if (vanity.endsWith(THANKYOU_SUFFIX)) {
    const base = vanity.slice(0, -THANKYOU_SUFFIX.length);
    const funnel = getFunnelByVanity(base);
    if (funnel) return { funnel, page: "thankyou" };
  }
  return undefined;
}

// Tell Next.js every vanity address that exists.
export function generateStaticParams() {
  return getAllFunnels()
    .filter(({ funnel }) => funnel.vanitySlug)
    .flatMap(({ funnel }) => [
      { vanity: funnel.vanitySlug! },
      { vanity: `${funnel.vanitySlug!}${THANKYOU_SUFFIX}` },
    ]);
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { vanity } = await params;
  const match = resolve(vanity);
  if (!match) return { title: "Not found" };
  return match.page === "landing"
    ? {
        title: match.funnel.content.pageTitle,
        description: match.funnel.content.hero.headline.replace(/\*/g, ""),
      }
    : { title: match.funnel.content.thankYou.pageTitle };
}

export default async function VanityPage({ params }: Params) {
  const { vanity } = await params;
  const match = resolve(vanity);
  if (!match) notFound();

  return (
    <main
      style={themeToStyle(match.funnel.theme)}
      className="min-h-screen bg-bg text-ink"
    >
      {match.funnel.metaPixelId && (
        <MetaPixel pixelId={match.funnel.metaPixelId} />
      )}
      {match.page === "landing" ? (
        <RegistrationFlow
          slug={match.funnel.slug}
          content={match.funnel.content}
          thankYouPath={getThankYouPath(match.funnel)}
        />
      ) : (
        <ThankYou content={match.funnel.content} />
      )}
    </main>
  );
}
