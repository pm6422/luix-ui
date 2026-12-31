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

/** The menu at the bottom of the screen on phones. */
export function MobileNav({
  items,
  pathname,
  linkComponent: Link,
  badgeTone = "amber",
  className,
}: MobileNavProps) {
  return (
    <nav
      className={cn(
        "fixed inset-x-2 bottom-[calc(env(safe-area-inset-bottom,0px)+0.625rem)] z-50 mx-auto h-15 max-w-lg rounded-2xl border border-border bg-card/95 font-sans shadow-lg shadow-black/5 backdrop-blur-xl sm:inset-x-4 md:hidden dark:shadow-black/40",
        className,
      )}
    >
      <div
        className="grid h-full w-full items-center px-1"
        style={{
          gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
        }}
      >
        {items.map(({ title, href, icon: Icon, badge = 0 }) => {
          const active = isNavActive(pathname, href);
          return (
            <Link
              key={href}
              to={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "group relative inline-flex min-w-0 touch-manipulation flex-col items-center justify-center rounded-2xl px-0.5 py-1.5 transition-all duration-200 active:scale-95",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && (
                <span className="absolute -inset-x-0.5 inset-y-0.5 -z-10 rounded-xl bg-accent animate-in fade-in zoom-in-95 duration-200" />
              )}
              <div className="relative mb-0.5">
                <Icon
                  size={22}
                  weight={active ? "fill" : "regular"}
                  className={cn(
                    "transition-all duration-200 group-active:scale-90",
                    active && "scale-105",
                  )}
                />
                {badge > 0 && (
                  <span
                    className={cn(
                      "absolute -right-2 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none tabular-nums",
                      badgeTone === "rose"
                        ? "bg-rose-500 text-white"
                        : "bg-amber-500 text-background",
                    )}
                  >
                    {badgeText(badge)}
                  </span>
                )}
              </div>
              <span className="mt-0.5 w-full truncate text-center text-[10px] font-bold leading-none tracking-tight">
                {title}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
