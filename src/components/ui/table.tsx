import type { ReactNode } from 'react'
import { cn } from './utils'

export type TableColumn<Row> = {
  key: keyof Row | string
  header: string
  cell?: (row: Row) => ReactNode
  className?: string
}

type TableProps<Row extends { id: string }> = {
  columns: TableColumn<Row>[]
  rows: Row[]
  caption?: string
  emptyMessage?: string
  className?: string
}

export function Table<Row extends { id: string }>({
  columns,
  rows,
  caption,
  emptyMessage = 'Nothing to show yet.',
  className,
}: TableProps<Row>) {
  return (
    <div className={cn('overflow-x-auto rounded-xl border border-gray-30', className)}>
      <table className="w-full min-w-[620px] border-collapse text-left">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-gray-30/80">
          <tr>
            {columns.map((column) => (
              <th
                key={String(column.key)}
                scope="col"
                className={cn(
                  'px-4 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-gray-80',
                  column.className,
                )}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-gray-80">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="border-t border-gray-30 transition hover:bg-brand-5/60">
                {columns.map((column) => (
                  <td
                    key={String(column.key)}
                    className={cn('px-4 py-3.5 text-sm', column.className)}
                  >
                    {column.cell ? column.cell(row) : String(row[column.key as keyof Row] ?? '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
