"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The shape of Meta's `fbq` function once its library has loaded.
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

type WindowWithFbq = Window & { fbq?: Fbq; _fbq?: Fbq };

// Meta (Facebook) Pixel. Rendered only on funnels whose config sets a
// `metaPixelId`, so it never loads on the dashboard or other clients' pages.
// Fires PageView on first load AND on in-app navigation (landing → thank-you
// is a client-side route change in Next.js, not a full page reload).
export default function MetaPixel({ pixelId }: { pixelId: string }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!pixelId) return;
    const w = window as WindowWithFbq;

    // Load Meta's base library once, then initialise this pixel.
    if (!w.fbq) {
      const fbq = function (...args: unknown[]) {
        if (fbq.callMethod) {
          fbq.callMethod(...args);
        } else {
          fbq.queue.push(args);
        }
      } as Fbq;
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      w.fbq = fbq;
      w._fbq = fbq;

      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      const first = document.getElementsByTagName("script")[0];
      first?.parentNode?.insertBefore(script, first);

      w.fbq("init", pixelId);
    }

    w.fbq?.("track", "PageView");
  }, [pixelId, pathname]);

  return (
    <noscript>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        height="1"
        width="1"
        style={{ display: "none" }}
        alt=""
        src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
      />
    </noscript>
  );
}
