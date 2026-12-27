import type { ComponentType, ReactNode } from "react";

export interface NavItem {
  title: string;
  href: string;
  /** Hidden when it is 0 or missing. */
  badge?: number;
}

/** The link of the router, such as `Link` of react-router-dom. */
export type NavLink = ComponentType<{
  to: string;
  className?: string;
  children?: ReactNode;
  "aria-current"?: "page";
}>;

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const badgeText = (count: number) => (count > 99 ? "99+" : count);
