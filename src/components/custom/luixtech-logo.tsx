import { useId } from "react";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export const LUIXTECH_PORTAL_URL = "https://www.luixtech.com";

export type LuixTechLogoSize = "xs" | "sm" | "md" | "lg" | number;

const SIZE_MAP: Record<Exclude<LuixTechLogoSize, number>, number> = {
  xs: 14,
  sm: 18,
  md: 24,
  lg: 36,
};

export interface LuixTechLogoProps {
  /** Icon size preset or explicit pixel value (default: "md" = 24px). */
  size?: LuixTechLogoSize;
  /** Whether to render the vector "LUIXTECH" geometric wordmark next to the emblem. */
  showText?: boolean;
  /** Additional classes for the root element. */
  className?: string;
  /** Additional classes for the wordmark SVG when showText is true. */
  textClassName?: string;
  /** Accessible label for the emblem (defaults to "LuixTech"). */
  label?: string;
}

/**
 * Canonical LuixTech parent-group emblem (Platinum Mobius L Prism).
 * Uses inline SVG with per-instance gradient IDs so multiple marks can coexist cleanly.
 */
export function LuixTechLogo({
  size = "md",
  showText = false,
  className,
  textClassName,
  label = "LuixTech",
}: LuixTechLogoProps) {
  const rawId = useId();
  const idPrefix = `lx-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const px = typeof size === "number" ? size : SIZE_MAP[size];
  const wordmarkHeight = Math.max(8, Math.round(px * 0.56));

  const g = (name: string) => `${idPrefix}-${name}`;
  const u = (name: string) => `url(#${g(name)})`;

  const svg = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="36 36 440 440"
      fill="none"
      width={px}
      height={px}
      role="img"
      aria-label={showText ? undefined : label}
      aria-hidden={showText ? true : undefined}
      className={cn("shrink-0 select-none", !showText && className)}
    >
      <defs>
      <linearGradient id={g("top-l")} x1="86.0" y1="157.9" x2="256.0" y2="59.7" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#94a3b8"/>
      <stop offset="48%" stopColor="#f1f5f9"/>
      <stop offset="82%" stopColor="#cbd5e1"/>
      <stop offset="100%" stopColor="#94a3b8"/>
      </linearGradient>
      <linearGradient id={g("top-cap")} x1="86.0" y1="177.5" x2="222.0" y2="236.4" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#cbd5e1"/>
      <stop offset="40%" stopColor="#f8fafc"/>
      <stop offset="76%" stopColor="#cbd5e1"/>
      <stop offset="100%" stopColor="#94a3b8"/>
      </linearGradient>
      <linearGradient id={g("pillar-left")} x1="188.0" y1="256.0" x2="188.0" y2="422.9" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#cbd5e1"/>
      <stop offset="30%" stopColor="#94a3b8"/>
      <stop offset="68%" stopColor="#f1f5f9"/>
      <stop offset="100%" stopColor="#94a3b8"/>
      </linearGradient>
      <linearGradient id={g("pillar-front")} x1="222.0" y1="236.4" x2="256.0" y2="452.3" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#f8fafc"/>
      <stop offset="32%" stopColor="#cbd5e1"/>
      <stop offset="64%" stopColor="#f1f5f9"/>
      <stop offset="100%" stopColor="#94a3b8"/>
      </linearGradient>
      <linearGradient id={g("arm-top")} x1="256.0" y1="383.6" x2="392.0" y2="324.7" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#94a3b8"/>
      <stop offset="44%" stopColor="#f1f5f9"/>
      <stop offset="78%" stopColor="#cbd5e1"/>
      <stop offset="100%" stopColor="#94a3b8"/>
      </linearGradient>
      <linearGradient id={g("arm-front")} x1="256.0" y1="442.5" x2="426.0" y2="344.3" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#8b9ab0"/>
      <stop offset="46%" stopColor="#cbd5e1"/>
      <stop offset="78%" stopColor="#e2e8f0"/>
      <stop offset="100%" stopColor="#64748b"/>
      </linearGradient>
      <linearGradient id={g("arch-left-cap")} x1="86.0" y1="157.9" x2="222.0" y2="236.4" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#cbd5e1"/>
      <stop offset="50%" stopColor="#94a3b8"/>
      <stop offset="100%" stopColor="#cbd5e1"/>
      </linearGradient>

      <linearGradient id={g("obs-top")} x1="256.0" y1="79.3" x2="426.0" y2="157.9" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#475569"/>
      <stop offset="55%" stopColor="#64748b"/>
      <stop offset="100%" stopColor="#334155"/>
      </linearGradient>
      <linearGradient id={g("obs-inner-top")} x1="256.0" y1="99.0" x2="392.0" y2="177.5" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#1e293b"/>
      <stop offset="55%" stopColor="#334155"/>
      <stop offset="100%" stopColor="#475569"/>
      </linearGradient>
      <linearGradient id={g("obs-right")} x1="392.0" y1="177.5" x2="426.0" y2="354.1" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#475569"/>
      <stop offset="45%" stopColor="#64748b"/>
      <stop offset="78%" stopColor="#334155"/>
      <stop offset="100%" stopColor="#1e293b"/>
      </linearGradient>
      <linearGradient id={g("obs-left")} x1="86.0" y1="197.1" x2="120.0" y2="373.8" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#475569"/>
      <stop offset="42%" stopColor="#1e293b"/>
      <stop offset="75%" stopColor="#334155"/>
      <stop offset="100%" stopColor="#1e293b"/>
      </linearGradient>
      <linearGradient id={g("obs-left-bot")} x1="86.0" y1="354.1" x2="188.0" y2="413.0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#475569"/>
      <stop offset="55%" stopColor="#1e293b"/>
      <stop offset="100%" stopColor="#0f172a"/>
      </linearGradient>
      <linearGradient id={g("obs-wall")} x1="120.0" y1="216.7" x2="188.0" y2="393.4" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#0f172a"/>
      <stop offset="50%" stopColor="#1e293b"/>
      <stop offset="100%" stopColor="#334155"/>
      </linearGradient>
      <linearGradient id={g("obs-back")} x1="256.0" y1="138.2" x2="358.0" y2="334.5" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#0f172a"/>
      <stop offset="45%" stopColor="#1e293b"/>
      <stop offset="85%" stopColor="#334155"/>
      <stop offset="100%" stopColor="#1e293b"/>
      </linearGradient>
      <linearGradient id={g("obs-back-side")} x1="290.0" y1="157.9" x2="324.0" y2="314.9" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stopColor="#334155"/>
      <stop offset="60%" stopColor="#475569"/>
      <stop offset="100%" stopColor="#1e293b"/>
      </linearGradient>
      </defs>
      <polygon points="256.00,138.22 290.00,157.85 290.00,354.15 256.00,373.78" fill={u("obs-back")} stroke="#1e293b" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.18"/>
      <polygon points="256.00,373.78 290.00,354.15 358.00,314.89 392.00,334.52 256.00,413.04" fill={u("obs-inner-top")} stroke="#334155" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.15"/>
      <polygon points="290.00,157.85 324.00,177.48 324.00,295.26 290.00,314.89" fill={u("obs-back-side")} stroke="#475569" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.22"/>
      <polygon points="290.00,157.85 392.00,216.74 358.00,236.37 290.00,197.11" fill={u("obs-inner-top")} stroke="#334155" strokeWidth="0.35" strokeLinejoin="round" strokeOpacity="0.15"/>
      <polygon points="290.00,314.89 324.00,295.26 392.00,334.52 358.00,354.15" fill={u("obs-left-bot")} stroke="#334155" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.18"/>
      <polygon points="358.00,197.11 392.00,177.48 392.00,334.52 358.00,314.89" fill={u("obs-wall")} stroke="#334155" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.2"/>
      <polygon points="120.00,334.52 154.00,314.89 188.00,334.52 188.00,373.78" fill={u("obs-inner-top")} stroke="#334155" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.18"/>
      <polygon points="120.00,216.74 154.00,236.37 154.00,354.15 120.00,334.52" fill={u("obs-wall")} stroke="#475569" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.22"/>
      <polygon points="86.00,197.11 120.00,216.74 120.00,373.78 86.00,354.15" fill={u("obs-left")} stroke="#334155" strokeWidth="0.45" strokeLinejoin="round" strokeOpacity="0.22"/>
      <polygon points="86.00,354.15 120.00,334.52 188.00,373.78 188.00,413.04" fill={u("obs-left-bot")} stroke="#334155" strokeWidth="0.45" strokeLinejoin="round" strokeOpacity="0.22"/>
      <polygon points="120.00,334.52 188.00,373.78 188.00,413.04 86.00,354.15" fill={u("obs-left-bot")} stroke="#334155" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.18"/>
      <polygon points="256.00,59.70 426.00,157.85 392.00,177.48 222.00,79.33" fill={u("obs-top")} stroke="#475569" strokeWidth="0.45" strokeLinejoin="round" strokeOpacity="0.22"/>
      <polygon points="256.00,98.96 392.00,177.48 392.00,216.74 256.00,138.22" fill={u("obs-inner-top")} stroke="#334155" strokeWidth="0.4" strokeLinejoin="round" strokeOpacity="0.2"/>
      <polygon points="392.00,177.48 426.00,157.85 426.00,354.15 392.00,334.52" fill={u("obs-right")} stroke="#475569" strokeWidth="0.45" strokeLinejoin="round" strokeOpacity="0.22"/>
      <polygon points="86.00,157.85 256.00,59.70 290.00,79.33 154.00,157.85 256.00,216.74 222.00,236.37" fill={u("top-l")} stroke="#64748b" strokeWidth="0.55" strokeLinejoin="round" strokeOpacity="0.3"/>
      <polygon points="86.00,157.85 222.00,236.37 188.00,256.00 86.00,197.11" fill={u("arch-left-cap")} stroke="#64748b" strokeWidth="0.55" strokeLinejoin="round" strokeOpacity="0.28"/>
      <polygon points="188.00,256.00 222.00,236.37 222.00,432.67 188.00,413.04" fill={u("pillar-left")} stroke="#64748b" strokeWidth="0.55" strokeLinejoin="round" strokeOpacity="0.28"/>
      <polygon points="222.00,236.37 256.00,216.74 256.00,413.04 222.00,432.67" fill={u("pillar-front")} stroke="#475569" strokeWidth="0.55" strokeLinejoin="round" strokeOpacity="0.28"/>
      <polygon points="256.00,373.78 358.00,314.89 392.00,334.52 256.00,413.04" fill={u("arm-top")} stroke="#64748b" strokeWidth="0.55" strokeLinejoin="round" strokeOpacity="0.3"/>
      <polygon points="256.00,413.04 392.00,334.52 426.00,354.15 256.00,452.30" fill={u("arm-front")} stroke="#475569" strokeWidth="0.55" strokeLinejoin="round" strokeOpacity="0.3"/>
      <polygon points="222.00,432.67 256.00,413.04 256.00,452.30" fill={u("pillar-left")} stroke="#64748b" strokeWidth="0.5" strokeLinejoin="round" strokeOpacity="0.26"/>
      <line x1="256.00" y1="59.70" x2="86.00" y2="157.85" stroke="#ffffff" strokeWidth="1.25" strokeLinecap="round" strokeOpacity="0.72"/>
      <line x1="86.00" y1="157.85" x2="222.00" y2="236.37" stroke="#ffffff" strokeWidth="1.35" strokeLinecap="round" strokeOpacity="0.85"/>
      <line x1="222.00" y1="236.37" x2="222.00" y2="432.67" stroke="#ffffff" strokeWidth="1.45" strokeLinecap="round" strokeOpacity="0.9"/>
      <line x1="222.00" y1="236.37" x2="256.00" y2="216.74" stroke="#ffffff" strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.75"/>
      <line x1="256.00" y1="216.74" x2="256.00" y2="413.04" stroke="#f8fafc" strokeWidth="1.0" strokeLinecap="round" strokeOpacity="0.62"/>
      <line x1="256.00" y1="413.04" x2="392.00" y2="334.52" stroke="#ffffff" strokeWidth="1.35" strokeLinecap="round" strokeOpacity="0.82"/>
      <line x1="256.00" y1="373.78" x2="358.00" y2="314.89" stroke="#f1f5f9" strokeWidth="1.0" strokeLinecap="round" strokeOpacity="0.62"/>
      <line x1="256.00" y1="452.30" x2="426.00" y2="354.15" stroke="#cbd5e1" strokeWidth="1.0" strokeLinecap="round" strokeOpacity="0.55"/>
      <line x1="256.00" y1="59.70" x2="426.00" y2="157.85" stroke="#94a3b8" strokeWidth="0.9" strokeLinecap="round" strokeOpacity="0.36"/>
      <line x1="426.00" y1="157.85" x2="426.00" y2="354.15" stroke="#94a3b8" strokeWidth="0.85" strokeLinecap="round" strokeOpacity="0.3"/>
      <line x1="86.00" y1="197.11" x2="86.00" y2="354.15" stroke="#64748b" strokeWidth="0.85" strokeLinecap="round" strokeOpacity="0.3"/>
      <line x1="86.00" y1="354.15" x2="188.00" y2="413.04" stroke="#64748b" strokeWidth="0.8" strokeLinecap="round" strokeOpacity="0.26"/>
    </svg>
  );

  if (!showText) {
    return svg;
  }

  return (
    <span
      role="img"
      aria-label={label}
      className={cn("inline-flex items-center gap-2 select-none", className)}
    >
      {svg}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 48"
        fill="none"
        height={wordmarkHeight}
        aria-hidden="true"
        className={cn("w-auto shrink-0 select-none", textClassName)}
      >
        <g className="fill-foreground" fillRule="evenodd">
          <path d="M0 0 H9.6 V38.4 H29 V48 H0 Z" />
          <path d="M36 0 H45.6 V30 A8.4 8.4 0 0 0 62.4 30 V0 H72 V30 A18 18 0 0 1 36 30 Z" />
          <path d="M81 0 H90.6 V48 H81 Z" />
          <path d="M99 0 H110.6 L120 15.8 L129.4 0 H141 L125.8 24 L141 48 H129.4 L120 32.2 L110.6 48 H99 L114.2 24 Z" />
        </g>
        <g className="fill-muted-foreground" fillRule="evenodd">
          <path d="M154 0 H190 V9.6 H176.8 V48 H167.2 V9.6 H154 Z" />
          <path d="M198 0 H229 V9.6 H198 Z M198 19.2 H224 V28.8 H198 Z M198 38.4 H229 V48 H198 Z" />
          <path d="M274.2 10.6 A24 24 0 1 0 274.2 37.4 L267.4 30.8 A14.4 14.4 0 1 1 267.4 17.2 Z" />
          <path d="M283 0 H292.6 V19.2 H309.4 V0 H319 V48 H309.4 V28.8 H292.6 V48 H283 Z" />
        </g>
      </svg>
    </span>
  );
}

export interface LuixTechBadgeProps {
  /** Destination URL (defaults to the LuixTech portal). */
  href?: string;
  /** Optional custom attribution label (defaults to locale brand.byLuixTech). */
  label?: string;
  /** Compact visual size preset. */
  size?: "xs" | "sm";
  /** Additional classes for the anchor element. */
  className?: string;
}

/**
 * Compact, monochrome-first attribution badge linking back to the LuixTech ecosystem portal.
 */
export function LuixTechBadge({
  href = LUIXTECH_PORTAL_URL,
  label,
  size = "xs",
  className,
}: LuixTechBadgeProps) {
  const { brand } = useUILocale();
  const resolvedLabel = label ?? brand.byLuixTech;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={brand.visitPortal}
      className={cn(
        "inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors",
        size === "xs" ? "text-xs" : "text-sm",
        className,
      )}
    >
      <LuixTechLogo size={size === "xs" ? 14 : 16} />
      <span className="font-medium leading-none">{resolvedLabel}</span>
    </a>
  );
}
