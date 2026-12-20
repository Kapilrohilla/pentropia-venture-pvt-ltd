import Image from "next/image";
import type { CSSProperties } from "react";
import { Container, FeatureRow, PageHero } from "@/components/ui";
import { FALLBACK, mediaUrl, pickImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { getCertifications, getCertificationsPage } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getCertificationsPage();
  return pageMetadata(page.seo, "Certifications", page.intro);
}

export default async function CertificationsPage() {
  const [page, certs] = await Promise.all([getCertificationsPage(), getCertifications()]);

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="Certifications" crumb="Certifications" />

      <section className="py-section-lg">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {page.intro && (
            <p className="max-w-md text-body-lg text-on-surface-variant text-pretty lg:col-span-3">{page.intro}</p>
          )}
          <ul className="grid grid-cols-2 gap-6 lg:col-span-9 lg:grid-cols-4">
            {certs.map((c, i) => {
              const image = pickImage(c.image, { ...FALLBACK.certificate, alt: `${c.title} (placeholder image)` }, c.title);
              const frame = (
                <div className="w-full rounded-sm border border-outline-subtle bg-surface-lowest p-2 shadow-md transition-shadow duration-300 group-hover:shadow-[0_18px_36px_-14px_rgba(11,26,51,0.35)]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-surface-container">
                    {image && <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 220px, 50vw" className="object-cover" />}
                  </div>
                </div>
              );
              return (
                <li key={c.documentId} data-reveal style={{ "--reveal-index": i } as CSSProperties}>
                  <figure className="group flex flex-col items-center gap-3">
                    {c.document ? (
                      <a href={mediaUrl(c.document)} target="_blank" rel="noopener noreferrer" className="w-full" aria-label={`Open ${c.title}`}>
                        {frame}
                      </a>
                    ) : (
                      frame
                    )}
                    <figcaption className="text-center text-label-md font-semibold uppercase tracking-wider">{c.title}</figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {page.highlights.length > 0 && (
        <section className="bg-primary py-section text-on-primary">
          <Container>
            <FeatureRow features={page.highlights} ringed />
          </Container>
        </section>
      )}
    </>
  );
}
