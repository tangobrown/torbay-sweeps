import { z } from "zod";

/** Accepts UK landlines and mobiles: 07770 014140, +44 7770 014140, (01803) 123456 … */
export const UK_PHONE = /^(?:\+44|0044|0)\d{9,10}$/;
export const normalisePhone = (v: string) => v.replace(/[\s().-]/g, "");

const optionalText = (max: number) => z.string().trim().max(max).optional().default("");

export const enquirySchema = z.object({
  kind: z.enum(["quote", "contact"]),
  name: z.string().trim().min(1, "Please enter your name").max(100, "That name is too long"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .refine((v) => UK_PHONE.test(normalisePhone(v)), "Please enter a valid UK phone number"),
  email: z
    .string()
    .trim()
    .max(200)
    .optional()
    .default("")
    .refine((v) => v === "" || z.email().safeParse(v).success, "Please enter a valid email address"),
  postcode: z.string().trim().max(10).optional().default("").transform((v) => v.toUpperCase()),
  service: optionalText(80),
  preferredContact: z.enum(["Phone", "Email", "Either"]).optional(),
  message: optionalText(5000),
  /** Honeypot: real people never see or fill this field. */
  company: z.string().optional().default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export type FormStatus = "idle" | "submitting" | "success" | "error";

export async function sendEnquiry(data: EnquiryInput): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const res = await fetch("/api/contact/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    return { ok: false, error: body?.error ?? "Something went wrong. Please try again or give us a call." };
  } catch {
    return { ok: false, error: "We couldn’t send your message. Please check your connection or give us a call." };
  }
}
