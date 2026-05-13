import Link from "next/link";
import { ArrowRightIcon, FlaskIcon } from "@/components/icons";
import type { Service } from "@/lib/data";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-white p-7 shadow-[0_12px_28px_rgba(192,39,45,0.08)] transition hover:-translate-y-2 hover:shadow-[0_20px_48px_rgba(192,39,45,0.15)]">
      <div className="absolute left-0 top-0 h-0 w-1 bg-[var(--crimson)] transition-all duration-300 group-hover:h-full" />
      <span className="font-stat absolute right-6 top-5 text-4xl text-[var(--crimson-pale)]">
        {service.number}
      </span>
      <div className="mb-5 inline-flex rounded-[14px] bg-[var(--crimson-pale)] p-3 text-[var(--crimson)] group-hover:bg-[var(--crimson)] group-hover:text-white">
        <FlaskIcon />
      </div>
      <h3 className="mb-3 text-xl font-bold text-[var(--text)]">{service.name}</h3>
      <p className="mb-5 text-sm leading-6 text-[var(--muted)]">
        {service.description}
      </p>
      <Link
        className="inline-flex items-center gap-1 font-semibold text-[var(--crimson)] hover:text-[var(--crimson-deep)]"
        href={`/services/${service.id}`}
      >
        Learn More <ArrowRightIcon className="h-4 w-4" />
      </Link>
    </article>
  );
}

