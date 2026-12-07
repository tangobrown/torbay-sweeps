import { NextResponse, type NextRequest } from "next/server";

import { enquirySchema } from "@/lib/enquiry";
import { isMailConfigured, sendEnquiryEmail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";

  const limit = rateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages in a short time. Please try again later or give us a call." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  const json = await req.json().catch(() => null);
  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  // Honeypot filled in: pretend it worked so bots don't retry.
  if (parsed.data.company) return NextResponse.json({ ok: true });

  if (!isMailConfigured()) {
    if (process.env.NODE_ENV === "production") {
      console.error("[contact] Postmark is not configured (POSTMARK_SERVER_TOKEN, MAIL_FROM); enquiry not sent.");
      return NextResponse.json(
        { error: "Our form isn’t working right now. Please call or email us instead." },
        { status: 500 },
      );
    }
    console.info("[contact] Postmark not configured (dev). Enquiry:", parsed.data);
    return NextResponse.json({ ok: true });
  }

  try {
    await sendEnquiryEmail(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] Failed to send enquiry email", err);
    return NextResponse.json(
      { error: "We couldn’t send your message. Please try again or give us a call." },
      { status: 502 },
    );
  }
}
