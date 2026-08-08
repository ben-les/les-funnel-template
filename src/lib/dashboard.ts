// ---------------------------------------------------------------------------
// DASHBOARD DATA  (runs on the SERVER only — uses the secret API key)
// ---------------------------------------------------------------------------
// Reads your registrants out of MailerLite and summarises them for the
// dashboard page: a total, a breakdown by source and by campaign, and a list
// of the most recent signups.
// ---------------------------------------------------------------------------

import { UTM_KEYS } from "@/lib/utm";

const BASE = "https://connect.mailerlite.com/api";

export type Registration = {
  email: string;
  name: string;
  subscribedAt: string;
  utms: Record<string, string>;
};

export type Breakdown = { key: string; count: number };

export type DashboardData = {
  total: number;
  bySource: Breakdown[];
  byCampaign: Breakdown[];
  recent: Registration[];
};

async function mailerliteGet(path: string) {
  const res = await fetch(`${BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.MAILERLITE_API_KEY}`,
      Accept: "application/json",
    },
    cache: "no-store", // always fetch fresh numbers
  });
  if (!res.ok) {
    throw new Error(`MailerLite request failed (${res.status}).`);
  }
  return res.json();
}

// Just the number of active subscribers in a group — used by the overview
// page, where we want a quick count without downloading every registrant.
export async function getGroupCount(groupId: string): Promise<number> {
  const data = await mailerliteGet(`/groups/${groupId}`);
  return data.data?.active_count ?? 0;
}

// Turn a list of registrations into a sorted "value -> count" breakdown for a
// given UTM key. Missing values are grouped under "(none)".
function breakdownBy(rows: Registration[], key: string): Breakdown[] {
  const counts = new Map<string, number>();
  for (const row of rows) {
    const value = row.utms[key] || "(none)";
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([k, count]) => ({ key: k, count }))
    .sort((a, b) => b.count - a.count);
}

export async function getDashboardData(
  groupId: string
): Promise<DashboardData> {
  const registrations: Registration[] = [];

  // Page through all subscribers in the group (cursor-based paging).
  let cursor: string | null = null;
  let pages = 0;
  do {
    const params = new URLSearchParams({ limit: "100" });
    if (cursor) params.set("cursor", cursor);

    const data = await mailerliteGet(
      `/groups/${groupId}/subscribers?${params.toString()}`
    );

    for (const sub of data.data ?? []) {
      const utms: Record<string, string> = {};
      for (const key of UTM_KEYS) {
        const value = sub.fields?.[key];
        if (value) utms[key] = String(value);
      }
      registrations.push({
        email: sub.email,
        name: sub.fields?.name ?? "",
        subscribedAt: sub.subscribed_at ?? sub.created_at ?? "",
        utms,
      });
    }

    cursor = data.meta?.next_cursor ?? null;
    pages += 1;
  } while (cursor && pages < 50); // safety cap: up to 5,000 registrants

  const recent = [...registrations]
    .sort((a, b) => b.subscribedAt.localeCompare(a.subscribedAt))
    .slice(0, 25);

  return {
    total: registrations.length,
    bySource: breakdownBy(registrations, "utm_source"),
    byCampaign: breakdownBy(registrations, "utm_campaign"),
    recent,
  };
}
