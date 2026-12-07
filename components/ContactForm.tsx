"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";

import { formServiceOptions } from "@/content/services";
import { enquirySchema, sendEnquiry, type Enquiry, type EnquiryInput, type FormStatus } from "@/lib/enquiry";

import { controlCls, Field, Honeypot, SelectChevron, SubmitButton } from "./form-fields";

export function ContactForm() {
  const uid = useId();
  const router = useRouter();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { kind: "contact", service: formServiceOptions[0], preferredContact: "Phone" },
    mode: "onTouched",
  });

  const onSubmit = handleSubmit(async (data) => {
    setStatus("submitting");
    setServerError(null);
    const res = await sendEnquiry(data);
    if (res.ok) {
      setStatus("success");
      reset();
      router.push("/thanks/");
    } else {
      setStatus("error");
      setServerError(res.error);
    }
  });


  const id = (n: string) => `${uid}-${n}`;
  const describedBy = (n: keyof EnquiryInput) => (errors[n] ? `${id(n)}-error` : undefined);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={id("title")}
      className="relative grid grid-cols-1 gap-4 rounded-[22px] bg-white p-6 text-ink min-[440px]:grid-cols-2 sm:p-9"
    >
      <div className="col-span-full mb-1 flex flex-col gap-1.5">
        <h2 id={id("title")} className="font-heading text-[28px] tracking-[-0.01em]">
          Send us a message
        </h2>
        <p className="text-sm text-ink-4">We usually reply within one working day.</p>
      </div>
      <input type="hidden" {...register("kind")} />
      <Honeypot {...register("company")} />
      <Field id={id("name")} label="Name" required error={errors.name?.message} tone="light">
        <input
          id={id("name")}
          autoComplete="name"
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
          aria-required
          className={controlCls("light")}
          {...register("name")}
        />
      </Field>
      <Field id={id("phone")} label="Phone" required error={errors.phone?.message} tone="light">
        <input
          id={id("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="07…"
          aria-invalid={!!errors.phone}
          aria-describedby={describedBy("phone")}
          aria-required
          className={controlCls("light")}
          {...register("phone")}
        />
      </Field>
      <Field id={id("email")} label="Email" error={errors.email?.message} tone="light">
        <input
          id={id("email")}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("email")}
          className={controlCls("light")}
          {...register("email")}
        />
      </Field>
      <Field id={id("postcode")} label="Postcode" error={errors.postcode?.message} tone="light">
        <input
          id={id("postcode")}
          autoComplete="postal-code"
          placeholder="TQ…"
          aria-invalid={!!errors.postcode}
          aria-describedby={describedBy("postcode")}
          className={`${controlCls("light")} uppercase placeholder:normal-case`}
          {...register("postcode")}
        />
      </Field>
      <Field id={id("service")} label="Service" tone="light">
        <div className="relative">
          <select id={id("service")} className={`${controlCls("light")} appearance-none pr-10`} {...register("service")}>
            {formServiceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <SelectChevron tone="light" />
        </div>
      </Field>
      <Field id={id("preferred")} label="Preferred contact" tone="light">
        <div className="relative">
          <select
            id={id("preferred")}
            className={`${controlCls("light")} appearance-none pr-10`}
            {...register("preferredContact")}
          >
            <option>Phone</option>
            <option>Email</option>
            <option>Either</option>
          </select>
          <SelectChevron tone="light" />
        </div>
      </Field>
      <Field id={id("message")} label="Message" error={errors.message?.message} tone="light" className="col-span-full">
        <textarea
          id={id("message")}
          rows={5}
          placeholder="Tell us about your fire, stove or chimney…"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          className={`${controlCls("light")} resize-y`}
          {...register("message")}
        />
      </Field>
      {serverError && (
        <p className="col-span-full rounded-[10px] border border-error/40 px-4 py-3 text-sm text-error" role="alert">
          {serverError}
        </p>
      )}
      <SubmitButton submitting={status === "submitting" || status === "success"}>Send message</SubmitButton>
    </form>
  );
}
