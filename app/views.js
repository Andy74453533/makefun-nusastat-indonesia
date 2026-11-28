// views.js — renders each page of NusaStat from the data in data.js.
// Every page is reached by a hash link in the navigation; every control on
// a page works (range toggles, tabs, search, sorting, CSV download).

import { HEADLINE, YEARS_10, SERIES, AGE_STRUCTURE_2024, GDP_SECTORS_2024,
  EMPLOYMENT_SECTORS_2024, LABOUR_2024, TRADE_2024, FOOD_PRICES_2024,
  PROVINCES, EXTRA, RELEASES } from "./data.js";
import { lineChart, barChart, hbarChart, shareBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function srcLine(source) {
  return `<p class="source">Sumber: ${esc(source)}</p>`;
}

function rangeToggle(key, current) {
  const mk = (n, label) => `<button type="button" class="pill${current === n ? " on" : ""}" data-range="${key}:${n}" aria-pressed="${current === n}">${label}</button>`;
  return `<div class="range" role="group" aria-label="Rentang tahun">${mk(5, "5 tahun")}${mk(10, "10 tahun")}</div>`;
}

function sliceSeries(series, n) {
  const years = YEARS_10.slice(-n);
  const values = series.values.slice(-n);
  return { years, values };
}

function statCard(item) {
  return `<article class="kpi"><p class="kpi-label">${esc(item.label)} <span class="en">${esc(item.en)}</span></p>
    <p class="kpi-value">${esc(item.value)}</p>
    <p class="kpi-sub">${esc(item.sub)}</p>
    <p class="kpi-trend">${esc(item.trend)}</p>
    <p class="kpi-src">Sumber: ${esc(item.source)}</p></article>`;
}

export function home() {
  const g = sliceSeries(SERIES.gdpGrowth, 10);
  const cards = HEADLINE.map(statCard).join("");
  const releases = RELEASES.map((r) =>
    `<li><span class="rel-date">${esc(r.date)}</span><span class="rel-title">${esc(r.title)}</span><span class="rel-src">${esc(r.source)}</span></li>`).join("");
  const quick = [
    ["#/penduduk", "Penduduk", "281,6 juta jiwa (2024)"],
    ["#/ekonomi", "Ekonomi & PDB", "Tumbuh 5,03% pada 2024"],
    ["#/kerja", "Ketenagakerjaan", "TPT 4,91% (Agu 2024)"],
    ["#/harga", "Harga & inflasi", "Inflasi 1,57% (Des 2024)"],
    ["#/dagang", "Perdagangan", "Surplus US$31,0 miliar"],
    ["#/daerah", "Provinsi", "38 provinsi, penduduk 2024"],
  ].map(([href, t, d]) => `<a class="quick" href="${href}"><strong>${t}</strong><span>${d}</span></a>`).join("");
  return `
  <section class="hero">
    <p class="eyebrow">Portal Statistik Indonesia &middot; Statistics of Indonesia</p>
    <h1>Indonesia dalam angka, <span>jelas dan terbuka.</span></h1>
    <p class="lede">NusaStat menyajikan angka-angka resmi Indonesia — penduduk, ekonomi, pekerjaan, harga, perdagangan, dan daerah — dengan sumber dan tahun yang tercantum pada setiap angka.</p>
    <div class="hero-actions"><a class="btn" href="#/indikator">Jelajahi semua indikator</a><a class="btn ghost" href="#/tentang">Tentang sumber data</a></div>
  </section>
  <section class="kpis" aria-label="Indikator utama">${cards}</section>
  <section class="grid2">
    <article class="card">
      <h2>Pertumbuhan ekonomi 2015–2024</h2>
      <p class="card-sub">PDB tumbuh 5,03% pada 2024, setelah 5,05% pada 2023. Kontraksi 2020 adalah dampak pandemi COVID-19.</p>
      ${lineChart(g.years, g.values, { label: SERIES.gdpGrowth.label, unit: "%" })}
      ${srcLine(SERIES.gdpGrowth.source)}
    </article>
    <article class="card">
      <h2>Rilis terbaru</h2>
      <p class="card-sub">Berita resmi statistik terbaru dari BPS.</p>
      <ul class="releases">${releases}</ul>
    </article>
  </section>
  <section class="card">
    <h2>Jelajahi berdasarkan topik</h2>
    <div class="quicks">${quick}</div>
  </section>`;
}

export function penduduk(range = 10) {
  const s = sliceSeries(SERIES.population, range);
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8)
    .map((p) => ({ label: p.name, value: p.pop }));
  return `
  <section class="pagehead"><p class="eyebrow">Penduduk &middot; Population</p>
  <h1>Penduduk Indonesia</h1>
  <p class="lede">281,6 juta jiwa pada pertengahan 2024 — negara berpenduduk terbesar keempat di dunia. Sekitar 56% tinggal di Pulau Jawa.</p></section>
  <section class="grid2">
    <article class="card"><div class="card-head"><h2>Jumlah penduduk ${s.years[0]}–${s.years[s.years.length - 1]}</h2>${rangeToggle("penduduk", range)}</div>
      ${barChart(s.years, s.values, { label: SERIES.population.label, unit: "jt" })}
      ${srcLine(SERIES.population.source)}</article>
    <article class="card"><h2>Struktur umur 2024</h2>
      <p class="card-sub">Indonesia masih dalam bonus demografi: hampir 7 dari 10 penduduk berusia produktif (15–64 tahun).</p>
      ${shareBar(AGE_STRUCTURE_2024, { label: "Struktur umur penduduk 2024" })}
      <dl class="facts">
        <div><dt>Median usia</dt><dd>30,5 tahun (2024, estimasi)</dd></div>
        <div><dt>Rasio ketergantungan</dt><dd>45,6 per 100 penduduk produktif</dd></div>
        <div><dt>Kepadatan rata-rata</dt><dd>147 jiwa/km&sup2; (daratan)</dd></div>
        <div><dt>Provinsi terpadat</dt><dd>DKI Jakarta — 14.000+ jiwa/km&sup2;</dd></div>
      </dl>
      ${srcLine("BPS, Proyeksi Penduduk 2024")}</article>
  </section>
  <section class="card"><h2>Provinsi berpenduduk terbanyak, 2024</h2>
    ${hbarChart(top, { label: "Provinsi berpenduduk terbanyak 2024", unit: "jt" })}
    ${srcLine("BPS, estimasi pertengahan 2024 (juta jiwa). Lihat tabel lengkap di halaman Daerah.")}
    <p><a class="btn" href="#/daerah">Lihat semua 38 provinsi &rarr;</a></p></section>`;
}

