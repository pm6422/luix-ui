import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import {
  ShieldCheckIcon as ShieldCheckBoldDuotone,
  UserIcon as UserBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { toast } from "sonner";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
          <div className="relative overflow-hidden rounded-2xl bg-card/80 ring-1 ring-border/50 dark:ring-white/[0.06] px-5 py-4">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent" />
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <Avatar className="size-14 ring-1 ring-border/60 shrink-0">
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
                        size={24}
                        className="text-muted-foreground"
                      />
                    </div>
                  )}
                </Avatar>
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base font-bold tracking-tight text-foreground truncate">
                      {user.name}
                    </span>
                    <Badge
                      className={
                        user.isAdmin
                          ? "bg-emerald-500/12 text-emerald-500 border border-emerald-500/25 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0 h-4"
                          : "bg-muted text-muted-foreground border-0 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0 h-4"
                      }
                    >
                      {roleText}
                    </Badge>
                  </div>
                  {user.email && (
                    <p className="text-xs text-muted-foreground truncate">
                      {user.email}
                    </p>
                  )}
                </div>
              </div>

              {authProviderLabel && (
                <div className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground shrink-0">
                  {authProviderIcon ?? (
                    <ShieldCheckBoldDuotone
                      size={15}
                      className="text-emerald-500"
                    />
                  )}
                  {authProviderLabel}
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
