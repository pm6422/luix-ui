import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Form } from "@/components/ui/form";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AccountIdentityCard } from "@/components/custom/account-identity-card";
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
  authMode?: "oidc" | "local";
  oidcOrigin?: string | null;
  /** Provider name on the identity card. Defaults to "Luix Passport" for OIDC and the localized "Local account" for local sign-in. */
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
  authMode,
  oidcOrigin,
  authProviderLabel,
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
  const resolvedAuthMode: "oidc" | "local" =
    authMode ??
    (oidcOrigin
      ? "oidc"
      : authProviderLabel === loc.localAccount ||
          authProviderLabel === "Local account"
        ? "local"
        : "oidc");

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit} className={cn("space-y-6", className)}>
        {showIdentityCard && user && (
          <AccountIdentityCard
            name={user.name}
            email={user.email}
            picture={user.picture}
            isAdmin={user.isAdmin}
            roleLabel={roleText}
            authMode={resolvedAuthMode}
            oidcOrigin={oidcOrigin}
            providerLabel={authProviderLabel?.trim() || undefined}
            providerIcon={authProviderIcon}
          />
        )}

        <div className="space-y-5">
          <FormFieldCombobox
            control={form.control}
            name="timeZoneId"
            label={loc.timeZoneLabel}
            options={timezoneOptions}
            placeholder={loc.autoTimezone(browserTimeZone)}
            inputClassName="text-xs"
          />

          <div className="grid gap-2">
            <Label className="mb-1 ml-0.5 text-xs font-bold text-foreground/90">
              {loc.timeFormatLabel}
            </Label>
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
