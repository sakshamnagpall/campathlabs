import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/data";

export default function ServicesPage() {
  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / Services</p>
          <h1 className="text-5xl">Our Diagnostic Services</h1>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

