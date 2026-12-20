import Link from "next/link";
import { buttonClass, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-surface py-section-lg">
      <Container className="flex flex-col items-center gap-5 text-center">
        <p className="tabular font-display text-display-xl font-bold text-secondary">404</p>
        <h1 className="font-display text-headline-lg font-bold">This page has sailed</h1>
        <p className="max-w-md text-body-lg text-on-surface-variant">
          The page you are looking for doesn&apos;t exist or has moved. Head back home, or tell us what you need.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link href="/" className={buttonClass("dark")}>Back to Home</Link>
          <Link href="/request-a-quote" className={buttonClass("primary")}>Get a Quote</Link>
        </div>
      </Container>
    </section>
  );
}
