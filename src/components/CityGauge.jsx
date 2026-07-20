import { riskLabel } from "../i18n";

const RISK_COLOR = {
  low: "var(--low)",
  moderate: "var(--amber)",
  high: "var(--coral)",
  veryhigh: "#8f2c37",
};

export default function CityGauge({ t, cityName, value, level }) {
  const color = RISK_COLOR[level];
  // Anneau proportionnel : on borne visuellement à une échelle de 0 à 10.
  const pct = Math.min(value / 10, 1);
  const angle = pct * 360;

  return (
    <div className="panel">
      <p className="panel__title">{cityName}</p>
      <p className="panel__caption">{t.gaugeCurrentLabel}</p>
      <div className="gauge">
        <div
          className="gauge__ring"
          style={{
            background: `conic-gradient(${color} ${angle}deg, var(--panel-line) ${angle}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "10px",
              borderRadius: "50%",
              background: "var(--panel)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="gauge__value" style={{ color }}>
              {value}
            </span>
            <span className="gauge__unit">{t.gaugeUnit}</span>
          </div>
        </div>
        <span
          className="gauge__risk"
          style={{
            color,
            background: `color-mix(in srgb, ${color} 16%, transparent)`,
            border: `1px solid color-mix(in srgb, ${color} 45%, transparent)`,
          }}
        >
          {riskLabel(t, level)}
        </span>
      </div>
    </div>
  );
}