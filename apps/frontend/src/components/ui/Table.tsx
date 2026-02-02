"use client";

import { ReactNode } from "react";
import CircularProgress from "@mui/material/CircularProgress";

export interface Column<T> {
  label: string;
  key: keyof T | string;
  render?: (item: T) => ReactNode;
}

export interface Action<T> {
  label: string;
  onClick: (item: T) => void;
  color?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  actions?: Action<T>[];
  loading?: boolean;
}

export default function Table<T extends { id: number | string }>({
  columns,
  data,
  actions,
  loading,
}: TableProps<T>) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-10">
        <CircularProgress />
      </div>
    );
  }

  return (
    <table className="min-w-full border border-gray-200">
      <thead className="bg-gray-100">
        <tr>
          {columns.map((col) => (
            <th
              key={String(col.key)}
              className="text-left px-4 py-2 font-medium text-gray-700 border-b"
            >
              {col.label}
            </th>
          ))}
          {actions && actions.length > 0 && (
            <th className="px-4 py-2 font-medium text-gray-700 border-b">
              Actions
            </th>
          )}
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <tr key={item.id} className="hover:bg-gray-50">
            {columns.map((col) => (
              <td key={String(col.key)} className="px-4 py-2 border-b">
                {col.render
                  ? col.render(item)
                  : String((item as any)[col.key] ?? "")}
              </td>
            ))}

            {actions && actions.length > 0 && (
              <td className="px-4 py-2 border-b space-x-2">
                {actions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => action.onClick(item)}
                    className={`px-3 py-1 rounded text-white ${
                      action.color || "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {action.label}
                  </button>
                ))}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
