"use client";

import { useState } from "react";

const EMPTY_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Required";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid email";
  if (!form.subject.trim()) errors.subject = "Required";
  if (!form.message.trim()) errors.message = "Required";
  else if (form.message.trim().length < 10)
    errors.message = "Say a little more";
  return errors;
}

export default function GetInTouch() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    // Simulated send — this is a front-end-only demo form.
    // Swap this block for a real call to your email/API provider
    // (e.g. Resend, Formspree, a Next.js route handler) when ready.
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      setForm(EMPTY_FORM);
    }, 900);
  };

  return (
    <section className="px-6 pt-32 pb-24">
      <div className="max-w-[720px] mx-auto">
        <span className="block text-xs tracking-[0.35em] uppercase text-taupe mb-4">
          ⚜ Get In Touch ⚜
        </span>
        <h1 className="font-serif italic text-3xl md:text-4xl text-cream mb-4">
          Let&rsquo;s Talk
        </h1>
        <p className="text-sm text-bone/70 leading-relaxed mb-12 max-w-[52ch]">
          Questions about a book, a poster order, press requests, or just
          want to say hello — drop a note below and I&rsquo;ll get back to
          you as soon as I can.
        </p>

        {sent ? (
          <div className="rounded-2xl border border-bronze/50 bg-obsidian-deep/40 px-6 py-10 text-center animate-contentFade">
            <h2 className="font-serif italic text-2xl text-cream mb-3">
              Message Sent
            </h2>
            <p className="text-sm text-bone/70 mb-8">
              Thank you for reaching out. I&rsquo;ll reply to your email as
              soon as I can.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="inline-flex px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 transition-colors duration-300"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Field label="Name" error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={handleChange("name")}
                  className={inputClass(errors.name)}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange("email")}
                  className={inputClass(errors.email)}
                />
              </Field>
            </div>

            <Field label="Subject" error={errors.subject}>
              <input
                type="text"
                value={form.subject}
                onChange={handleChange("subject")}
                className={inputClass(errors.subject)}
              />
            </Field>

            <Field label="Message" error={errors.message}>
              <textarea
                rows={5}
                value={form.message}
                onChange={handleChange("message")}
                className={`${inputClass(errors.message)} resize-none`}
              />
            </Field>

            <button
              type="submit"
              disabled={submitting}
              className="self-start mt-2 inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.2em] uppercase bg-crimson text-cream rounded-full hover:bg-crimson/85 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-300"
            >
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] tracking-[0.2em] uppercase text-taupe">
        {label}
      </span>
      {children}
      {error && <span className="text-[11px] text-crimson">{error}</span>}
    </label>
  );
}

function inputClass(error) {
  return `bg-transparent border-b ${
    error ? "border-crimson" : "border-bronze/50"
  } px-1 py-2 text-sm text-bone focus:outline-none focus:border-cream transition-colors duration-300`;
}