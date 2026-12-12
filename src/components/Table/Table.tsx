import * as React from "react";
import { cn } from "../../utils/cn";

export interface TableColumn<T> {
  key: string;
  header: React.ReactNode;
  sortable?: boolean;
  width?: string | number;
  align?: "left" | "right" | "center";
  render?: (row: T) => React.ReactNode;
  accessor?: (row: T) => string | number | null | undefined;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  sortKey?: string;
  sortDir?: "asc" | "desc";
  onSortChange?: (key: string, dir: "asc" | "desc") => void;
  selectedKey?: string;
  onRowClick?: (row: T) => void;
  className?: string;
  empty?: React.ReactNode;
}

export function Table<T>({
  columns,
  rows,
  rowKey,
  sortKey,
  sortDir = "asc",
  onSortChange,
  selectedKey,
  onRowClick,
  className,
  empty,
}: TableProps<T>) {
  return (
    <div className={cn("ia-table-wrap", className)}>
      <table className="ia-table">
        <thead>
          <tr>
            {columns.map((col) => {
              const active = sortKey === col.key;
              return (
                <th
                  key={col.key}
                  style={{ width: col.width, textAlign: col.align }}
                  aria-sort={
                    active ? (sortDir === "asc" ? "ascending" : "descending") : "none"
                  }
                >
                  {col.sortable && onSortChange ? (
                    <button
                      type="button"
                      className={cn("ia-table-sort", active && "ia-table-sort--active")}
                      onClick={() =>
                        onSortChange(
                          col.key,
                          active && sortDir === "asc" ? "desc" : "asc",
                        )
                      }
                    >
                      {col.header}
                      <span aria-hidden>{active ? (sortDir === "asc" ? " ▲" : " ▼") : ""}</span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="ia-table-empty">
                {empty ?? "No items"}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const key = rowKey(row);
              return (
                <tr
                  key={key}
                  data-selected={selectedKey === key || undefined}
                  className={cn(onRowClick && "ia-table-row--interactive")}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                >
                  {columns.map((col) => {
                    const label =
                      typeof col.header === "string" || typeof col.header === "number"
                        ? String(col.header)
                        : col.key;
                    return (
                      <td key={col.key} style={{ textAlign: col.align }} data-label={label}>
                        {col.render
                          ? col.render(row)
                          : (col.accessor?.(row) as React.ReactNode) ?? null}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
