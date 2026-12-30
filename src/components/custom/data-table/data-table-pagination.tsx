import {
  AltArrowLeftIcon as AltArrowLeftLinear,
  AltArrowRightIcon as AltArrowRightLinear,
  DoubleAltArrowLeftIcon as DoubleAltArrowLeftLinear,
  DoubleAltArrowRightIcon as DoubleAltArrowRightLinear,
} from "@solar-icons/react/linear";
import { type CrudTable } from "@/lib/table-features";

import { SelectItem, SelectTrigger } from "@/components/custom/form-field/controls";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectValue,
  SelectGroup,
} from "@/components/ui/select";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

interface DataTablePaginationProps<TData> extends React.ComponentProps<"div"> {
  table: CrudTable<TData>;
  totalCount?: number;
  pageSizeOptions?: number[];
}

export function DataTablePagination<TData>({
  table,
  totalCount,
  pageSizeOptions = [10, 20, 30, 40, 50],
  className,
  ...props
}: DataTablePaginationProps<TData>) {
  const locale = useUILocale().dataTable;
  const pageIndex = table.state.pagination.pageIndex;
  const pageSize = table.state.pagination.pageSize;
  const totalRows = totalCount ?? table.getFilteredRowModel().rows.length;
  const startRecord = totalRows === 0 ? 0 : pageIndex * pageSize + 1;
  const endRecord = Math.min((pageIndex + 1) * pageSize, totalRows);

  return (
    <div
      className={cn(
        "flex w-full flex-col-reverse items-center justify-between gap-4 overflow-auto p-1 sm:flex-row sm:gap-8",
        className,
      )}
      {...props}
    >
      <div className="flex-1 whitespace-nowrap text-foreground font-medium text-sm">
        {totalRows === 0
          ? locale.noRecords
          : locale.showingRange(startRecord, endRecord, totalRows)}
      </div>
      <div className="flex flex-col-reverse items-center gap-4 sm:flex-row sm:gap-6 lg:gap-8">
        <div className="flex items-center space-x-2">
          <p className="whitespace-nowrap font-medium text-sm text-foreground">{locale.rowsPerPage}</p>
          <Select
            value={`${table.state.pagination.pageSize}`}
            onValueChange={(value) => {
              table.setPageSize(Number(value));
            }}
          >
            <SelectTrigger size="sm" className="h-8 py-0 px-2.5 w-[70px] text-xs font-medium">
              <SelectValue placeholder={table.state.pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side="top" className="min-w-[70px] p-1">
              <SelectGroup>
                {pageSizeOptions.map((pageSize) => (
                  <SelectItem key={pageSize} value={`${pageSize}`} className="text-xs py-1 px-2 h-7 min-h-0 cursor-pointer">
                    {pageSize}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center justify-center font-medium text-sm text-foreground">
          {locale.pageOf(
            table.state.pagination.pageIndex + 1,
            table.getPageCount(),
          )}
        </div>
        <div className="flex items-center space-x-1.5">
          <Button
            aria-label={locale.firstPage}
            variant="ghost"
            size="icon"
            className="hidden h-8 w-8 lg:flex bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground active:scale-95 transition-all disabled:opacity-35"
            onClick={() => table.setPageIndex(0)}
            disabled={!table.getCanPreviousPage()}
          >
            <DoubleAltArrowLeftLinear size={15} />
          </Button>
          <Button
            aria-label={locale.previousPage}
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground active:scale-95 transition-all disabled:opacity-35"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <AltArrowLeftLinear size={15} />
          </Button>
          <Button
            aria-label={locale.nextPage}
            variant="ghost"
            size="icon"
            className="h-8 w-8 bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground active:scale-95 transition-all disabled:opacity-35"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            <AltArrowRightLinear size={15} />
          </Button>
          <Button
            aria-label={locale.lastPage}
            variant="ghost"
            size="icon"
            className="hidden h-8 w-8 lg:flex bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground active:scale-95 transition-all disabled:opacity-35"
            onClick={() => table.setPageIndex(table.getPageCount() - 1)}
            disabled={!table.getCanNextPage()}
          >
            <DoubleAltArrowRightLinear size={15} />
          </Button>
        </div>
      </div>
    </div>
  );
}
