import type { Metadata } from "next";
import { NotFoundContent } from "@/components/not-found-content";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = { title: "Page not found | Petropia Ventures" };

/** Shown for any unknown URL. The site and the admin have separate root layouts, so this brings its own. */
export default function GlobalNotFound() {
  return (
    <SiteShell>
      <NotFoundContent />
    </SiteShell>
  );
}
