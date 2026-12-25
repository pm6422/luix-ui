import { useUILocale } from "@/components/ui-locale-provider";
import { InlineLoading } from "./inline-loading";

export interface RouteLoadingProps {
  text?: string;
}

export default function RouteLoading({ text }: RouteLoadingProps) {
  const locale = useUILocale().loading;

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-background">
      <InlineLoading size="lg" text={text ?? locale.text} />
    </div>
  );
}
