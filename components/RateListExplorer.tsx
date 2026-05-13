"use client";

import { useMemo, useState } from "react";
import { PackageCard } from "@/components/PackageCard";
import { individualTests, packages } from "@/lib/data";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function RateListExplorer() {
  const [tab, setTab] = useState<"tests" | "packages">("tests");
  const [query, setQuery] = useState("");

  const filteredTests = useMemo(() => {
    const q = query.toLowerCase().trim();
    return individualTests.filter(
      (test) => test.name.toLowerCase().includes(q) || test.sample.toLowerCase().includes(q),
    );
  }, [query]);

  const filteredPackages = useMemo(() => {
    const q = query.toLowerCase().trim();
    return packages.filter((pkg) => pkg.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="rounded-[20px] border border-[var(--border)] bg-white p-6 shadow-[0_14px_30px_rgba(192,39,45,0.09)]">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--warm-white)] p-1">
          <button
            onClick={() => setTab("tests")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "tests" ? "bg-[var(--crimson)] text-white" : "text-[var(--text)]"
            }`}
          >
            Individual Tests
          </button>
          <button
            onClick={() => setTab("packages")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "packages" ? "bg-[var(--crimson)] text-white" : "text-[var(--text)]"
            }`}
          >
            Health Packages
          </button>
        </div>
        <input
          aria-label="Search tests or packages"
          placeholder="Search by test, sample, or package name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-[var(--border)] px-4 py-3 text-sm md:w-96"
        />
      </div>

      {tab === "tests" ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="bg-[var(--crimson-pale)] text-left text-[var(--text)]">
                <th className="px-4 py-3">Test Name</th>
                <th className="px-4 py-3">Sample Type</th>
                <th className="px-4 py-3">TAT</th>
                <th className="px-4 py-3">Price</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.map((test) => (
                <tr key={test.name} className="border-b border-[var(--border)]">
                  <td className="px-4 py-3">{test.name}</td>
                  <td className="px-4 py-3">{test.sample}</td>
                  <td className="px-4 py-3">{test.tat}</td>
                  <td className="px-4 py-3 font-semibold">{inrFormatter.format(test.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div id="packages" className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.name} {...pkg} />
          ))}
        </div>
      )}
    </div>
  );
}
