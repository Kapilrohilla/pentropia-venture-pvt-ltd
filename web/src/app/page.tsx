import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { CommodityTabs, type TabCategory } from "@/components/commodity-tabs";
import { Icon } from "@/components/icon";
import { ButtonLink, buttonClass, Container, FeatureRow, StatsStrip } from "@/components/ui";
import { commodityImage, FALLBACK, pickImage } from "@/lib/media";
import { getCommodityCategories, getGlobal, getHomePage, getIndustries } from "@/lib/strapi";

export default async function HomePage() {
  const [home, global, industries, categories] = await Promise.all([
    getHomePage(),
    getGlobal(),
    getIndustries(),
    getCommodityCategories(),
  ]);

  const hero = pickImage(home.heroImage, FALLBACK.heroHome);
  const ctaImage = pickImage(home.cta?.backgroundImage, FALLBACK.ctaHome);
  const tabs: TabCategory[] = categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    items: c.commodities.slice(0, 4).map((m) => ({ slug: m.slug, name: m.name, image: commodityImage(m) })),
  }));

  return (
    <>
      {/* Hero: copy left, sunset photo filling the right two-thirds */}
      <section className="relative overflow-hidden bg-primary text-on-primary">
        <div className="hero-media absolute inset-y-0 right-0 w-full lg:w-2/3">
          {hero && (
            <Image src={hero.src} alt={hero.alt} fill priority sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover object-[70%_center] max-lg:object-[75%_80%]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/60 to-transparent max-lg:bg-gradient-to-b max-lg:from-primary/90 max-lg:via-primary/70 max-lg:to-primary/40" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary/50 to-transparent" />
        </div>
        <Container className="relative pb-32 pt-section-lg lg:pb-36 lg:pt-24">
          <div className="hero-copy flex max-w-2xl flex-col gap-6">
            <h1 className="font-display text-display-xl font-bold text-balance">
              <span className="whitespace-pre-line uppercase">{home.heroTitle}</span>{" "}
              {home.heroAccent && <em className="font-normal italic text-secondary">{home.heroAccent}</em>}
              {home.heroAccentSuffix && <> {home.heroAccentSuffix}</>}
            </h1>
            {home.heroSubtitle && <p className="max-w-xl text-body-lg text-on-primary-muted text-pretty">{home.heroSubtitle}</p>}
            {home.heroButtons.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {home.heroButtons.map((b) => (
                  <ButtonLink key={b.url + b.label} button={b} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      <StatsStrip stats={global.stats} overlap />

      {/* Industries */}
      <section id="industries" className="scroll-mt-28 py-section-lg">
        <Container>
          <div className="mx-auto mb-12 flex max-w-2xl flex-col gap-1 text-center">
            {home.industriesEyebrow && (
              <p className="text-label-md font-semibold uppercase tracking-widest text-secondary-dark">{home.industriesEyebrow}</p>
            )}
            <h2 className="font-display text-headline-lg font-bold">{home.industriesTitle}</h2>
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 text-center sm:grid-cols-3 lg:grid-cols-6">
            {industries.map((ind, i) => (
              <li
                key={ind.slug}
                data-reveal
                style={{ "--reveal-index": i } as CSSProperties}
                className="group flex flex-col items-center gap-3"
              >
                <Icon
                  name={ind.icon}
                  className="size-12 text-secondary-dark transition-[color,transform] duration-300 group-hover:-translate-y-1 group-hover:text-primary"
                  strokeWidth={1.25}
                />
                <span className="text-title-md font-semibold">{ind.name}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Commodities */}
      <section className="border-y border-outline-subtle bg-surface-low py-section">
        <Container>
          <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-1 text-center">
            {home.commoditiesEyebrow && (
              <p className="text-label-md font-semibold uppercase tracking-widest text-secondary-dark">{home.commoditiesEyebrow}</p>
            )}
            <h2 className="font-display text-headline-lg font-bold">{home.commoditiesTitle}</h2>
          </div>
          <CommodityTabs categories={tabs} />
          <div className="mt-10 text-center">
            <Link href="/commodities" className={buttonClass("dark")}>
              View All Commodities
            </Link>
          </div>
        </Container>
      </section>

      {/* Why partner */}
      {home.whyPartnerFeatures.length > 0 && (
        <section className="bg-primary py-section-lg text-on-primary">
          <Container>
            <h2 className="mx-auto mb-12 max-w-3xl text-center font-display text-headline-lg font-bold uppercase tracking-wide text-balance">
              {home.whyPartnerTitle}
            </h2>
            <FeatureRow features={home.whyPartnerFeatures} />
          </Container>
        </section>
      )}

      {/* Closing call to action over the night-time port */}
      {home.cta && (
        <section className="relative overflow-hidden border-t border-primary-elevated bg-primary text-on-primary">
          {ctaImage && <Image src={ctaImage.src} alt="" fill sizes="100vw" className="object-cover opacity-40" />}
          <div className="absolute inset-0 bg-primary/80" />
          <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-section-lg text-center sm:px-page">
            <h2 className="font-display text-headline-lg font-bold text-balance">{home.cta.title}</h2>
            {home.cta.subtitle && <p className="max-w-2xl text-body-lg text-on-primary-muted">{home.cta.subtitle}</p>}
            {home.cta.button && (
              <div className="pt-2">
                <ButtonLink button={home.cta.button} />
              </div>
            )}
          </div>
        </section>
      )}
    </>
  );
}
