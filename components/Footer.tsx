import Image from "next/image";
import Link from "next/link";
import { labInfo, services } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t-2 border-[var(--crimson)] bg-[var(--charcoal)] pt-16 text-white">
      <div className="container-shell grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Image
              src="/Logos/camlogo.png"
              alt="Campath Lab logo"
              width={48}
              height={48}
              className="rounded-lg border border-white/15 bg-white object-contain p-1"
            />
            <div>
              <p className="font-stat text-lg font-extrabold">CAMPATH LAB</p>
              <p className="text-xs text-white/70">Diagnostic precision you can trust.</p>
            </div>
          </div>
          <p className="text-sm leading-6 text-white/75">
            Fully automated diagnostic workflows, quality-driven reporting, and patient-focused care in Mohali.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg">Quick Links</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link href="/" className="hover:text-[var(--crimson-light)]">Home</Link></li>
            <li><Link href="/about" className="hover:text-[var(--crimson-light)]">About</Link></li>
            <li><Link href="/rate-list" className="hover:text-[var(--crimson-light)]">Rate List</Link></li>
            <li><Link href="/rate-list#packages" className="hover:text-[var(--crimson-light)]">Packages</Link></li>
            <li><Link href="/book" className="hover:text-[var(--crimson-light)]">Book a Test</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--crimson-light)]">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg">Services</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services/${service.id}`} className="hover:text-[var(--crimson-light)]">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg">Contact Info</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li>{labInfo.address}</li>
            <li>Phone: {labInfo.phone} (7 Lines)</li>
            <li>WhatsApp: {labInfo.whatsapp}</li>
            <li>Email: {labInfo.email}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        <p>© 2025 Campath Lab | Cam Health Care Pvt. Ltd. All Rights Reserved.</p>
        <a href="http://163.47.214.58:91/" target="_blank" rel="noreferrer" className="mt-1 inline-block text-white/50 hover:text-[var(--crimson-light)]">
          Login →
        </a>
      </div>
    </footer>
  );
}
