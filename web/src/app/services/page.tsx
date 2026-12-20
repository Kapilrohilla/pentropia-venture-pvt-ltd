import Image from "next/image";
import type { CSSProperties } from "react";
import { Container, CtaBar, PageHero } from "@/components/ui";
import { serviceImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { getServices, getServicesPage } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getServicesPage();
  return pageMetadata(page.seo, "Our Services", "Import and export, sourcing, freight forwarding, customs clearance, warehousing and logistics.");
}

export default async function ServicesPage() {
  const [page, services] = await Promise.all([getServicesPage(), getServices()]);

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="Our Services" crumb="Services" />

      <section className="py-section-lg">
        <Container>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
              const image = serviceImage(s);
              return (
                <li
                  key={s.slug}
                  id={s.slug}
                  data-reveal
                  style={{ "--reveal-index": i % 3 } as CSSProperties}
                  className="scroll-mt-28"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-md border border-outline-subtle bg-surface-lowest shadow-sm">
                    <div className="relative h-52 bg-surface-container">
                      {image && (
                        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-6">
                      <h2 className="font-display text-headline-sm font-semibold uppercase tracking-wide">{s.title}</h2>
                      {s.summary && <p className="text-body-md text-on-surface-variant">{s.summary}</p>}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaBar cta={page.cta} />
    </>
  );
}
