import { ChevronLeft, ChevronRight } from 'lucide-react'

type PaginationProps = {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  return (
    <nav className="flex items-center justify-center gap-3" aria-label="Pagination">
      <button
        type="button"
        className="grid size-[34px] place-items-center rounded-lg border border-gray-30 bg-white text-gray-80 transition hover:border-brand-15 hover:bg-brand-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60 disabled:opacity-35"
        disabled={page <= 1}
        aria-label="Previous page"
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeft className="size-[18px]" aria-hidden="true" />
      </button>
      <span className="text-[13px] text-gray-80">
        Page {page} of {pageCount}
      </span>
      <button
        type="button"
        className="grid size-[34px] place-items-center rounded-lg border border-gray-30 bg-white text-gray-80 transition hover:border-brand-15 hover:bg-brand-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-60 disabled:opacity-35"
        disabled={page >= pageCount}
        aria-label="Next page"
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRight className="size-[18px]" aria-hidden="true" />
      </button>
    </nav>
  )
}
