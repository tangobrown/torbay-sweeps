import "server-only";

import type { Enquiry } from "./enquiry";

const POSTMARK_URL = "https://api.postmarkapp.com/email";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Quote a display name for an address header, e.g. `"Smith, Jo" <jo@example.com>`. */
const formatAddress = (name: string, email: string) => `"${name.replace(/["\\\r\n]/g, "")}" <${email}>`;

export function isMailConfigured() {
  return Boolean(process.env.POSTMARK_SERVER_TOKEN && process.env.MAIL_FROM);
}

export class PostmarkError extends Error {
  constructor(
    readonly status: number,
    readonly errorCode: number | undefined,
    message: string,
  ) {
    super(`Postmark ${status}${errorCode != null ? ` (ErrorCode ${errorCode})` : ""}: ${message}`);
    this.name = "PostmarkError";
  }
}

export async function sendEnquiryEmail(e: Enquiry) {
  const label = e.kind === "quote" ? "Quote request" : "Website message";
  const fields: [string, string][] = [
    ["Name", e.name],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Postcode", e.postcode],
    ["Service", e.service],
    ["Preferred contact", e.preferredContact ?? ""],
    [e.kind === "quote" ? "Further information" : "Message", e.message],
  ].filter(([, v]) => v) as [string, string][];

  const text = `${label} from torbaysweeps.co.uk\n\n` + fields.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<h2 style="font-family:sans-serif">${label} from torbaysweeps.co.uk</h2>` +
    `<table cellpadding="6" style="font-family:sans-serif;font-size:15px;border-collapse:collapse">` +
    fields
      .map(
        ([k, v]) =>
          `<tr><th align="left" valign="top" style="border-bottom:1px solid #eee">${k}</th>` +
          `<td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;

  const res = await fetch(POSTMARK_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Postmark-Server-Token": process.env.POSTMARK_SERVER_TOKEN!,
    },
    body: JSON.stringify({
      From: process.env.MAIL_FROM,
      To: process.env.MAIL_TO || "peter@torbaysweeps.co.uk",
      ReplyTo: e.email ? formatAddress(e.name, e.email) : undefined,
      Subject: `${label}: ${e.name}${e.service ? ` – ${e.service}` : ""}${e.postcode ? ` (${e.postcode})` : ""}`,
      TextBody: text,
      HtmlBody: html,
      Tag: e.kind === "quote" ? "quote-request" : "contact-message",
      MessageStream: process.env.POSTMARK_MESSAGE_STREAM || "outbound",
      TrackOpens: false,
      TrackLinks: "None",
    }),
    signal: AbortSignal.timeout(10_000),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { ErrorCode?: number; Message?: string } | null;
    throw new PostmarkError(res.status, body?.ErrorCode, body?.Message ?? res.statusText);
  }
}