export function ekonomi(range = 10, tab = "tumbuh") {
  const g = sliceSeries(SERIES.gdpGrowth, range);
  const pc = sliceSeries(SERIES.gdpPerCapita, range);
  const tabs = [["tumbuh", "Pertumbuhan"], ["sektor", "Sektor PDB"], ["kapita", "PDB per kapita"]]
    .map(([id, label]) => `<button type="button" class="pill${tab === id ? " on" : ""}" data-tab="ekonomi:${id}" aria-pressed="${tab === id}">${label}</button>`).join("");
  let body = "";
  if (tab === "tumbuh") {
    body = `<div class="card-head"><h2>Pertumbuhan PDB ${g.years[0]}–${g.years[g.years.length - 1]}</h2>${rangeToggle("ekonomi", range)}</div>
      ${lineChart(g.years, g.values, { label: SERIES.gdpGrowth.label, unit: "%" })}
      ${srcLine(SERIES.gdpGrowth.source)}
      <p class="note">PDB 2024 mencapai Rp22.139 triliun (harga berlaku). Ekonomi tumbuh di atas 5% dalam tiga tahun berturut-turut (2022–2024).</p>`;
  } else if (tab === "sektor") {
    const rows = GDP_SECTORS_2024.map((s) => ({ label: s.sector, value: s.share }));
    body = `<h2>Pangsa sektor dalam PDB, 2024</h2>
      ${hbarChart(rows, { label: "Pangsa sektor dalam PDB 2024", unit: "%", labelWidth: 220 })}
      ${srcLine("BPS, PDB menurut lapangan usaha 2024 (harga berlaku)")}
      <p class="note">Industri pengolahan tetap menjadi penyumbang terbesar, diikuti perdagangan dan pertanian.</p>`;
  } else {
    body = `<div class="card-head"><h2>PDB per kapita ${pc.years[0]}–${pc.years[pc.years.length - 1]}</h2>${rangeToggle("ekonomi", range)}</div>
      ${lineChart(pc.years, pc.values, { label: SERIES.gdpPerCapita.label, unit: "US$" })}
      ${srcLine(SERIES.gdpPerCapita.source)}
      <p class="note">PDB per kapita 2024 sebesar US$4.960 (Rp78,6 juta). Indonesia naik kelas menjadi negara berpendapatan menengah-atas sejak 2023.</p>`;
  }
  return `
  <section class="pagehead"><p class="eyebrow">Ekonomi &middot; Economy</p>
  <h1>Ekonomi &amp; PDB</h1>
  <p class="lede">PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03%. Halaman ini menampilkan pertumbuhan, struktur sektor, dan PDB per kapita.</p></section>
  <section class="card"><div class="tabs" role="tablist" aria-label="Tampilan ekonomi">${tabs}</div>${body}</section>
  <section class="grid3">
    <article class="factcard"><p class="kpi-label">PDB 2024</p><p class="kpi-value">Rp22.139 T</p><p class="kpi-sub">Harga berlaku &middot; BPS</p></article>
    <article class="factcard"><p class="kpi-label">Pertumbuhan 2024</p><p class="kpi-value">5,03%</p><p class="kpi-sub">Harga konstan 2010 &middot; BPS</p></article>
    <article class="factcard"><p class="kpi-label">PDB per kapita 2024</p><p class="kpi-value">US$4.960</p><p class="kpi-sub">Rp78,6 juta &middot; BPS</p></article>
  </section>`;
}

