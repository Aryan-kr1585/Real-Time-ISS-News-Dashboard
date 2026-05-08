import { Users } from "lucide-react";
import ErrorState from "./ErrorState.jsx";
import LoadingSkeleton from "./LoadingSkeleton.jsx";

export default function AstronautList({ astronauts, error, loading, onRetry }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            People in space
          </p>
          <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
            {loading ? "Loading crew" : `${astronauts.length} total`}
          </h2>
        </div>
        <Users className="h-5 w-5 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
      </div>

      {loading ? (
        <div className="space-y-3">
          <LoadingSkeleton className="h-10" />
          <LoadingSkeleton className="h-10" />
          <LoadingSkeleton className="h-10" />
        </div>
      ) : error ? (
        <ErrorState compact message={error} onRetry={onRetry} />
      ) : (
        <ul className="max-h-60 space-y-2 overflow-auto pr-1 custom-scrollbar">
          {astronauts.map((person) => (
            <li
              key={`${person.name}-${person.craft}`}
              className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 last:border-0 last:pb-0 dark:border-slate-800"
            >
              <span className="font-medium text-slate-800 dark:text-slate-100">{person.name}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">{person.craft}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
