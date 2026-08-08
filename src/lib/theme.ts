// ---------------------------------------------------------------------------
// PER-FUNNEL THEMING
// ---------------------------------------------------------------------------
// Every funnel page renders in the platform's default brand (The Live Event
// Studio) unless its funnel sets a `theme` in src/config/clients.ts. A theme
// overrides the brand colours/fonts for that funnel's pages only — so a
// client's funnel looks like THE CLIENT, not like LES.
// ---------------------------------------------------------------------------

import type { CSSProperties } from "react";

export type FunnelTheme = {
  bg?: string; // page background
  surface?: string; // card background
  ink?: string; // main text + headings
  inkSoft?: string; // secondary text
  inkFaint?: string; // faint text (labels, footers)
  line?: string; // hairline borders
  accent?: string; // buttons, accent words, labels
  accentStrong?: string; // accent hover / darker accent
  accentSoft?: string; // soft accent tint (pills, quote backgrounds)
  serifFont?: string; // headline font stack
  sansFont?: string; // body font stack
};

// Which CSS variable each theme setting drives.
const CSS_VARS: Record<keyof FunnelTheme, string> = {
  bg: "--bg",
  surface: "--surface",
  ink: "--ink",
  inkSoft: "--ink-soft",
  inkFaint: "--ink-faint",
  line: "--line",
  accent: "--accent",
  accentStrong: "--accent-strong",
  accentSoft: "--accent-soft",
  serifFont: "--font-serif",
  sansFont: "--font-sans",
};

// Turn a theme into inline CSS variables for a page wrapper. Everything
// inside that wrapper then picks up the client's colours automatically.
export function themeToStyle(theme?: FunnelTheme): CSSProperties {
  if (!theme) return {};
  const style: Record<string, string> = {};
  for (const [key, value] of Object.entries(theme)) {
    const cssVar = CSS_VARS[key as keyof FunnelTheme];
    if (cssVar && value) style[cssVar] = value;
  }
  return style as CSSProperties;
}
