export const DEFAULT_TIME_ZONE = "UTC";
export const DEFAULT_DATE_FORMAT = "YYYY-MM-DD";
export const DEFAULT_TIME_FORMAT = "HH:mm:ss";
export const DEFAULT_DATE_TIME_FORMAT = "YYYY-MM-DD HH:mm:ss";

export function formatDateTime(
  dateTimeFormat: string,
  timeZone: string,
  value?: string | number | null | Date,
): string {
  if (!value && value !== 0) {
    return "";
  }
  const rawValue =
    typeof value === "string" && /^\d+$/.test(value.trim())
      ? Number(value.trim())
      : value;
  const date = value instanceof Date ? value : new Date(rawValue);
  if (isNaN(date.getTime())) return "";

  try {
    const tz = timeZone || DEFAULT_TIME_ZONE;
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const parts = formatter.formatToParts(date);
    const getPart = (type: string) =>
      parts.find((p) => p.type === type)?.value || "";

    const YYYY = getPart("year");
    const MM = getPart("month");
    const DD = getPart("day");
    const HH = getPart("hour");
    const mm = getPart("minute");
    const ss = getPart("second");

    return dateTimeFormat
      .replace(/YYYY|yyyy/g, YYYY)
      .replace(/MM/g, MM)
      .replace(/DD|dd/g, DD)
      .replace(/HH/g, HH)
      .replace(/mm/g, mm)
      .replace(/ss/g, ss);
  } catch {
    return date.toLocaleString();
  }
}

export type DateTimeMode =
  | "datetime"
  | "date"
  | "time"
  | "datetime-no-seconds"
  | "time-no-seconds";

export interface UserTimePreferences {
  /** Without one, times follow the browser. */
  timeZoneId?: string | null;
  /** 24H without one. ISO times are always in UTC. */
  timeFormatId?: "24H" | "12H" | "ISO" | null;
}

/**
 * The time as the user wants to see it: "2026-12-27 14:05:09", "2026-12-27 02:05:09 PM" or, in UTC,
 * "2026-12-27 14:05:09Z". Empty for a missing or invalid value.
 */
export function formatUserTime(
  value: string | number | Date | null | undefined,
  { timeZoneId, timeFormatId }: UserTimePreferences = {},
  mode: DateTimeMode = "datetime",
): string {
  const iso = timeFormatId === "ISO";
  const zone = iso
    ? "UTC"
    : timeZoneId ||
      Intl.DateTimeFormat().resolvedOptions().timeZone ||
      DEFAULT_TIME_ZONE;
  const format = (pattern: string) => formatDateTime(pattern, zone, value);

  const date = mode.startsWith("time") ? "" : format(DEFAULT_DATE_FORMAT);
  if (mode === "date") return date;

  let time = format(mode.endsWith("no-seconds") ? "HH:mm" : DEFAULT_TIME_FORMAT);
  if (!time) return "";
  if (timeFormatId === "12H") {
    const hour = Number(time.slice(0, 2));
    const hour12 = String(hour % 12 || 12).padStart(2, "0");
    time = `${hour12}${time.slice(2)} ${hour < 12 ? "AM" : "PM"}`;
  }
  if (iso) time += "Z";
  return date ? `${date} ${time}` : time;
}
