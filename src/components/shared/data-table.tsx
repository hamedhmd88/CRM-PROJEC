"use client";

import { useMemo, type ReactNode } from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { usePreferences } from "@/components/providers";

const features = tableFeatures({});
export type TableColumn<T> = {
  id: string;
  title: string;
  cell: (row: T) => ReactNode;
  sortKey?: string;
};
/** Rows are supplied by the caller. Sorting and paging are controlled at the server boundary. */
export function DataTable<T extends object>({
  rows,
  columns,
  rowId,
  onSort,
  sort,
  sortDirection = "ascending",
  selection,
  onSelect,
  loading = false,
  error,
  visibleColumns,
  renderActions,
  renderMobileRow,
  bulkActions,
  label,
}: {
  rows: T[];
  columns: TableColumn<T>[];
  rowId: (row: T) => string;
  onSort?: (key: string) => void;
  sort?: string;
  sortDirection?: "ascending" | "descending";
  selection?: ReadonlySet<string>;
  onSelect?: (ids: Set<string>) => void;
  loading?: boolean;
  error?: string;
  visibleColumns?: ReadonlySet<string>;
  renderActions?: (row: T) => ReactNode;
  bulkActions?: ReactNode;
  label?: string;
  renderMobileRow?: (row: T) => ReactNode;
}) {
  const { t } = usePreferences();
  const displayed = useMemo(
    () =>
      visibleColumns
        ? columns.filter((column) => visibleColumns.has(column.id))
        : columns,
    [columns, visibleColumns],
  );
  const definitions = useMemo(() => {
    const helper = createColumnHelper<typeof features, T>();
    return helper.columns(
      displayed.map((column) =>
        helper.accessor((row) => column.cell(row), {
          id: column.id,
          header: column.title,
          cell: (info) => info.getValue(),
        }),
      ),
    );
  }, [displayed]);
  const table = useTable<typeof features, T>({
    features,
    columns: definitions,
    data: rows,
    getRowId: rowId,
  });
  if (loading)
    return (
      <div role="status" className="notice">
        {t.loading}
      </div>
    );
  if (error)
    return (
      <div role="alert" className="notice notice--error">
        {error}
      </div>
    );
  return (
    <div>
      {!!selection?.size && bulkActions && (
        <div className="page-toolbar">{bulkActions}</div>
      )}
      <div className={`table-scroll ${renderMobileRow ? "table-desktop" : ""}`}>
        <table className="data-table" aria-label={label}>
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {selection && onSelect && (
                  <th scope="col">
                    <input
                      type="checkbox"
                      aria-label={t.selectAll}
                      disabled={!rows.length}
                      checked={
                        rows.length > 0 &&
                        rows.every((row) => selection.has(rowId(row)))
                      }
                      onChange={(event) => {
                        const next = new Set(selection);
                        for (const row of rows) {
                          if (event.target.checked) next.add(rowId(row));
                          else next.delete(rowId(row));
                        }
                        onSelect(next);
                      }}
                    />
                  </th>
                )}
                {group.headers.map((header) => {
                  const column = columns.find((c) => c.id === header.column.id);
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      aria-sort={
                        column?.sortKey && sort === column.sortKey
                          ? sortDirection
                          : undefined
                      }
                    >
                      {column?.sortKey && onSort ? (
                        <button
                          type="button"
                          className="table-sort"
                          onClick={() => onSort(column.sortKey!)}
                        >
                          {column.title}
                          {sort !== column.sortKey ? (
                            <ArrowUpDown size={14} aria-hidden="true" />
                          ) : sortDirection === "ascending" ? (
                            <ArrowUp size={14} aria-hidden="true" />
                          ) : (
                            <ArrowDown size={14} aria-hidden="true" />
                          )}
                        </button>
                      ) : (
                        <table.FlexRender header={header} />
                      )}
                    </th>
                  );
                })}
                {renderActions && <th scope="col">{t.actions}</th>}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {selection && onSelect && (
                  <td>
                    <input
                      type="checkbox"
                      aria-label={`${t.selectRow} ${row.id}`}
                      checked={selection.has(row.id)}
                      onChange={(event) => {
                        const next = new Set(selection);
                        if (event.target.checked) next.add(row.id);
                        else next.delete(row.id);
                        onSelect(next);
                      }}
                    />
                  </td>
                )}
                {row.getAllCells().map((cell) => (
                  <td key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
                {renderActions && <td>{renderActions(row.original)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="table-empty" role="status">
            {t.empty}
          </p>
        )}
      </div>
      {renderMobileRow && (
        <div className="table-mobile" role="list" aria-label={label}>
          {rows.map((row) => (
            <div className="table-mobile-row" role="listitem" key={rowId(row)}>
              {selection && onSelect && (
                <input
                  type="checkbox"
                  aria-label={`${t.selectRow} ${rowId(row)}`}
                  checked={selection.has(rowId(row))}
                  onChange={(event) => {
                    const next = new Set(selection);
                    if (event.target.checked) next.add(rowId(row));
                    else next.delete(rowId(row));
                    onSelect(next);
                  }}
                />
              )}
              <div className="table-mobile-content">{renderMobileRow(row)}</div>
              {renderActions?.(row)}
            </div>
          ))}
          {!rows.length && (
            <p className="table-empty" role="status">
              {t.empty}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
