import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import LoadingSkeleton from "../components/LoadingSkeleton.jsx";

export default function SpeedChart({ data, loading }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-panel dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Velocity history
        </p>
        <h2 className="text-lg font-semibold text-slate-950 dark:text-white">ISS speed</h2>
      </div>

      {loading ? (
        <LoadingSkeleton className="h-72" />
      ) : (
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.18} />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12, fill: "#64748b" }}
                interval="preserveStartEnd"
                minTickGap={24}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#64748b" }}
                tickFormatter={(value) => `${Math.round(value / 1000)}k`}
                width={42}
              />
              <Tooltip
                formatter={(value) => [`${Number(value).toLocaleString()} km/h`, "Speed"]}
                labelFormatter={(value) => `Time: ${value}`}
                contentStyle={{
                  borderRadius: 8,
                  border: "1px solid #cbd5e1",
                }}
              />
              <Line
                type="monotone"
                dataKey="speed"
                stroke="#0891b2"
                strokeWidth={3}
                dot={{ r: 3, strokeWidth: 2 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