export function kerja(range = 10) {
  const s = sliceSeries(SERIES.unemployment, range);
  const rows = EMPLOYMENT_SECTORS_2024.map((e) => ({ label: e.sector, value: e.share }));
  const facts = LABOUR_2024.map((f) =>
    `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)} <span class="muted">(${esc(f.note)})</span></dd></div>`).join("");
  return `
  <section class="pagehead"><p class="eyebrow">Ketenagakerjaan &middot; Employment</p>
  <h1>Ketenagakerjaan</h1>
  <p class="lede">Tingkat pengangguran terbuka turun ke 4,91% pada Agustus 2024 — terendah sejak 2019. Namun 58,95% pekerja masih bekerja di sektor informal.</p></section>
  <section class="grid2">
    <article class="card"><div class="card-head"><h2>Pengangguran ${s.years[0]}–${s.years[s.years.length - 1]}</h2>${rangeToggle("kerja", range)}</div>
      ${lineChart(s.years, s.values, { label: SERIES.unemployment.label, unit: "%" })}
      ${srcLine(SERIES.unemployment.source)}</article>
    <article class="card"><h2>Pekerja menurut sektor, 2024</h2>
      ${hbarChart(rows, { label: "Pekerja menurut sektor 2024", unit: "%" })}
      ${srcLine("BPS, Sakernas Agustus 2024")}</article>
  </section>
  <section class="card"><h2>Angkatan kerja, Agustus 2024</h2>
    <dl class="facts cols">${facts}</dl>${srcLine("BPS, Sakernas Agustus 2024")}</section>`;
}

export function harga(range = 10) {
  const s = sliceSeries(SERIES.inflation, range);
  const foods = FOOD_PRICES_2024.map((f) =>
    `<tr><td>${esc(f.item)}</td><td class="num">${esc(f.price)}</td></tr>`).join("");
  return `
  <section class="pagehead"><p class="eyebrow">Harga &middot; Prices</p>
  <h1>Harga &amp; Inflasi</h1>
  <p class="lede">Inflasi Desember 2024 sebesar 1,57% (yoy) — dalam sasaran Bank Indonesia (1,5%–3,5%) dan terendah sejak 2021.</p></section>
  <section class="grid2">
    <article class="card"><div class="card-head"><h2>Inflasi tahunan ${s.years[0]}–${s.years[s.years.length - 1]}</h2>${rangeToggle("harga", range)}</div>
      ${lineChart(s.years, s.values, { label: SERIES.inflation.label, unit: "%" })}
      ${srcLine(SERIES.inflation.source)}
      <p class="note">Lonjakan 2022 (5,51%) mengikuti kenaikan harga BBM bersubsidi pada September 2022.</p></article>
    <article class="card"><h2>Harga pangan pokok, rata-rata 2024</h2>
      <table class="data"><thead><tr><th>Komoditas</th><th class="num">Harga</th></tr></thead><tbody>${foods}</tbody></table>
      ${srcLine("BPS, rata-rata harga eceran 2024")}
      <p class="note">Harga pangan adalah pemicu utama inflasi kelompok makanan, minuman, dan tembakau.</p></article>
  </section>`;
}

