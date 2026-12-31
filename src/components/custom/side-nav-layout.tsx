import type { MouseEvent, ReactNode } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { BackButton } from "@/components/custom/back-button";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface SideNavItem {
  title: string;
  href: string;
  icon?: ReactNode;
  /** Other addresses that show the same page. */
  aliases?: string[];
  /** Leaves navigation to the browser instead of calling `onNavigate`. */
  external?: boolean;
}

export interface SideNavLayoutProps {
  title: string;
  description?: string;
  items: SideNavItem[];
  /** The current address, for example from `useLocation()`. */
  pathname: string;
  onNavigate: (href: string) => void;
  /** Shown at the right end of the title. */
  actions?: ReactNode;
  /** Takes the place of the whole page on small screens. */
  mobileHub?: ReactNode;
  /** Set to false when small screens reach the pages from a hub instead. */
  mobileNav?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * The frame of the account settings and administration pages: a title, and a menu beside the
 * content. The menu is a row above the content on narrow screens.
 */
export function SideNavLayout({
  title,
  description,
  items,
  pathname,
  onNavigate,
  actions,
  mobileHub,
  mobileNav = true,
  className,
  children,
}: SideNavLayoutProps) {
  const follow = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    // Leave "open in a new tab" and the like to the browser.
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <div className={cn("w-full font-sans", className)}>
      {mobileHub && <div className="md:hidden">{mobileHub}</div>}

      <div className={cn(mobileHub && "hidden md:block")}>
        <div className={cn(!mobileNav && "hidden md:block")}>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <h1 className="text-xl font-black tracking-tight text-foreground sm:text-2xl md:text-3xl">
                {title}
              </h1>
              {description && (
                <p className="text-xs text-muted-foreground md:text-sm">
                  {description}
                </p>
              )}
            </div>
            {actions}
          </div>
          <Separator className="my-4 md:my-6" />
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <nav
            aria-label={title}
            className={cn(
              "no-scrollbar flex shrink-0 gap-1 overflow-x-auto lg:w-[200px] lg:flex-col lg:self-start",
              !mobileNav && "hidden md:flex",
            )}
          >
            {items.map(({ title: label, href, icon, aliases, external }) => {
              const active =
                !external && (pathname === href || aliases?.includes(pathname));
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  onClick={external ? undefined : (event) => follow(event, href)}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "h-10 shrink-0 justify-start gap-2.5 rounded-xl px-3 md:h-9",
                    active
                      ? "bg-accent font-semibold text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                  )}
                >
                  {icon}
                  {label}
                  {external && (
                    <ArrowUpRightIcon
                      size={14}
                      weight="regular"
                      className="ml-auto shrink-0 opacity-60"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="min-w-0 flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}

export interface SideNavSectionProps {
  title: string;
  description?: string;
  /** Adds a back button on small screens, for pages opened from a hub. */
  onBack?: () => void;
  className?: string;
  children: ReactNode;
}

/** The heading and content of one page inside a `SideNavLayout`. */
export function SideNavSection({
  title,
  description,
  onBack,
  className,
  children,
}: SideNavSectionProps) {
  const backLabel = useUILocale().backButton.label;

  return (
    <section className={cn("space-y-6", className)}>
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <h2 className="text-xl font-black tracking-tight text-foreground sm:text-2xl">
            {title}
          </h2>
          {description && (
            <p className="text-xs text-muted-foreground md:text-sm">
              {description}
            </p>
          )}
        </div>
        {onBack && (
          <BackButton
            variant="icon"
            aria-label={backLabel}
            onClick={onBack}
            className="shrink-0 md:hidden"
          />
        )}
      </div>
      <Separator />
      {children}
    </section>
  );
}
