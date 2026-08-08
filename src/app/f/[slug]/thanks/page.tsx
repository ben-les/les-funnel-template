// ---------------------------------------------------------------------------
// THANK-YOU PAGE for funnels without a vanity address:  /f/<slug>/thanks
// ---------------------------------------------------------------------------

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllFunnels, getFunnel } from "@/config/clients";
import { themeToStyle } from "@/lib/theme";
import ThankYou from "@/components/ThankYou";
import MetaPixel from "@/components/MetaPixel";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllFunnels().map(({ funnel }) => ({ slug: funnel.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const funnel = getFunnel(slug);
  if (!funnel) return { title: "Not found" };
  return { title: funnel.content.thankYou.pageTitle };
}

export default async function FunnelThanksPage({ params }: Params) {
  const { slug } = await params;
  const funnel = getFunnel(slug);
  if (!funnel) notFound();

  return (
    <main
      style={themeToStyle(funnel.theme)}
      className="min-h-screen bg-bg text-ink"
    >
      {funnel.metaPixelId && <MetaPixel pixelId={funnel.metaPixelId} />}
      <ThankYou content={funnel.content} />
    </main>
  );
}