export function dagang(range = 10) {
  const s = sliceSeries(SERIES.exports, range);
  const partners = TRADE_2024.partners.map((p) => ({ label: p.country, value: p.value }));
  const comms = TRADE_2024.commodities.map((c) => ({ label: c.name, value: c.value }));
  return `
  <section class="pagehead"><p class="eyebrow">Perdagangan &middot; Trade</p>
  <h1>Perdagangan Luar Negeri</h1>
  <p class="lede">Ekspor 2024 mencapai US$264,70 miliar dan impor US$233,66 miliar — surplus US$31,04 miliar, surplus tahunan kelima berturut-turut.</p></section>
  <section class="grid3">
    <article class="factcard"><p class="kpi-label">Ekspor 2024</p><p class="kpi-value">US$264,7 M</p><p class="kpi-sub">BPS 2024</p></article>
    <article class="factcard"><p class="kpi-label">Impor 2024</p><p class="kpi-value">US$233,7 M</p><p class="kpi-sub">BPS 2024</p></article>
    <article class="factcard"><p class="kpi-label">Neraca dagang 2024</p><p class="kpi-value">+US$31,0 M</p><p class="kpi-sub">Surplus &middot; BPS 2024</p></article>
  </section>
  <section class="grid2">
    <article class="card"><div class="card-head"><h2>Ekspor ${s.years[0]}–${s.years[s.years.length - 1]}</h2>${rangeToggle("dagang", range)}</div>
      ${barChart(s.years, s.values, { label: SERIES.exports.label, unit: "US$ M" })}
      ${srcLine(SERIES.exports.source)}</article>
    <article class="card"><h2>Mitra ekspor terbesar, 2024</h2>
      ${hbarChart(partners, { label: "Mitra ekspor terbesar 2024", unit: "US$ M" })}
      ${srcLine(TRADE_2024.note)}</article>
  </section>
  <section class="card"><h2>Komoditas ekspor utama, 2024 (miliar US$)</h2>
    ${hbarChart(comms, { label: "Komoditas ekspor utama 2024", unit: "US$ M", labelWidth: 220 })}
    ${srcLine(TRADE_2024.note)}</section>`;
}

export function daerah() {
  return `
  <section class="pagehead"><p class="eyebrow">Daerah &middot; Regions</p>
  <h1>Provinsi</h1>
  <p class="lede">Penduduk 38 provinsi, estimasi pertengahan 2024. Ketik untuk mencari, atau klik judul kolom untuk mengurutkan.</p></section>
  <section class="card">
    <div class="toolbar">
      <label class="search">Cari provinsi
        <input id="prov-search" type="search" placeholder="mis. Jawa Barat, Papua…" autocomplete="off"></label>
      <p class="count" id="prov-count"></p>
    </div>
    <div class="tablewrap"><table class="data sortable" id="prov-table">
      <thead><tr>
        <th><button type="button" data-sort="rank">#</button></th>
        <th><button type="button" data-sort="name">Provinsi</button></th>
        <th class="num"><button type="button" data-sort="pop">Penduduk 2024 (juta)</button></th>
        <th class="num"><button type="button" data-sort="share">Porsi nasional</button></th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
      <tfoot><tr><td></td><td><strong>Indonesia</strong></td><td class="num"><strong>281,6</strong></td><td class="num"><strong>100%</strong></td></tr></tfoot>
    </table></div>
    ${srcLine("BPS, estimasi penduduk pertengahan 2024 (dibulatkan). Total nasional 281,6 juta jiwa.")}
    <p class="note">Jawa Barat, Jawa Timur, dan Jawa Tengah adalah tiga provinsi terpadat — bersama-sama menampung 46% penduduk Indonesia di Pulau Jawa.</p>
  </section>`;
}

