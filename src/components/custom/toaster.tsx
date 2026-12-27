import { useTheme } from "@/components/theme-provider";
import { Toaster as Sonner } from "sonner";
import {
  CheckCircleIcon as CheckCircleBoldDuotone,
  DangerTriangleIcon as DangerTriangleBoldDuotone,
  InfoCircleIcon as InfoCircleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { RefreshIcon as RefreshLinear } from "@solar-icons/react/linear";

type ToasterProps = React.ComponentProps<typeof Sonner>;

/** Below the notch, for apps that are opened from the home screen. */
const TOP_OFFSET = "calc(env(safe-area-inset-top, 0px) + 16px)";

function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      position="top-left"
      offset={{ top: TOP_OFFSET, left: 16 }}
      mobileOffset={{ top: TOP_OFFSET, left: 16, right: 16 }}
      icons={{
        success: (
          <CheckCircleBoldDuotone
            size={19}
            className="shrink-0 text-emerald-500 dark:text-emerald-400"
          />
        ),
        error: (
          <DangerTriangleBoldDuotone
            size={19}
            className="shrink-0 text-rose-500 dark:text-rose-400"
          />
        ),
        info: (
          <InfoCircleBoldDuotone
            size={19}
            className="shrink-0 text-blue-500 dark:text-blue-400"
          />
        ),
        warning: (
          <DangerTriangleBoldDuotone
            size={19}
            className="shrink-0 text-amber-500 dark:text-amber-400"
          />
        ),
        loading: (
          <RefreshLinear
            size={18}
            className="shrink-0 animate-spin text-blue-500 dark:text-blue-400"
          />
        ),
      }}
      toastOptions={{
        classNames: {
          toast: "group toast luix-toast font-sans",
          title: "text-[13px] font-semibold tracking-tight",
          description: "text-xs font-normal tracking-tight",
          actionButton:
            "rounded-lg text-[11px] font-semibold px-2.5 py-1 whitespace-nowrap transition-colors",
          cancelButton:
            "rounded-lg text-[11px] font-medium px-2.5 py-1 whitespace-nowrap transition-colors",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
