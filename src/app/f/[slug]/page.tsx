// ---------------------------------------------------------------------------
// DYNAMIC FUNNEL PAGE — serves EVERY funnel in src/config/clients.ts.
// The [slug] folder name means the address is  /f/<slug> , e.g.
// /f/signature-talk-workshop. Unknown slugs show a "not found" page.
// ---------------------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFunnel, getAllFunnels, getThankYouPath } from "@/config/clients";
import { themeToStyle } from "@/lib/theme";
import RegistrationFlow from "@/components/RegistrationFlow";
import MetaPixel from "@/components/MetaPixel";

type Params = { params: Promise<{ slug: string }> };

// Tell Next.js every funnel address that exists (so it can pre-build them).
export function generateStaticParams() {
  return getAllFunnels().map(({ funnel }) => ({ slug: funnel.slug }));
}

// Browser-tab title and description, per funnel.
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const funnel = getFunnel(slug);
  if (!funnel) return { title: "Not found" };
  return {
    title: funnel.content.pageTitle,
    description: funnel.content.hero.headline.replace(/\*/g, ""),
  };
}

export default async function FunnelPage({ params }: Params) {
  const { slug } = await params;
  const funnel = getFunnel(slug);
  if (!funnel) notFound();

  return (
    <main
      style={themeToStyle(funnel.theme)}
      className="min-h-screen bg-bg text-ink"
    >
      {funnel.metaPixelId && <MetaPixel pixelId={funnel.metaPixelId} />}
      <RegistrationFlow
        slug={funnel.slug}
        content={funnel.content}
        thankYouPath={getThankYouPath(funnel)}
        rootDomains={funnel.vanitySlug ? undefined : funnel.customDomains}
      />
    </main>
  );
}
