// ---------------------------------------------------------------------------
// FUNNEL DETAIL PAGE  —  /dashboard/f/<slug>   (password-protected)
// Deep stats for ONE funnel: total, breakdowns, recent registrants.
// ---------------------------------------------------------------------------

import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllFunnels, getFunnel, getLandingPath } from "@/config/clients";
import { getDashboardData } from "@/lib/dashboard";
import BreakdownList from "@/components/BreakdownList";

// Always load fresh numbers (never cache the dashboard).
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export default async function FunnelDetailPage({ params }: Params) {
  const { slug } = await params;
  const funnel = getFunnel(slug);
  if (!funnel) notFound();

  const client = getAllFunnels().find(
    ({ funnel: f }) => f.slug === slug
  )?.client;

  let data;
  try {
    data = await getDashboardData(funnel.mailerLiteGroupId);
  } catch {
    return (
      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h1 className="text-2xl font-bold text-slate-900">{funnel.name}</h1>
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            Couldn&apos;t load registrations from MailerLite right now. Please
            refresh in a moment.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <header className="mb-8">
          <Link
            href="/dashboard"
            className="text-sm font-medium text-indigo-600 hover:underline"
          >
            ← All clients
          </Link>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            {funnel.name}
          </h1>
          <p className="mt-1 text-slate-500">
            {client ? `${client.name} · ` : ""}
            <a
              href={getLandingPath(funnel)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 hover:underline"
            >
              View public page ↗
            </a>
          </p>
        </header>

        {/* Total */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-medium uppercase tracking-wide text-slate-500">
            Total registrations
          </div>
          <div className="mt-1 text-5xl font-bold text-slate-900">
            {data.total}
          </div>
        </div>

        {/* Ad performance (only shows if this funnel has ad campaigns) */}
        {(funnel.adCampaigns?.length ?? 0) > 0 && (
          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              Ad performance
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4 font-medium">Platform</th>
                    <th className="py-2 pr-4 font-medium">Campaign</th>
                    <th className="py-2 pr-4 text-right font-medium">Spend</th>
                    <th className="py-2 pr-4 text-right font-medium">
                      Registrations
                    </th>
                    <th className="py-2 text-right font-medium">
                      Cost / registration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {funnel.adCampaigns!.map((ad) => {
                    const regs =
                      data.byCampaign.find((row) => row.key === ad.campaign)
                        ?.count ?? 0;
                    return (
                      <tr key={ad.campaign} className="border-b border-slate-100">
                        <td className="py-2 pr-4 text-slate-800">
                          {ad.platform}
                        </td>
                        <td className="py-2 pr-4 text-slate-800">
                          {ad.campaign}
                        </td>
                        <td className="py-2 pr-4 text-right text-slate-800">
                          ${ad.spend.toFixed(2)}
                        </td>
                        <td className="py-2 pr-4 text-right text-slate-800">
                          {regs}
                        </td>
                        <td className="py-2 text-right font-semibold text-slate-900">
                          {ad.spend > 0 && regs > 0
                            ? `$${(ad.spend / regs).toFixed(2)}`
                            : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Registrations are matched by utm_campaign. Update spend in
              src/config/clients.ts (or ask Claude).
            </p>
          </div>
        )}

        {/* Breakdowns */}
        <div className="mb-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              By source
            </h2>
            <BreakdownList rows={data.bySource} />
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">
              By campaign
            </h2>
            <BreakdownList rows={data.byCampaign} />
          </div>
        </div>

        {/* Recent registrants */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Recent registrants
          </h2>
          {data.recent.length === 0 ? (
            <p className="text-sm text-slate-500">No registrations yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4 font-medium">Name</th>
                    <th className="py-2 pr-4 font-medium">Email</th>
                    <th className="py-2 pr-4 font-medium">Source</th>
                    <th className="py-2 pr-4 font-medium">Campaign</th>
                    <th className="py-2 font-medium">Registered</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recent.map((r, i) => (
                    <tr key={i} className="border-b border-slate-100">
                      <td className="py-2 pr-4 text-slate-800">
                        {r.name || "—"}
                      </td>
                      <td className="py-2 pr-4 text-slate-800">{r.email}</td>
                      <td className="py-2 pr-4 text-slate-600">
                        {r.utms.utm_source || "—"}
                      </td>
                      <td className="py-2 pr-4 text-slate-600">
                        {r.utms.utm_campaign || "—"}
                      </td>
                      <td className="py-2 text-slate-600">
                        {r.subscribedAt || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
