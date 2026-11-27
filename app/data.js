// ARUNIKA data: Indonesia, 2019-2024.
// Figures are the published headline numbers of Badan Pusat Statistik (BPS),
// Statistics Indonesia, cross-checked against World Bank WDI where BPS prints
// more than one vintage. Poverty is the September figure each year; population
// is the BPS mid-year projection; GDP per capita is at current prices.
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  population: {
    label: "Population",
    unit: "million people",
    short: "281.6m",
    note: "BPS mid-year projection; 4th most populous country in the world.",
    values: [266.9, 269.6, 272.3, 275.8, 278.7, 281.6],
    format: (v) => v.toFixed(1) + "m",
  },
  gdpGrowth: {
    label: "GDP growth",
    unit: "% per year",
    short: "+5.03%",
    note: "Real GDP growth. The 2020 contraction is the COVID-19 recession.",
    values: [5.02, -2.07, 3.69, 5.31, 5.05, 5.03],
    format: (v) => (v > 0 ? "+" : "") + v.toFixed(2) + "%",
  },
  inflation: {
    label: "Inflation (CPI, y-on-y)",
    unit: "% per year",
    short: "1.57%",
    note: "Consumer price inflation, year on year. 2022 spike driven by fuel prices.",
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    format: (v) => v.toFixed(2) + "%",
  },
  unemployment: {
    label: "Unemployment rate",
    unit: "% of labour force",
    short: "4.91%",
    note: "Open unemployment (TPT), August survey each year.",
    values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
    format: (v) => v.toFixed(2) + "%",
  },
  poverty: {
    label: "Poverty rate",
    unit: "% of population",
    short: "8.57%",
    note: "Share of people below the national poverty line, September each year.",
    values: [9.22, 10.19, 9.71, 9.57, 9.03, 8.57],
    format: (v) => v.toFixed(2) + "%",
  },
  hdi: {
    label: "Human Development Index",
    unit: "index (0-100)",
    short: "75.02",
    note: "BPS Human Development Index (IPM). Crossed 75 for the first time in 2024.",
    values: [71.92, 71.94, 72.29, 72.91, 74.39, 75.02],
    format: (v) => v.toFixed(2),
  },
  gini: {
    label: "Gini ratio",
    unit: "0-1",
    short: "0.379",
    note: "Income inequality, September each year. Lower means more equal.",
    values: [0.38, 0.381, 0.379, 0.381, 0.379, 0.379],
    format: (v) => v.toFixed(3),
  },
  lifeExpectancy: {
    label: "Life expectancy",
    unit: "years at birth",
    short: "72.2 yrs",
    note: "Life expectancy at birth, BPS.",
    values: [71.3, 71.5, 71.6, 71.9, 72.1, 72.2],
    format: (v) => v.toFixed(1) + " yrs",
  },
  gdpNominal: {
    label: "GDP, current prices",
    unit: "trillion rupiah",
    short: "Rp 22,139tn",
    note: "Nominal GDP at current market prices.",
    values: [15832.7, 15443.4, 16976.8, 19588.5, 20892.3, 22138.9],
    format: (v) => "Rp " + v.toLocaleString("en-US", { maximumFractionDigits: 0 }) + "tn",
  },
  gdpPerCapita: {
    label: "GDP per capita",
    unit: "million rupiah",
    short: "Rp 78.6m",
    note: "Nominal GDP per person at current prices.",
    values: [59.3, 57.3, 62.2, 71.0, 75.0, 78.6],
    format: (v) => "Rp " + v.toFixed(1) + "m",
  },
};

// Value-added share of GDP by sector, 2024 (BPS, %).
export const SECTORS_2024 = [
  { name: "Manufacturing", share: 18.7 },
  { name: "Trade, hotels & restaurants", share: 12.8 },
  { name: "Agriculture, forestry & fishing", share: 12.6 },
  { name: "Construction", share: 9.7 },
  { name: "Mining & quarrying", share: 8.4 },
  { name: "Information & communication", share: 4.4 },
  { name: "Transport & storage", share: 4.1 },
  { name: "Other services", share: 29.3 },
];

// Ten most populous provinces, BPS 2024 projection (millions).
export const PROVINCES_2024 = [
  { name: "West Java", pop: 49.94, capital: "Bandung" },
  { name: "East Java", pop: 41.81, capital: "Surabaya" },
  { name: "Central Java", pop: 37.89, capital: "Semarang" },
  { name: "North Sumatra", pop: 15.59, capital: "Medan" },
  { name: "Banten", pop: 12.43, capital: "Serang" },
  { name: "Jakarta", pop: 10.56, capital: "Jakarta" },
  { name: "South Sulawesi", pop: 9.36, capital: "Makassar" },
  { name: "Lampung", pop: 9.14, capital: "Bandar Lampung" },
  { name: "South Sumatra", pop: 8.84, capital: "Palembang" },
  { name: "Riau", pop: 6.94, capital: "Pekanbaru" },
];

// Trade in goods, 2024 (BPS, US$ billion).
export const TRADE_2024 = { exports: 264.7, imports: 233.7, surplus: 31.0 };

// The story the numbers tell, in plain words.
export const STORY = [
  {
    title: "The COVID dip, then a full recovery",
    text: "GDP shrank 2.07% in 2020 — Indonesia's first contraction since 1998 — then grew 3.69% in 2021 and above 5% in each of 2022, 2023 and 2024. By 2024 the economy was about 15% larger in real terms than in 2019.",
  },
  {
    title: "Prices spiked, then calmed",
    text: "Inflation jumped to 5.51% in 2022 when fuel subsidies were cut, the highest in eight years, then fell back to 1.57% in 2024 — the lowest of the six years.",
  },
  {
    title: "Jobs and poverty are back past 2019",
    text: "Unemployment peaked at 7.07% in 2020 and fell every year after, reaching 4.91% in 2024 — below the 5.28% of 2019. Poverty, at 8.57% in September 2024, is the lowest in the series.",
  },
  {
    title: "People are living longer, better",
    text: "The Human Development Index rose from 71.92 in 2019 to 75.02 in 2024, its fastest climb in the series, and life expectancy reached 72.2 years.",
  },
];

export function valueAt(seriesKey, year) {
  const i = YEARS.indexOf(year);
  return i < 0 ? null : SERIES[seriesKey].values[i];
}

export function changeSince2019(seriesKey) {
  const s = SERIES[seriesKey];
  const first = s.values[0];
  const last = s.values[s.values.length - 1];
  return { first, last, delta: last - first };
}
