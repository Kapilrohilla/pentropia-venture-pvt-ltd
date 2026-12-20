import Image from "next/image";
import type { CSSProperties } from "react";
import { CircleCheck } from "lucide-react";
import { ButtonLink, Container, PageHero } from "@/components/ui";
import { commodityImage, type ImageSource } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { getCommodityCategories, getCommoditiesPage, type CommodityCategory } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getCommoditiesPage();
  return pageMetadata(page.seo, "Our Commodities", "Agricultural commodities, metals and minerals, and construction materials sourced and shipped worldwide.");
}

/** Up to six photos, taken in turn from each category so every family is shown. */
function gallery(categories: CommodityCategory[]): (ImageSource & { key: string })[] {
  const out: (ImageSource & { key: string })[] = [];
  const seen = new Set<string>();
  const depth = Math.max(0, ...categories.map((c) => c.commodities.length));
  for (let i = 0; i < depth && out.length < 6; i++) {
    for (const c of categories) {
      const item = c.commodities[i];
      const img = item && commodityImage(item);
      if (img && !seen.has(img.src)) {
        seen.add(img.src);
        out.push({ ...img, key: item.slug });
        if (out.length === 6) break;
      }
    }
  }
  return out;
}

export default async function CommoditiesPage() {
  const [page, categories] = await Promise.all([getCommoditiesPage(), getCommodityCategories()]);
  const photos = gallery(categories);

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="Our Commodities" crumb="Commodities" />

      <section className="py-section-lg">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <aside className="overflow-hidden rounded-md border border-outline-subtle bg-surface-lowest shadow-sm lg:col-span-4">
              {categories.map((c) => (
                <div key={c.slug} id={c.slug} className="scroll-mt-28">
                  <h2 className="bg-primary px-6 py-3 text-label-lg font-semibold uppercase tracking-wider text-on-primary">{c.name}</h2>
                  <ul className="flex flex-col gap-2 p-6">
                    {c.commodities.map((m) => (
                      <li key={m.slug} className="flex items-center gap-2 text-body-md">
                        <CircleCheck aria-hidden="true" className="size-4 shrink-0 text-secondary-dark" strokeWidth={2} />
                        {m.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </aside>

            <div className="flex flex-col gap-6 lg:col-span-8">
              <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
                {photos.map((p, i) => (
                  <li
                    key={p.key}
                    data-reveal
                    style={{ "--reveal-index": i } as CSSProperties}
                    className="relative aspect-[4/3] overflow-hidden rounded-md border border-outline-subtle shadow-sm"
                  >
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 270px, 50vw" className="object-cover" />
                  </li>
                ))}
              </ul>
              {page.cta && (
                <div className="flex flex-col items-start justify-between gap-6 rounded-md bg-primary p-8 text-on-primary md:flex-row md:items-center">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-display text-headline-lg font-bold text-balance">{page.cta.title}</h2>
                    {page.cta.subtitle && <p className="text-body-lg text-on-primary-muted">{page.cta.subtitle}</p>}
                  </div>
                  {page.cta.button && <ButtonLink button={page.cta.button} className="shrink-0" />}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
