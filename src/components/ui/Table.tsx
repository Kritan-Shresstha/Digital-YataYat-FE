import {
  flexRender,
  createCoreRowModel,
  createSortedRowModel,
  createFilteredRowModel,
  createPaginatedRowModel,
  useTable,
} from "@tanstack/react-table";
import React from "react";
import { _tableFeatures, type AppColumnDef } from "./tableConfig";

// v9's TypeScript types don't yet expose row-model factories or all table methods
// on the generic interface. Cast once at the boundary; runtime behavior is correct.
// v9's TypeScript generics don't yet expose row-model factories or all table
// methods on the public interface. Single cast at the boundary; runtime is correct.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const _useTable = useTable as (opts: any) => any;

const _rowModels = {
  coreRowModel: createCoreRowModel(),
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
};

interface V9HeaderGroup {
  id: string;
  headers: V9Header[];
}
interface V9Header {
  id: string;
  colSpan: number;
  isPlaceholder: boolean;
  column: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    columnDef: { header: any };
    getCanSort: () => boolean;
    getIsSorted: () => false | "asc" | "desc";
    getToggleSortingHandler: () => (() => void) | undefined;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getContext: () => any;
}
interface V9Row {
  id: string;
  getVisibleCells: () => V9Cell[];
}
interface V9Cell {
  id: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  column: { columnDef: { cell: any } };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getContext: () => any;
}

interface TableProps<TData extends object> {
  data: TData[];
  columns: AppColumnDef<TData>[];
  loading?: boolean;
  enablePagination?: boolean;
  pageSize?: number;
  emptyMessage?: string;
  className?: string;
}

export default function Table<TData extends object>({
  data,
  columns,
  loading = false,
  enablePagination = true,
  pageSize = 10,
  emptyMessage = "No data available.",
  className = "",
}: TableProps<TData>) {
  const table = _useTable({
    features: { ..._tableFeatures, ..._rowModels },
    data,
    columns,
    initialState: {
      pagination: { pageIndex: 0, pageSize },
    },
  });

  const { rows } = table.getRowModel();
  const headerGroups = table.getHeaderGroups();
  const pagination = table.state?.pagination ?? {
    pageIndex: 0,
    pageSize,
  };
  const pageCount: number = table.getPageCount?.() ?? 0;
  const totalRows: number =
    table.getFilteredRowModel?.()?.rows?.length ?? data.length;

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="overflow-x-auto rounded-md border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-deodar/5 text-deodar text-sm">
            {headerGroups.map((headerGroup: V9HeaderGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header: V9Header) => (
                  <th
                    key={header.id}
                    colSpan={header.colSpan}
                    className="px-4 py-3 font-medium select-none"
                  >
                    {header.isPlaceholder ? null : (
                      <div
                        className={
                          header.column.getCanSort?.()
                            ? "flex items-center gap-1 cursor-pointer hover:text-gray-900"
                            : ""
                        }
                        onClick={header.column.getToggleSortingHandler?.()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                        {header.column.getCanSort?.() && (
                          <SortIcon direction={header.column.getIsSorted()} />
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-gray-400"
                >
                  <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-10 text-center text-gray-400"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              rows.map((row: V9Row) => (
                <tr
                  key={row.id}
                  className="bg-ticket hover:bg-paper transition-colors"
                >
                  {row.getVisibleCells().map((cell: V9Cell) => (
                    <td key={cell.id} className="px-4 py-3 text-gray-700">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {enablePagination && !loading && totalRows > 0 && (
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            Showing{" "}
            {pagination.pageIndex * pagination.pageSize + 1}–
            {Math.min(
              (pagination.pageIndex + 1) * pagination.pageSize,
              totalRows
            )}{" "}
            of {totalRows} results
          </span>

          <div className="flex items-center gap-1">
            <PaginationButton
              onClick={() => table.firstPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label="First page"
            >
              «
            </PaginationButton>
            <PaginationButton
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              aria-label="Previous page"
            >
              ‹
            </PaginationButton>

            {buildPageRange(pagination.pageIndex, pageCount).map(
              (page, i) =>
                page === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-2">
                    …
                  </span>
                ) : (
                  <PaginationButton
                    key={page}
                    onClick={() => table.setPageIndex(page as number)}
                    active={pagination.pageIndex === (page as number)}
                  >
                    {(page as number) + 1}
                  </PaginationButton>
                )
            )}

            <PaginationButton
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              aria-label="Next page"
            >
              ›
            </PaginationButton>
            <PaginationButton
              onClick={() => table.lastPage()}
              disabled={!table.getCanNextPage()}
              aria-label="Last page"
            >
              »
            </PaginationButton>
          </div>
        </div>
      )}
    </div>
  );
}

function SortIcon({ direction }: { direction: false | "asc" | "desc" }) {
  if (!direction)
    return (
      <span className="text-gray-300 text-xs leading-none flex flex-col">
        <span>▲</span>
        <span>▼</span>
      </span>
    );
  return (
    <span className="text-primary text-xs">
      {direction === "asc" ? "▲" : "▼"}
    </span>
  );
}

function PaginationButton({
  children,
  active,
  disabled,
  onClick,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  "aria-label"?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-current={active ? "page" : undefined}
      className={[
        "h-8 min-w-8 px-2 rounded flex items-center justify-center transition-colors text-sm",
        active
          ? "bg-primary text-white font-medium"
          : "hover:bg-gray-100 text-gray-600",
        disabled ? "opacity-40 cursor-not-allowed pointer-events-none" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}

function buildPageRange(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i);
  if (current < 4) return [0, 1, 2, 3, 4, "...", total - 1];
  if (current > total - 5)
    return [0, "...", total - 5, total - 4, total - 3, total - 2, total - 1];
  return [0, "...", current - 1, current, current + 1, "...", total - 1];
}
