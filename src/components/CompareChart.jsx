import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { CITIES, cityStat, riskLevel } from "../data";

const RISK_COLOR = {
  low: "#2f9e63",
  moderate: "#b8801f",
  high: "#c23c48",
  veryhigh: "#8f2c37",
};

export default function CompareChart({ t, lang, metric, selectedCityId }) {
  const data = CITIES.map((city) => {
    const value = cityStat(city.id, metric);
    return {
      id: city.id,
      name: city[lang],
      value,
      level: riskLevel(value),
    };
  });

  return (
    <div className="panel panel--wide">
      <p className="panel__title">{t.compareTitle}</p>
      <p className="panel__caption">{t.compareCaption}</p>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 6, right: 12, left: -12, bottom: 28 }}>
          <CartesianGrid stroke="var(--panel-line)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "var(--mist)", fontSize: 13, fontFamily: "var(--font-mono)" }}
            axisLine={{ stroke: "var(--panel-line)" }}
            tickLine={false}
            angle={-35}
            textAnchor="end"
            interval={0}
            height={60}
          />
          <YAxis
            domain={[0, 10]}
            tick={{ fill: "var(--mist)", fontSize: 14, fontFamily: "var(--font-mono)" }}
            axisLine={{ stroke: "var(--panel-line)" }}
            tickLine={false}
            label={{
              value: t.compareAxisValue,
              angle: -90,
              position: "insideLeft",
              fill: "var(--mist)",
              fontSize: 15,
            }}
          />
          <Tooltip
            contentStyle={{
              background: "var(--ink)",
              border: "1px solid var(--panel-line)",
              borderRadius: 8,
              fontFamily: "var(--font-body)",
              fontSize: 15,
              color: "var(--cloud)",
            }}
            cursor={{ fill: "rgba(18, 39, 27, 0.05)" }}
            labelStyle={{ color: "var(--mist)" }}
            formatter={(value) => [value, t.compareAxisValue]}
          />
          <Bar dataKey="value" radius={[5, 5, 0, 0]} maxBarSize={34}>
            {data.map((entry) => (
              <Cell
                key={entry.id}
                fill={RISK_COLOR[entry.level]}
                opacity={entry.id === selectedCityId ? 1 : 0.55}
                stroke={entry.id === selectedCityId ? "var(--cloud)" : "none"}
                strokeWidth={entry.id === selectedCityId ? 1.5 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}