import Image from "next/image";
import type { CSSProperties } from "react";
import { Icon } from "@/components/icon";
import { Container, PageHero, StatsStrip } from "@/components/ui";
import { FALLBACK, pickImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { getAboutPage, getGlobal } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getAboutPage();
  return pageMetadata(page.seo, "About Us", page.body);
}

export default async function AboutPage() {
  const [page, global] = await Promise.all([getAboutPage(), getGlobal()]);
  const [first, second] = page.images ?? [];
  const photoA = pickImage(first, FALLBACK.aboutHandshake);
  const photoB = pickImage(second, FALLBACK.aboutShip);

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="About Us" crumb="About Us" />

      <section className="py-section-lg">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative pb-12 pr-6" data-reveal>
            {photoA && (
              <div className="relative h-64 w-4/5 overflow-hidden rounded-md shadow-md sm:h-72">
                <Image src={photoA.src} alt={photoA.alt} fill sizes="(min-width: 1024px) 480px, 80vw" className="object-cover" />
              </div>
            )}
            {photoB && (
              <div className="absolute bottom-0 right-0 h-44 w-3/5 overflow-hidden rounded-md border-4 border-surface shadow-lg sm:h-56">
                <Image src={photoB.src} alt={photoB.alt} fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover" />
              </div>
            )}
          </div>
          <div className="flex flex-col gap-4" data-reveal style={{ "--reveal-index": 1 } as CSSProperties}>
            {page.heading && (
              <h2 className="font-display text-headline-lg font-bold">
                {page.heading.split(/(?<=\.)\s+/).map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h2>
            )}
            {page.body && <p className="max-w-[60ch] whitespace-pre-line text-body-lg text-on-surface-variant text-pretty">{page.body}</p>}
          </div>
        </Container>
      </section>

      {page.principles.length > 0 && (
        <section className="border-y border-outline-subtle bg-surface-low py-section">
          <Container className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {page.principles.map((p, i) => (
              <article
                key={p.title}
                data-reveal
                style={{ "--reveal-index": i } as CSSProperties}
                className="flex h-full flex-col items-center gap-4 rounded-md border border-outline-subtle bg-surface-lowest p-8 text-center shadow-sm"
              >
                <span className="flex size-12 items-center justify-center rounded-full border border-secondary bg-surface-low text-secondary-dark">
                  <Icon name={p.icon} className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-display text-headline-sm font-semibold uppercase tracking-wide">{p.title}</h3>
                {p.description && <p className="text-body-md text-on-surface-variant text-pretty">{p.description}</p>}
              </article>
            ))}
          </Container>
        </section>
      )}

      <StatsStrip stats={global.stats} />
    </>
  );
}
