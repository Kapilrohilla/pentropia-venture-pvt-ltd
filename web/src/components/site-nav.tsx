"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false; // in-page anchors never mark a page as current
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteNav({ items, quoteHref }: { items: NavItem[]; quoteHref: string }) {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so it closes after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <>
      <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
        {items.map((item) => {
          const active = isActive(pathname, item.href) || item.children?.some((c) => isActive(pathname, c.href));
          const linkClass = `inline-flex items-center gap-1 border-b-2 pb-1 text-label-lg font-semibold transition-colors duration-150 ${
            active ? "border-secondary text-secondary" : "border-transparent text-on-primary hover:text-secondary"
          }`;
          if (!item.children?.length) {
            return (
              <Link key={item.href} href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            );
          }
          return (
            <div key={item.href} className="group relative flex">
              <Link href={item.href} className={linkClass} aria-current={active ? "page" : undefined}>
                {item.label}
                <ChevronDown aria-hidden="true" className="size-4 transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180" />
              </Link>
              {/* Shown on hover and while anything inside has keyboard focus. */}
              <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility,transform] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="min-w-60 overflow-hidden rounded-md border border-primary-soft bg-primary py-2 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.5)]">
                  {item.children.map((child) => (
                    <li key={child.href + child.label}>
                      <Link
                        href={child.href}
                        className="block px-5 py-2.5 text-body-md text-on-primary-muted transition-colors duration-150 hover:bg-primary-elevated hover:text-secondary"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>

      <div className="flex items-center gap-3">
        <Link
          href={quoteHref}
          className="hidden shrink-0 items-center justify-center rounded-ctl bg-secondary px-6 py-2.5 text-label-lg font-semibold uppercase tracking-wider text-on-secondary transition-colors duration-150 hover:bg-secondary-light sm:inline-flex"
        >
          Get a Quote
        </Link>
        <button
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex size-11 items-center justify-center rounded-ctl border border-primary-soft text-on-primary lg:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-primary-elevated bg-primary pb-6 shadow-2xl lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-5 pt-2 sm:px-page">
          {items.map((item) => (
            <li key={item.href} className="border-b border-primary-elevated">
              <Link
                href={item.href}
                className={`block py-3.5 text-title-md font-semibold ${isActive(pathname, item.href) ? "text-secondary" : "text-on-primary"}`}
              >
                {item.label}
              </Link>
              {item.children && item.children.length > 0 && (
                <ul className="-mt-1 grid grid-cols-1 gap-x-4 pb-3 sm:grid-cols-2">
                  {item.children.map((child) => (
                    <li key={child.href + child.label}>
                      <Link href={child.href} className="block py-1.5 text-body-md text-on-primary-muted hover:text-secondary">
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-7xl px-5 pt-5 sm:hidden">
          <Link
            href={quoteHref}
            className="flex w-full items-center justify-center rounded-ctl bg-secondary px-6 py-3.5 text-label-lg font-semibold uppercase tracking-wider text-on-secondary"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </>
  );
}
