import Image from "next/image";
import type { Media } from "@/lib/strapi";
import { mediaUrl } from "@/lib/media";

/**
 * The circular PV emblem with the company name. Uses the logo uploaded in
 * Strapi (Global settings → logo) when there is one.
 */
export function Logo({ logo, tagline, size = "lg" }: { logo: Media | null; tagline: string | null; size?: "lg" | "sm" }) {
  const emblem = size === "lg" ? "size-12" : "size-10";
  return (
    <span className="flex items-center gap-3">
      {logo ? (
        <Image
          src={mediaUrl(logo)}
          alt=""
          width={48}
          height={48}
          className={`${emblem} shrink-0 rounded-full object-contain`}
        />
      ) : (
        <span
          aria-hidden="true"
          className={`${emblem} flex shrink-0 items-center justify-center rounded-full border-2 border-secondary bg-primary-elevated font-display text-secondary ${size === "lg" ? "text-title-lg" : "text-title-md"} font-semibold tracking-wider shadow-[inset_0_0_0_3px_var(--color-primary)]`}
        >
          PV
        </span>
      )}
      <span className="flex flex-col">
        <span className={`font-display ${size === "lg" ? "text-title-lg" : "text-title-md"} font-semibold leading-none tracking-wider text-on-primary`}>
          PETROPIA
        </span>
        <span className={`${size === "lg" ? "text-label-md" : "text-label-sm"} font-semibold uppercase leading-tight tracking-widest text-on-primary`}>
          Ventures Pvt. Ltd.
        </span>
        {size === "lg" && tagline && (
          <span className="hidden text-[10px] font-medium uppercase leading-none tracking-wider text-secondary sm:block">{tagline}</span>
        )}
      </span>
    </span>
  );
}
