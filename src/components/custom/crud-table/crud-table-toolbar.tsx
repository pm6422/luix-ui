import type * as React from "react";
import { type CrudTable } from "@/lib/table-features";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/custom/search-input";
import {
  CloseCircleIcon as CloseCircleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { DataTableSortList } from "@/components/custom/data-table/data-table-sort-list";
import { DataTableViewOptions } from "@/components/custom/data-table/data-table-view-options";
import { useUILocale } from "@/components/ui-locale-provider";

export interface CrudTableToolbarProps<TData> {
  table: CrudTable<TData>;
  searchPlaceholder?: string;
  resetLabel?: string;
  search: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  isFiltered: boolean;
  onResetFilters: () => void;
  filterPopover?: React.ReactNode | ((table: CrudTable<TData>) => React.ReactNode);
  rightActions?: React.ReactNode;
}

export function CrudTableToolbar<TData>({
  table,
  searchPlaceholder,
  resetLabel,
  search,
  onSearchChange,
  onSearchSubmit,
  isFiltered,
  onResetFilters,
  filterPopover,
  rightActions,
}: CrudTableToolbarProps<TData>) {
  const locale = useUILocale().crudTable;
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between w-full gap-2">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-1 w-full">
        <SearchInput
          value={search}
          onChange={onSearchChange}
          onSearch={onSearchSubmit}
          placeholder={searchPlaceholder}
          className="sm:w-[180px] lg:w-[260px] shrink-0"
        />

        <div className="flex items-center gap-2 flex-wrap w-full sm:w-auto">
          {typeof filterPopover === "function"
            ? filterPopover(table)
            : filterPopover}
          {table && <DataTableSortList table={table} />}
          {table && <DataTableViewOptions columns={table.getAllColumns()} />}
          {rightActions}

          {isFiltered && (
            <Button
              type="button"
              variant="ghost"
              onClick={onResetFilters}
              className="h-8 px-2 lg:px-3 text-xs gap-1.5 font-medium text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
            >
              {resetLabel ?? locale.resetLabel}
              <CloseCircleBoldDuotone size={15} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
