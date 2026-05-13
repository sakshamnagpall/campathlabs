import { ContactForm } from "@/components/ContactForm";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import { labInfo } from "@/lib/data";

export default function ContactPage() {
  return (
    <>
      <section className="hero-grid bg-[var(--charcoal)] py-20 text-white">
        <div className="container-shell">
          <p className="mb-3 text-sm text-white/70">Home / Contact</p>
          <h1 className="text-5xl">Contact Us</h1>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <article className="rounded-[20px] border border-[var(--border)] p-5">
              <div className="mb-2 inline-flex rounded-xl bg-[var(--crimson-pale)] p-2 text-[var(--crimson)]">
                <MapPinIcon />
              </div>
              <h2 className="mb-2 text-2xl text-[var(--text)]">Address</h2>
              <p className="text-sm text-[var(--muted)]">{labInfo.address}</p>
            </article>
            <article className="rounded-[20px] border border-[var(--border)] p-5">
              <div className="mb-2 inline-flex rounded-xl bg-[var(--crimson-pale)] p-2 text-[var(--crimson)]">
                <PhoneIcon />
              </div>
              <h2 className="mb-2 text-2xl text-[var(--text)]">Phone / WhatsApp</h2>
              <p className="text-sm text-[var(--muted)]">{labInfo.phone} (7 Lines)</p>
              <p className="text-sm text-[var(--muted)]">{labInfo.whatsapp}</p>
            </article>
            <article className="rounded-[20px] border border-[var(--border)] p-5">
              <div className="mb-2 inline-flex rounded-xl bg-[var(--crimson-pale)] p-2 text-[var(--crimson)]">
                <MailIcon />
              </div>
              <h2 className="mb-2 text-2xl text-[var(--text)]">Email</h2>
              <p className="text-sm text-[var(--muted)]">{labInfo.email}</p>
              <p className="text-sm text-[var(--muted)]">{labInfo.director}</p>
            </article>

            <div className="overflow-hidden rounded-[20px] border border-[var(--border)]">
              <iframe
                title="Campath Lab Location"
                src="https://maps.google.com/maps?q=SCF%2035%2C%20Phase%20XI%2C%20Sector-65%2C%20Mohali&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="280"
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section-pad bg-[var(--warm-white)]">
        <div className="container-shell">
          <h2 className="mb-6 text-4xl text-[var(--text)]">Working Hours</h2>
          <div className="max-w-xl overflow-hidden rounded-[20px] border border-[var(--border)] bg-white">
            <table className="w-full text-left text-sm">
              <tbody>
                <tr className="border-b border-[var(--border)]">
                  <th className="bg-[var(--crimson-pale)] px-4 py-3 font-semibold">Monday - Saturday</th>
                  <td className="px-4 py-3">7:00 AM - 8:00 PM</td>
                </tr>
                <tr>
                  <th className="bg-[var(--crimson-pale)] px-4 py-3 font-semibold">Sunday</th>
                  <td className="px-4 py-3">8:00 AM - 2:00 PM</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