export function indikator() {
  const rows = [];
  for (const [key, s] of Object.entries(SERIES)) {
    rows.push({ name: s.label, value: String(s.values[s.values.length - 1]).replace(".", ",") + (s.unit === "%" ? "%" : " " + s.unit), year: "2024", source: s.source, search: (s.label + " " + key).toLowerCase() });
  }
  for (const e of EXTRA) {
    rows.push({ name: e.label, value: e.value, year: e.note.split(",")[0], source: e.note.split(",").slice(1).join(",").trim() || e.note, search: e.label.toLowerCase() });
  }
  const body = rows.map((r) =>
    `<tr data-search="${esc(r.search)}"><td>${esc(r.name)}</td><td class="num">${esc(r.value)}</td><td>${esc(r.year)}</td><td>${esc(r.source)}</td></tr>`).join("");
  return `
  <section class="pagehead"><p class="eyebrow">Direktori &middot; Indicator directory</p>
  <h1>Semua Indikator</h1>
  <p class="lede">Seluruh angka utama NusaStat dalam satu tabel — cari, lalu unduh sebagai CSV untuk dipakai sendiri.</p></section>
  <section class="card">
    <div class="toolbar">
      <label class="search">Cari indikator
        <input id="ind-search" type="search" placeholder="mis. inflasi, kemiskinan, IPM…" autocomplete="off"></label>
      <button type="button" class="btn" id="csv-btn">Unduh CSV</button>
      <p class="count" id="ind-count"></p>
    </div>
    <div class="tablewrap"><table class="data" id="ind-table">
      <thead><tr><th>Indikator</th><th class="num">Nilai</th><th>Tahun</th><th>Sumber</th></tr></thead>
      <tbody id="ind-body">${body}</tbody>
    </table></div>
    ${srcLine("BPS, Bank Indonesia, dan World Bank. Angka adalah publikasi resmi terbaru per 28 November 2026.")}
  </section>`;
}

export function tentang() {
  const srcs = [
    ["Badan Pusat Statistik (BPS)", "Berita Resmi Statistik, Statistik Indonesia 2025, Sakernas, Susenas."],
    ["Bank Indonesia", "Statistik Ekonomi dan Keuangan Indonesia — cadangan devisa dan utang luar negeri."],
    ["World Bank", "World Development Indicators — PDB per kapita dan perbandingan internasional."],
  ].map(([n, d]) => `<li><strong>${esc(n)}</strong> — ${esc(d)}</li>`).join("");
  return `
  <section class="pagehead"><p class="eyebrow">Tentang &middot; About</p>
  <h1>Tentang NusaStat</h1>
  <p class="lede">NusaStat adalah situs statistik independen tentang Indonesia, dibuat untuk lomba make.fun “Make the best national statistics site”. Situs ini bukan situs resmi BPS atau pemerintah — situs ini menyajikan angka resmi dengan sumber yang tercantum.</p></section>
  <section class="grid2">
    <article class="card"><h2>Sumber data</h2><ul class="sources">${srcs}</ul>
      <p class="note">Setiap angka di situs ini mencantumkan sumber dan tahunnya. Angka “sekitar” ditandai sebagai estimasi.</p></article>
    <article class="card"><h2>Cara memakai situs ini</h2>
      <ul class="howto">
        <li><strong>Beranda</strong> — enam indikator utama dan rilis terbaru.</li>
        <li><strong>Topik</strong> — penduduk, ekonomi, pekerjaan, harga, perdagangan, dan provinsi, masing-masing dengan grafik.</li>
        <li><strong>Semua Indikator</strong> — cari angka apa pun, lalu unduh sebagai CSV.</li>
        <li><strong>Offline</strong> — situs ini berjalan sepenuhnya dari berkasnya sendiri, tanpa koneksi internet.</li>
      </ul></article>
  </section>
  <section class="card"><h2>Catatan metodologi</h2>
    <p>Pertumbuhan PDB memakai harga konstan 2010. Inflasi memakai Indeks Harga Konsumen (tahun dasar 2018=100, per Desember). Tingkat pengangguran dan kemiskinan memakai rilis Agustus dan September BPS. Penduduk 2020 berasal dari Sensus Penduduk; tahun lain memakai proyeksi dan estimasi BPS. Angka dibulatkan; penjumlahan komponen dapat berbeda dari total karena pembulatan.</p>
    <p class="note">Terakhir diperbarui: 28 November 2026. NusaStat adalah karya orisinal — desain, teks, dan grafik dibuat sendiri untuk situs ini.</p></section>`;
}

export function notFound() {
  return `<section class="pagehead"><h1>Halaman tidak ditemukan</h1>
  <p class="lede">Tautan itu tidak mengarah ke halaman NusaStat. Coba salah satu topik di bawah ini.</p>
  <p><a class="btn" href="#/">Kembali ke beranda</a></p></section>`;
}
