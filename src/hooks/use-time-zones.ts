import { useQuery } from "@tanstack/react-query";
import type { TimeZoneOption } from "@/components/custom/display-preferences-form";

/** The time zones to choose from; asked for only once, as they do not change. */
export function useTimeZones(api: {
  getTimeZones: () => Promise<TimeZoneOption[]>;
}) {
  return useQuery({
    queryKey: ["account", "time-zones"],
    queryFn: api.getTimeZones,
    staleTime: Number.POSITIVE_INFINITY,
  });
}
