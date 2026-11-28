// main.js — router and interactions for NusaStat.
// Hash routes: #/ (home), #/penduduk, #/ekonomi, #/kerja, #/harga,
// #/dagang, #/daerah, #/indikator, #/tentang. Every control on a page is
// wired here: range toggles, economy tabs, province search/sort, indicator
// search and the CSV download.

import { PROVINCES, SERIES, EXTRA } from "./data.js";
import { home, penduduk, ekonomi, kerja, harga, dagang, daerah, indikator, tentang, notFound } from "./views.js";

const app = document.getElementById("app");
const navLinks = [...document.querySelectorAll(".nav a")];

const ROUTES = {
  "": home,
  penduduk: () => penduduk(state.range.penduduk),
  ekonomi: () => ekonomi(state.range.ekonomi, state.tab),
  kerja: () => kerja(state.range.kerja),
  harga: () => harga(state.range.harga),
  dagang: () => dagang(state.range.dagang),
  daerah,
  indikator,
  tentang,
};

const state = {
  range: { penduduk: 10, ekonomi: 10, kerja: 10, harga: 10, dagang: 10 },
  tab: "tumbuh",
  provSort: { key: "rank", dir: 1 },
};

function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const name = hash.split("/")[0];
  return name in ROUTES ? name : null;
}

function render() {
  const name = route();
  const fn = name === null ? notFound : ROUTES[name];
  app.innerHTML = fn();
  for (const a of navLinks) {
    const href = a.getAttribute("href").replace(/^#\/?/, "");
    a.classList.toggle("active", href === (name || "") && name !== null);
    a.setAttribute("aria-current", href === (name || "") && name !== null ? "page" : "false");
  }
  if (name === "daerah") initProvinces();
  if (name === "indikator") initIndicators();
  window.scrollTo(0, 0);
}

// --- Provinces table: search + sortable columns ---------------------------
function renderProvinces() {
  const q = (document.getElementById("prov-search").value || "").toLowerCase().trim();
  const { key, dir } = state.provSort;
  let list = PROVINCES.map((p, i) => ({ ...p, rank: i + 1, share: (p.pop / 281.6) * 100 }));
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q));
  list.sort((a, b) => {
    if (key === "name") return dir * a.name.localeCompare(b.name, "id");
    return dir * (a[key] - b[key]);
  });
  const body = document.getElementById("prov-body");
  body.innerHTML = list.map((p) =>
    `<tr><td>${p.rank}</td><td>${p.name}</td><td class="num">${p.pop.toFixed(2).replace(".", ",")}</td><td class="num">${p.share.toFixed(1).replace(".", ",")}%</td></tr>`).join("") ||
    `<tr><td colspan="4">Tidak ada provinsi yang cocok dengan “${q}”.</td></tr>`;
  document.getElementById("prov-count").textContent =
    `${list.length} dari 38 provinsi`;
  for (const b of document.querySelectorAll("#prov-table [data-sort]")) {
    const active = b.dataset.sort === key;
    b.textContent = b.textContent.replace(/ [▲▼]$/, "") + (active ? (dir === 1 ? " ▲" : " ▼") : "");
  }
}

function initProvinces() {
  renderProvinces();
  document.getElementById("prov-search").addEventListener("input", renderProvinces);
  for (const b of document.querySelectorAll("#prov-table [data-sort]")) {
    b.addEventListener("click", () => {
      const k = b.dataset.sort;
      if (state.provSort.key === k) state.provSort.dir *= -1;
      else state.provSort = { key: k, dir: k === "name" ? 1 : -1 };
      renderProvinces();
    });
  }
}

// --- Indicator directory: search + CSV download ---------------------------
function initIndicators() {
  const input = document.getElementById("ind-search");
  const rows = [...document.querySelectorAll("#ind-body tr")];
  const count = document.getElementById("ind-count");
  const apply = () => {
    const q = input.value.toLowerCase().trim();
    let shown = 0;
    for (const r of rows) {
      const hit = !q || r.dataset.search.includes(q);
      r.style.display = hit ? "" : "none";
      if (hit) shown += 1;
    }
    count.textContent = `${shown} dari ${rows.length} indikator`;
  };
  input.addEventListener("input", apply);
  apply();
  document.getElementById("csv-btn").addEventListener("click", () => {
    const lines = [["Indikator", "Nilai", "Tahun", "Sumber"]];
    for (const [key, s] of Object.entries(SERIES)) {
      lines.push([s.label, String(s.values[s.values.length - 1]), "2024", s.source]);
    }
    for (const e of EXTRA) lines.push([e.label, e.value, e.note, ""]);
    const csv = lines.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nusastat-indikator-indonesia.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}

// --- Delegated clicks: range pills and economy tabs ------------------------
document.addEventListener("click", (ev) => {
  const pill = ev.target.closest("[data-range]");
  if (pill) {
    const [page, n] = pill.dataset.range.split(":");
    state.range[page] = Number(n);
    render();
    return;
  }
  const tab = ev.target.closest("[data-tab]");
  if (tab) {
    const [, id] = tab.dataset.tab.split(":");
    state.tab = id;
    render();
  }
});

window.addEventListener("hashchange", render);
render();
