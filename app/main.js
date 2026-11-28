// main.js — renders every section of DataNusa from data.js and wires the controls:
// province search + column sort, year-range selector, region explorer + detail panel.
import { KPIS, POP_BY_YEAR, GDP_GROWTH, INFLATION, UNEMPLOYMENT, SECTORS, PROVINCES, TOP10 } from "./data.js";
import { barChart, hbarChart, lineChart } from "./charts.js";

const $ = (id) => document.getElementById(id);
const fmtM = (v) => `${v.toFixed(1)} jt`;
const fmtPct = (v) => `${v.toFixed(2).replace(/\.?0+$/, "")}%`;
const fmtPct1 = (v) => `${v.toFixed(1)}%`;
const density = (p) => Math.round((p.pop * 1e6) / p.area);

// ---- Overview -------------------------------------------------------------
function renderKpis() {
  $("kpis").innerHTML = KPIS.map((k) => `
    <article class="kpi"><div class="kpi-label">${k.label}</div>
    <div class="kpi-value">${k.value}</div>
    <div class="kpi-note">${k.note}</div><div class="kpi-detail">${k.detail}</div></article>`).join("");
  $("pop-chart").innerHTML = barChart(
    POP_BY_YEAR.map((d) => ({ label: String(d.year), value: d.pop })),
    { fmt: (v) => v.toFixed(0), unit: "" });
  $("gdp-chart").innerHTML = barChart(
    GDP_GROWTH.map((d) => ({ label: String(d.year), value: d.v })),
    { fmt: (v) => v.toFixed(2) });
}

// ---- Population: top-10 table + chart ------------------------------------
let popSort = { key: "pop", dir: -1 };
let popQuery = "";
function renderPopTable() {
  let rows = TOP10.filter((p) => p.name.toLowerCase().includes(popQuery));
  rows = [...rows].sort((a, b) => {
    const k = popSort.key;
    const av = k === "name" ? a.name : k === "density" ? density(a) : a[k];
    const bv = k === "name" ? b.name : k === "density" ? density(b) : b[k];
    return (av < bv ? -1 : av > bv ? 1 : 0) * popSort.dir;
  });
  $("pop-count").textContent = rows.length === TOP10.length
    ? "10 largest provinces · BPS 2024"
    : `${rows.length} of 10 provinces match “${popQuery}”`;
  $("pop-table").innerHTML = rows.length ? rows.map((p, i) => `
    <tr><td>${i + 1}</td><td class="left">${p.name}</td><td>${p.capital}</td>
    <td>${p.pop.toFixed(1)}</td><td>${density(p).toLocaleString("en-US")}</td></tr>`).join("")
    : `<tr><td colspan="5" class="empty">No province matches “${popQuery}”. Try another spelling.</td></tr>`;
  $("pop-hbar").innerHTML = hbarChart(
    [...TOP10].sort((a, b) => b.pop - a.pop).map((p) => ({ label: p.name, value: p.pop })),
    { fmt: fmtM });
}

// ---- Economy: sectors + year-range time series ----------------------------
let rangeFrom = 2020, rangeTo = 2024;
function inRange(d) { return d.year >= rangeFrom && d.year <= rangeTo; }
function renderEconomy() {
  $("sector-table").innerHTML = SECTORS.map((s) => `
    <tr><td class="left">${s.name}</td><td>${s.share.toFixed(1)}%</td>
    <td><span class="bartrack"><span class="bar" style="width:${(s.share / 23.2 * 100).toFixed(0)}%"></span></span></td></tr>`).join("");
  $("sector-chart").innerHTML = hbarChart(
    SECTORS.filter((s) => s.name !== "Other services").map((s) => ({ label: s.name, value: s.share })),
    { fmt: (v) => `${v.toFixed(1)}%`, color: "#d98e1f" });
  $("infl-chart").innerHTML = lineChart(
    INFLATION.filter(inRange).map((d) => ({ label: String(d.year), value: d.v })),
    { color: "#0e6b5c", fmt: fmtPct1 });
  $("unemp-chart").innerHTML = lineChart(
    UNEMPLOYMENT.filter(inRange).map((d) => ({ label: String(d.year), value: d.v })),
    { color: "#b3402e", fmt: fmtPct1 });
  $("range-label").textContent = `Showing ${rangeFrom}–${rangeTo} · ${rangeTo - rangeFrom + 1} years`;
}

