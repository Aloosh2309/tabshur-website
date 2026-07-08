"use client";
import { useState } from "react";
import { dict, t } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function ContactForm({ locale }: { locale: Locale }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const validate = (): boolean => {
    const errs: Errors = {};
    if (!form.name.trim()) errs.name = t(dict.contact.required, locale);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = t(dict.contact.invalidEmail, locale);
    if (!form.message.trim()) errs.message = t(dict.contact.required, locale);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-3xl bg-chalk-blush/60 p-10 text-center">
        <p className="text-2xl font-bold text-chalk-red">✓</p>
        <p className="mt-3 text-lg font-bold">{t(dict.contact.sent, locale)}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-sm font-bold">{t(dict.contact.name, locale)} *</label>
          <input id="c-name" className="field" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1 text-sm text-chalk-red">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="mb-1.5 block text-sm font-bold">{t(dict.contact.email, locale)} *</label>
          <input id="c-email" type="email" dir="ltr" className="field" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1 text-sm text-chalk-red">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-1.5 block text-sm font-bold">{t(dict.contact.phone, locale)}</label>
          <input id="c-phone" dir="ltr" className="field" value={form.phone} onChange={set("phone")} />
        </div>
        <div>
          <label htmlFor="c-subject" className="mb-1.5 block text-sm font-bold">{t(dict.contact.subject, locale)}</label>
          <input id="c-subject" className="field" value={form.subject} onChange={set("subject")} />
        </div>
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1.5 block text-sm font-bold">{t(dict.contact.message, locale)} *</label>
        <textarea id="c-message" rows={6} className="field" value={form.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="mt-1 text-sm text-chalk-red">{errors.message}</p>}
      </div>
      {status === "error" && <p className="text-sm font-bold text-chalk-red">{t(dict.contact.error, locale)}</p>}
      <button onClick={submit} disabled={status === "sending"} className="btn-primary text-base disabled:opacity-60">
        {status === "sending" ? t(dict.contact.sending, locale) : t(dict.contact.send, locale)}
      </button>
    </div>
  );
}
