import { useState, type FormEvent, type ReactNode } from "react";
import {
  DangerCircleIcon as DangerCircleBoldDuotone,
  EyeClosedIcon as EyeClosedBoldDuotone,
  EyeIcon as EyeBoldDuotone,
  LockKeyholeIcon as LockKeyholeBoldDuotone,
  ShieldKeyholeIcon as ShieldKeyholeBoldDuotone,
  UserCircleIcon as UserCircleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { LoadingButton } from "@/components/custom/loading-button";
import { useUILocale } from "@/components/ui-locale-provider";
import { Input } from "@/components/custom/form-field/controls";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/handle-error";
import { cn } from "@/lib/utils";

export interface LocalSignInCardProps {
  login: (credentials: {
    username: string;
    password: string;
  }) => Promise<unknown>;
  onSignedIn: () => void;
  defaultUsername?: string;
  /** Replaces the sentence next to the shield. */
  description?: string;
  /** Text colour of the shield and its glow, the colour of the app. */
  accentClassName?: string;
  className?: string;
}

const INPUT_CLASS =
  "h-full flex-1 rounded-none border-0 bg-transparent px-0 text-base shadow-none placeholder:text-muted-foreground/45 focus-visible:border-0 focus-visible:ring-0 md:text-sm dark:bg-transparent";

function SignInField({
  id,
  label,
  icon,
  children,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="group space-y-2.5">
      <Label
        htmlFor={id}
        className="text-xs font-semibold tracking-wider text-muted-foreground uppercase transition-colors group-focus-within:text-foreground"
      >
        {label}
      </Label>
      <div className="flex h-12 w-full items-center gap-3 rounded-xl bg-foreground/5 px-3.5 transition-all duration-200 focus-within:bg-foreground/10 focus-within:ring-1 focus-within:ring-foreground/20 hover:bg-foreground/10">
        <span className="pointer-events-none inline-flex shrink-0 text-muted-foreground/70 transition-colors group-focus-within:text-foreground">
          {icon}
        </span>
        <span
          aria-hidden="true"
          className="h-4 w-px shrink-0 bg-foreground/10"
        />
        {children}
      </div>
    </div>
  );
}

/**
 * Signs in with the password of the app itself, where there is no identity provider. Belongs next
 * to the logo on the start page and looks like the sign-in of the Luix Passport console.
 */
export function LocalSignInCard({
  login,
  onSignedIn,
  defaultUsername,
  description,
  accentClassName,
  className,
}: LocalSignInCardProps) {
  const locale = useUILocale().localSignIn;
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError(null);
    setSubmitting(true);
    try {
      await login({
        username: String(data.get("username")).trim(),
        password: String(data.get("password")),
      });
      onSignedIn();
    } catch (err) {
      setError(getErrorMessage(err, locale.failedMessage));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={cn(
        "relative w-full max-w-lg overflow-hidden rounded-2xl bg-card/75 p-6 shadow-2xl backdrop-blur-2xl sm:p-10 dark:bg-card/45",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-foreground/5 opacity-50 blur-3xl dark:opacity-35"
      />
      <div className="relative space-y-7">
        <div className="hidden items-center gap-4 md:flex">
          <span
            className={cn(
              "relative inline-flex shrink-0 items-center justify-center text-primary",
              accentClassName,
            )}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-current opacity-20 blur-xl"
            />
            <ShieldKeyholeBoldDuotone size={40} className="relative" />
          </span>
          <p className="min-w-0 text-base leading-relaxed font-medium text-foreground/85">
            {description ?? locale.description}
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-600 dark:text-rose-300"
          >
            <DangerCircleBoldDuotone size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form
          onSubmit={submit}
          aria-label={locale.title}
          className="space-y-5"
        >
          <SignInField
            id="username"
            label={locale.usernameLabel}
            icon={<UserCircleBoldDuotone size={20} />}
          >
            <Input
              id="username"
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              defaultValue={defaultUsername}
              placeholder={locale.usernamePlaceholder}
              required
              className={INPUT_CLASS}
            />
          </SignInField>
          <SignInField
            id="password"
            label={locale.passwordLabel}
            icon={<LockKeyholeBoldDuotone size={20} />}
          >
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={locale.passwordPlaceholder}
              required
              className={cn(
                INPUT_CLASS,
                showPassword && "font-mono placeholder:font-sans",
              )}
            />
            <button
              type="button"
              onClick={() => setShowPassword((shown) => !shown)}
              aria-label={
                showPassword
                  ? locale.hidePasswordLabel
                  : locale.showPasswordLabel
              }
              className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground/70 transition-colors hover:bg-muted/70 hover:text-foreground"
            >
              {showPassword ? (
                <EyeClosedBoldDuotone size={18} />
              ) : (
                <EyeBoldDuotone size={18} />
              )}
            </button>
          </SignInField>
          <div className="pt-2">
            <LoadingButton
              type="submit"
              loading={submitting}
              className="h-11 w-full text-sm font-semibold"
            >
              {locale.submitLabel}
            </LoadingButton>
          </div>
        </form>
      </div>
    </div>
  );
}
