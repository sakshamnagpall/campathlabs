import { BuildingIcon, CheckIcon, MicroscopeIcon, ShieldIcon } from "@/components/icons";

export default function AboutPage() {
  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / About Us</p>
          <h1 className="text-5xl">About Campath Lab</h1>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-6 md:grid-cols-2">
          <article className="rounded-[20px] border border-[var(--border)] p-7">
            <div className="mb-4 inline-flex rounded-xl bg-[var(--crimson-pale)] p-3 text-[var(--crimson)]">
              <ShieldIcon />
            </div>
            <h2 className="mb-3 text-3xl text-[var(--text)]">Mission</h2>
            <p className="leading-7 text-[var(--muted)]">
              Deliver precise, rapid, and affordable diagnostics with strict quality control and patient-centered service.
            </p>
          </article>
          <article className="rounded-[20px] border border-[var(--border)] p-7">
            <div className="mb-4 inline-flex rounded-xl bg-[var(--crimson-pale)] p-3 text-[var(--crimson)]">
              <MicroscopeIcon />
            </div>
            <h2 className="mb-3 text-3xl text-[var(--text)]">Vision</h2>
            <p className="leading-7 text-[var(--muted)]">
              Be the most trusted clinical diagnostic partner in the region through automation, clinical accuracy, and ethical practices.
            </p>
          </article>
        </div>
      </section>

      <section className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div className="rounded-[20px] bg-[var(--charcoal)] p-8 text-white">
            <h2 className="mb-4 text-4xl">Lab & Team</h2>
            <p className="mb-6 leading-7 text-white/85">
              Campath Lab operates with advanced automated analyzers, digital workflows, and technically qualified staff focused on reliable reporting.
            </p>
            <ul className="grid gap-3 text-sm">
              {[
                "Fully automated online processing",
                "Bi-directional interface reporting",
                "Strict internal quality controls",
                "Patient-first operational standards",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-[var(--crimson-light)]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["1000+", "Tests Offered"],
              ["15+", "Years of Service"],
              ["10k+", "Patients Served"],
              ["EQAS", "Certifications"],
            ].map(([value, label]) => (
              <div key={label} className="rounded-[20px] border border-[var(--border)] bg-white p-6 text-center">
                <p className="font-stat text-4xl text-[var(--crimson)]">{value}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <h2 className="mb-8 text-4xl text-[var(--text)]">Why Choose Us</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Accurate analytical reports",
              "Affordable and transparent pricing",
              "Fast report delivery",
              "Home sample collection",
              "Experienced technical staff",
              "Non-touch technology",
              "Professional management",
              "Reliable customer care",
            ].map((item) => (
              <div key={item} className="rounded-[20px] border border-[var(--border)] p-5">
                <BuildingIcon className="mb-3 h-5 w-5 text-[var(--crimson)]" />
                <p className="text-sm leading-6 text-[var(--text)]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

