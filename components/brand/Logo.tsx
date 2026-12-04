import { cn } from "@/lib/utils";

/**
 * MyHarvestHub brand mark + lockups.
 *
 * The mark is a magenta shopping bag carrying a field (furrows under a
 * rising sun, for "The field the Lord has blessed") on a brand-purple tile. Wordmarks are rendered as live text so they
 * pick up the design-system tokens in light and dark mode.
 *
 * Static asset versions live in /public/brand (SVG + PNG).
 */


export const BRAND_COLORS = {
  purple: "#2B0B4E",
  magenta: "#B81D82",
  violet: "#8E24AA",
  sun: "#F5B82E",
} as const;

interface MarkProps {
  size?: number;
  className?: string;
  title?: string;
}

/** Square app-icon mark (bag + field and rising sun). */
export function LogoMark({ size = 40, className, title = "MyHarvestHub" }: MarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      className={cn("flex-shrink-0", className)}
    >
      <rect width="64" height="64" rx="14" fill={BRAND_COLORS.purple} />
      <path
        d="M14 24 H50 L47.5 53 Q47 55 45 55 H19 Q17 55 16.5 53 Z"
        fill={BRAND_COLORS.magenta}
      />
      <path
        d="M24 24 V19 A8 8 0 0 1 40 19 V24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="36.5" r="6" fill={BRAND_COLORS.sun} />
      <path
        d="M16.9 41 Q32 35 47.1 41 L47.5 53 Q47 55 45 55 H19 Q17 55 16.5 53 Z"
        fill={BRAND_COLORS.magenta}
      />
      <path
        d="M18 41 Q32 35 46 41 M17.6 46.5 Q32 40.5 46.4 46.5 M17.2 52 Q32 46 46.8 52"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Decorative field motif (rising sun over furrows); inherits `currentColor`. */
export function BrandField({ size = 40, className, title = "" }: MarkProps) {
  return (
    <svg
      width={size}
      height={(size * 40) / 64}
      viewBox="0 0 64 40"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title || undefined}
      className={cn("flex-shrink-0", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <circle cx="32" cy="14" r="9" fill="currentColor" stroke="none" />
      <path d="M4 22 Q32 10 60 22 M3 30 Q32 18 61 30 M2 38 Q32 26 62 38" />
    </svg>
  );
}

interface LogoProps {
  /** `horizontal` = mark + MyHarvestHub wordmark; `church` = mark + capitals lockup */
  variant?: "horizontal" | "church";
  markSize?: number;
  showTagline?: boolean;
  /** Use on dark/brand-purple backgrounds */
  inverted?: boolean;
  className?: string;
  wordmarkClassName?: string;
}

export function Logo({
  variant = "horizontal",
  markSize = 40,
  showTagline = false,
  inverted = false,
  className,
  wordmarkClassName,
}: LogoProps) {
  if (variant === "church") {
    return (
      <span className={cn("inline-flex items-center gap-2", className)} aria-label="MyHarvestHub">
        <LogoMark size={markSize} title="" />
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "text-xl font-semibold tracking-[0.12em]",
              inverted ? "text-white" : "text-ds-brand-deep dark:text-white",
              wordmarkClassName
            )}
          >
            MYHARVEST<span className="text-ds-palette-magenta-600 dark:text-ds-palette-magenta-300">HUB</span>
          </span>
          {showTagline ? (
            <span
              className={cn(
                "mt-1 text-[9px] tracking-[0.14em]",
                inverted ? "text-ds-palette-purple-200" : "text-ds-text-secondary"
              )}
            >
              THE FIELD THE LORD HAS BLESSED
            </span>
          ) : null}
        </span>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark size={markSize} title="" />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-bold tracking-tight",
            inverted ? "text-white" : "text-ds-brand-deep dark:text-white",
            wordmarkClassName
          )}
        >
          MyHarvest
          <span
            className={
              inverted ? "text-ds-palette-magenta-300" : "text-ds-palette-magenta-600 dark:text-ds-palette-magenta-300"
            }
          >
            Hub
          </span>
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-0.5 text-[11px] font-medium",
              inverted ? "text-ds-palette-purple-200" : "text-ds-text-secondary"
            )}
          >
            The field the Lord has blessed
          </span>
        ) : null}
      </span>
    </span>
  );
}

export default Logo;
