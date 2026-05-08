export default function MetricCard({ icon: Icon, label, value, helper, accent = "text-cyan-600" }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start gap-3">
        <div className={`rounded-lg bg-slate-100 p-2 dark:bg-slate-800 ${accent}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {label}
          </p>
          <p className="mt-1 break-words text-xl font-semibold text-slate-950 dark:text-white">
            {value}
          </p>
          {helper ? (
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{helper}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
