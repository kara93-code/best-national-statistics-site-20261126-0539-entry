// NusaStat views: one renderer per section, plus the controls that
// make the site work (year picker, chart switch, metric picker, table
// sort and filter). Every control re-renders its own section only.
import {
  SOURCES, POPULATION, GDP_GROWTH, INFLATION, POVERTY, UNEMPLOYMENT,
  HDI, PROVINCES, HEADLINES, ECONOMY_FACTS, HEALTH_FACTS,
  EDUCATION_FACTS, valueInYear, densityOf, shareOf,
} from "./data.js";
import { barChart, lineChart } from "./charts.js";

const state = {
  year: 2024,
  popChart: "bar",
  econMetric: "growth",
  provSort: "pop",
  provDir: -1,
  provFilter: "",
};

const YEARS = POPULATION.map((r) => r.year);

const METRICS = {
  growth: { series: GDP_GROWTH, label: "GDP growth, % y-on-y", lede: "economic growth", unit: "%", decimals: 2, source: SOURCES.growth },
  inflation: { series: INFLATION, label: "Inflation, % (Dec y-on-y)", lede: "inflation", unit: "%", decimals: 2, source: SOURCES.inflation },
  poverty: { series: POVERTY, label: "Poverty rate, % (March)", lede: "the poverty rate", unit: "%", decimals: 2, source: SOURCES.poverty },
  unemployment: { series: UNEMPLOYMENT, label: "Unemployment rate, % (August)", lede: "unemployment", unit: "%", decimals: 2, source: SOURCES.unemployment },
};

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? " selected" : ""}>${y}</option>`).join("");
}

function sourceLine(text) {
  return `<p class="source">Source: ${text}</p>`;
}

function factRows(facts) {
  return facts.map((f) => `<tr><td>${f.item}</td><td class="num">${f.value}</td><td>${f.source}</td></tr>`).join("");
}

export function renderOverview() {
  const cards = HEADLINES.slice(0, 8).map((h) => (
    `<article class="card"><p class="kpi-label">${h.label}</p>` +
    `<p class="kpi-value">${h.value}</p><p class="kpi-note">${h.note}</p></article>`
  )).join("");
  return `
  <h1>Indonesia in numbers</h1>
  <p class="lede">The headline statistics of Indonesia — population, economy, health and
  education — with the source and year on every figure.</p>
  <div class="cards">${cards}</div>
  <section class="panel">
    <div class="panel-head"><h2>Population 2015–2024</h2>
      <label class="ctl">Year <select id="ov-year" aria-label="Highlight year">${yearOptions(state.year)}</select></label>
    </div>
    ${barChart(POPULATION, { label: "Population of Indonesia 2015 to 2024, millions", unit: " million", decimals: 1, highlightYear: state.year })}
    ${sourceLine(SOURCES.population + ". The 2024 figure is 281.6 million people.")}
  </section>
  <section class="panel">
    <h2>At a glance</h2>
    <table class="facts"><thead><tr><th>Indicator</th><th>Value</th><th>Source</th></tr></thead>
    <tbody>${factRows(HEADLINES.slice(8).map((h) => ({ item: h.label, value: h.value, source: h.note })))}</tbody></table>
  </section>`;
}

function sortedProvinces() {
  const rows = PROVINCES.filter((p) => p.name.toLowerCase().includes(state.provFilter.toLowerCase()));
  const key = state.provSort;
  rows.sort((a, b) => {
    const av = key === "name" ? a.name : key === "density" ? densityOf(a) : key === "share" ? parseFloat(shareOf(a)) : a.pop;
    const bv = key === "name" ? b.name : key === "density" ? densityOf(b) : key === "share" ? parseFloat(shareOf(b)) : b.pop;
    if (av < bv) return -1 * state.provDir;
    if (av > bv) return 1 * state.provDir;
    return 0;
  });
  return rows;
}

export function renderPopulation() {
  const chart = state.popChart === "bar"
    ? barChart(POPULATION, { label: "Population of Indonesia 2015 to 2024, millions", unit: " million", decimals: 1, highlightYear: state.year })
    : lineChart(POPULATION, { label: "Population of Indonesia 2015 to 2024, millions", unit: " million", decimals: 1, highlightYear: state.year });
  const pop = valueInYear(POPULATION, state.year);
  const rows = sortedProvinces().map((p) => (
    `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2)}</td>` +
    `<td class="num">${shareOf(p)}%</td><td class="num">${p.areaKm2.toLocaleString("en-US")}</td>` +
    `<td class="num">${densityOf(p).toLocaleString("en-US")}</td></tr>`
  )).join("");
  const sortBtn = (key, label) => `<button type="button" data-sort="${key}" class="sort${state.provSort === key ? " on" : ""}">${label}${state.provSort === key ? (state.provDir === -1 ? " ↓" : " ↑") : ""}</button>`;
  return `
  <h1>Population</h1>
  <p class="lede">Indonesia had <strong>${pop} million people in ${state.year}</strong>
  (${SOURCES.population}). About 56% live on Java, the world's most populous island.</p>
  <section class="panel">
    <div class="panel-head"><h2>Population 2015–2024</h2>
      <div class="ctl-row">
        <label class="ctl">Year <select id="pop-year" aria-label="Highlight year">${yearOptions(state.year)}</select></label>
        <label class="ctl">Chart
          <select id="pop-chart" aria-label="Chart type">
            <option value="bar"${state.popChart === "bar" ? " selected" : ""}>Bars</option>
            <option value="line"${state.popChart === "line" ? " selected" : ""}>Line</option>
          </select>
        </label>
      </div>
    </div>
    ${chart}
    ${sourceLine(SOURCES.population + ". Pick a year to highlight its bar or point.")}
  </section>
  <section class="panel">
    <div class="panel-head"><h2>Largest provinces</h2>
      <label class="ctl">Filter <input id="prov-filter" type="search" placeholder="Type a province…" value="${state.provFilter}" aria-label="Filter provinces"></label>
    </div>
    <p class="hint">Tap a column heading to sort the table.</p>
    <table class="facts"><thead><tr>
      <th>${sortBtn("name", "Province")}</th><th>${sortBtn("pop", "Population (million)")}</th>
      <th>${sortBtn("share", "Share")}</th><th>Area (km²)</th><th>${sortBtn("density", "People / km²")}</th>
    </tr></thead><tbody>${rows || `<tr><td colspan="5">No province matches “${state.provFilter}”.</td></tr>`}</tbody></table>
    ${sourceLine(SOURCES.census2020 + ". Shares are of the 2020 mid-year population of 271.3 million.")}
  </section>`;
}

export function renderEconomy() {
  const m = METRICS[state.econMetric];
  const val = valueInYear(m.series, state.year);
  return `
  <h1>Economy</h1>
  <p class="lede">In ${state.year}, ${m.lede} was <strong>${val}%</strong>.
  GDP reached Rp 22,139 trillion in 2024 (${SOURCES.gdp}).</p>
  <section class="panel">
    <div class="panel-head"><h2>Economy 2015–2024</h2>
      <div class="ctl-row">
        <label class="ctl">Indicator
          <select id="econ-metric" aria-label="Indicator">
            <option value="growth"${state.econMetric === "growth" ? " selected" : ""}>GDP growth</option>
            <option value="inflation"${state.econMetric === "inflation" ? " selected" : ""}>Inflation</option>
            <option value="poverty"${state.econMetric === "poverty" ? " selected" : ""}>Poverty rate</option>
            <option value="unemployment"${state.econMetric === "unemployment" ? " selected" : ""}>Unemployment</option>
          </select>
        </label>
        <label class="ctl">Year <select id="econ-year" aria-label="Highlight year">${yearOptions(state.year)}</select></label>
      </div>
    </div>
    ${lineChart(m.series, { label: m.label + " 2015 to 2024", unit: "%", decimals: 2, highlightYear: state.year })}
    ${sourceLine(m.source + ". Switch the indicator to compare growth, prices, poverty and jobs.")}
  </section>
  <section class="panel">
    <h2>Trade and production, 2024</h2>
    <table class="facts"><thead><tr><th>Item</th><th>Value</th><th>Source</th></tr></thead>
    <tbody>${factRows(ECONOMY_FACTS)}</tbody></table>
  </section>`;
}

export function renderHealth() {
  return `
  <h1>Health</h1>
  <p class="lede">Life expectancy reached <strong>74.15 years in 2024</strong>, and the
  Human Development Index hit <strong>75.02</strong> (${SOURCES.hdi}).</p>
  <section class="panel">
    <h2>Human Development Index, 2020–2024</h2>
    ${lineChart(HDI, { label: "Human Development Index 2020 to 2024", decimals: 2, highlightYear: 2024 })}
    ${sourceLine(SOURCES.hdi + ". The index combines health, education and living standards.")}
  </section>
  <section class="panel">
    <h2>Health in figures</h2>
    <table class="facts"><thead><tr><th>Indicator</th><th>Value</th><th>Source</th></tr></thead>
    <tbody>${factRows(HEALTH_FACTS)}</tbody></table>
    <p class="hint">Stunting fell from 21.5% in 2023 to 19.8% in 2024 — still about one child in five.</p>
  </section>`;
}

export function renderEducation() {
  return `
  <h1>Education</h1>
  <p class="lede">Children can expect <strong>13.21 years of schooling</strong>, while adults
  averaged <strong>8.85 years</strong> in 2024 (${SOURCES.hdi}).</p>
  <section class="panel">
    <h2>Education in figures</h2>
    <table class="facts"><thead><tr><th>Indicator</th><th>Value</th><th>Source</th></tr></thead>
    <tbody>${factRows(EDUCATION_FACTS)}</tbody></table>
    ${sourceLine(SOURCES.hdi + ". Expected schooling is for children aged 7 and over; mean schooling for ages 25 and over.")}
  </section>
  <section class="panel">
    <h2>Human Development Index, 2020–2024</h2>
    ${barChart(HDI, { label: "Human Development Index 2020 to 2024", decimals: 2, highlightYear: 2024 })}
    ${sourceLine(SOURCES.hdi + ". Education is one of the three dimensions of the index.")}
  </section>`;
}

export function renderSources() {
  const entries = Object.entries(SOURCES).map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join("");
  return `
  <h1>Sources and methods</h1>
  <p class="lede">Every figure on this site comes from a named publication. Nothing here is
  estimated by this site, and no figure is fetched from the internet at run time.</p>
  <section class="panel"><h2>Where the numbers come from</h2><ul class="src-list">${entries}</ul></section>
  <section class="panel"><h2>How to read the figures</h2>
    <ul class="src-list">
      <li>Population is the mid-year estimate for each year; province figures are the 2020 Census.</li>
      <li>Growth is real GDP growth, year-on-year. Inflation is the December consumer-price change, year-on-year.</li>
      <li>Poverty is the March rate; unemployment is the August open unemployment rate.</li>
      <li>The Human Development Index runs 0–100; 75.02 in 2024 is the “high” category.</li>
    </ul>
  </section>
  <section class="panel"><h2>About NusaStat</h2>
    <p>NusaStat is an independent reference site. It is not affiliated with BPS or any
    government body; it republishes their published figures with the source on each one.</p>
  </section>`;
}

export const VIEWS = {
  overview: renderOverview,
  population: renderPopulation,
  economy: renderEconomy,
  health: renderHealth,
  education: renderEducation,
  sources: renderSources,
};

// Wire the controls of the section just rendered. Called after each mount.
export function bindControls(root, rerender) {
  const on = (id, event, fn) => {
    const el = root.querySelector("#" + id);
    if (el) el.addEventListener(event, fn);
  };
  on("ov-year", "change", (e) => { state.year = Number(e.target.value); rerender(); });
  on("pop-year", "change", (e) => { state.year = Number(e.target.value); rerender(); });
  on("pop-chart", "change", (e) => { state.popChart = e.target.value; rerender(); });
  on("econ-year", "change", (e) => { state.year = Number(e.target.value); rerender(); });
  on("econ-metric", "change", (e) => { state.econMetric = e.target.value; rerender(); });
  on("prov-filter", "input", (e) => {
    state.provFilter = e.target.value;
    rerender();
    const input = root.querySelector("#prov-filter");
    if (input) { input.focus(); input.setSelectionRange(input.value.length, input.value.length); }
  });
  root.querySelectorAll("[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sort");
      if (state.provSort === key) state.provDir = -state.provDir;
      else { state.provSort = key; state.provDir = key === "name" ? 1 : -1; }
      rerender();
    });
  });
}
