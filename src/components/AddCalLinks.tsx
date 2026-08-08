// AddCal "Add to Calendar" links.
//
// These are plain hyperlinks, so no script, no shadow DOM, and the page's own
// styling applies. AddCal has RSVP enabled on the event, so each link goes to
// the event page first rather than handing out the joining details.

const PROVIDERS = [
  { key: "google", label: "Google" },
  { key: "apple", label: "Apple" },
  { key: "outlook", label: "Outlook" },
  { key: "office365", label: "Office" },
  { key: "yahoo", label: "Yahoo" },
  { key: "ics", label: "ICS" },
] as const;

export default function AddCalLinks({
  eventId,
  label = "Add to calendar",
  base = "addcal.co",
}: {
  eventId: string;
  label?: string;
  base?: string;
}) {
  return (
    <div className="text-center">
      <p className="mb-2.5 text-[11px] font-medium tracking-[0.08em] text-ink-faint uppercase">
        {label}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        {PROVIDERS.map((p) => (
          <a
            key={p.key}
            href={`https://${base}/e/${eventId}/${p.key}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-accent-soft px-3.5 py-2 text-[13px] font-medium text-accent-strong transition-colors hover:bg-accent hover:text-white"
          >
            {p.label}
          </a>
        ))}
      </div>
    </div>
  );
}
