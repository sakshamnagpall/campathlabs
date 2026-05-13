type PackageCardProps = {
  name: string;
  tests: number;
  price: number;
  popular?: boolean;
};

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function PackageCard({ name, tests, price, popular }: PackageCardProps) {
  return (
    <article
      className={`relative rounded-[20px] border p-7 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(31,40,51,0.14)] ${
        popular
          ? "border-[var(--crimson)] bg-[var(--crimson)] text-white"
          : "border-[var(--border)] bg-white text-[var(--text)]"
      }`}
    >
      {popular ? (
        <span className="absolute -top-3 left-6 rounded-full bg-[var(--gold)] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[var(--charcoal)]">
          Popular
        </span>
      ) : null}
      <h3 className="font-ui mb-2 text-xl font-bold">{name}</h3>
      <p className={`mb-5 text-sm ${popular ? "text-white/85" : "text-[var(--muted)]"}`}>{tests} tests included</p>
      <p className="font-stat text-3xl font-bold tracking-tight">{inrFormatter.format(price)}</p>
    </article>
  );
}
