// Receives the Contact form (name, email, phone, message) and forwards it to Curengo's lead destination.
// The destination is a webhook (CRM, Zapier/Pabbly, Google Apps Script ...) set in the environment:
//   LEAD_WEBHOOK_URL     where to POST the lead (required in production)
//   LEAD_WEBHOOK_SECRET  optional, sent as the X-Webhook-Secret header
// These stay on the server: never put them in NEXT_PUBLIC_ variables or in the browser.

type Lead = { name: string; email: string; phone: string; message: string };

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // bots fill every field, people never see this one
  if (text(body.website, 200)) return Response.json({ ok: true });

  const lead: Lead = {
    name: text(body.name, 120),
    email: text(body.email, 160),
    phone: text(body.phone, 30),
    message: text(body.message, 2000),
  };

  const problems: string[] = [];
  if (lead.name.length < 2) problems.push("name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) problems.push("email");
  if (lead.phone.replace(/\D/g, "").length < 8) problems.push("phone");
  if (problems.length) return Response.json({ error: "invalid", fields: problems }, { status: 422 });

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[demo] LEAD_WEBHOOK_URL not set, lead not forwarded (dev only):", lead);
      return Response.json({ ok: true, delivered: false });
    }
    console.error("[demo] LEAD_WEBHOOK_URL is not set: a lead could not be delivered");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.LEAD_WEBHOOK_SECRET ? { "X-Webhook-Secret": process.env.LEAD_WEBHOOK_SECRET } : {}),
      },
      body: JSON.stringify({ ...lead, source: "curengo.ai/book-a-demo", submittedAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(`webhook answered ${res.status}`);
  } catch (err) {
    console.error("[demo] could not deliver lead:", err);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
