"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="bg-surface py-section-lg">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-5 text-center">
        <h1 className="font-display text-headline-lg font-bold">We couldn&apos;t load this page</h1>
        <p className="text-body-lg text-on-surface-variant">
          Something went wrong on our side. Please try again, or email us at{" "}
          <a href="mailto:info@petropiaventures.com" className="font-semibold text-secondary-dark underline">
            info@petropiaventures.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-ctl bg-primary px-8 py-3.5 text-label-lg font-semibold uppercase tracking-wider text-on-primary hover:bg-primary-elevated"
        >
          Try again
        </button>
      </div>
    </section>
  );
}