// ---- Regions: 38-province explorer + detail panel -------------------------
let regSort = { key: "pop", dir: -1 };
let regQuery = "";
let selected = PROVINCES.find((p) => p.name === "West Java");
function renderRegions() {
  let rows = PROVINCES.filter((p) =>
    (p.name + " " + p.capital).toLowerCase().includes(regQuery));
  rows = [...rows].sort((a, b) => {
    const k = regSort.key;
    const av = k === "name" ? a.name : k === "capital" ? a.capital : k === "density" ? density(a) : a[k];
    const bv = k === "name" ? b.name : k === "capital" ? b.capital : k === "density" ? density(b) : b[k];
    return (av < bv ? -1 : av > bv ? 1 : 0) * regSort.dir;
  });
  $("reg-count").textContent = `${rows.length} of 38 provinces`;
  $("reg-grid").innerHTML = rows.length ? rows.map((p) => `
    <button type="button" class="prov ${selected && selected.name === p.name ? "active" : ""}"
      data-prov="${p.name}"><span class="prov-name">${p.name}</span>
      <span class="prov-meta">${p.pop.toFixed(1)} jt · ${density(p).toLocaleString("en-US")}/km²</span>
      <span class="prov-cap">${p.capital}</span></button>`).join("")
    : `<p class="empty">No province matches “${regQuery}”.</p>`;
  document.querySelectorAll("#reg-grid .prov").forEach((b) =>
    b.addEventListener("click", () => { selected = PROVINCES.find((p) => p.name === b.dataset.prov); renderRegions(); renderDetail(); }));
  renderDetail();
}
function renderDetail() {
  const p = selected;
  const share = ((p.pop / 281.6) * 100).toFixed(1);
  $("reg-detail").innerHTML = `
    <h3>${p.name}</h3>
    <dl>
      <div><dt>Capital</dt><dd>${p.capital}</dd></div>
      <div><dt>Population</dt><dd>${p.pop.toFixed(1)} million (2024, BPS)</dd></div>
      <div><dt>Share of Indonesia</dt><dd>${share}%</dd></div>
      <div><dt>Land area</dt><dd>${p.area.toLocaleString("en-US")} km²</dd></div>
      <div><dt>Density</dt><dd>${density(p).toLocaleString("en-US")} people / km²</dd></div>
    </dl>
    <p class="fine">Density = population ÷ land area, from the figures above. ` +
    (p.name === "DKI Jakarta"
      ? "Jakarta is by far the densest province — a city-province of 664 km²."
      : p.area > 100000
        ? "A large, sparsely settled province — most of its land is forest and farmland."
        : "Figures: BPS 2024 mid-year estimates, rounded.") + `</p>`;
}

// ---- Wire controls ----------------------------------------------------------
function sortHandler(state, rerender) {
  return (ev) => {
    const th = ev.target.closest("th[data-sort]");
    if (!th) return;
    const key = th.dataset.sort;
    if (state.key === key) state.dir *= -1; else { state.key = key; state.dir = key === "name" ? 1 : -1; }
    document.querySelectorAll("th[data-sort]").forEach((t) => t.removeAttribute("aria-sort"));
    th.setAttribute("aria-sort", state.dir === 1 ? "ascending" : "descending");
    rerender();
  };
}

$("pop-search").addEventListener("input", (e) => { popQuery = e.target.value.trim().toLowerCase(); renderPopTable(); });
$("pop-table-wrap").addEventListener("click", sortHandler(popSort, renderPopTable));
$("reg-search").addEventListener("input", (e) => { regQuery = e.target.value.trim().toLowerCase(); renderRegions(); });
$("reg-sort").addEventListener("change", (e) => {
  const [key, dir] = e.target.value.split(":");
  regSort = { key, dir: Number(dir) }; renderRegions();
});
$("range-from").addEventListener("change", (e) => {
  rangeFrom = Number(e.target.value);
  if (rangeFrom > rangeTo) { rangeTo = rangeFrom; $("range-to").value = String(rangeTo); }
  renderEconomy();
});
$("range-to").addEventListener("change", (e) => {
  rangeTo = Number(e.target.value);
  if (rangeTo < rangeFrom) { rangeFrom = rangeTo; $("range-from").value = String(rangeFrom); }
  renderEconomy();
});

renderKpis(); renderPopTable(); renderEconomy(); renderRegions();
