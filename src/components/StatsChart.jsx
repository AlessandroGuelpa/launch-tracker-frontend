import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
} from "recharts";

export default function StatsChart({ data }) {
  const chartData = Object.entries(data)
    .map(([year, count]) => ({ year, launches: count }))
    .sort((a, b) => a.year - b.year);

  return (
    <div className="card chart-card">
      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" vertical={false} />
          <XAxis
            dataKey="year" tickLine={false} axisLine={false}
            tick={{ fill: "#8d86a3", fontSize: 11, fontFamily: "JetBrains Mono" }}
          />
          <YAxis
            tickLine={false} axisLine={false}
            tick={{ fill: "#8d86a3", fontSize: 11, fontFamily: "JetBrains Mono" }}
          />
          <Tooltip
            cursor={{ fill: "rgba(139,92,246,0.08)" }}
            contentStyle={{
              background: "rgba(12,8,24,0.95)",
              border: "1px solid rgba(139,92,246,0.35)",
              borderRadius: 12,
              fontFamily: "Space Grotesk",
              boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
            }}
            labelStyle={{ color: "#f2eefb", fontWeight: 600 }}
            itemStyle={{ color: "#22d3ee" }}
          />
          <Bar dataKey="launches" fill="url(#barFill)" radius={[6, 6, 0, 0]} maxBarSize={38} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}