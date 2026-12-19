import {
  tableFeatures,
  coreFeatures,
  rowSortingFeature,
  rowPaginationFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowSelectionFeature,
  type ColumnDef,
  type RowData,
} from "@tanstack/react-table";

export const _tableFeatures = tableFeatures({
  ...coreFeatures,
  rowSortingFeature,
  rowPaginationFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  rowSelectionFeature,
});

export type AppTableFeatures = typeof _tableFeatures;

// Use this for column definitions: const columns: AppColumnDef<YourRowType>[]
export type AppColumnDef<TData extends RowData> = ColumnDef<AppTableFeatures, TData>;
