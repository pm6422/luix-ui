import { useState, type FormEvent } from "react";
import { BaseDialog } from "@/components/custom/dialog/base-dialog";
import { LoadingButton } from "@/components/custom/loading-button";
import { useUILocale } from "@/components/ui-locale-provider";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getErrorMessage } from "@/lib/handle-error";

export interface LocalSignInDialogProps {
  login: (credentials: {
    username: string;
    password: string;
  }) => Promise<unknown>;
  onSignedIn: () => void;
  onClose: () => void;
  defaultUsername?: string;
}

/** Signs in with the password of the app itself, where there is no identity provider. */
export function LocalSignInDialog({
  login,
  onSignedIn,
  onClose,
  defaultUsername,
}: LocalSignInDialogProps) {
  const locale = useUILocale().localSignIn;
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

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
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <BaseDialog size="sm" title={locale.title}>
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="username">{locale.usernameLabel}</Label>
            <Input
              id="username"
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              defaultValue={defaultUsername}
              autoFocus={!defaultUsername}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">{locale.passwordLabel}</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              autoFocus={Boolean(defaultUsername)}
              required
            />
          </div>
          {error && (
            <p role="alert" className="text-sm font-medium text-rose-500">
              {error}
            </p>
          )}
          <LoadingButton type="submit" loading={submitting} className="w-full">
            {locale.submitLabel}
          </LoadingButton>
        </form>
      </BaseDialog>
    </Dialog>
  );
}
