// charts.js — small SVG chart builders written for NusaStat.
// No libraries: every chart is plain SVG produced by these functions.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function fmt(v, unit) {
  const s = Math.abs(v) >= 100
    ? v.toLocaleString("id-ID", { maximumFractionDigits: 0 })
    : v.toLocaleString("id-ID", { maximumFractionDigits: 2 });
  return unit === "%" ? s + "%" : unit ? s + " " + unit : s;
}

// Line chart with points, value labels and a year axis.
export function lineChart(years, values, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 56, padR = 14, padT = 18, padB = 30;
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values) * 1.08);
  const x = (i) => padL + (i * (w - padL - padR)) / (years.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gv = min + (max - min) * f;
    const gy = y(gv);
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="grid"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" class="tick" text-anchor="end">${fmt(gv, opts.unit || "")}</text>`;
  }).join("");
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${y(min)} ${pts} ${x(values.length - 1).toFixed(1)},${y(min)}`;
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="4" class="dot"><title>${years[i]}: ${fmt(v, opts.unit || "")}</title></circle>`).join("");
  const labels = values.map((v, i) =>
    `<text x="${x(i)}" y="${y(v) - 10}" class="vlab" text-anchor="middle">${fmt(v, opts.unit || "")}</text>`).join("");
  const xlabels = years.map((yr, i) =>
    `<text x="${x(i)}" y="${h - 8}" class="tick" text-anchor="middle">${yr}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Grafik garis")}" class="chart">
    ${grid}<polygon points="${area}" class="area"/>
    <polyline points="${pts}" class="line" fill="none"/>
    ${dots}${labels}${xlabels}</svg>`;
}

// Vertical bar chart.
export function barChart(years, values, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 56, padR = 14, padT = 22, padB = 30;
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values) * 1.1);
  const slot = (w - padL - padR) / years.length;
  const bw = Math.min(46, slot * 0.62);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gv = min + (max - min) * f;
    const gy = y(gv);
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" class="grid"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" class="tick" text-anchor="end">${fmt(gv, opts.unit || "")}</text>`;
  }).join("");
  const bars = values.map((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const neg = v < 0;
    const top = neg ? y(0) : y(v);
    const height = Math.abs(y(v) - y(0));
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(height, 1).toFixed(1)}" rx="3" class="${neg ? "bar neg" : "bar"}"><title>${years[i]}: ${fmt(v, opts.unit || "")}</title></rect>` +
      `<text x="${cx}" y="${(neg ? y(0) + height + 14 : top - 6).toFixed(1)}" class="vlab" text-anchor="middle">${fmt(v, opts.unit || "")}</text>`;
  }).join("");
  const xlabels = years.map((yr, i) =>
    `<text x="${padL + slot * i + slot / 2}" y="${h - 8}" class="tick" text-anchor="middle">${yr}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Grafik batang")}" class="chart">
    ${grid}${bars}${xlabels}</svg>`;
}

// Horizontal bars for ranked lists (sectors, partners, provinces).
export function hbarChart(rows, opts = {}) {
  const w = opts.width || 640;
  const rowH = 34;
  const h = 14 + rows.length * rowH + 8;
  const padL = opts.labelWidth || 190;
  const max = niceMax(Math.max(...rows.map((r) => r.value)) * 1.08);
  const barW = w - padL - 64;
  const body = rows.map((r, i) => {
    const y = 14 + i * rowH;
    const bw = Math.max(2, (r.value / max) * barW);
    return `<text x="${padL - 10}" y="${y + 15}" class="hlabel" text-anchor="end">${esc(r.label)}</text>` +
      `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="20" rx="4" class="bar"/>` +
      `<text x="${padL + bw + 8}" y="${y + 15}" class="vlab">${fmt(r.value, opts.unit || "")}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Grafik batang horizontal")}" class="chart">${body}</svg>`;
}

// 100% stacked share bar (age structure etc.).
export function shareBar(parts, opts = {}) {
  const w = opts.width || 640;
  const colors = ["#14532d", "#d97706", "#0e7490", "#7c3aed", "#be185d", "#475569"];
  let x = 0;
  const segs = parts.map((p, i) => {
    const sw = (p.share / 100) * w;
    const s = `<rect x="${x.toFixed(1)}" y="0" width="${sw.toFixed(1)}" height="34" fill="${colors[i % colors.length]}"><title>${esc(p.group)}: ${p.share}%</title></rect>`;
    x += sw;
    return s;
  }).join("");
  const legend = parts.map((p, i) =>
    `<span class="legend-item"><span class="swatch" style="background:${colors[i % colors.length]}"></span>${esc(p.group)} — <strong>${p.share}%</strong></span>`).join("");
  return `<svg viewBox="0 0 ${w} 34" role="img" aria-label="${esc(opts.label || "Pembagian 100 persen")}" class="sharebar">${segs}</svg>
  <div class="legend">${legend}</div>`;
}
