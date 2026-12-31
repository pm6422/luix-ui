export interface DragHandleIconProps {
  size?: number;
  className?: string;
}

/** Six dots for the handle of entries that can be put in another order. */
export function DragHandleIcon({ size = 16, className }: DragHandleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-3 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {[3, 8, 13].map((y) => (
        <path
          key={y}
          d={`M1 ${y}a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0-2.5 0M6.5 ${y}a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0-2.5 0`}
        />
      ))}
    </svg>
  );
}
