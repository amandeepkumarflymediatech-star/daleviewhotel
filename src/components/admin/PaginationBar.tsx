'use client';

import React from 'react';

export function paginateList<T>(
  items: T[],
  requestedPage: number,
  pageSize: number
): {
  slice: T[];
  page: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
} {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const startIndex = (page - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, items.length);
  return {
    slice: items.slice(startIndex, endIndex),
    page,
    totalPages,
    startIndex,
    endIndex,
  };
}

interface PaginationBarProps {
  page: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (nextPage: number) => void;
  compact?: boolean;
  pageLabels?: string[];
}

export function PaginationBar({
  page,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
  compact = false,
  pageLabels,
}: PaginationBarProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-2 pt-2 text-[11px] text-stone-500">
        <span>
          {totalItems === 0
            ? '0 items'
            : `${startIndex + 1}–${endIndex} of ${totalItems}`}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="px-2 py-1 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Previous page"
          >
            <i className="fa-solid fa-chevron-left text-[9px]" />
          </button>
          <span className="px-2 font-semibold text-stone-700">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="px-2 py-1 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            aria-label="Next page"
          >
            <i className="fa-solid fa-chevron-right text-[9px]" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200/80 text-xs">
      <div className="text-stone-500">
        {pageLabels ? (
          <span>
            Step <strong className="text-stone-800">{page}</strong> of{' '}
            <strong className="text-stone-800">{totalPages}</strong> —{' '}
            {pageLabels[page - 1]}
          </span>
        ) : totalItems === 0 ? (
          <span>0 entries</span>
        ) : (
          <span>
            Showing <strong className="text-stone-800">{startIndex + 1}</strong>–
            <strong className="text-stone-800">{endIndex}</strong> of{' '}
            <strong className="text-stone-800">{totalItems}</strong>
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          ← Prev
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`min-w-[32px] px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              p === page
                ? 'bg-gold-500 text-stone-950 shadow-sm'
                : 'border border-stone-200 bg-white hover:bg-stone-100 text-stone-700'
            }`}
          >
            {pageLabels ? `${p}. ${pageLabels[p - 1]}` : p}
          </button>
        ))}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-stone-700 font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
