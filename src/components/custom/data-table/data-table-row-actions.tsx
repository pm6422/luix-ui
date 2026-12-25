import React, { useState } from "react";
import {
  TrashBin2Icon as TrashBin2BoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { type CrudRow } from "@/lib/table-features";
import { Button } from "@/components/ui/button";
import { ConfirmPopover } from "@/components/custom/confirm-popover";
import { toast } from "sonner";
import { useUILocale } from "@/components/ui-locale-provider";
import { getErrorMessage } from "@/lib/handle-error";

interface DataTableRowActionsProps<TData> {
  children: React.ReactNode;
  moreActions?: React.ReactNode;
  entityName?: string;
  row: CrudRow<TData>;
  deleteRow?: (row: TData) => Promise<void>;
  getDeleteConfirmMessage?: (row: TData) => Promise<string | null>;
}

export function DataTableRowActions<TData>({
  children,
  moreActions,
  entityName = "item",
  row,
  deleteRow,
  getDeleteConfirmMessage,
}: DataTableRowActionsProps<TData>) {
  const locale = useUILocale().dataTable;
  const [delConfirmPopoverOpen, setDelConfirmPopoverOpen] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState<string>(
    locale.deleteConfirm,
  );
  const [isFetchingMsg, setIsFetchingMsg] = useState(false);

  async function handleOpenChange(open: boolean) {
    if (open && getDeleteConfirmMessage) {
      setIsFetchingMsg(true);
      try {
        const msg = await getDeleteConfirmMessage(row.original);
        if (msg) {
          setConfirmMessage(msg);
        } else {
          setConfirmMessage(locale.deleteConfirm);
        }
      } catch (e) {
        console.error("Failed to fetch delete confirmation message", e);
      } finally {
        setIsFetchingMsg(false);
      }
    } else if (!open) {
      // Reset message when closing
      setConfirmMessage(locale.deleteConfirm);
    }
    setDelConfirmPopoverOpen(open);
  }

  function clickDeleteYes(): void {
    if (!deleteRow) return;
    toast.promise(deleteRow(row.original), {
      loading: locale.deleting(entityName),
      success: () => {
        setDelConfirmPopoverOpen(false);
        return locale.deleted(entityName);
      },
      error: (error) => {
        setDelConfirmPopoverOpen(false);
        return getErrorMessage(error);
      },
    });
  }

  function clickDeleteNo(): void {
    setDelConfirmPopoverOpen(false);
  }

  return (
    <div className="flex items-center space-x-2">
      {children}
      {moreActions}
      {deleteRow && (
        <ConfirmPopover
          message={isFetchingMsg ? locale.checkingUsage : confirmMessage}
          onClickYes={clickDeleteYes}
          onClickNo={clickDeleteNo}
          open={delConfirmPopoverOpen}
          onOpenChange={handleOpenChange}
        >
          <Button variant="secondary" className="flex size-8 p-0 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer">
            <TrashBin2BoldDuotone size={16} />
            <span className="sr-only">{locale.deleteLabel}</span>
          </Button>
        </ConfirmPopover>
      )}
    </div>
  );
}
