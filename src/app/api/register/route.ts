// ---------------------------------------------------------------------------
// REGISTRATION API ROUTE  (runs on the SERVER, never in the visitor's browser)
// ---------------------------------------------------------------------------
// The browser form sends name + email + UTMs here. This code adds the person
// to MailerLite using the secret API key, which stays safely on the server.
// ---------------------------------------------------------------------------

import { NextResponse } from "next/server";
import { getFunnel } from "@/config/clients";
import { UTM_KEYS } from "@/lib/utm";

export async function POST(request: Request) {
  const apiKey = process.env.MAILERLITE_API_KEY;

  // Safety check: make sure the secret key is configured on the server.
  if (!apiKey) {
    console.error("MAILERLITE_API_KEY is not set.");
    return NextResponse.json(
      { error: "The server is not configured yet. Please try again later." },
      { status: 500 }
    );
  }

  // Read the data the browser sent us.
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const name = String(body.name ?? "").trim();

  if (!email) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }

  // Which funnel did this registration come from? That decides which
  // MailerLite group the person is added to.
  const funnel = getFunnel(String(body.funnel ?? ""));
  if (!funnel) {
    return NextResponse.json({ error: "Unknown funnel." }, { status: 400 });
  }

  // Build the "fields" object MailerLite expects: the name plus any UTM tags
  // that were present.
  // WhatsApp number. The form marks it required; the server stays lenient so
  // dropping `required` from the input is the only change needed to make it
  // optional again.
  const phone = String(body.phone ?? "").trim();

  const fields: Record<string, string> = { name };
  if (phone) fields.phone = phone;
  for (const key of UTM_KEYS) {
    const value = body[key];
    if (value) fields[key] = String(value);
  }

  // Assemble the request for MailerLite.
  const mailerlitePayload: Record<string, unknown> = { email, fields };
  if (funnel.mailerLiteGroupId) {
    mailerlitePayload.groups = [funnel.mailerLiteGroupId];
  }

  // Send it to MailerLite with the secret key in the header.
  const response = await fetch(
    "https://connect.mailerlite.com/api/subscribers",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(mailerlitePayload),
    }
  );

  if (!response.ok) {
    // Log the real reason on the server (for us), but don't leak details to
    // the visitor's browser.
    const detail = await response.text();
    console.error("MailerLite error:", response.status, detail);
    return NextResponse.json(
      { error: "Sorry, something went wrong. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
