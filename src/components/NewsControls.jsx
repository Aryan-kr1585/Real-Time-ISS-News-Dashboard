import { RefreshCw, Search, X } from "lucide-react";

export default function NewsControls({
  activeCategory,
  isRefreshing,
  onClearCategory,
  onRefresh,
  onSearchChange,
  onSortChange,
  search,
  sortBy,
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            News desk
          </p>
          <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Latest headlines</h2>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="relative block min-w-0 sm:w-72">
            <span className="sr-only">Search articles</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Search articles"
              type="search"
            />
          </label>

          <label className="sr-only" htmlFor="sort-news">
            Sort news
          </label>
          <select
            id="sort-news"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="source">Source A-Z</option>
          </select>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            Refresh
          </button>
        </div>
      </div>

      {activeCategory ? (
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span>Filtered by {activeCategory}</span>
          <button
            type="button"
            onClick={onClearCategory}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2 py-1 font-medium text-slate-700 transition hover:border-rose-400 hover:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 dark:border-slate-700 dark:text-slate-200"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            Clear
          </button>
        </div>
      ) : null}
    </div>
  );
}
