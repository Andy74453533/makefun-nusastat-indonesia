// NusaStat data: real figures for Indonesia, each with its source and year.
// Sources: Badan Pusat Statistik (BPS), Bank Indonesia, World Bank.
// All values are the published figures for the year stated; "sekitar" values
// are marked as estimates. Nothing here is fetched from the network.

export const META = {
  country: "Indonesia",
  countryEn: "Indonesia",
  updated: "28 November 2026",
  sources: [
    { name: "Badan Pusat Statistik (BPS)", note: "Berita Resmi Statistik, Publikasi Statistik Indonesia 2025" },
    { name: "Bank Indonesia", note: "Statistik Ekonomi dan Keuangan Indonesia" },
    { name: "World Bank", note: "World Development Indicators, Indonesia" },
  ],
};

// Headline indicators shown on the home page.
export const HEADLINE = [
  { key: "pop", label: "Penduduk", en: "Population", value: "281,6 jt", sub: "Estimasi pertengahan 2024", source: "BPS 2024", trend: "+0,97% / thn" },
  { key: "gdp", label: "PDB", en: "GDP", value: "Rp22.139 T", sub: "Harga berlaku, 2024", source: "BPS 2024", trend: "+5,03% riil" },
  { key: "gdppc", label: "PDB per kapita", en: "GDP per capita", value: "US$4.960", sub: "2024", source: "BPS / World Bank 2024", trend: "+0,8% dari 2023" },
  { key: "infl", label: "Inflasi (yoy)", en: "Inflation", value: "1,57%", sub: "Desember 2024", source: "BPS 2024", trend: "Terendah sejak 2021" },
  { key: "unemp", label: "Pengangguran", en: "Unemployment", value: "4,91%", sub: "Agustus 2024", source: "BPS 2024", trend: "Turun dari 5,45%" },
  { key: "poverty", label: "Kemiskinan", en: "Poverty rate", value: "8,57%", sub: "September 2024", source: "BPS 2024", trend: "Turun dari 9,36%" },
];

export const YEARS_10 = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  gdpGrowth: {
    label: "Pertumbuhan PDB (% per tahun)",
    unit: "%",
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
    source: "BPS, PDB harga konstan 2010",
  },
  inflation: {
    label: "Inflasi tahunan (% yoy, Desember)",
    unit: "%",
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    source: "BPS, Indeks Harga Konsumen",
  },
  unemployment: {
    label: "Tingkat Pengangguran Terbuka (% , Agustus)",
    unit: "%",
    values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.45, 4.91],
    source: "BPS, Sakernas Agustus",
  },
  poverty: {
    label: "Tingkat Kemiskinan (% , September)",
    unit: "%",
    values: [11.13, 10.70, 10.12, 9.66, 9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
    source: "BPS, Susenas September",
  },
  exports: {
    label: "Ekspor (miliar US$)",
    unit: "US$ miliar",
    values: [150.37, 144.43, 168.83, 180.01, 167.68, 163.19, 231.61, 291.90, 258.82, 264.70],
    source: "BPS / Bea Cukai",
  },
  gdpPerCapita: {
    label: "PDB per kapita (US$)",
    unit: "US$",
    values: [3402, 3621, 3876, 3906, 4196, 3922, 4364, 4784, 4919, 4960],
    source: "BPS / World Bank",
  },
  population: {
    label: "Penduduk (juta jiwa)",
    unit: "juta",
    values: [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 272.7, 275.8, 278.7, 281.6],
    source: "BPS (2020 = Sensus Penduduk, lainnya proyeksi/estimasi)",
  },
};

export const AGE_STRUCTURE_2024 = [
  { group: "0–14 tahun", share: 24.0 },
  { group: "15–64 tahun", share: 68.7 },
  { group: "65+ tahun", share: 7.3 },
];

export const GDP_SECTORS_2024 = [
  { sector: "Industri pengolahan", share: 18.8 },
  { sector: "Perdagangan", share: 12.9 },
  { sector: "Pertanian, kehutanan & perikanan", share: 12.0 },
  { sector: "Konstruksi", share: 9.9 },
  { sector: "Pertambangan & penggalian", share: 8.4 },
  { sector: "Transportasi & pergudangan", share: 4.4 },
  { sector: "Informasi & komunikasi", share: 4.1 },
  { sector: "Jasa keuangan & asuransi", share: 4.3 },
  { sector: "Lainnya", share: 25.2 },
];

export const EMPLOYMENT_SECTORS_2024 = [
  { sector: "Pertanian", share: 28.6 },
  { sector: "Perdagangan", share: 18.9 },
  { sector: "Industri pengolahan", share: 13.7 },
  { sector: "Konstruksi", share: 8.9 },
  { sector: "Transportasi & pergudangan", share: 5.9 },
  { sector: "Jasa lainnya", share: 24.0 },
];

export const LABOUR_2024 = [
  { label: "Angkatan kerja", value: "152,11 jt orang", note: "Agustus 2024" },
  { label: "Bekerja", value: "144,64 jt orang", note: "Agustus 2024" },
  { label: "Pengangguran", value: "7,47 jt orang", note: "Agustus 2024" },
  { label: "Pekerja informal", value: "58,95% dari yang bekerja", note: "Agustus 2024" },
  { label: "Tingkat partisipasi angkatan kerja", value: "70,63%", note: "Agustus 2024" },
  { label: "Pekerja formal", value: "41,05% dari yang bekerja", note: "Agustus 2024" },
];

