import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon } from "@/components/icons";
import { services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();

  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / Services / {service.name}</p>
          <h1 className="text-5xl">{service.name}</h1>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="mb-5 text-4xl text-[var(--text)]">{service.name}</h2>
            {service.detail.map((paragraph) => (
              <p key={paragraph} className="mb-5 leading-7 text-[var(--muted)]">
                {paragraph}
              </p>
            ))}
            <h3 className="mb-3 text-2xl text-[var(--text)]">What We Test</h3>
            <ul className="grid gap-2 text-sm text-[var(--text)]">
              {service.tests.map((test) => (
                <li key={test} className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-[var(--crimson)]" />
                  {test}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-[20px] border border-[var(--border)] bg-[var(--warm-white)] p-6">
            <h3 className="mb-3 text-2xl text-[var(--text)]">Turnaround Time</h3>
            <p className="mb-6 text-[var(--muted)]">{service.tat}</p>
            <Link
              href="/book"
              className="inline-flex rounded-xl bg-[var(--crimson)] px-5 py-3 font-semibold text-white hover:bg-[var(--crimson-deep)]"
            >
              Book This Test →
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
