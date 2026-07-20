import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MONTHS, AQHI_MONTHLY } from "../data";

export default function TrendChart({ t, lang, cityId, cityName }) {
  const data = AQHI_MONTHLY[cityId].map((value, i) => ({
    month: MONTHS[i][lang],
    value,
  }));

  return (
    <div className="panel">
      <p className="panel__title">{t.trendTitle}</p>
      <p className="panel__caption">{t.trendCaption(cityName)}</p>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 6, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid stroke="var(--panel-line)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fill: "var(--mist)", fontSize: 14, fontFamily: "var(--font-mono)" }}
            axisLine={{ stroke: "var(--panel-line)" }}
            tickLine={false}
            label={{
              value: t.trendAxisMonth,
              position: "insideBottom",
              offset: -2,
              fill: "var(--mist)",
              fontSize: 15,
            }}
          />
          <YAxis
            domain={[0, 10]}
            tick={{ fill: "var(--mist)", fontSize: 14, fontFamily: "var(--font-mono)" }}
            axisLine={{ stroke: "var(--panel-line)" }}
            tickLine={false}
            label={{
              value: t.trendAxisValue,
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
            labelStyle={{ color: "var(--mist)" }}
            formatter={(value) => [value, t.trendAxisValue]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="var(--haze-blue)"
            strokeWidth={2.5}
            dot={{ r: 3, fill: "var(--haze-blue)", strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}