import { badgeText, isNavActive, type NavItem, type NavLink } from "@/lib/nav";
import { cn } from "@/lib/utils";

export interface TopNavProps {
  items: NavItem[];
  pathname: string;
  linkComponent: NavLink;
  className?: string;
}

/** The menu in the header. Hidden on phones, which have the MobileNav. */
export function TopNav({
  items,
  pathname,
  linkComponent: Link,
  className,
}: TopNavProps) {
  return (
    <nav className={cn("hidden h-11 items-center md:flex", className)}>
      {items.map(({ title, href, badge = 0 }, index) => {
        const active = isNavActive(pathname, href);
        return (
          <div key={href} className="flex h-full items-center">
            {index > 0 && (
              <span className="mx-3.5 h-3 w-px bg-border lg:mx-4" aria-hidden />
            )}
            <Link
              to={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative inline-flex h-full items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.16em] transition-colors duration-200",
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {title}
              {badge > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-amber-500/30 bg-amber-500/15 px-1 text-[10px] font-bold leading-none tabular-nums text-amber-500">
                  {badgeText(badge)}
                </span>
              )}
              {active && (
                <span className="absolute bottom-1 left-0 right-0 h-0.5 rounded-full bg-primary" />
              )}
            </Link>
          </div>
        );
      })}
    </nav>
  );
}
