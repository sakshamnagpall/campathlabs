import { RateListExplorer } from "@/components/RateListExplorer";

export default function RateListPage() {
  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / Rate List</p>
          <h1 className="text-5xl">Rate List & Health Packages</h1>
        </div>
      </section>

      <section className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell">
          <RateListExplorer />
        </div>
      </section>
    </>
  );
}

