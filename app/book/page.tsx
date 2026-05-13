"use client";

import { FormEvent, useState } from "react";
import { services } from "@/lib/data";

type BookingState = {
  name: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  selected: string[];
  homeCollection: boolean;
  message: string;
};

const initialState: BookingState = {
  name: "",
  phone: "",
  email: "",
  preferredDate: "",
  preferredTime: "",
  selected: [],
  homeCollection: true,
  message: "",
};

export default function BookPage() {
  const [form, setForm] = useState<BookingState>(initialState);
  const [error, setError] = useState("");
  const [ok, setOk] = useState(false);

  const toggleService = (service: string) => {
    setForm((current) => ({
      ...current,
      selected: current.selected.includes(service)
        ? current.selected.filter((item) => item !== service)
        : [...current.selected, service],
    }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOk(false);
    if (!form.name.trim()) return setError("Name is required.");
    if (!/^[0-9+\- ]{8,16}$/.test(form.phone.trim())) return setError("Enter a valid phone number.");
    if (!form.preferredDate) return setError("Preferred date is required.");
    if (form.selected.length === 0) return setError("Select at least one test/service.");
    setError("");
    setOk(true);
    setForm(initialState);
  };

  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / Book a Test</p>
          <h1 className="text-5xl">Book a Test</h1>
        </div>
      </section>

      <section className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell">
          <form
            onSubmit={onSubmit}
            className="rounded-[20px] border border-[var(--border)] bg-white p-6 shadow-[0_16px_36px_rgba(192,39,45,0.12)] md:p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-semibold text-[var(--text)]">Name *</label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-[var(--text)]">Phone *</label>
                <input
                  id="phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-semibold text-[var(--text)]">Email</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
                />
              </div>
              <div>
                <label htmlFor="date" className="mb-1 block text-sm font-semibold text-[var(--text)]">Preferred Date *</label>
                <input
                  id="date"
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
                  required
                />
              </div>
              <div>
                <label htmlFor="time" className="mb-1 block text-sm font-semibold text-[var(--text)]">Preferred Time</label>
                <input
                  id="time"
                  type="time"
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
                />
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-sm text-[var(--text)]">
                  <input
                    type="checkbox"
                    checked={form.homeCollection}
                    onChange={(e) => setForm({ ...form, homeCollection: e.target.checked })}
                  />
                  Request home sample collection
                </label>
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className="mb-3 text-sm font-semibold text-[var(--text)]">Select Test / Service *</legend>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <label key={service.id} className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2 text-sm hover:bg-[var(--crimson-pale)]">
                    <input
                      type="checkbox"
                      checked={form.selected.includes(service.name)}
                      onChange={() => toggleService(service.name)}
                    />
                    {service.name}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor="message" className="mb-1 block text-sm font-semibold text-[var(--text)]">Message</label>
              <textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm"
              />
            </div>

            {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}
            {ok ? <p className="mt-4 text-sm font-semibold text-[var(--crimson-deep)]">Booking request submitted successfully. We will contact you shortly.</p> : null}

            <button type="submit" className="mt-6 rounded-xl bg-[var(--crimson)] px-6 py-3 font-semibold text-white hover:bg-[var(--crimson-deep)]">
              Submit Booking
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

