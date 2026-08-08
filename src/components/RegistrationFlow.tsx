"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { FunnelContent } from "@/config/clients";
import LandingPage from "@/components/LandingPage";
import { readUtmsFromUrl } from "@/lib/utm";

type RegistrationFlowProps = {
  // Which funnel this page belongs to — sent with each registration so the
  // server knows which MailerLite group to use.
  slug: string;
  content: FunnelContent;
  // Where to send the visitor after a successful registration
  // (e.g. "/st-workshop-thankyou").
  thankYouPath: string;
  // Domains where this funnel is served at the ROOT ("/") — on those, its
  // thank-you page lives at "/thanks" instead of `thankYouPath`.
  rootDomains?: string[];
};

export default function RegistrationFlow({
  slug,
  content,
  thankYouPath,
  rootDomains,
}: RegistrationFlowProps) {
  const router = useRouter();

  // UI state: mid-submit? errored?
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // The UTM tracking tags captured from the URL when the page loaded.
  const [utms, setUtms] = useState<Record<string, string>>({});

  // Read the UTM tags out of the address bar once, right after the page loads.
  useEffect(() => {
    setUtms(readUtmsFromUrl());
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the browser's default full-page reload

    // Grab everything in the form at once — name, email, AND the hidden
    // UTM fields — plus which funnel this is.
    const payload = {
      ...Object.fromEntries(new FormData(e.currentTarget)),
      funnel: slug,
    };

    setError("");
    setSubmitting(true);

    try {
      // Send it to our own server route, which forwards it to MailerLite.
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      // Registration CONFIRMED by the server. This is the only correct moment
      // to tell Meta a Lead happened: not on button click (fires on failed
      // submits too) and not on the thank-you page's PageView (fires again on
      // every refresh, bookmark, or shared link). One registration, one Lead.
      // Does nothing on funnels without a `metaPixelId`.
      const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void })
        .fbq;
      fbq?.("track", "Lead");

      // Success — send the visitor to the thank-you page. On a domain where
      // this funnel sits at the root, that's "/thanks" on the same domain.
      const atDomainRoot = (rootDomains ?? []).some(
        (domain) =>
          domain.toLowerCase() === window.location.hostname.toLowerCase()
      );
      router.push(atDomainRoot ? "/thanks" : thankYouPath);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
      setSubmitting(false);
    }
  }

  return (
    <LandingPage
      content={content}
      onSubmit={handleSubmit}
      submitting={submitting}
      error={error}
      utms={utms}
    />
  );
}
