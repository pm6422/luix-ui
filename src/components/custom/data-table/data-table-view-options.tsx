import {
  Tuning2Icon as Tuning2BoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { type CrudColumn } from "@/lib/table-features";
import { DropdownMenuCheckboxItem } from "@/components/custom/form-field/controls";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

interface DataTableViewOptionsProps<TData> {
  columns: Array<CrudColumn<TData, unknown>>;
  className?: string;
}

export function DataTableViewOptions<TData>({
  columns,
  className,
}: DataTableViewOptionsProps<TData>) {
  const locale = useUILocale().dataTable;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "hidden h-8 md:flex px-2.5 gap-1.5 text-xs font-medium bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground active:scale-95 transition-all cursor-pointer",
            className,
          )}
        >
          <Tuning2BoldDuotone size={16} />
          {locale.view}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-fit">
        <DropdownMenuLabel>{locale.toggleColumns}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {columns
          .filter(
            (column) =>
              typeof column.accessorFn !== "undefined" && column.getCanHide(),
          )
          .map((column) => {
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {column.id}
              </DropdownMenuCheckboxItem>
            );
          })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
