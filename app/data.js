// DataNusa — figures from BPS (Statistics Indonesia) publications, 2024 unless noted.
// All figures rounded; see Sources for definitions. Populations are BPS mid-year estimates.
export const KPIS = [
  { label: "Population", value: "281.6 jt", note: "2024 · BPS", detail: "Mid-year estimate, 2024" },
  { label: "GDP growth", value: "5.03%", note: "2024 · BPS", detail: "Real GDP growth, year on year" },
  { label: "Inflation", value: "1.57%", note: "2024 · BPS", detail: "CPI, calendar year" },
  { label: "Unemployment", value: "4.76%", note: "Aug 2024 · BPS", detail: "Open unemployment rate (TPT)" },
  { label: "Poverty rate", value: "8.57%", note: "Sep 2024 · BPS", detail: "Share of population below the poverty line" },
  { label: "Provinces", value: "38", note: "2024 · BPS", detail: "Provinces incl. the four new Papuan provinces" },
];

export const POP_BY_YEAR = [
  { year: 2020, pop: 270.2 }, { year: 2021, pop: 272.7 }, { year: 2022, pop: 275.5 },
  { year: 2023, pop: 278.7 }, { year: 2024, pop: 281.6 },
];

export const GDP_GROWTH = [
  { year: 2020, v: -2.07 }, { year: 2021, v: 3.70 }, { year: 2022, v: 5.31 },
  { year: 2023, v: 5.05 }, { year: 2024, v: 5.03 },
];

export const INFLATION = [
  { year: 2020, v: 1.68 }, { year: 2021, v: 1.87 }, { year: 2022, v: 5.51 },
  { year: 2023, v: 2.61 }, { year: 2024, v: 1.57 },
];

export const UNEMPLOYMENT = [
  { year: 2020, v: 7.07 }, { year: 2021, v: 6.49 }, { year: 2022, v: 5.86 },
  { year: 2023, v: 5.32 }, { year: 2024, v: 4.76 },
];

// GDP shares, % of GDP at current prices, 2024, BPS. Rounded.
export const SECTORS = [
  { name: "Manufacturing", share: 18.7 },
  { name: "Trade & vehicle repair", share: 12.9 },
  { name: "Agriculture, forestry & fishing", share: 12.2 },
  { name: "Construction", share: 10.2 },
  { name: "Mining & quarrying", share: 8.5 },
  { name: "Transport & storage", share: 5.7 },
  { name: "Information & communication", share: 4.4 },
  { name: "Finance & insurance", share: 4.2 },
  { name: "Other services", share: 23.2 },
];

// 38 provinces: population in millions (BPS 2024 mid-year estimate, rounded to 0.1),
// land area in km² (rounded), capital city. Density is computed from these.
export const PROVINCES = [
  { name: "Aceh", capital: "Banda Aceh", pop: 5.6, area: 57956 },
  { name: "North Sumatra", capital: "Medan", pop: 15.6, area: 72981 },
  { name: "West Sumatra", capital: "Padang", pop: 5.9, area: 42013 },
  { name: "Riau", capital: "Pekanbaru", pop: 7.0, area: 87024 },
  { name: "Jambi", capital: "Jambi", pop: 3.7, area: 50058 },
  { name: "South Sumatra", capital: "Palembang", pop: 8.9, area: 91592 },
  { name: "Bengkulu", capital: "Bengkulu", pop: 2.1, area: 19919 },
  { name: "Lampung", capital: "Bandar Lampung", pop: 9.4, area: 34624 },
  { name: "Bangka Belitung Islands", capital: "Pangkal Pinang", pop: 1.5, area: 16424 },
  { name: "Riau Islands", capital: "Tanjung Pinang", pop: 2.2, area: 8202 },
  { name: "DKI Jakarta", capital: "Jakarta", pop: 10.6, area: 664 },
  { name: "West Java", capital: "Bandung", pop: 50.3, area: 35378 },
  { name: "Central Java", capital: "Semarang", pop: 37.9, area: 32801 },
  { name: "DI Yogyakarta", capital: "Yogyakarta", pop: 3.8, area: 3133 },
  { name: "East Java", capital: "Surabaya", pop: 41.8, area: 47803 },
  { name: "Banten", capital: "Serang", pop: 12.4, area: 9663 },
  { name: "Bali", capital: "Denpasar", pop: 4.4, area: 5780 },
  { name: "West Nusa Tenggara", capital: "Mataram", pop: 5.7, area: 18572 },
  { name: "East Nusa Tenggara", capital: "Kupang", pop: 5.7, area: 48718 },
  { name: "West Kalimantan", capital: "Pontianak", pop: 5.9, area: 147307 },
  { name: "Central Kalimantan", capital: "Palangka Raya", pop: 2.8, area: 153564 },
  { name: "South Kalimantan", capital: "Banjarmasin", pop: 4.4, area: 38744 },
  { name: "East Kalimantan", capital: "Samarinda", pop: 4.0, area: 129067 },
  { name: "North Kalimantan", capital: "Tanjung Selor", pop: 0.7, area: 75467 },
  { name: "North Sulawesi", capital: "Manado", pop: 2.8, area: 13892 },
  { name: "Central Sulawesi", capital: "Palu", pop: 3.2, area: 61841 },
  { name: "South Sulawesi", capital: "Makassar", pop: 9.5, area: 46717 },
  { name: "Southeast Sulawesi", capital: "Kendari", pop: 2.9, area: 38068 },
  { name: "Gorontalo", capital: "Gorontalo", pop: 1.3, area: 11257 },
  { name: "West Sulawesi", capital: "Mamuju", pop: 1.6, area: 16787 },
  { name: "Maluku", capital: "Ambon", pop: 2.0, area: 46914 },
  { name: "North Maluku", capital: "Sofifi", pop: 1.5, area: 31982 },
  { name: "West Papua", capital: "Manokwari", pop: 1.2, area: 64100 },
  { name: "Southwest Papua", capital: "Sorong", pop: 0.6, area: 38268 },
  { name: "Papua", capital: "Jayapura", pop: 1.2, area: 82680 },
  { name: "Central Papua", capital: "Nabire", pop: 1.4, area: 66130 },
  { name: "Highland Papua", capital: "Wamena", pop: 1.5, area: 51213 },
  { name: "South Papua", capital: "Merauke", pop: 0.6, area: 117911 },
];

export const TOP10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
