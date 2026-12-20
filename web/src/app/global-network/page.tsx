import Image from "next/image";
import type { CSSProperties } from "react";
import { Container, PageHero } from "@/components/ui";
import { FALLBACK, pickImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { getNetworkPage } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getNetworkPage();
  return pageMetadata(page.seo, "Global Network", page.intro);
}

export default async function GlobalNetworkPage() {
  const page = await getNetworkPage();
  const map = pickImage(page.mapImage, FALLBACK.networkMap);

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="Global Network" crumb="Global Network" />

      <section className="bg-primary py-section-lg text-on-primary">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-4">
              {page.heading && <h2 className="font-display text-headline-lg font-bold text-balance">{page.heading}</h2>}
              {page.intro && <p className="text-body-lg text-on-primary-muted text-pretty">{page.intro}</p>}
              {page.stats.length > 0 && (
                <dl className="grid grid-cols-2 gap-6 pt-2">
                  {page.stats.map((s, i) => (
                    <div key={s.label} data-reveal style={{ "--reveal-index": i } as CSSProperties} className="flex flex-col-reverse gap-1">
                      <dt className="text-body-sm text-on-primary-muted">{s.label}</dt>
                      <dd className="tabular font-display text-display-lg font-bold leading-tight">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
            {map && (
              <div className="relative lg:col-span-8">
                <Image
                  src={map.src}
                  alt={map.alt}
                  width={map.width ?? 1376}
                  height={map.height ?? 768}
                  sizes="(min-width: 1024px) 820px, 100vw"
                  priority
                  className="h-auto w-full rounded-md"
                />
              </div>
            )}
          </div>

          {page.regions.length > 0 && (
            <ul className="mt-16 grid grid-cols-1 gap-8 border-t border-primary-elevated pt-12 sm:grid-cols-2 lg:grid-cols-4">
              {page.regions.map((r, i) => (
                <li key={r.name} data-reveal style={{ "--reveal-index": i } as CSSProperties} className="flex flex-col gap-1">
                  <h3 className="text-title-md font-semibold uppercase tracking-wider text-secondary">{r.name}</h3>
                  {r.countries && <p className="text-body-sm text-on-primary-muted">{r.countries}</p>}
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
