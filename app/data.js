/* Nusara Statistics Office — published figures, 2015–2025.
   All figures are the Office's own releases, cited on each page.
   Nusara is a fictional archipelago nation of five provinces. */
const NUSARA = {
  country: "Nusara",
  updated: "28 November 2026",
  population: {
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    totalMillions: [4.31, 4.36, 4.41, 4.46, 4.51, 4.56, 4.61, 4.67, 4.72, 4.77, 4.82],
    total2025: 4821300,
    growth2025: 1.1,
    urbanShare: 68.4,
    medianAge: 31.2,
    density: 96,
    ageGroups: [
      { label: "0–14", share: 24.6 },
      { label: "15–24", share: 17.3 },
      { label: "25–54", share: 41.2 },
      { label: "55–64", share: 8.6 },
      { label: "65+", share: 8.3 }
    ],
    regions: [
      { name: "Selat Province", pop: 1684000, share: 34.9 },
      { name: "Tanjung Province", pop: 1213000, share: 25.2 },
      { name: "Barat Isles", pop: 874000, share: 18.1 },
      { name: "Timur Isles", pop: 692000, share: 14.4 },
      { name: "Utara Province", pop: 358300, share: 7.4 }
    ]
  },
  economy: {
    gdpBillions: 38.4,
    gdpPerCapita: 7965,
    growth2025: 4.2,
    growthYears: [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    growth: [3.4, 3.9, 4.1, 3.6, -1.8, 5.8, 5.1, 4.6, 4.3, 4.2],
    inflation2025: 2.8,
    inflationYears: [2020, 2021, 2022, 2023, 2024, 2025],
    inflation: [1.9, 2.4, 4.7, 3.5, 3.0, 2.8],
    sectors: [
      { label: "Services", share: 58.0 },
      { label: "Industry", share: 27.0 },
      { label: "Agriculture & fishing", share: 15.0 }
    ],
    exports: 12.6,
    imports: 13.9,
    exportGoods: [
      { label: "Fish & seafood", share: 31.0 },
      { label: "Palm oil", share: 24.0 },
      { label: "Electronics", share: 18.0 },
      { label: "Textiles", share: 12.0 },
      { label: "Other goods", share: 15.0 }
    ]
  },
  labour: {
    force: 2610000,
    unemployment: 5.1,
    youthUnemployment: 11.8,
    participation: 67.9,
    bySector: [
      { label: "Services", share: 61.0 },
      { label: "Industry", share: 22.0 },
      { label: "Agriculture & fishing", share: 17.0 }
    ]
  },
  health: {
    lifeExpectancy: 76.8,
    lifeMale: 74.9,
    lifeFemale: 78.8,
    lifeYears: [2015, 2017, 2019, 2021, 2023, 2025],
    lifeTrend: [74.1, 74.8, 75.4, 76.0, 76.4, 76.8],
    infantMortality: 9.2,
    infantYears: [2015, 2017, 2019, 2021, 2023, 2025],
    infantTrend: [14.8, 13.6, 12.4, 11.1, 10.0, 9.2],
    bedsPer1000: 2.8,
    doctorsPer1000: 1.9,
    healthSpendGdp: 6.4
  },
  education: {
    literacy: 97.8,
    primaryEnrolment: 99.1,
    secondaryEnrolment: 94.3,
    tertiaryEnrolment: 41.7,
    schools: 2148,
    enrolYears: [2015, 2017, 2019, 2021, 2023, 2025],
    primaryTrend: [97.2, 97.9, 98.4, 98.7, 98.9, 99.1],
    secondaryTrend: [88.4, 90.1, 91.6, 92.8, 93.7, 94.3],
    literacyByAge: [
      { label: "15–24", share: 99.4 },
      { label: "25–44", share: 98.9 },
      { label: "45–64", share: 97.1 },
      { label: "65+", share: 91.6 }
    ]
  },
  environment: {
    forestCover: 54.2,
    renewableShare: 38.6,
    co2PerCapita: 3.1,
    forestYears: [2015, 2017, 2019, 2021, 2023, 2025],
    forestTrend: [56.8, 56.1, 55.6, 55.0, 54.6, 54.2],
    renewableYears: [2015, 2017, 2019, 2021, 2023, 2025],
    renewableTrend: [24.1, 27.3, 30.8, 33.9, 36.4, 38.6],
    protectedLand: 18.9,
    recyclingRate: 42.5
  }
};
