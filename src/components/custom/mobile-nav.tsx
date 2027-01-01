import type { ComponentType } from "react";
import type { IconWeight } from "@phosphor-icons/react";
import { badgeText, isNavActive, type NavItem, type NavLink } from "@/lib/nav";
import { cn } from "@/lib/utils";

interface MobileNavEntry extends Omit<NavItem, "href"> {
  icon: ComponentType<{
    size?: number;
    weight?: IconWeight;
    className?: string;
  }>;
  /** For icons that are only lines, such as a list: `fill` would put them into a solid square. */
  iconWeight?: IconWeight;
}

/** An entry that opens a page. */
export interface MobileNavLinkItem extends MobileNavEntry {
  href: string;
  onSelect?: never;
}

/** An entry that does something else, such as opening a sheet with more pages. */
export interface MobileNavButtonItem extends MobileNavEntry {
  onSelect: () => void;
  href?: never;
  /** Selects this entry instead of the one of the current page. */
  active?: boolean;
  "aria-label"?: string;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
}

export interface MobileNavProps {
  items: (MobileNavLinkItem | MobileNavButtonItem)[];
  pathname: string;
  linkComponent: NavLink;
  badgeTone?: "amber" | "rose";
  /** Name of the menu for screen readers. */
  "aria-label"?: string;
  className?: string;
}

/**
 * The menu at the bottom of the screen on phones, in the style of the iOS tab bar: a floating glass capsule
 * with a selection that slides to the tapped item. Entries are links, or buttons when they have `onSelect`.
 */
export function MobileNav({
  items,
  pathname,
  linkComponent: Link,
  badgeTone = "amber",
  "aria-label": ariaLabel,
  className,
}: MobileNavProps) {
  const activeButton = items.findIndex((item) => item.onSelect && item.active);
  const activeIndex =
    activeButton >= 0
      ? activeButton
      : items.findIndex((item) => item.href && isNavActive(pathname, item.href));

  return (
    <nav
      aria-label={ariaLabel}
      // With few items the capsule stays as narrow as in iOS instead of filling the screen.
      style={{ maxWidth: `min(32rem, ${items.length * 6.5}rem)` }}
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,calc(env(safe-area-inset-bottom,0px)-0.75rem))] z-50 mx-auto rounded-full bg-card/65 p-1 font-sans shadow-xl shadow-black/10 ring-1 ring-foreground/10 ring-inset inset-shadow-sm inset-shadow-white/15 backdrop-blur-xl backdrop-saturate-180 select-none md:hidden dark:bg-accent/55 dark:shadow-black/50",
        className,
      )}
    >
      <div className="relative flex h-13.5">
        {activeIndex >= 0 && (
          <span
            aria-hidden
            style={{
              width: `${100 / items.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
            className="absolute inset-y-0 left-0 rounded-full bg-foreground/10 transition-transform duration-400 ease-[cubic-bezier(0.3,1.25,0.5,1)] motion-reduce:transition-none"
          />
        )}
        {items.map((item, index) => {
          const { title, icon: Icon, iconWeight = "fill", badge = 0 } = item;
          const entryClassName = cn(
            "group relative flex min-w-0 flex-1 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-full transition-colors duration-200 [-webkit-tap-highlight-color:transparent]",
            index === activeIndex ? "text-blue-500" : "text-foreground/75",
          );
          const content = (
            <>
              <span className="relative transition-transform duration-200 group-active:scale-90">
                <Icon size={24} weight={iconWeight} />
                {badge > 0 && (
                  <span
                    className={cn(
                      "absolute -top-1 -right-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] leading-none font-bold tabular-nums",
                      badgeTone === "rose"
                        ? "bg-rose-500 text-white"
                        : "bg-amber-500 text-background",
                    )}
                  >
                    {badgeText(badge)}
                  </span>
                )}
              </span>
              {/* The line height leaves room for letters such as "g", which "truncate" would cut off. */}
              <span className="w-full truncate text-center text-[10px] leading-3.5 font-semibold">
                {title}
              </span>
            </>
          );
          return item.onSelect ? (
            <button
              key={title}
              type="button"
              onClick={item.onSelect}
              aria-label={item["aria-label"]}
              aria-expanded={item["aria-expanded"]}
              aria-controls={item["aria-controls"]}
              className={cn(entryClassName, "cursor-pointer")}
            >
              {content}
            </button>
          ) : (
            <Link
              key={item.href}
              to={item.href}
              aria-current={index === activeIndex ? "page" : undefined}
              className={entryClassName}
            >
              {content}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
