import { useId } from "react";
import { cn } from "@/lib/utils";

export interface DefaultAvatarProps {
  className?: string;
}

/**
 * The portrait shown for users without a picture: a lit glass figure inside a dark emerald orb.
 * It fills its parent, stays sharp at any size and looks the same in both themes.
 */
export function DefaultAvatar({ className }: DefaultAvatarProps) {
  // Several avatars can be on one page, so the gradients need names of their own.
  const id = `avatar${useId().replace(/\W/g, "")}`;
  const fill = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      data-slot="default-avatar"
      className={cn("size-full select-none", className)}
    >
      <defs>
        <clipPath id={`${id}-orb`}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
        <linearGradient id={`${id}-base`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#0f4a43" />
          <stop offset="0.5" stopColor="#08201f" />
          <stop offset="1" stopColor="#04100f" />
        </linearGradient>
        <radialGradient id={`${id}-teal`}>
          <stop offset="0" stopColor="#2dd4bf" stopOpacity="0.85" />
          <stop offset="1" stopColor="#2dd4bf" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-violet`}>
          <stop offset="0" stopColor="#6366f1" stopOpacity="0.7" />
          <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-head`} cx="0.36" cy="0.26" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#c6fbe9" />
          <stop offset="0.72" stopColor="#4fd8b4" />
          <stop offset="1" stopColor="#0f8f7c" />
        </radialGradient>
        <linearGradient id={`${id}-body`} x1="0.25" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#e4fff6" />
          <stop offset="0.3" stopColor="#6ee7c5" />
          <stop offset="0.75" stopColor="#12957f" />
          <stop offset="1" stopColor="#0a4f4a" />
        </linearGradient>
        <radialGradient id={`${id}-shade`}>
          <stop offset="0" stopColor="#032320" stopOpacity="0.65" />
          <stop offset="1" stopColor="#032320" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="0.65" stopColor="#5eead4" stopOpacity="0.05" />
          <stop offset="1" stopColor="#5eead4" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      <g clipPath={fill("orb")}>
        <rect width="64" height="64" fill={fill("base")} />
        {/* Aurora behind the figure */}
        <ellipse cx="50" cy="14" rx="30" ry="24" fill={fill("teal")} />
        <ellipse cx="6" cy="42" rx="26" ry="26" fill={fill("violet")} />

        {/* Figure, with the shadow of the head on the shoulders */}
        <path
          d="M9 68C9 50 18.5 41.5 32 41.5S55 50 55 68Z"
          fill={fill("body")}
        />
        <ellipse cx="33" cy="42" rx="12" ry="5" fill={fill("shade")} />
        <circle cx="32" cy="26" r="11.5" fill={fill("head")} />
      </g>

      <circle
        cx="32"
        cy="32"
        r="31.25"
        fill="none"
        stroke={fill("rim")}
        strokeWidth="1.5"
      />
    </svg>
  );
}
