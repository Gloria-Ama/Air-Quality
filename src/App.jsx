import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import CityGauge from "./components/CityGauge";
import TrendChart from "./components/TrendChart";
import CompareChart from "./components/CompareChart";
import Footer from "./components/Footer";
import { STRINGS } from "./i18n";
import { CITIES, cityStat, riskLevel } from "./data";

export default function App() {
  const [lang, setLang] = useState("fr");
  const [cityId, setCityId] = useState("ottawa");
  const [metric, setMetric] = useState("average");

  const t = STRINGS[lang];
  const city = CITIES.find((c) => c.id === cityId);
  const cityName = city[lang];
  const gaugeValue = cityStat(cityId, "average");
  const gaugeLevel = riskLevel(gaugeValue);

  return (
    <div className="app">
      <Header t={t} lang={lang} setLang={setLang} />

      <p className="intro">{t.intro}</p>

      <div className="controls">
        <div className="control">
          <label htmlFor="city-select">{t.citySelectLabel}</label>
          <select
            id="city-select"
            value={cityId}
            onChange={(e) => setCityId(e.target.value)}
          >
            {CITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c[lang]}
              </option>
            ))}
          </select>
        </div>

        <div className="control">
          <label htmlFor="metric-select">{t.metricSelectLabel}</label>
          <select
            id="metric-select"
            value={metric}
            onChange={(e) => setMetric(e.target.value)}
          >
            <option value="average">{t.metricAverage}</option>
            <option value="max">{t.metricMax}</option>
          </select>
        </div>
      </div>

      <div className="grid-top">
        <CityGauge t={t} cityName={cityName} value={gaugeValue} level={gaugeLevel} />
        <TrendChart t={t} lang={lang} cityId={cityId} cityName={cityName} />
      </div>

      <CompareChart t={t} lang={lang} metric={metric} selectedCityId={cityId} />

      <Footer t={t} />
    </div>
  );
}
