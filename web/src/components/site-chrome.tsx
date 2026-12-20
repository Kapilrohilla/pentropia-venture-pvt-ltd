import Link from "next/link";
import { Globe, Mail, Phone } from "lucide-react";
import { cacheLife } from "next/cache";
import { getCommodityCategories, getGlobal, getServices, type Global } from "@/lib/strapi";
import { Logo } from "./logo";
import { SiteNav, type NavItem } from "./site-nav";
import { Container } from "./ui";

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

const BRAND_PATHS: Record<string, string> = {
  linkedin:
    "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
};

function SocialIcon({ platform }: { platform: string }) {
  const d = BRAND_PATHS[platform];
  if (!d) return <Globe aria-hidden="true" className="size-3.5" />;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-3.5 fill-current">
      <path d={d} />
    </svg>
  );
}

function TopBar({ global }: { global: Global }) {
  return (
    <div className="border-b border-primary-elevated bg-primary text-on-primary-muted">
      <Container className="flex items-center justify-between gap-4 py-2">
        <div className="flex min-w-0 items-center gap-6">
          {global.email && (
            <a href={`mailto:${global.email}`} className="inline-flex min-w-0 items-center gap-1.5 text-body-sm transition-colors hover:text-secondary">
              <Mail aria-hidden="true" className="size-4 shrink-0 text-secondary" strokeWidth={1.75} />
              <span className="truncate">{global.email}</span>
            </a>
          )}
          {global.phone && (
            <a href={telHref(global.phone)} className="hidden items-center gap-1.5 text-body-sm transition-colors hover:text-secondary sm:inline-flex">
              <Phone aria-hidden="true" className="size-4 text-secondary" strokeWidth={1.75} />
              <span className="tabular">{global.phone}</span>
            </a>
          )}
        </div>
        {global.socialLinks.length > 0 && (
          <ul className="flex items-center gap-2">
            {global.socialLinks.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.platform}
                  className="flex size-7 items-center justify-center rounded-full border border-primary-soft transition-colors hover:border-secondary hover:text-secondary"
                >
                  <SocialIcon platform={s.platform} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </div>
  );
}

export async function SiteHeader() {
  const [global, services] = await Promise.all([getGlobal(), getServices()]);
  const items: NavItem[] = [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "About Us", href: "/about" },
        { label: "Global Network", href: "/global-network" },
        { label: "Certifications", href: "/certifications" },
      ],
    },
    { label: "Services", href: "/services", children: services.map((s) => ({ label: s.title, href: `/services#${s.slug}` })) },
    { label: "Industries", href: "/#industries" },
    { label: "Commodities", href: "/commodities" },
    { label: "Contact Us", href: "/contact" },
  ];

  return (
    <>
      <TopBar global={global} />
      <header className="sticky top-0 z-50 border-b border-primary-elevated bg-primary/95 text-on-primary backdrop-blur-md supports-[backdrop-filter]:bg-primary/90">
        <Container className="relative flex items-center justify-between gap-6 py-4">
          <Link href="/" aria-label={`${global.legalName ?? global.siteName}, home`} className="shrink-0">
            <Logo logo={global.logo} tagline={global.tagline} />
          </Link>
          <SiteNav items={items} quoteHref="/request-a-quote" />
        </Container>
      </header>
    </>
  );
}

export async function SiteFooter() {
  const [global, categories, year] = await Promise.all([getGlobal(), getCommodityCategories(), currentYear()]);
  const linkClass = "text-body-sm text-on-primary-muted transition-colors hover:text-secondary";
  return (
    <footer className="border-t border-primary-elevated bg-primary text-on-primary">
      <Container className="grid grid-cols-1 gap-10 py-section sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo logo={global.logo} tagline={null} size="sm" />
          {global.tagline && <p className="text-label-sm font-medium uppercase tracking-wider text-secondary">{global.tagline}</p>}
          {global.footerText && <p className="max-w-[36ch] text-body-sm text-on-primary-muted">{global.footerText}</p>}
        </div>
        <nav aria-label="Company" className="flex flex-col gap-2">
          <h2 className="mb-1 text-title-md font-semibold text-secondary">Company</h2>
          <Link href="/about" className={linkClass}>About Us</Link>
          <Link href="/services" className={linkClass}>Services</Link>
          <Link href="/global-network" className={linkClass}>Global Network</Link>
          <Link href="/certifications" className={linkClass}>Certifications</Link>
        </nav>
        <nav aria-label="Commodities" className="flex flex-col gap-2">
          <h2 className="mb-1 text-title-md font-semibold text-secondary">Commodities</h2>
          {categories.map((c) => (
            <Link key={c.slug} href={`/commodities#${c.slug}`} className={linkClass}>
              {c.name}
            </Link>
          ))}
          <Link href="/request-a-quote" className={linkClass}>Request a Quote</Link>
        </nav>
        <div className="flex flex-col gap-2">
          <h2 className="mb-1 text-title-md font-semibold text-secondary">Headquarters</h2>
          {global.address && <p className="whitespace-pre-line text-body-sm text-on-primary-muted">{global.address}</p>}
          {global.phone && (
            <a href={telHref(global.phone)} className={`${linkClass} tabular`}>
              {global.phone}
            </a>
          )}
          {global.email && (
            <a href={`mailto:${global.email}`} className={linkClass}>
              {global.email}
            </a>
          )}
        </div>
      </Container>
      <div className="border-t border-primary-elevated py-4 text-center text-body-sm text-on-primary-muted">
        © {year} {(global.legalName ?? global.siteName).replace(/\.$/, "")}. All rights reserved.
      </div>
    </footer>
  );
}

// Cached so the footer stays in the prerendered shell (Cache Components guards bare Date use).
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
