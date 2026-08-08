// ---------------------------------------------------------------------------
// UTM TRACKING TAGS
// ---------------------------------------------------------------------------
// The five tracking parameters we capture from the page URL, e.g.
//   https://your-site.com/?utm_source=facebook&utm_campaign=july-webinar
// ---------------------------------------------------------------------------

export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

// A convenient type meaning "one of the five UTM key strings".
export type UtmKey = (typeof UTM_KEYS)[number];

// Read whichever UTM values are present in the current browser URL.
// Returns an object like { utm_source: "facebook", utm_campaign: "july" }.
export function readUtmsFromUrl(): Record<string, string> {
  // On the server there is no address bar, so return nothing.
  if (typeof window === "undefined") return {};

  const params = new URLSearchParams(window.location.search);
  const result: Record<string, string> = {};

  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) result[key] = value;
  }

  return result;
}