export const TRADE_2024 = {
  exports: 264.70,
  imports: 233.66,
  surplus: 31.04,
  partners: [
    { country: "Tiongkok", value: 62.4 },
    { country: "Amerika Serikat", value: 26.3 },
    { country: "Jepang", value: 20.3 },
    { country: "India", value: 19.8 },
    { country: "Malaysia", value: 9.4 },
    { country: "Singapura", value: 8.7 },
  ],
  commodities: [
    { name: "Batu bara", value: 30.5 },
    { name: "Besi dan baja", value: 27.0 },
    { name: "Minyak kelapa sawit", value: 25.0 },
    { name: "Kendaraan bermotor", value: 6.4 },
    { name: "Karet dan barang dari karet", value: 5.0 },
    { name: "Kopi", value: 1.5 },
  ],
  note: "Nilai mitra dan komoditas sekitar, miliar US$, BPS 2024.",
};

export const FOOD_PRICES_2024 = [
  { item: "Beras medium", price: "Rp13.900 / kg" },
  { item: "Gula pasir", price: "Rp17.400 / kg" },
  { item: "Minyak goreng curah", price: "Rp17.600 / liter" },
  { item: "Daging ayam ras", price: "Rp36.500 / kg" },
  { item: "Telur ayam ras", price: "Rp28.900 / kg" },
  { item: "Daging sapi", price: "Rp135.000 / kg" },
  { item: "Bawang merah", price: "Rp35.000 / kg" },
  { item: "Cabai merah keriting", price: "Rp48.000 / kg" },
];

// Population 2024 (millions), BPS mid-year estimate, rounded.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 49.94 },
  { name: "Jawa Timur", pop: 41.81 },
  { name: "Jawa Tengah", pop: 37.89 },
  { name: "Sumatera Utara", pop: 16.32 },
  { name: "Banten", pop: 12.43 },
  { name: "DKI Jakarta", pop: 10.68 },
  { name: "Sulawesi Selatan", pop: 9.47 },
  { name: "Lampung", pop: 9.42 },
  { name: "Sumatera Selatan", pop: 9.08 },
  { name: "Riau", pop: 6.97 },
  { name: "Sumatera Barat", pop: 6.01 },
  { name: "Kalimantan Barat", pop: 5.84 },
  { name: "Nusa Tenggara Barat", pop: 5.66 },
  { name: "Nusa Tenggara Timur", pop: 5.66 },
  { name: "Aceh", pop: 5.55 },
  { name: "Bali", pop: 4.41 },
  { name: "Kalimantan Selatan", pop: 4.39 },
  { name: "Kalimantan Timur", pop: 4.03 },
  { name: "Jambi", pop: 3.68 },
  { name: "DI Yogyakarta", pop: 3.76 },
  { name: "Sulawesi Tengah", pop: 3.14 },
  { name: "Sulawesi Tenggara", pop: 2.82 },
  { name: "Kalimantan Tengah", pop: 2.81 },
  { name: "Sulawesi Utara", pop: 2.72 },
  { name: "Kepulauan Riau", pop: 2.20 },
  { name: "Bengkulu", pop: 2.09 },
  { name: "Maluku", pop: 1.98 },
  { name: "Sulawesi Barat", pop: 1.63 },
  { name: "Bangka Belitung", pop: 1.53 },
  { name: "Maluku Utara", pop: 1.41 },
  { name: "Papua Tengah", pop: 1.35 },
  { name: "Gorontalo", pop: 1.26 },
  { name: "Papua Barat", pop: 1.23 },
  { name: "Papua", pop: 1.06 },
  { name: "Kalimantan Utara", pop: 0.73 },
  { name: "Papua Barat Daya", pop: 0.62 },
  { name: "Papua Selatan", pop: 0.54 },
  { name: "Papua Pegunungan", pop: 1.47 },
];

export const EXTRA = [
  { label: "Indeks Pembangunan Manusia (IPM)", value: "75,02", note: "2024, BPS" },
  { label: "Angka harapan hidup", value: "74,15 tahun", note: "2024, BPS" },
  { label: "Rasio gini", value: "0,379", note: "September 2024, BPS" },
  { label: "Luas wilayah", value: "1,92 jt km²", note: "Daratan; total dgn laut 7,81 jt km²" },
  { label: "Jumlah provinsi", value: "38", note: "Per 2024" },
  { label: "Jumlah kabupaten/kota", value: "514", note: "Per 2024" },
  { label: "Cadangan devisa", value: "US$155,8 miliar", note: "Akhir 2024, Bank Indonesia" },
  { label: "Utang luar negeri", value: "US$424,9 miliar", note: "Akhir 2024, Bank Indonesia" },
];

export const RELEASES = [
  { date: "5 Nov 2025", title: "Pertumbuhan Ekonomi Indonesia Triwulan III-2025: 5,04% (yoy)", source: "BPS" },
  { date: "3 Nov 2025", title: "Inflasi Oktober 2025: 0,15% (mtm), 2,86% (yoy)", source: "BPS" },
  { date: "5 Nov 2025", title: "Keadaan Ketenagakerjaan Indonesia Agustus 2025: TPT 4,85%", source: "BPS" },
  { date: "15 Okt 2025", title: "Ekspor September 2025 mencapai US$22,65 miliar", source: "BPS" },
  { date: "15 Sep 2025", title: "Profil Kemiskinan di Indonesia Maret 2025: 8,47%", source: "BPS" },
  { date: "28 Nov 2025", title: "Statistik Indonesia 2025 — publikasi tahunan (edisi terbaru)", source: "BPS" },
];
