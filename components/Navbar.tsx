"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDownIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { labInfo, services } from "@/lib/data";

export function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[var(--charcoal)] py-1.5 text-[0.75rem] text-white/70">
        <div className="container-shell flex flex-wrap items-center justify-between gap-2">
          <p className="hidden items-center gap-1 xl:flex">
            <MapPinIcon className="h-3.5 w-3.5" />
            SCF 35, Phase XI, Sector-65, Mohali (Punjab) - 160062
          </p>
          <div className="flex flex-wrap items-center gap-2 xl:ml-auto">
            <a href={`mailto:${labInfo.email}`} className="inline-flex items-center gap-1 hover:text-white">
              <MailIcon className="h-3.5 w-3.5" />
              {labInfo.email}
            </a>
            <span className="text-white/40">|</span>
            <a href={`tel:${labInfo.phone}`} className="inline-flex items-center gap-1 hover:text-white">
              <PhoneIcon className="h-3.5 w-3.5" />
              {labInfo.phone}
            </a>
            <span className="text-white/40">|</span>
            <a href="https://wa.me/919646353299" className="hover:text-white">
              {labInfo.whatsapp}
            </a>
          </div>
        </div>
      </div>

      <nav
        className={`border-b bg-white/95 backdrop-blur transition ${
          isSticky
            ? "border-[var(--crimson)]/40 shadow-[0_10px_22px_rgba(31,40,51,0.1)]"
            : "border-[var(--border)]"
        }`}
      >
        <div className="container-shell flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/Logos/camlogo.png"
              alt="Campath Lab logo"
              width={42}
              height={42}
              className="rounded-lg border border-[var(--border)] bg-white object-contain p-1"
            />
            <span>
              <span className="font-stat block text-base font-bold leading-5 text-[var(--charcoal)]">
                CAMPATH LAB
              </span>
              <span className="block text-[0.64rem] uppercase tracking-wide text-[var(--muted)]">
                Cam Health Care Pvt. Ltd.
              </span>
            </span>
          </Link>

          <button
            className="relative h-10 w-10 rounded-lg border border-[var(--border)] lg:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
          >
            <span
              className={`absolute left-2 top-[11px] h-0.5 w-5 bg-[var(--charcoal)] transition ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-2 top-[17px] h-0.5 w-5 bg-[var(--charcoal)] transition ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-2 top-[23px] h-0.5 w-5 bg-[var(--charcoal)] transition ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </button>

          <div className="hidden items-center gap-5 text-[0.98rem] lg:flex">
            <Link href="/" className="whitespace-nowrap hover:text-[var(--crimson)]">
              Home
            </Link>
            <Link href="/about" className="whitespace-nowrap hover:text-[var(--crimson)]">
              About
            </Link>
            <div className="group relative">
              <button className="flex items-center gap-1 whitespace-nowrap hover:text-[var(--crimson)]">
                Services <ChevronDownIcon className="h-4 w-4" />
              </button>
              <div className="invisible absolute left-0 top-8 w-56 rounded-xl border border-[var(--border)] bg-white p-2 opacity-0 shadow-crimson transition group-hover:visible group-hover:opacity-100">
                {services.map((service) => (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--crimson-pale)]"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/facilities" className="whitespace-nowrap hover:text-[var(--crimson)]">
              Facilities
            </Link>
            <Link href="/rate-list" className="whitespace-nowrap hover:text-[var(--crimson)]">
              Rate List
            </Link>
            <Link href="/rate-list#packages" className="whitespace-nowrap hover:text-[var(--crimson)]">
              Packages
            </Link>
            <Link href="/contact" className="whitespace-nowrap hover:text-[var(--crimson)]">
              Contact
            </Link>
            <a
              href="http://163.47.214.58:91/"
              target="_blank"
              rel="noreferrer"
              className="whitespace-nowrap rounded-xl border border-[var(--crimson)]/65 px-3.5 py-2 text-sm font-medium text-[var(--crimson)] hover:bg-[var(--crimson-pale)]"
            >
              Login
            </a>
            <Link
              href="/book"
              className="whitespace-nowrap rounded-xl bg-[var(--crimson)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(127,53,56,0.24)] hover:bg-[var(--crimson-deep)]"
            >
              Book a Test
            </Link>
          </div>
        </div>

        <div
          className={`fixed inset-0 z-40 bg-[var(--crimson)]/95 backdrop-blur transition lg:hidden ${
            menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <div className="container-shell flex h-full flex-col justify-center gap-4 text-white">
            <Link href="/" onClick={() => setMenuOpen(false)} className="text-2xl">
              Home
            </Link>
            <Link href="/about" onClick={() => setMenuOpen(false)} className="text-2xl">
              About
            </Link>
            <button className="flex items-center gap-1 text-2xl" onClick={() => setServiceOpen((v) => !v)}>
              Services <ChevronDownIcon className={`h-5 w-5 ${serviceOpen ? "rotate-180" : ""}`} />
            </button>
            {serviceOpen ? (
              <div className="grid gap-2 pl-4 text-sm text-white/90">
                {services.map((service) => (
                  <Link key={service.id} href={`/services/${service.id}`} onClick={() => setMenuOpen(false)}>
                    {service.name}
                  </Link>
                ))}
              </div>
            ) : null}
            <Link href="/facilities" onClick={() => setMenuOpen(false)} className="text-2xl">
              Facilities
            </Link>
            <Link href="/rate-list" onClick={() => setMenuOpen(false)} className="text-2xl">
              Rate List
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} className="text-2xl">
              Contact
            </Link>
            <a href="http://163.47.214.58:91/" target="_blank" rel="noreferrer" className="mt-2 text-lg text-white/85">
              Login / Report
            </a>
            <Link
              href="/book"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex w-fit rounded-xl bg-white px-5 py-3 font-semibold text-[var(--crimson)]"
            >
              Book a Test
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
