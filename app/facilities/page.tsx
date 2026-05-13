import { CheckIcon, ClockIcon, MicroscopeIcon, ShieldIcon } from "@/components/icons";
import { features } from "@/lib/data";

export default function FacilitiesPage() {
  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / Facilities</p>
          <h1 className="text-5xl">Facilities & Infrastructure</h1>
        </div>
      </section>

      <section className="section-pad bg-[var(--charcoal)] text-white">
        <div className="container-shell">
          <h2 className="mb-10 text-4xl">Salient Features</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature} className="glass-tile rounded-[20px] p-5">
                <p className="text-sm leading-6 text-white/90">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <h2 className="mb-8 text-4xl text-[var(--text)]">Home Collection Process</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Book Slot",
                text: "Schedule sample collection online or by phone.",
                icon: <ClockIcon className="h-5 w-5" />,
              },
              {
                title: "Sample Pickup",
                text: "Trained phlebotomist collects sample safely from home.",
                icon: <ShieldIcon className="h-5 w-5" />,
              },
              {
                title: "Digital Report",
                text: "Results are verified and delivered digitally.",
                icon: <MicroscopeIcon className="h-5 w-5" />,
              },
            ].map((item) => (
              <article key={item.title} className="rounded-[20px] border border-[var(--border)] p-6">
                <div className="mb-3 inline-flex rounded-xl bg-[var(--crimson-pale)] p-2 text-[var(--crimson)]">{item.icon}</div>
                <h3 className="mb-2 text-2xl text-[var(--text)]">{item.title}</h3>
                <p className="text-sm leading-6 text-[var(--muted)]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell">
          <h2 className="mb-8 text-4xl text-[var(--text)]">Equipment Highlights</h2>
          <ul className="grid gap-3 text-[var(--text)] md:grid-cols-2">
            {[
              "Fully automated chemistry and immunoassay analyzers",
              "Automated hematology counters with precision calibration",
              "Digital pathology workflow with standard fixation support",
              "Integrated LIS with bi-directional interface",
            ].map((item) => (
              <li key={item} className="flex gap-2 rounded-xl border border-[var(--border)] bg-white px-4 py-3">
                <CheckIcon className="mt-0.5 h-4 w-4 text-[var(--crimson)]" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

