"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { ImageSource } from "@/lib/media";

export type TabCategory = {
  slug: string;
  name: string;
  items: { slug: string; name: string; image?: ImageSource }[];
};

/** Accessible tabs (arrow keys move between tabs) showing four commodities per category. */
export function CommodityTabs({ categories }: { categories: TabCategory[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = categories.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Commodity categories" className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {categories.map((c, i) => {
          const selected = i === active;
          return (
            <button
              key={c.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${id}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={onKeyDown}
              className={`rounded-full px-6 py-2.5 text-label-lg font-semibold transition-colors duration-150 ${
                selected
                  ? "bg-primary text-on-primary"
                  : "border border-outline-subtle bg-surface-lowest text-on-surface-variant hover:border-secondary"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>

      {categories.map((c, i) => (
        <div
          key={c.slug}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {c.items.map((item) => (
            <Link
              key={item.slug}
              href={`/commodities#${c.slug}`}
              className="group flex flex-col overflow-hidden rounded-md border border-outline-subtle bg-surface-lowest shadow-sm transition-shadow duration-300 hover:shadow-[0_18px_36px_-16px_rgba(11,26,51,0.35)]"
            >
              <div className="relative h-52 overflow-hidden bg-surface-container">
                {item.image && (
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
                  />
                )}
              </div>
              <h3 className="p-4 text-center font-display text-headline-sm font-semibold">{item.name}</h3>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
