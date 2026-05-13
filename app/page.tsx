import Link from "next/link";
import { PackageCard } from "@/components/PackageCard";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { StatCard } from "@/components/StatCard";
import { TrustBar } from "@/components/TrustBar";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";
import { features, packages, services } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] pb-24 pt-24 text-white">
        <div className="container-shell">
          <div className="relative z-10">
            <span className="stagger-up mb-6 inline-flex items-center rounded-full border border-[var(--crimson)]/50 bg-[var(--crimson)]/8 px-4 py-2 text-sm text-[var(--crimson-light)]">
              <span className="mr-2 h-2.5 w-2.5 rounded-full bg-[var(--crimson)]" />
              We Care For Your Health
            </span>

            <h1 className="max-w-4xl text-5xl leading-tight md:text-6xl">
              <span className="stagger-up block">Precision</span>
              <span className="stagger-up block">Diagnostics for</span>
              <span className="stagger-up block italic text-[var(--crimson)]">Better Health</span>
            </h1>

            <p className="stagger-up mt-7 max-w-3xl text-base leading-8 text-white/70 md:text-xl">
              We believe in the Power of Knowing - the correct diagnosis, the right treatment, and the ability to prevent
              disease. State-of-the-art technology. Affordable costs. Trusted results.
            </p>

            <div className="stagger-up mt-10 flex flex-wrap gap-4">
              <Link
                href="/rate-list#packages"
                className="inline-flex items-center rounded-xl bg-[var(--crimson)] px-6 py-3 font-semibold text-white shadow-crimson hover:bg-[var(--crimson-deep)]"
              >
                View Health Packages
              </Link>
              <Link
                href="/book"
                className="inline-flex items-center rounded-xl border border-white/65 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                Book Home Collection
              </Link>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              <div className="stagger-up" style={{ animationDelay: "0.2s" }}>
                <StatCard title="Tests Available" value={1000} icon="shield" />
              </div>
              <div className="stagger-up" style={{ animationDelay: "0.32s" }}>
                <StatCard title="Rapid Turnaround" value={24} suffix=" Hrs" icon="clock" />
              </div>
              <div className="stagger-up" style={{ animationDelay: "0.44s" }}>
                <StatCard title="Patients Served" value={10} suffix="k+" icon="shield" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <Reveal className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell">
          <p className="reveal-child mb-3 text-sm font-bold uppercase tracking-widest text-[var(--crimson)]">Our Services</p>
          <h2 className="reveal-child mb-10 text-4xl text-[var(--text)]">Comprehensive Diagnostic Services</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div className="reveal-child" key={service.id} style={{ animationDelay: "0.08s" }}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="section-pad bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[20px] bg-[var(--charcoal)] p-10 text-white">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[var(--crimson)]/40" />
            <p className="font-stat text-7xl italic text-[var(--crimson)]">15+</p>
            <p className="mt-1 text-lg text-white/85">Years of trusted diagnostics</p>
            <span className="mt-7 inline-block rounded-full bg-[var(--gold)] px-4 py-2 text-sm font-bold text-[var(--charcoal)]">
              EQAS Certified
            </span>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--crimson)]">About Us</p>
            <h2 className="mb-5 text-4xl text-[var(--text)]">
              One of the Best Fully Automated Diagnostic Laboratories
            </h2>
            <p className="mb-6 leading-7 text-[var(--muted)]">
              Cam Path Lab is a fully automated online processing diagnostic laboratory with a total focus on quality and
              affordable costs for patients. We are committed to delivering fast, accurate, and reliable diagnostic results.
            </p>
            <ul className="grid gap-3 text-sm text-[var(--text)]">
              {[
                "Non-Touch Technology for sample handling",
                "Bi-directional interface for automated reporting",
                "Highly technically qualified staff",
                "Management on absolute professional guidelines",
                "Enrolled in External Quality Assurance Scheme (EQAS)",
                "Home blood sample collection across Tricity",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 rounded-full bg-[var(--crimson)] p-0.5 text-white">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <Reveal className="section-pad bg-[var(--charcoal)] text-white">
        <div className="container-shell">
          <h2 className="mb-10 text-4xl">Facilities & Salient Features</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="glass-tile rounded-[20px] p-5 text-sm leading-6 text-white/90 hover:shadow-[0_0_0_1px_rgba(167,75,79,0.45),0_10px_24px_rgba(127,53,56,0.2)]"
              >
                <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--crimson)]" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--crimson)]">Health Packages</p>
          <h2 className="mb-10 text-4xl text-[var(--text)]">Choose the Right Package for You</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.slice(0, 4).map((pkg) => (
              <PackageCard key={pkg.name} {...pkg} />
            ))}
          </div>
          <div className="mt-8">
            <Link href="/rate-list" className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--crimson)] hover:text-[var(--crimson-deep)]">
              View All Packages & Individual Tests <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </Reveal>

      <section className="cta-anim bg-gradient-to-r from-[var(--crimson)] via-[var(--crimson)] to-[var(--crimson-deep)] py-16 text-white">
        <div className="container-shell flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-4xl">Book Your Test Today</h2>
            <p className="mt-2 text-white/85">Home collection available. Results delivered digitally.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/book" className="rounded-xl bg-white px-5 py-3 font-semibold text-[var(--crimson)] hover:bg-[var(--warm-white)]">
              Book Online
            </Link>
            <a href="tel:01722230000" className="rounded-xl border border-white/70 px-5 py-3 font-semibold hover:bg-white/10">
              Call Now: 0172-2230000
            </a>
          </div>
        </div>
      </section>

      <a
        href="https://wa.me/919646353299"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa-bounce wa-ring fixed bottom-6 right-6 z-40 rounded-full bg-[#25D366] p-3 text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] hover:scale-105"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M20 3.9A10 10 0 0 0 4.3 16.2L3 21l4.9-1.3A10 10 0 1 0 20 3.9Zm-8 16.3c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.3-.6-1.5-.7-.2-.1-.3-.1-.5.1l-.7.8c-.1.2-.3.2-.4.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.2-.3 0-.4.1-.5l.3-.4.2-.3c.1-.1.1-.3 0-.4l-.7-1.6c-.2-.5-.4-.4-.5-.4h-.4a.7.7 0 0 0-.6.3c-.2.3-.8.9-.8 2.2s.8 2.6.9 2.8c.1.2 1.7 2.7 4.1 3.7 2.4 1.1 2.4.7 2.8.6.4 0 1.3-.5 1.5-1 .2-.5.2-1 .1-1.1 0-.1-.2-.2-.5-.3Z" />
        </svg>
      </a>
    </>
  );
}
