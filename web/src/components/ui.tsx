import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Cta, LinkButton, PageHero as PageHeroData, Stat } from "@/lib/strapi";
import { FALLBACK, pickImage } from "@/lib/media";
import { Icon } from "./icon";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-ctl px-8 py-3.5 text-label-lg font-semibold uppercase tracking-wider transition-[background-color,color,border-color,transform] duration-150 ease-out active:translate-y-px";

const VARIANTS = {
  primary: "bg-secondary text-on-secondary hover:bg-secondary-light",
  outline: "border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary",
  dark: "bg-primary text-on-primary hover:bg-primary-elevated",
} as const;

export function buttonClass(variant: keyof typeof VARIANTS = "primary", extra = "") {
  return `${BUTTON_BASE} ${VARIANTS[variant]} ${extra}`;
}

export function ButtonLink({ button, className = "" }: { button: LinkButton; className?: string }) {
  return (
    <Link href={button.url} className={buttonClass(button.variant ?? "primary", className)}>
      {button.label}
    </Link>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-page ${className}`}>{children}</div>;
}

/** Navy banner with title and breadcrumb used at the top of every inner page. */
export function PageHero({ hero, fallbackTitle, crumb }: { hero: PageHeroData | null; fallbackTitle: string; crumb: string }) {
  const image = pickImage(hero?.backgroundImage, FALLBACK.banner);
  return (
    <section className="relative overflow-hidden bg-primary text-on-primary">
      {image && <Image src={image.src} alt="" fill priority sizes="100vw" className="object-cover opacity-35" />}
      <div className="absolute inset-0 bg-primary/80" />
      <Container className="relative flex flex-col items-center gap-2 py-section text-center">
        <h1 className="font-display text-display-lg font-bold text-balance">{hero?.title ?? fallbackTitle}</h1>
        {hero?.subtitle && <p className="max-w-2xl text-body-lg text-on-primary-muted">{hero.subtitle}</p>}
        <nav aria-label="Breadcrumb" className="text-body-sm text-on-primary-muted">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:text-secondary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-secondary">
              {crumb}
            </li>
          </ol>
        </nav>
      </Container>
    </section>
  );
}

/** Navy band of figures with gold line icons. */
export function StatsStrip({ stats, overlap = false }: { stats: Stat[]; overlap?: boolean }) {
  if (!stats.length) return null;
  const items = stats.map((s, i) => (
    <div key={s.label} data-reveal style={{ "--reveal-index": i } as CSSProperties} className="flex items-center justify-center gap-4 p-6">
      <Icon name={s.icon} className="size-11 shrink-0 text-secondary" strokeWidth={1.25} />
      <div className="flex flex-col">
        <span className="tabular font-display text-headline-lg font-bold leading-tight">{s.value}</span>
        <span className="text-body-sm text-on-primary-muted">{s.label}</span>
      </div>
    </div>
  ));

  if (overlap) {
    return (
      <section className="relative z-10 mx-auto -mt-14 max-w-6xl px-5 sm:px-page" aria-label="Company figures">
        <div className="grid grid-cols-2 divide-primary-soft rounded-md border border-primary-soft bg-primary text-on-primary shadow-[0_24px_48px_-12px_rgba(11,26,51,0.45)] lg:grid-cols-4 lg:divide-x [&>*:nth-child(odd)]:max-lg:border-r [&>*:nth-child(-n+2)]:max-lg:border-b [&>*]:max-lg:border-primary-soft">
          {items}
        </div>
      </section>
    );
  }
  return (
    <section className="bg-primary py-section text-on-primary" aria-label="Company figures">
      <Container className="grid grid-cols-2 gap-y-4 lg:grid-cols-4">{items}</Container>
    </section>
  );
}

/** Full-width navy bar: heading and line on the left, one action on the right. */
export function CtaBar({ cta }: { cta: Cta | null }) {
  if (!cta) return null;
  return (
    <section className="bg-primary py-section text-on-primary">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-5 sm:px-page md:flex-row md:items-center">
        <div className="flex max-w-xl flex-col gap-2">
          <h2 className="font-display text-headline-lg font-bold text-balance">{cta.title}</h2>
          {cta.subtitle && <p className="text-body-md text-on-primary-muted">{cta.subtitle}</p>}
        </div>
        {cta.button && <ButtonLink button={cta.button} className="shrink-0" />}
      </div>
    </section>
  );
}

/** Centered navy row of features with gold icons (Why Partner, quote and certificate strips). */
export function FeatureRow({
  features,
  ringed = false,
  className = "",
}: {
  features: { title: string; description?: string | null; icon: Stat["icon"] }[];
  ringed?: boolean;
  className?: string;
}) {
  const cols = features.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <div className={`grid grid-cols-2 gap-x-6 gap-y-10 text-center ${cols} ${className}`}>
      {features.map((f, i) => (
        <div key={f.title} data-reveal style={{ "--reveal-index": i } as CSSProperties} className="flex flex-col items-center gap-3">
          {ringed ? (
            <span className="flex size-16 items-center justify-center rounded-full border-2 border-secondary text-secondary">
              <Icon name={f.icon} className="size-7" />
            </span>
          ) : (
            <Icon name={f.icon} className="size-11 text-secondary" strokeWidth={1.25} />
          )}
          <h3 className={ringed ? "text-label-lg font-semibold uppercase tracking-wider" : "text-title-md font-semibold"}>{f.title}</h3>
          {f.description && <p className="max-w-[24ch] text-body-sm text-on-primary-muted">{f.description}</p>}
        </div>
      ))}
    </div>
  );
}
