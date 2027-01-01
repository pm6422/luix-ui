import type { ComponentType } from "react";
import type { IconWeight } from "@phosphor-icons/react";
import { badgeText, isNavActive, type NavItem, type NavLink } from "@/lib/nav";
import { cn } from "@/lib/utils";

export interface MobileNavProps {
  items: (NavItem & {
    icon: ComponentType<{
      size?: number;
      weight?: IconWeight;
      className?: string;
    }>;
  })[];
  pathname: string;
  linkComponent: NavLink;
  badgeTone?: "amber" | "rose";
  className?: string;
}

/**
 * The menu at the bottom of the screen on phones, in the style of the iOS tab bar: a floating glass capsule
 * with a selection that slides to the tapped item.
 */
export function MobileNav({
  items,
  pathname,
  linkComponent: Link,
  badgeTone = "amber",
  className,
}: MobileNavProps) {
  const activeIndex = items.findIndex(({ href }) =>
    isNavActive(pathname, href),
  );

  return (
    <nav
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
        {items.map(({ title, href, icon: Icon, badge = 0 }, index) => (
          <Link
            key={href}
            to={href}
            aria-current={index === activeIndex ? "page" : undefined}
            className={cn(
              "group relative flex min-w-0 flex-1 touch-manipulation flex-col items-center justify-center gap-0.5 rounded-full transition-colors duration-200 [-webkit-tap-highlight-color:transparent]",
              index === activeIndex ? "text-blue-500" : "text-foreground/75",
            )}
          >
            <span className="relative transition-transform duration-200 group-active:scale-90">
              <Icon size={24} weight="fill" />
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
          </Link>
        ))}
      </div>
    </nav>
  );
}
