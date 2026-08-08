"use client";

import { useEffect, useState } from "react";

export type Timing = {
  date: string;
  meta: string;
  startUtc: string;
  // List these WEST TO EAST. The last one is treated as the canonical time and
  // is what shows before the browser reports the visitor's own timezone.
  zones: { label: string; time: string; tz: string }[];
  ctaLabel: string;
  stats?: { value: string; label: string }[];
};

// Volume proof, full width, sits above the time card and the form.
export function StatsStrip({
  stats,
}: {
  stats: { value: string; label: string }[];
}) {
  return (
    <div className="mx-auto mt-8 grid max-w-[940px] grid-cols-2 gap-x-3 gap-y-6 px-6 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="text-center">
          <span className="block font-serif text-[30px] leading-none font-medium italic text-accent">
            {s.value}
          </span>
          <span className="mt-1.5 block text-[13px] leading-snug text-ink-soft">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function TimeBlock({ timing }: { timing: Timing }) {
  // Detected after mount, never during render, so the server and the first
  // client render produce identical HTML and React doesn't complain.
  const [tz, setTz] = useState<string | null>(null);

  useEffect(() => {
    try {
      setTz(Intl.DateTimeFormat().resolvedOptions().timeZone || null);
    } catch {
      // Very old browser. The canonical time below still renders.
    }
  }, []);

  const canonical = timing.zones[timing.zones.length - 1];
  const mine = tz ? timing.zones.find((z) => z.tz === tz) : undefined;

  // What goes in the big line. Before the browser answers, and for anyone we
  // can't place, this is the canonical zone.
  let bigTime = canonical.time;
  let bigNote = canonical.label;

  if (mine) {
    bigTime = mine.time;
    bigNote = mine.label;
  } else if (tz) {
    try {
      const f = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        weekday: "long",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(new Date(timing.startUtc));
      // "Thursday, August 13 at 7:00 AM GMT+7" -> big line + note
      const at = f.lastIndexOf(" at ");
      if (at > 0) {
        bigTime = f.slice(at + 4);
        bigNote = f.slice(0, at);
      } else {
        bigTime = f;
        bigNote = "";
      }
    } catch {
      // Keep the canonical fallback.
    }
  }

  return (
    <div className="w-full rounded-2xl border border-line/70 bg-transparent p-6 sm:p-8">
      <div className="font-serif text-[22px] font-medium tracking-[-0.015em] text-ink">
        {timing.date}
      </div>
      <div className="text-[13px] text-ink-faint">{timing.meta}</div>

      {/* The one line that decides whether someone can attend. */}
      <div className="mt-5 border-t border-line pt-5">
        <div className="text-[11px] font-medium tracking-[0.06em] text-ink-faint uppercase">
          {tz && !mine ? "Your local time" : "Your time"}
        </div>
        <div className="mt-1 font-serif text-[34px] leading-[1.05] font-medium tracking-[-0.02em] text-ink">
          {bigTime}
        </div>
        {bigNote && (
          <div className="mt-1 text-[14px] text-ink-soft">{bigNote}</div>
        )}
      </div>

      {/* Everyone else's, deliberately quiet. */}
      <div className="mt-5 border-t border-line pt-4">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
          {timing.zones.map((z) => (
            <li
              key={z.label}
              className={`flex items-baseline justify-between text-[13px] ${
                mine && mine.tz === z.tz
                  ? "font-medium text-accent"
                  : "text-ink-faint"
              }`}
            >
              <span className="truncate pr-2">
                {z.label.replace(/\s*\(.*\)$/, "")}
              </span>
              <span className="shrink-0">{z.time}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
