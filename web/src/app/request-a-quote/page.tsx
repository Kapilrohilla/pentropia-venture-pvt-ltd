import Image from "next/image";
import { QuoteForm } from "@/components/quote-form";
import { Container, FeatureRow, PageHero } from "@/components/ui";
import { FALLBACK, pickImage } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";
import { getCommodityCategories, getQuotePage } from "@/lib/strapi";

export async function generateMetadata() {
  const page = await getQuotePage();
  return pageMetadata(page.seo, "Request a Quote", "Tell us the commodity, quantity and route, and get a quote from Petropia Ventures.");
}

export default async function QuotePage() {
  const [page, categories] = await Promise.all([getQuotePage(), getCommodityCategories()]);
  const illustration = pickImage(page.illustration, FALLBACK.quoteGlobe);
  const products = categories.flatMap((c) => c.commodities.map((m) => m.name));

  return (
    <>
      <PageHero hero={page.hero} fallbackTitle="Request a Quote" crumb="Request a Quote" />

      <section className="bg-surface-lowest py-section-lg">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {illustration && (
            <div className="order-last flex items-center justify-center lg:order-none lg:col-span-6">
              <Image
                src={illustration.src}
                alt={illustration.alt}
                width={illustration.width ?? 900}
                height={illustration.height ?? 900}
                sizes="(min-width: 1024px) 512px, 80vw"
                className="h-auto w-full max-w-sm object-contain mix-blend-multiply sm:max-w-lg"
              />
            </div>
          )}
          <div className="lg:col-span-6">
            <QuoteForm title={page.formTitle ?? "Get Best Quote"} products={products} />
          </div>
        </Container>
      </section>

      {page.highlights.length > 0 && (
        <section className="bg-primary py-section text-on-primary">
          <Container>
            <FeatureRow features={page.highlights} />
          </Container>
        </section>
      )}
    </>
  );
}
