import "server-only";
import nodemailer from "nodemailer";

import type { Enquiry } from "./enquiry";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function isMailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function transporter() {
  const port = Number(process.env.SMTP_PORT ?? 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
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
    ["Message", e.message],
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

  await transporter().sendMail({
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to: process.env.MAIL_TO ?? "peter@torbaysweeps.co.uk",
    replyTo: e.email ? { name: e.name, address: e.email } : undefined,
    subject: `${label}: ${e.name}${e.service ? ` – ${e.service}` : ""}${e.postcode ? ` (${e.postcode})` : ""}`,
    text,
    html,
  });
}
