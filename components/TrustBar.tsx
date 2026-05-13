import { CheckIcon } from "@/components/icons";

const items = [
  "EQAS Enrolled",
  "Bi-directional Interface",
  "Home Collection - Tricity",
  "Non-Touch Technology",
];

export function TrustBar() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--crimson-pale)] py-5">
      <div className="container-shell grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item}
            className="trust-item flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[var(--text)]"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="rounded-full bg-[var(--crimson)] p-1 text-white">
              <CheckIcon className="h-4 w-4" />
            </span>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}

