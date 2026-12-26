import type { ReactNode } from "react";
import { LUIXTECH_PORTAL_URL, LuixTechBadge } from "@/components/custom/luixtech-logo";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface LuixTechFooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface LuixTechFooterProps {
  /** Product display name (e.g. "Luix Scheduler"). */
  appName?: string;
  /** Optional product version string (leading "v" is added automatically if omitted). */
  version?: string;
  /** Copyright year (defaults to current year). */
  year?: number;
  /** Destination URL for the LuixTech badge. */
  brandHref?: string;
  /** Whether to show the "A LuixTech Product" attribution badge. */
  showBrand?: boolean;
  /** Optional navigation links shown on the left (e.g. Terms / Privacy). */
  links?: LuixTechFooterLink[];
  /** Custom link renderer for client-side routers (e.g. React Router <Link>). */
  renderLink?: (link: LuixTechFooterLink) => ReactNode;
  /** Additional classes for the <footer> element. */
  className?: string;
}

/**
 * Unified dual-theme application footer with built-in LuixTech group attribution.
 */
export function LuixTechFooter({
  appName,
  version,
  year = new Date().getFullYear(),
  brandHref = LUIXTECH_PORTAL_URL,
  showBrand = true,
  links = [],
  renderLink,
  className,
}: LuixTechFooterProps) {
  const { brand } = useUILocale();
  const formattedVersion = version
    ? version.startsWith("v")
      ? version
      : `v${version}`
    : undefined;

  return (
    <footer
      className={cn(
        "mt-auto border-t border-border/40 px-4 py-3 md:px-6",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
        {links.length > 0 ? (
          <nav className="flex items-center gap-5">
            {links.map((link) =>
              renderLink ? (
                <span key={`${link.href}-${link.label}`}>{renderLink(link)}</span>
              ) : (
                <a
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="hover:text-foreground transition-colors"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        ) : (
          <div className="hidden sm:block" aria-hidden="true" />
        )}

        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:justify-end">
          <p className="inline-flex items-center gap-1.5">
            <span>© {year}{appName ? ` ${appName}` : ""}</span>
            {formattedVersion && (
              <span className="text-[10px] opacity-60">{formattedVersion}</span>
            )}
          </p>
          {showBrand && (
            <>
              <span className="opacity-40" aria-hidden="true">·</span>
              <LuixTechBadge href={brandHref} label={brand.productOf} size="xs" />
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
