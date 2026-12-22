import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { getGlobal } from "@/lib/cms";

export async function generateMetadata(): Promise<Metadata> {
  const global = await getGlobal();
  const seo = global.defaultSeo;
  const name = global.legalName ?? global.siteName;
  return {
    metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
    title: { default: seo?.metaTitle ?? name, template: `%s | ${global.siteName}` },
    description: seo?.metaDescription ?? global.footerText ?? undefined,
    openGraph: {
      siteName: name,
      type: "website",
      images: seo?.shareImage ? [seo.shareImage.url] : ["/images/hero-home.jpg"],
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
