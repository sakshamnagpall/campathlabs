"use client";

import { FormEvent, useState } from "react";
import { services } from "@/lib/data";

type FormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  phone: "",
  email: "",
  service: "",
  message: "",
};

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    if (!form.name.trim()) return setError("Name is required.");
    if (!/^[0-9+\- ]{8,16}$/.test(form.phone.trim())) return setError("Enter a valid phone number.");
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setError("Enter a valid email address.");
    setError("");
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-[20px] border border-[var(--border)] bg-white p-6 shadow-[0_14px_30px_rgba(192,39,45,0.1)] ${compact ? "" : "md:p-8"}`}
    >
      <div className="grid gap-4">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-semibold text-[var(--text)]">
            Name *
          </label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-[var(--text)]">
            Phone *
          </label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-semibold text-[var(--text)]">
            Email
          </label>
          <input
            id="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
            type="email"
          />
        </div>
        <div>
          <label htmlFor="service" className="mb-1 block text-sm font-semibold text-[var(--text)]">
            Test / Service Interested In
          </label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
          >
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service.id} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-semibold text-[var(--text)]">
            Message
          </label>
          <textarea
            id="message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
          />
        </div>
      </div>
      {error ? <p className="mt-3 text-sm font-semibold text-red-600">{error}</p> : null}
      {submitted ? <p className="mt-3 text-sm font-semibold text-[var(--crimson-deep)]">Submitted successfully. Our team will contact you shortly.</p> : null}
      <button
        type="submit"
        className="mt-5 inline-flex rounded-xl bg-[var(--crimson)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--crimson-deep)]"
      >
        Submit
      </button>
    </form>
  );
}

