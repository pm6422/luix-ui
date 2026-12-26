import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import {
  LetterIcon as LetterBoldDuotone,
  ShieldCheckIcon as ShieldCheckBoldDuotone,
  UserIcon as UserBoldDuotone,
  VerifiedCheckIcon as VerifiedCheckBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { toast } from "sonner";
import { Avatar } from "@/components/ui/avatar";
import { Form } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FormFieldCombobox from "@/components/custom/form-field/combobox";
import { LoadingButton } from "@/components/custom/loading-button";
import type { Option as SelectOption } from "@/components/custom/multi-select";
import { useUILocale, type UILocale } from "@/components/ui-locale-provider";
import { getErrorMessage } from "@/lib/handle-error";
import { cn } from "@/lib/utils";

const AUTO_TZ = "__AUTO__";

export type DisplayTimeFormat = "24H" | "12H" | "ISO";

export interface TimezoneOptionItem {
  dictCode: string;
  dictName?: string | null;
}

export interface DisplayPreferencesUser {
  name?: string;
  email?: string;
  picture?: string | null;
  isAdmin?: boolean;
  roleLabel?: string;
  timeZoneId?: string | null;
  timeFormatId?: string | null;
}

export interface DisplayPreferencesPayload {
  timeZoneId: string | null;
  timeFormatId: DisplayTimeFormat;
}

export interface DisplayPreferencesFormProps {
  user?: DisplayPreferencesUser | null;
  timezones: TimezoneOptionItem[];
  onSave: (values: DisplayPreferencesPayload) => Promise<void>;
  showIdentityCard?: boolean;
  authProviderLabel?: string;
  /** Optional custom icon for the identity provider badge. */
  authProviderIcon?: ReactNode;
  saveLabel?: string;
  savingLabel?: string;
  successMessage?: string;
  labels?: Partial<UILocale["displayPreferences"]>;
  className?: string;
}

interface InternalFormValues {
  timeZoneId: string;
}

function normalizeTimeFormat(raw?: string | null): DisplayTimeFormat {
  if (raw === "12H" || raw === "ISO") return raw;
  return "24H";
}

export function DisplayPreferencesForm({
  user,
  timezones,
  onSave,
  showIdentityCard = true,
  authProviderLabel = "Luix Passport",
  authProviderIcon,
  saveLabel,
  savingLabel,
  successMessage,
  labels,
  className,
}: DisplayPreferencesFormProps) {
  const ctxLocale = useUILocale().displayPreferences;
  const loc = { ...ctxLocale, ...labels };
  const resolvedSaveLabel = saveLabel ?? loc.saveLabel;
  const resolvedSavingLabel = savingLabel ?? loc.savingLabel;
  const resolvedSuccessMessage = successMessage ?? loc.successMessage;
  const browserTimeZone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    [],
  );

  const form = useForm<InternalFormValues>({
    defaultValues: {
      timeZoneId: user?.timeZoneId || AUTO_TZ,
    },
  });

  const [timeFormatId, setTimeFormatId] = useState<DisplayTimeFormat>(() =>
    normalizeTimeFormat(user?.timeFormatId),
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    form.reset({ timeZoneId: user?.timeZoneId || AUTO_TZ });
    setTimeFormatId(normalizeTimeFormat(user?.timeFormatId));
  }, [form, user?.timeFormatId, user?.timeZoneId]);

  const timezoneOptions = useMemo<SelectOption[]>(() => {
    const mapped = timezones.map((tz) => {
      const offsetMatch = tz.dictName?.match(/\(([^)]+)\)/);
      const offset = offsetMatch ? offsetMatch[1] : "";
      return {
        label: offset
          ? `(UTC${offset}) ${tz.dictCode}`
          : tz.dictName || tz.dictCode,
        value: tz.dictCode,
      };
    });
    return [
      {
        label: loc.autoTimezone(browserTimeZone),
        value: AUTO_TZ,
      },
      ...mapped,
    ];
  }, [browserTimeZone, loc, timezones]);

  const handleSubmit = form.handleSubmit(async (values) => {
    setSaving(true);
    try {
      await onSave({
        timeZoneId: values.timeZoneId === AUTO_TZ ? null : values.timeZoneId,
        timeFormatId,
      });
      if (resolvedSuccessMessage) {
        toast.success(resolvedSuccessMessage);
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  });

  const roleText = user?.roleLabel || (user?.isAdmin ? loc.adminRole : loc.userRole);

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className={cn("space-y-6", className)}>
        {showIdentityCard && user && (
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted/70 via-card to-emerald-500/10 p-5 shadow-xl sm:px-7 sm:py-6 dark:from-card/95 dark:via-card/80 dark:to-emerald-950/40">
            {/* 45° fine brushed titanium texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-45deg,rgba(15,23,42,0.022)_0px,rgba(15,23,42,0.022)_1px,transparent_1px,transparent_3px)] dark:bg-[repeating-linear-gradient(-45deg,rgba(255,255,255,0.018)_0px,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_3px)]"
            />
            {/* Diagonal metallic specular sheen band */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.75)_46%,rgba(16,185,129,0.09)_56%,transparent_76%)] dark:bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.065)_46%,rgba(52,211,153,0.08)_54%,transparent_74%)]"
            />
            {/* Restrained right-side emerald ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-14 h-56 w-64 rounded-full bg-emerald-500/15 blur-3xl"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative shrink-0">
                  <Avatar className="size-14 bg-card shadow-lg sm:size-16">
                    {user.picture ? (
                      <img
                        src={user.picture}
                        alt={user.name || loc.profileAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-muted">
                        <UserBoldDuotone
                          size={26}
                          className="text-muted-foreground"
                        />
                      </div>
                    )}
                  </Avatar>
                  <span
                    aria-hidden="true"
                    className="absolute right-0.5 bottom-0.5 size-3.5 rounded-full bg-emerald-500 ring-2 ring-card"
                  />
                </div>
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="truncate text-base font-black tracking-tight text-foreground sm:text-lg">
                      {user.name}
                    </span>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase",
                        user.isAdmin
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-foreground/5 text-muted-foreground",
                      )}
                    >
                      {user.isAdmin && (
                        <span className="inline-flex shrink-0 text-emerald-500">
                          <ShieldCheckBoldDuotone size={12} />
                        </span>
                      )}
                      {roleText}
                    </span>
                  </div>
                  {user.email && (
                    <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                      <LetterBoldDuotone
                        size={15}
                        className="shrink-0 opacity-70"
                      />
                      <span className="truncate">{user.email}</span>
                      <span className="inline-flex shrink-0 text-emerald-500">
                        <VerifiedCheckBoldDuotone size={15} />
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {(authProviderIcon || authProviderLabel) && (
                <div className="flex shrink-0 flex-col items-start gap-1.5 pt-2 sm:items-end sm:pt-0">
                  {authProviderIcon ?? (
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold tracking-tight text-foreground">
                      <span className="inline-flex shrink-0 text-emerald-500">
                        <ShieldCheckBoldDuotone size={16} />
                      </span>
                      {authProviderLabel}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="space-y-5">
          <FormFieldCombobox
            control={form.control}
            name="timeZoneId"
            label={loc.timeZoneLabel}
            options={timezoneOptions}
            placeholder={loc.autoTimezone(browserTimeZone)}
          />

          <div className="space-y-2">
            <Label className="text-xs font-semibold">{loc.timeFormatLabel}</Label>
            <Select
              value={timeFormatId}
              onValueChange={(val) => setTimeFormatId(val as DisplayTimeFormat)}
            >
              <SelectTrigger className="h-9 w-full text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24H">{loc.format24H}</SelectItem>
                <SelectItem value="12H">{loc.format12H}</SelectItem>
                <SelectItem value="ISO">{loc.formatISO}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <LoadingButton
            type="submit"
            loading={saving}
            className="w-full sm:w-auto rounded-xl"
          >
            {saving ? resolvedSavingLabel : resolvedSaveLabel}
          </LoadingButton>
        </div>
      </form>
    </Form>
  );
}
