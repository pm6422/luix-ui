import { useId, useState, ReactNode } from "react";
import { DialogClose } from "@/components/ui/dialog";
import { Form } from "@/components/ui/form";
import { FieldErrors, FieldValues, UseFormReturn } from "react-hook-form";
import FormErrors from "@/components/custom/dialog/form-errors";
import {
  BaseDialog,
  type BaseDialogSize,
} from "@/components/custom/dialog/base-dialog";
import { Button } from "@/components/custom/button";
import { LoadingButton } from "@/components/custom/loading-button";
import { toast } from "sonner";
import { useUILocale } from "@/components/ui-locale-provider";
import { getErrorMessage } from "@/lib/handle-error";

export interface FormDialogProps<T extends FieldValues> {
  children: ReactNode;
  entityName: string;
  id?: string | number | null;
  form: UseFormReturn<T>;
  title?: string;
  description?: string;
  size?: BaseDialogSize;
  className?: string;
  save?: (formData: T) => Promise<unknown>;
  afterSave?: (success: boolean) => void;
  setOpen: (open: boolean) => void;
  submitText?: string;
  loadingText?: string;
  cancelText?: string;
  savingToastText?: string;
  savedToastText?: string;
  formatError?: (err: unknown) => string;
  fieldLabels?: Record<string, string>;
  readonly?: boolean;
  debug?: boolean;
  customError?: FieldErrors;
  submitDisabled?: boolean;
  showCloseButton?: boolean;
  /** Whether clicking outside closes the dialog. Defaults to `false` when editable (`!readonly`). */
  closeOnOutsideClick?: boolean;
  /** Whether pressing Escape closes the dialog. Defaults to `true` (disabled while saving). */
  closeOnEscape?: boolean;
}

const FormDialog = <T extends FieldValues>({
  children,
  entityName,
  id,
  form,
  title,
  description,
  size = "md",
  className,
  save,
  afterSave,
  setOpen,
  submitText,
  loadingText,
  cancelText,
  savingToastText,
  savedToastText,
  formatError = getErrorMessage,
  fieldLabels,
  readonly = false,
  debug = false,
  customError,
  submitDisabled = false,
  showCloseButton = true,
  closeOnOutsideClick,
  closeOnEscape = true,
}: FormDialogProps<T>) => {
  const locale = useUILocale().formDialog;
  const [saving, setSaving] = useState(false);
  const formId = useId();

  function onSubmit(formData: T): void {
    if (!save) return;
    setSaving(true);
    toast.promise(save(formData), {
      loading: savingToastText ?? locale.savingToast(entityName),
      success: (data) => {
        setOpen(false);
        if (!id) form.reset();
        afterSave?.(true);
        setSaving(false);
        return typeof data === "string"
          ? data
          : (savedToastText ?? locale.savedToast(entityName));
      },
      error: (err) => {
        afterSave?.(false);
        setSaving(false);
        return formatError(err);
      },
    });
  }

  const resolvedTitle =
    title ||
    (readonly
      ? locale.viewTitle(entityName)
      : id
        ? locale.editTitle(entityName)
        : locale.addTitle(entityName));
  const resolvedSubmitLabel = saving
    ? (loadingText ?? (submitText ? `${submitText}...` : locale.savingText))
    : (submitText ?? locale.saveText);
  const resolvedCancelText = cancelText ?? locale.cancelText;

  return (
    <BaseDialog
      title={resolvedTitle}
      description={description}
      size={size}
      className={className}
      headerClassName="px-6 py-4 pr-12"
      titleClassName="capitalize text-base md:text-lg"
      contentClassName="px-6 py-4 flex flex-col gap-4"
      footerClassName="px-6 py-3"
      showCloseButton={showCloseButton}
      closeOnOutsideClick={closeOnOutsideClick ?? readonly}
      closeOnEscape={closeOnEscape && !saving}
      footer={
        <>
          <DialogClose asChild>
            <Button type="button" variant="outline" disabled={saving}>
              {resolvedCancelText}
            </Button>
          </DialogClose>
          {!readonly && (
            <LoadingButton
              type="submit"
              form={formId}
              loading={saving}
              disabled={submitDisabled}
              className="min-w-[80px]"
            >
              {resolvedSubmitLabel}
            </LoadingButton>
          )}
        </>
      }
    >
      <Form {...form}>
        <form
          id={formId}
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FormErrors
            form={form}
            error={customError}
            fieldLabels={fieldLabels}
          />

          <div className="flex flex-col gap-3">{children}</div>

          {debug && (
            <pre className="mt-2 rounded-md bg-slate-950 p-4 overflow-x-auto text-[10px]">
              <code className="text-rose-500">
                {JSON.stringify(form.getValues(), null, 2)}
              </code>
            </pre>
          )}
        </form>
      </Form>
    </BaseDialog>
  );
};

export default FormDialog;
