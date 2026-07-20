export const STRINGS = {
  fr: {
    langName: "Français",
    eyebrow: "Station de surveillance",
    title: "Cote air",
    subtitle:
      "Tableau de bord de la qualité de l'air (IQAS) dans six villes canadiennes",
    intro:
      "Explorez l'évolution mensuelle de l'Indice de la qualité de l'air et de la santé (IQAS) et comparez les villes entre elles. Choisissez une ville pour voir sa tendance annuelle, et une mesure pour comparer toutes les villes.",
    citySelectLabel: "Ville à l'étude",
    metricSelectLabel: "Mesure de comparaison",
    metricAverage: "Moyenne annuelle",
    metricMax: "Maximum annuel",
    gaugeCurrentLabel: "Cote moyenne — 12 derniers mois",
    gaugeUnit: "sur 10+",
    riskLow: "Risque faible",
    riskModerate: "Risque modéré",
    riskHigh: "Risque élevé",
    riskVeryHigh: "Risque très élevé",
    trendTitle: "Tendance mensuelle de la cote air",
    trendCaption: (city) =>
      `Évolution de l'IQAS pour ${city} sur les 12 derniers mois.`,
    trendAxisMonth: "Mois",
    trendAxisValue: "Cote IQAS",
    compareTitle: "Comparaison entre les villes",
    compareCaption:
      "Comparez la cote air de chaque ville selon la mesure choisie.",
    compareAxisValue: "Cote IQAS",
    footerSynthetic:
      "⚠ Données synthétiques générées à des fins pédagogiques — elles ne représentent pas de vraies mesures d'Environnement Canada.",
    footerSource: "Inspiré de la structure de l'IQAS d'Environnement et Changement climatique Canada.",
    footerBuiltWith: "Prototype conçu pour SEG3525 — Devoir 5",
  },
  en: {
    langName: "English",
    eyebrow: "Monitoring station",
    title: "Air Rating",
    subtitle:
      "Air quality (AQHI) dashboard for six Canadian cities",
    intro:
      "Explore the monthly evolution of the Air Quality Health Index (AQHI) and compare cities. Choose a city to see its yearly trend, and a metric to compare all cities.",
    citySelectLabel: "City in focus",
    metricSelectLabel: "Comparison metric",
    metricAverage: "Yearly average",
    metricMax: "Yearly maximum",
    gaugeCurrentLabel: "Average rating — last 12 months",
    gaugeUnit: "out of 10+",
    riskLow: "Low risk",
    riskModerate: "Moderate risk",
    riskHigh: "High risk",
    riskVeryHigh: "Very high risk",
    trendTitle: "Monthly air rating trend",
    trendCaption: (city) =>
      `AQHI evolution for ${city} over the last 12 months.`,
    trendAxisMonth: "Month",
    trendAxisValue: "AQHI rating",
    compareTitle: "Comparison across cities",
    compareCaption: "Compare each city's air rating using the selected metric.",
    compareAxisValue: "AQHI rating",
    footerSynthetic:
      "⚠ Synthetic data generated for educational purposes — it does not represent real Environment Canada measurements.",
    footerSource: "Inspired by the structure of Environment and Climate Change Canada's AQHI.",
    footerBuiltWith: "Prototype built for SEG3525 — Assignment 5",
  },
};

export function riskLabel(t, level) {
  return {
    low: t.riskLow,
    moderate: t.riskModerate,
    high: t.riskHigh,
    veryhigh: t.riskVeryHigh,
  }[level];
}
