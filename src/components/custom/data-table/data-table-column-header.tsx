import {
  RiArrowDownSLine,
  RiArrowUpSLine,
  RiEyeOffFill,
} from "@remixicon/react";
import { type CrudColumn } from "@/lib/table-features";
import { Button } from "@/components/custom/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";
import React from "react";

interface DataTableColumnHeaderProps<
  TData,
  TValue,
> extends React.HTMLAttributes<HTMLDivElement> {
  column: CrudColumn<TData, TValue>;
  title: string;
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  const locale = useUILocale().dataTable;
  if (!column.getCanSort()) {
    return <div className={cn(className, "text-xs")}>{title}</div>;
  }

  return (
    <div className={cn("flex items-center space-x-2", className)}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="-ml-3 h-8 data-[state=open]:bg-accent cursor-pointer"
          >
            <span>{title}</span>
            {column.getIsSorted() === "desc" ? (
              <RiArrowDownSLine size={13} className="ml-1.5" />
            ) : column.getIsSorted() === "asc" ? (
              <RiArrowUpSLine size={13} className="ml-1.5" />
            ) : (
              <RiArrowDownSLine size={13} className="ml-1.5 opacity-30" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => column.toggleSorting(false)} className="text-xs font-semibold">
            <RiArrowUpSLine size={14} className="mr-2 text-primary" />
            {locale.asc}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => column.toggleSorting(true)} className="text-xs font-semibold">
            <RiArrowDownSLine size={14} className="mr-2 text-primary" />
            {locale.desc}
          </DropdownMenuItem>
          {column.getCanHide() && <DropdownMenuSeparator />}
          {column.getCanHide() && (
            <DropdownMenuItem onClick={() => column.toggleVisibility(false)} className="text-xs font-semibold">
              <RiEyeOffFill size={14} className="mr-2 text-muted-foreground" />
              {locale.hide}
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
