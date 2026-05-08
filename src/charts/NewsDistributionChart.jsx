import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";

const COLORS = ["#0891b2", "#059669", "#f59e0b", "#e11d48", "#7c3aed", "#2563eb", "#0f766e"];

export default function NewsDistributionChart({ activeCategory, articles, loading, onCategorySelect }) {
  const data = Object.values(
    articles.reduce((groups, article) => {
      const key = article.category || "general";

      return {
        ...groups,
        [key]: {
          name: key,
          value: (groups[key]?.value || 0) + 1,
        },
      };
    }, {}),
  );

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Article mix
        </p>
        <h2 className="text-lg font-semibold text-slate-950 dark:text-white">News distribution</h2>
      </div>

      {loading ? (
        <LoadingSkeleton className="h-72" />
      ) : (
        <div className="grid min-h-72 grid-cols-1 gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="58%"
                  outerRadius="82%"
                  paddingAngle={3}
                  onClick={(slice) => onCategorySelect(slice.name)}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      cursor="pointer"
                      fill={COLORS[index % COLORS.length]}
                      opacity={!activeCategory || activeCategory === entry.name ? 1 : 0.45}
                    />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} articles`, name]} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 md:grid-cols-1">
            {data.map((entry, index) => (
              <button
                type="button"
                key={entry.name}
                onClick={() => onCategorySelect(entry.name)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left transition focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                  activeCategory === entry.name
                    ? "border-cyan-500 bg-cyan-50 text-cyan-900 dark:bg-cyan-950 dark:text-cyan-100"
                    : "border-slate-200 text-slate-700 hover:border-cyan-300 dark:border-slate-800 dark:text-slate-300"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  aria-hidden="true"
                />
                <span className="capitalize">{entry.name}</span>
                <span className="ml-auto font-semibold">{entry.value}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
