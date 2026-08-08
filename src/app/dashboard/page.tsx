// ---------------------------------------------------------------------------
// DASHBOARD OVERVIEW  —  /dashboard   (password-protected)
// Your funnel OS: quick links to your tools, then every client with their
// funnels and live registration counts. Click a funnel for deep stats.
// ---------------------------------------------------------------------------

import Link from "next/link";
import { clients, getLandingPath } from "@/config/clients";
import { getGroupCount } from "@/lib/dashboard";
import { apps } from "@/config/apps";

// Always load fresh numbers (never cache the dashboard).
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  // Fetch every funnel's registration count (all at the same time).
  const counts = new Map<string, number | null>();
  await Promise.all(
    clients.flatMap((client) =>
      client.funnels.map(async (funnel) => {
        try {
          counts.set(funnel.slug, await getGroupCount(funnel.mailerLiteGroupId));
        } catch {
          counts.set(funnel.slug, null); // show “—” if MailerLite hiccups
        }
      })
    )
  );

  const totalRegistrations = [...counts.values()].reduce<number>(
    (sum, n) => sum + (n ?? 0),
    0
  );
  const totalFunnels = clients.reduce((n, c) => n + c.funnels.length, 0);

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-slate-500">
            {clients.length} client{clients.length === 1 ? "" : "s"} ·{" "}
            {totalFunnels} funnel{totalFunnels === 1 ? "" : "s"} ·{" "}
            {totalRegistrations} registration
            {totalRegistrations === 1 ? "" : "s"}
          </p>
        </header>

        {/* Your tools — quick links to every app in your funnel stack */}
        <section className="mb-10">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Your tools
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {apps.map((app) => (
              <a
                key={app.name}
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50"
              >
                <span className="text-2xl" aria-hidden>
                  {app.emoji}
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-slate-900 group-hover:text-indigo-700">
                    {app.name}
                  </span>
                  {app.description && (
                    <span className="block truncate text-xs text-slate-500">
                      {app.description}
                    </span>
                  )}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Clients and their funnels */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Clients</h2>
          <div className="space-y-6">
            {clients.map((client) => (
              <div
                key={client.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-bold text-slate-900">
                    {client.name}
                  </h3>
                  <span className="text-sm text-slate-500">
                    {client.funnels.length} funnel
                    {client.funnels.length === 1 ? "" : "s"}
                  </span>
                </div>

                <ul className="mt-4 divide-y divide-slate-100">
                  {client.funnels.map((funnel) => {
                    const count = counts.get(funnel.slug);
                    return (
                      <li
                        key={funnel.slug}
                        className="flex items-center justify-between gap-4 py-3"
                      >
                        <div className="min-w-0">
                          <Link
                            href={`/dashboard/f/${funnel.slug}`}
                            className="block truncate font-semibold text-indigo-700 hover:underline"
                          >
                            {funnel.name}
                          </Link>
                          <a
                            href={getLandingPath(funnel)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-slate-500 hover:text-indigo-600 hover:underline"
                          >
                            {getLandingPath(funnel)} ↗
                          </a>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-slate-900">
                            {count ?? "—"}
                          </div>
                          <div className="text-xs text-slate-500">
                            registrations
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
