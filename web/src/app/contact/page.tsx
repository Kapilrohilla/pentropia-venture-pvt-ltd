import { Clock, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { Container, PageHero } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import { getContactPage, getGlobal } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getContactPage();
  return pageMetadata(page.seo, "Contact Us", "Call, email or send a message to Petropia Ventures.");
}

function Detail({ icon: Glyph, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <Glyph aria-hidden="true" className="mt-0.5 size-7 shrink-0 text-secondary-dark" strokeWidth={1.5} />
      <div className="flex flex-col gap-1">
        <h2 className="text-title-md font-semibold uppercase tracking-wider">{label}</h2>
        <div className="text-body-md text-on-surface-variant">{children}</div>
      </div>
    </div>
  );
}

const linkClass = "underline-offset-4 transition-colors hover:text-secondary-dark hover:underline";

export default async function ContactPage() {
  const [page, global] = await Promise.all([getContactPage(), getGlobal()]);
  const mapSrc =
    page.mapEmbedUrl ||
    (global.address ? `https://www.google.com/maps?q=${encodeURIComponent(global.address)}&output=embed` : null);

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="Contact Us" crumb="Contact Us" />

      <section className="py-section-lg">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <address className="flex flex-col gap-8 not-italic lg:col-span-5 lg:pt-4">
              {global.address && (
                <Detail icon={MapPin} label="Address">
                  <p className="whitespace-pre-line">{global.address}</p>
                </Detail>
              )}
              {(global.phone || global.secondaryPhone) && (
                <Detail icon={Phone} label="Phone">
                  {[global.phone, global.secondaryPhone].filter(Boolean).map((p) => (
                    <a key={p} href={`tel:${p!.replace(/[^\d+]/g, "")}`} className={`tabular block ${linkClass}`}>
                      {p}
                    </a>
                  ))}
                </Detail>
              )}
              {(global.email || global.secondaryEmail) && (
                <Detail icon={Mail} label="Email">
                  {[global.email, global.secondaryEmail].filter(Boolean).map((e) => (
                    <a key={e} href={`mailto:${e}`} className={`block break-all ${linkClass}`}>
                      {e}
                    </a>
                  ))}
                </Detail>
              )}
              {global.workingHours && (
                <Detail icon={Clock} label="Working Hours">
                  <p>{global.workingHours}</p>
                </Detail>
              )}
            </address>
            <div className="lg:col-span-7">
              <ContactForm title={page.formTitle ?? "Send Us a Message"} />
            </div>
          </div>

          {mapSrc && (
            <div className="mt-12 overflow-hidden rounded-md border border-outline-subtle bg-surface-low shadow-sm">
              <iframe
                src={mapSrc}
                title={`Map: ${global.address ?? "office location"}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-72 w-full border-0 sm:h-80"
              />
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
