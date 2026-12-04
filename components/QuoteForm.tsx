"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { formServiceOptions } from "@/content/services";
import { site } from "@/content/site";
import { enquirySchema, sendEnquiry, type Enquiry, type EnquiryInput, type FormStatus } from "@/lib/enquiry";

import { controlCls, Field, Honeypot, SelectChevron, SubmitButton } from "./form-fields";

export function QuoteForm({ defaultService }: { defaultService?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { kind: "quote", service: defaultService ?? formServiceOptions[0] },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (data) => {
    setStatus("submitting");
    setServerError(null);
    const res = await sendEnquiry(data);
    if (res.ok) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
      setServerError(res.error);
    }
  });

  if (status === "success") {
    return (
      <div className="flex flex-col gap-3.5 rounded-[20px] border border-brand bg-panel p-8 sm:p-10" role="status">
        <div className="grid size-12 place-items-center rounded-full bg-brand text-[22px] font-bold text-[#111]" aria-hidden>
          ✓
        </div>
        <h3 className="font-heading text-2xl">Thanks — we’ll be in touch.</h3>
        <p className="text-[15px] leading-relaxed font-light text-muted-dark">We usually reply within one working day.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="self-start text-sm font-medium text-brand hover:text-brand-hover"
        >
          Send another request
        </button>
      </div>
    );
  }

  const id = (n: string) => `${uid}-${n}`;
  const describedBy = (n: keyof EnquiryInput) => (errors[n] ? `${id(n)}-error` : undefined);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Request a free quote"
      className="relative grid grid-cols-1 gap-3.5 rounded-[20px] border border-panel-border bg-panel p-6 sm:grid-cols-2 sm:p-8"
    >
      <input type="hidden" {...register("kind")} />
      <Honeypot {...register("company")} />
      <Field id={id("name")} label="Name" required error={errors.name?.message} tone="dark">
        <input
          id={id("name")}
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
          aria-required
          className={controlCls("dark")}
          {...register("name")}
        />
      </Field>
      <Field id={id("phone")} label="Phone" required error={errors.phone?.message} tone="dark">
        <input
          id={id("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="07…"
          aria-invalid={!!errors.phone}
          aria-describedby={describedBy("phone")}
          aria-required
          className={controlCls("dark")}
          {...register("phone")}
        />
      </Field>
      <Field id={id("postcode")} label="Postcode" error={errors.postcode?.message} tone="dark">
        <input
          id={id("postcode")}
          autoComplete="postal-code"
          placeholder="TQ…"
          aria-invalid={!!errors.postcode}
          aria-describedby={describedBy("postcode")}
          className={`${controlCls("dark")} uppercase placeholder:normal-case`}
          {...register("postcode")}
        />
      </Field>
      <Field id={id("service")} label="Service" tone="dark">
        <div className="relative">
          <select id={id("service")} className={`${controlCls("dark")} appearance-none pr-10`} {...register("service")}>
            {formServiceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <SelectChevron tone="dark" />
        </div>
      </Field>
      {serverError && (
        <p className="col-span-full rounded-[10px] border border-error-dark/40 px-4 py-3 text-sm text-error-dark" role="alert">
          {serverError}
        </p>
      )}
      <SubmitButton submitting={status === "submitting"}>Request my free quote</SubmitButton>
      <p className="col-span-full text-center text-[13px] text-faint-dark">
        Prefer to talk? Call{" "}
        <a href={site.phoneHref} className="text-brand underline underline-offset-2 hover:text-brand-hover">
          {site.phone}
        </a>
      </p>
    </form>
  );
}
