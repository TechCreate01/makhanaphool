"use client";

import { useState } from "react";
import { countries } from "@/lib/shipping";

type Mode = "contact" | "corporate";

const businessEmail = "hello@makhanaphool.com";

export function EnquiryForm({ mode = "contact" }: { mode?: Mode }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prepared, setPrepared] = useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const field = (name: string) => ({
    name,
    value: values[name] ?? "",
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: "" }));
    },
  });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    const required = mode === "corporate" ? ["name", "company", "email", "quantity", "country"] : ["name", "email", "message"];
    required.forEach((key) => {
      if (!values[key]?.trim()) nextErrors[key] = "This field is required.";
    });
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (mode === "corporate" && values.quantity && Number(values.quantity) < 1) {
      nextErrors.quantity = "Enter a quantity of at least 1.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const subject =
      mode === "corporate"
        ? `Corporate gifting enquiry — ${values.company}`
        : `Website enquiry — ${values.subject || "General"}`;

    const body =
      mode === "corporate"
        ? [
            `Name: ${values.name}`,
            `Company: ${values.company}`,
            `Email: ${values.email}`,
            `Phone: ${values.phone || "—"}`,
            `Quantity required: ${values.quantity}`,
            `Destination country: ${values.country}`,
            "",
            "Customisation requirements:",
            values.requirements || "—",
          ].join("\n")
        : [
            `Name: ${values.name}`,
            `Email: ${values.email}`,
            `Subject: ${values.subject || "General"}`,
            "",
            values.message,
          ].join("\n");

    try {
      const key = "mp_enquiries_v1";
      const list = JSON.parse(window.localStorage.getItem(key) ?? "[]") as unknown[];
      list.push({ mode, subject, body, createdAt: new Date().toISOString() });
      window.localStorage.setItem(key, JSON.stringify(list));
    } catch {
      /* ignore storage failures */
    }

    setPrepared({ subject, body });
  }

  if (prepared) {
    const mailto = `mailto:${businessEmail}?subject=${encodeURIComponent(prepared.subject)}&body=${encodeURIComponent(prepared.body)}`;
    return (
      <div className="rounded-2xl border hairline bg-paper p-6">
        <p className="eyebrow text-olive">Ready to send</p>
        <h2 className="mt-3 font-display text-2xl font-bold tracking-tight">One last step.</h2>
        <p className="mt-2 max-w-md text-[13px] leading-relaxed text-forest/60">
          This preview has no email backend, so your enquiry is composed and ready in your email app.
          Send it to {businessEmail} and we will reply within two business days.
        </p>
        <pre className="mt-5 max-h-64 overflow-auto rounded-xl bg-cream p-4 text-[11px] leading-relaxed whitespace-pre-wrap text-forest/70">
          {prepared.body}
        </pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={mailto} className="btn btn-primary">Open email app</a>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(prepared.body).then(
                () => setCopied(true),
                () => setCopied(false),
              );
            }}
            className="btn btn-outline"
          >
            {copied ? "Copied" : "Copy details"}
          </button>
          <button
            onClick={() => {
              setPrepared(null);
              setValues({});
            }}
            className="text-[10px] font-semibold tracking-[0.14em] text-forest/40 uppercase hover:text-forest"
          >
            Start again
          </button>
        </div>
        <p className="mt-4 text-[10px] leading-relaxed text-forest/35">
          Connect a transactional email provider (e.g. Resend) to route enquiries directly to your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" error={errors.name}>
          <input {...field("name")} className={inputClass(errors.name)} autoComplete="name" placeholder="Jane Smith" />
        </Field>
        {mode === "corporate" ? (
          <Field label="Company" error={errors.company}>
            <input {...field("company")} className={inputClass(errors.company)} autoComplete="organization" placeholder="Company name" />
          </Field>
        ) : (
          <Field label="Email address" error={errors.email}>
            <input {...field("email")} type="email" className={inputClass(errors.email)} autoComplete="email" placeholder="you@example.com" />
          </Field>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {mode === "corporate" && (
          <Field label="Email address" error={errors.email}>
            <input {...field("email")} type="email" className={inputClass(errors.email)} autoComplete="email" placeholder="you@company.com" />
          </Field>
        )}
        <Field label={mode === "corporate" ? "Phone (optional)" : "Subject"}>
          {mode === "corporate" ? (
            <input {...field("phone")} type="tel" className={inputClass()} autoComplete="tel" placeholder="+1 555 000 0000" />
          ) : (
            <input {...field("subject")} className={inputClass()} placeholder="Order, product or press" />
          )}
        </Field>
      </div>

      {mode === "corporate" && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Quantity required" error={errors.quantity}>
              <input {...field("quantity")} type="number" min={1} className={inputClass(errors.quantity)} placeholder="e.g. 50" />
            </Field>
            <Field label="Destination country" error={errors.country}>
              <select {...field("country")} className={inputClass(errors.country)}>
                <option value="" disabled>Select a country</option>
                {countries.map((c) => (
                  <option key={c.code} value={c.name}>{c.name}</option>
                ))}
                <option value="Other">Other</option>
              </select>
            </Field>
          </div>
          <Field label="Customisation requirements">
            <textarea {...field("requirements")} rows={4} className={inputClass()} placeholder="Branding, flavour mix, packaging, delivery dates…" />
          </Field>
        </>
      )}

      {mode === "contact" && (
        <Field label="Message" error={errors.message}>
          <textarea {...field("message")} rows={5} className={inputClass(errors.message)} placeholder="How can we help?" />
        </Field>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button type="submit" className="btn btn-primary">
          {mode === "corporate" ? "Prepare enquiry" : "Prepare message"}
        </button>
        <p className="text-[10px] leading-relaxed text-forest/35">
          We use your details only to answer your enquiry. See our privacy policy.
        </p>
      </div>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-semibold tracking-[0.14em] text-forest/50 uppercase">{label}</span>
      {children}
      {error && <span className="mt-1 block text-[11px] text-[#9a3f2a]">{error}</span>}
    </label>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-xl border bg-paper px-4 py-3 text-sm text-charcoal outline-none transition placeholder:text-forest/30 focus:border-forest/60 ${
    error ? "border-[#b4543c]" : "hairline"
  }`;
}
