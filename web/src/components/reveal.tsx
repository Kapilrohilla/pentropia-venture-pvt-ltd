"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Fades sections up as they scroll into view. Elements are visible by default:
 * the hiding style only applies once this script has added the `js` class,
 * and never under prefers-reduced-motion (see globals.css).
 */
export function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    // Crawlers and screenshot tools get the finished page, with no fade-in.
    if (navigator.webdriver) return;
    document.documentElement.classList.add("js");
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
