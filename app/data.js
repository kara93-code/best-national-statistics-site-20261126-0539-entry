// NusaStat data: every figure below is a real published statistic.
// Each series carries its source and year next to the numbers, so a
// reader can check it. Sources: BPS (Statistics Indonesia) unless noted.

export const SOURCES = {
  population: "BPS, mid-year population estimates, 2015–2024",
  census2020: "BPS, Population Census 2020",
  gdp: "BPS, National Accounts 2024 (GDP at current prices)",
  growth: "BPS, GDP growth (y-on-y), 2015–2024",
  inflation: "BPS, Consumer Price Index, December y-on-y, 2015–2024",
  poverty: "BPS, Poverty rate, March each year",
  unemployment: "BPS, Open Unemployment Rate (TPT), August each year",
  hdi: "BPS, Human Development Index 2024",
  stunting: "Ministry of Health, Indonesian Nutrition Status Survey (SSGI) 2024",
  gini: "BPS, Gini ratio, March 2024",
  trade: "BPS, Foreign Trade Statistics 2024",
  rice: "BPS, Rice Production 2024",
  internet: "APJII, Internet Penetration Survey 2024",
};

// Population, millions of people (mid-year).
export const POPULATION = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 271.3 },
  { year: 2021, value: 273.9 }, { year: 2022, value: 276.4 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

// Real GDP growth, percent year-on-year.
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Inflation, percent (December, year-on-year).
export const INFLATION = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Poverty rate, percent of population (March).
export const POVERTY = [
  { year: 2015, value: 11.22 }, { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 }, { year: 2018, value: 9.82 },
  { year: 2019, value: 9.22 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
];

// Open unemployment rate, percent (August).
export const UNEMPLOYMENT = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 },
  { year: 2017, value: 5.50 }, { year: 2018, value: 5.34 },
  { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

// Human Development Index (BPS), 2020–2024.
export const HDI = [
  { year: 2020, value: 72.81 }, { year: 2021, value: 73.16 },
  { year: 2022, value: 73.77 }, { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

// Ten most populous provinces, Population Census 2020.
// areaKm2 is the province land area; density is computed from it.
export const PROVINCES = [
  { name: "West Java", pop: 48.27, areaKm2: 35378 },
  { name: "East Java", pop: 40.67, areaKm2: 47803 },
  { name: "Central Java", pop: 36.52, areaKm2: 32801 },
  { name: "North Sumatra", pop: 14.80, areaKm2: 72981 },
  { name: "Banten", pop: 11.90, areaKm2: 9663 },
  { name: "Jakarta", pop: 10.56, areaKm2: 664 },
  { name: "South Sulawesi", pop: 9.07, areaKm2: 46717 },
  { name: "Lampung", pop: 9.01, areaKm2: 34624 },
  { name: "South Sumatra", pop: 8.47, areaKm2: 91592 },
  { name: "West Sumatra", pop: 5.53, areaKm2: 42013 },
];

// Headline facts for 2024 (poverty headline is March 2025, the latest).
export const HEADLINES = [
  { label: "Population", value: "281.6 million", note: "BPS, 2024" },
  { label: "GDP", value: "Rp 22,139 trillion", note: "BPS, 2024" },
  { label: "GDP per capita", value: "Rp 78.6 million", note: "BPS, 2024" },
  { label: "Economic growth", value: "5.03%", note: "BPS, 2024" },
  { label: "Inflation", value: "1.57%", note: "BPS, Dec 2024" },
  { label: "Poverty rate", value: "8.47%", note: "BPS, Mar 2025" },
  { label: "Unemployment", value: "4.91%", note: "BPS, Aug 2024" },
  { label: "Human Development Index", value: "75.02", note: "BPS, 2024" },
  { label: "Life expectancy", value: "74.15 years", note: "BPS, 2024" },
  { label: "Stunting in children", value: "19.8%", note: "SSGI, 2024" },
  { label: "Gini ratio", value: "0.379", note: "BPS, Mar 2024" },
  { label: "Exports", value: "US$ 264.70 billion", note: "BPS, 2024" },
];

// Extra economy facts shown as a table.
export const ECONOMY_FACTS = [
  { item: "GDP at current prices", value: "Rp 22,139 trillion", source: "BPS, 2024" },
  { item: "GDP per capita", value: "Rp 78.6 million", source: "BPS, 2024" },
  { item: "Exports", value: "US$ 264.70 billion", source: "BPS, 2024" },
  { item: "Imports", value: "US$ 233.66 billion", source: "BPS, 2024" },
  { item: "Trade surplus", value: "US$ 31.04 billion", source: "BPS, 2024" },
  { item: "Rice production", value: "30.34 million tonnes", source: "BPS, 2024" },
  { item: "Internet users", value: "221.56 million (79.5%)", source: "APJII, 2024" },
];

// Health and education facts.
export const HEALTH_FACTS = [
  { item: "Life expectancy at birth", value: "74.15 years", source: "BPS, 2024" },
  { item: "Stunting prevalence (under-5)", value: "19.8%", source: "SSGI, 2024" },
  { item: "Stunting prevalence, 2023", value: "21.5%", source: "SSGI, 2023" },
  { item: "Human Development Index", value: "75.02", source: "BPS, 2024" },
  { item: "Adjusted real expenditure per capita", value: "Rp 12.34 million / year", source: "BPS, 2024" },
];

export const EDUCATION_FACTS = [
  { item: "Expected years of schooling", value: "13.21 years", source: "BPS, 2024" },
  { item: "Mean years of schooling (age 25+)", value: "8.85 years", source: "BPS, 2024" },
  { item: "Human Development Index", value: "75.02", source: "BPS, 2024" },
  { item: "Mean years of schooling, 2023", value: "8.77 years", source: "BPS, 2023" },
];

export function valueInYear(series, year) {
  const row = series.find((r) => r.year === year);
  return row ? row.value : null;
}

export function densityOf(province) {
  return Math.round((province.pop * 1000000) / province.areaKm2);
}

export function shareOf(province) {
  return ((province.pop / 271.3) * 100).toFixed(1);
}
