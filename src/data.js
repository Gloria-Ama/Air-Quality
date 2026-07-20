// Données SYNTHÉTIQUES générées pour les besoins du devoir (SEG3525 - Devoir 5).
// Elles imitent la structure de l'Indice de la qualité de l'air et de la santé (IQAS / AQHI)
// publié par Environnement et Changement climatique Canada, mais les valeurs sont fictives.
// SYNTHETIC DATA created for this assignment. It mimics the structure of Canada's Air
// Quality Health Index (AQHI) but the values themselves are fictional.

export const IS_SYNTHETIC = true;

export const CITIES = [
  { id: "ottawa", fr: "Ottawa–Gatineau", en: "Ottawa–Gatineau" },
  { id: "toronto", fr: "Toronto", en: "Toronto" },
  { id: "montreal", fr: "Montréal", en: "Montreal" },
  { id: "vancouver", fr: "Vancouver", en: "Vancouver" },
  { id: "calgary", fr: "Calgary", en: "Calgary" },
  { id: "winnipeg", fr: "Winnipeg", en: "Winnipeg" },
  { id: "quebec", fr: "Québec", en: "Quebec City" },
  { id: "edmonton", fr: "Edmonton", en: "Edmonton" },
  { id: "halifax", fr: "Halifax", en: "Halifax" },
  { id: "victoria", fr: "Victoria", en: "Victoria" },
  { id: "regina", fr: "Regina", en: "Regina" },
  { id: "saskatoon", fr: "Saskatoon", en: "Saskatoon" },
];

export const MONTHS = [
  { fr: "Janv.", en: "Jan" },
  { fr: "Févr.", en: "Feb" },
  { fr: "Mars", en: "Mar" },
  { fr: "Avr.", en: "Apr" },
  { fr: "Mai", en: "May" },
  { fr: "Juin", en: "Jun" },
  { fr: "Juill.", en: "Jul" },
  { fr: "Août", en: "Aug" },
  { fr: "Sept.", en: "Sep" },
  { fr: "Oct.", en: "Oct" },
  { fr: "Nov.", en: "Nov" },
  { fr: "Déc.", en: "Dec" },
];

// Valeurs mensuelles synthétiques de l'IQAS (échelle 1-10+) pour chaque ville.
// Les villes avec plus d'industrie / trafic ou des étés avec fumée de feux de forêt
// ont des pics plus marqués l'été, ce qui reflète des tendances réalistes connues.
export const AQHI_MONTHLY = {
  ottawa:    [2, 2, 3, 3, 4, 5, 6, 6, 4, 3, 2, 2],
  toronto:   [3, 3, 4, 4, 5, 6, 7, 7, 5, 4, 3, 3],
  montreal:  [3, 3, 3, 4, 5, 6, 6, 6, 5, 4, 3, 3],
  vancouver: [2, 2, 2, 3, 3, 4, 5, 6, 5, 3, 2, 2],
  calgary:   [2, 3, 3, 4, 5, 6, 7, 8, 6, 4, 3, 2],
  winnipeg:  [3, 3, 4, 4, 5, 5, 6, 6, 5, 4, 3, 3],
  quebec:    [2, 2, 3, 3, 4, 5, 6, 6, 4, 3, 2, 2],
  edmonton:  [2, 3, 3, 4, 5, 6, 7, 7, 6, 4, 3, 2],
  halifax:   [2, 2, 2, 3, 3, 4, 5, 5, 4, 3, 2, 2],
  victoria:  [1, 2, 2, 2, 3, 3, 4, 5, 4, 3, 2, 1],
  regina:    [2, 3, 3, 4, 5, 6, 7, 8, 6, 4, 3, 2],
  saskatoon: [2, 3, 3, 4, 5, 6, 7, 7, 6, 4, 3, 2],
};

// Retourne la valeur moyenne ou maximale de l'année pour une ville donnée.
export function cityStat(cityId, metric) {
  const values = AQHI_MONTHLY[cityId];
  if (metric === "max") return Math.max(...values);
  const sum = values.reduce((a, b) => a + b, 0);
  return Math.round((sum / values.length) * 10) / 10;
}

// Catégories de risque IQAS, utilisées pour le code couleur (mêmes seuils que l'échelle officielle).
export function riskLevel(value) {
  if (value <= 3) return "low";
  if (value <= 6) return "moderate";
  if (value <= 10) return "high";
  return "veryhigh";
}