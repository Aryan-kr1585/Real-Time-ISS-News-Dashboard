import { Moon, RefreshCw, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext.jsx";

export default function DashboardHeader({
  issRefreshing,
  newsRefreshing,
  onRefreshISS,
  onRefreshNews,
}) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 bg-white/90 px-4 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-cyan-700 dark:text-cyan-300">
            Live space operations
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
            ISS Live Tracker & AI News Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onRefreshISS}
            disabled={issRefreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <RefreshCw
              className={`h-4 w-4 ${issRefreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            ISS
          </button>
          <button
            type="button"
            onClick={onRefreshNews}
            disabled={newsRefreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 transition hover:border-emerald-500 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
          >
            <RefreshCw
              className={`h-4 w-4 ${newsRefreshing ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            News
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2.5 text-slate-800 transition hover:border-amber-500 hover:text-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            aria-label="Toggle dark mode"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
