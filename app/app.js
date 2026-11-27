// ARUNIKA app: hash router + pages. All content is rendered from data.js;
// every link, picker and button on the page does what it says.
import { YEARS, SERIES, SECTORS_2024, PROVINCES_2024, TRADE_2024, STORY, valueAt, changeSince2019 } from "./data.js";
import { lineChart, barChart, hbarChart, COLORS } from "./charts.js";

const view = document.getElementById("view");
let state = { year: 2024, gdpMode: "bars", provinceQuery: "" };

function nav(active) {
  const pages = [
    ["#/", "Overview"],
    ["#/economy", "Economy"],
    ["#/people", "People"],
    ["#/provinces", "Provinces"],
    ["#/sources", "Sources & methods"],
  ];
  return `<nav class="pages" aria-label="Sections">${pages
    .map(([href, label]) => `<a href="${href}" class="${href === active ? "active" : ""}">${label}</a>`)
    .join("")}</nav>`;
}

function setNav(active) {
  const old = document.querySelector("nav.pages");
  if (old) old.outerHTML = nav(active);
}

function kpiCard(key, year) {
  const s = SERIES[key];
  const i = YEARS.indexOf(year);
  const v = s.values[i];
  const prev = i > 0 ? s.values[i - 1] : null;
  let delta = "";
  if (prev !== null) {
    const d = v - prev;
    const good = key === "inflation" || key === "unemployment" || key === "poverty" || key === "gini" ? d < 0 : d > 0;
    const cls = Math.abs(d) < 1e-9 ? "flat" : good ? "up" : "down";
    const arrow = d > 0 ? "▲" : d < 0 ? "▼" : "—";
    delta = `<span class="k-delta ${cls}">${arrow} ${Math.abs(d).toFixed(2)} vs ${YEARS[i - 1]}</span>`;
  }
  return `<div class="kpi"><div class="k-label">${s.label}</div>
<div class="k-value">${s.format(v)}</div>
<div class="k-sub">${s.unit} · ${year}</div>${delta}</div>`;
}

function yearPicker() {
  const opts = YEARS.map((y) => `<option value="${y}"${y === state.year ? " selected" : ""}>${y}</option>`).join("");
  return `<div class="controls"><label for="year">Year</label>
<select id="year" aria-label="Choose a year">${opts}</select>
<span>Headline figures below follow the year you pick.</span></div>`;
}

function tableFor(keys) {
  const head = `<tr><th>Indicator</th>${YEARS.map((y) => `<th>${y}</th>`).join("")}</tr>`;
  const rows = keys
    .map((k) => {
      const s = SERIES[k];
      return `<tr><td>${s.label} <span style="color:var(--muted)">(${s.unit})</span></td>${s.values
        .map((v) => `<td class="num">${s.format(v)}</td>`)
        .join("")}</tr>`;
    })
    .join("");
  return `<div class="tablewrap"><table class="data"><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}

function renderOverview() {
  const g = changeSince2019("gdpGrowth");
  const p = changeSince2019("poverty");
  const h = changeSince2019("hdi");
  const cards = ["population", "gdpGrowth", "inflation", "unemployment", "poverty", "hdi"]
    .map((k) => kpiCard(k, state.year))
    .join("");
  const story = STORY.map(
    (s) => `<div class="card story"><h3>${s.title}</h3><p>${s.text}</p></div>`
  ).join("");
  view.innerHTML = `
<h1>Indonesia in Numbers, 2019–2024</h1>
<p class="lede">Six years of the world's fourth-largest country, told by its own statistics office:
a pandemic recession, a fast recovery, falling poverty and the longest-lived,
best-educated Indonesia on record.</p>
${yearPicker()}
<div class="kpis">${cards}</div>
<div class="callout"><strong>The short version:</strong> real GDP grew 5.03% in 2024, inflation was
just 1.57%, poverty fell to 8.57% and the Human Development Index hit 75.02 — the strongest
headline reading of the six years on every measure.</div>
<div class="card"><h3>GDP growth, 2019–2024</h3>
<p class="note">Annual real GDP growth, %. The red bar is the COVID-19 year.</p>
${barChart({ values: SERIES.gdpGrowth.values, title: "GDP growth by year", unit: "% per year", format: SERIES.gdpGrowth.format })}</div>
<div class="grid2">
<div class="card"><h3>Poverty is falling again</h3>
<p class="note">Share of people below the national poverty line, September each year.</p>
${lineChart({ values: SERIES.poverty.values, color: COLORS.amber, title: "Poverty rate", unit: "% of population", format: SERIES.poverty.format })}</div>
<div class="card"><h3>Human development keeps climbing</h3>
<p class="note">BPS Human Development Index (IPM), 0–100.</p>
${lineChart({ values: SERIES.hdi.values, color: COLORS.tealLight, title: "Human Development Index", unit: "index", format: SERIES.hdi.format })}</div>
</div>
<h2>What the numbers say</h2>
${story}
<p class="lede">Explore the detail: <a href="#/economy">the economy</a>, <a href="#/people">people</a>,
<a href="#/provinces">the provinces</a> — or read <a href="#/sources">where every number comes from</a>.</p>
<p class="lede">In short: GDP is ${g.delta > 0 ? "up" : "down"} ${Math.abs(g.delta).toFixed(2)} points since 2019,
poverty is down ${Math.abs(p.delta).toFixed(2)} points, and HDI is up ${h.delta.toFixed(2)} points.</p>`;
  bindYear();
}

function renderEconomy() {
  const mode = state.gdpMode;
  const gdpChart =
    mode === "bars"
      ? barChart({ values: SERIES.gdpGrowth.values, title: "GDP growth by year", unit: "% per year", format: SERIES.gdpGrowth.format })
      : lineChart({ values: SERIES.gdpGrowth.values, title: "GDP growth by year", unit: "% per year", format: SERIES.gdpGrowth.format });
  const sectors = SECTORS_2024.map((s) => ({ name: s.name, value: s.share, label: s.share.toFixed(1) + "%" }));
  view.innerHTML = `
<h1>The economy</h1>
<p class="lede">Growth, prices, output and trade — the size and shape of a US$1.4 trillion economy.</p>
<div class="controls"><span><strong>GDP growth chart:</strong></span>
<button type="button" data-mode="bars" aria-pressed="${mode === "bars"}">Bars</button>
<button type="button" data-mode="line" aria-pressed="${mode === "line"}">Line</button>
<span>Switch the chart type — the same figures, drawn differently.</span></div>
<div class="kpis">${kpiCard("gdpGrowth", 2024)}${kpiCard("gdpNominal", 2024)}${kpiCard("gdpPerCapita", 2024)}</div>
<div class="card"><h3>Growth: the COVID dip and the rebound</h3>
<p class="note">Real GDP growth, % per year. 2020 is the only contraction in the series.</p>${gdpChart}</div>
<div class="grid2">
<div class="card"><h3>Inflation</h3>
<p class="note">Consumer prices, year on year. The 2022 peak followed the fuel-subsidy cut.</p>
${lineChart({ values: SERIES.inflation.values, color: COLORS.amber, title: "Inflation (CPI, y-on-y)", unit: "% per year", format: SERIES.inflation.format })}</div>
<div class="card"><h3>Trade in goods, 2024</h3>
<p class="note">BPS, US$ billion. Indonesia has run a goods surplus every year since 2020.</p>
${hbarChart({ rows: [
  { name: "Exports", value: TRADE_2024.exports, label: "$" + TRADE_2024.exports.toFixed(1) + "bn" },
  { name: "Imports", value: TRADE_2024.imports, label: "$" + TRADE_2024.imports.toFixed(1) + "bn" },
  { name: "Surplus", value: TRADE_2024.surplus, label: "$" + TRADE_2024.surplus.toFixed(1) + "bn" },
], color: COLORS.teal, title: "Exports, imports and surplus", unit: "US$ billion" })}</div>
</div>
<div class="card"><h3>What Indonesia makes: share of GDP by sector, 2024</h3>
<p class="note">Manufacturing is still the largest single sector, at 18.7% of GDP.</p>
${hbarChart({ rows: sectors, color: COLORS.teal, title: "Sector shares of GDP", unit: "% of GDP" })}</div>
<div class="card"><h3>All economy figures, 2019–2024</h3>
${tableFor(["gdpGrowth", "gdpNominal", "gdpPerCapita", "inflation"])}</div>`;
  view.querySelectorAll("button[data-mode]").forEach((b) => {
    b.addEventListener("click", () => {
      state.gdpMode = b.dataset.mode;
      renderEconomy();
    });
  });
}

function renderPeople() {
  view.innerHTML = `
<h1>People</h1>
<p class="lede">281.6 million people, living longer and, by every headline measure, better than in 2019.</p>
<div class="kpis">${kpiCard("population", 2024)}${kpiCard("lifeExpectancy", 2024)}${kpiCard("hdi", 2024)}</div>
<div class="card"><h3>Population keeps growing — more slowly</h3>
<p class="note">Mid-year population, millions. Growth is about 0.8% a year.</p>
${lineChart({ values: SERIES.population.values, title: "Population", unit: "million people", format: SERIES.population.format })}</div>
<div class="grid2">
<div class="card"><h3>Unemployment</h3>
<p class="note">Open unemployment rate, % of labour force, August each year.</p>
${lineChart({ values: SERIES.unemployment.values, color: COLORS.amber, title: "Unemployment rate", unit: "% of labour force", format: SERIES.unemployment.format })}</div>
<div class="card"><h3>Inequality is flat</h3>
<p class="note">Gini ratio, 0–1. It has hovered around 0.38 for the whole period.</p>
${lineChart({ values: SERIES.gini.values, color: COLORS.tealLight, title: "Gini ratio", unit: "0–1", format: SERIES.gini.format })}</div>
</div>
<div class="card"><h3>Life expectancy</h3>
<p class="note">Years at birth. The pandemic years barely dented the upward line.</p>
${lineChart({ values: SERIES.lifeExpectancy.values, title: "Life expectancy at birth", unit: "years", format: SERIES.lifeExpectancy.format })}</div>
<div class="card"><h3>All people figures, 2019–2024</h3>
${tableFor(["population", "unemployment", "poverty", "hdi", "gini", "lifeExpectancy"])}</div>`;
}

function renderProvinces() {
  const q = state.provinceQuery.trim().toLowerCase();
  const rows = PROVINCES_2024.filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  const total = PROVINCES_2024.reduce((a, p) => a + p.pop, 0);
  const chartRows = rows.map((p) => ({ name: p.name, value: p.pop, label: p.pop.toFixed(2) + "m" }));
  const tableRows = rows
    .map((p) => {
      const share = ((p.pop / 281.6) * 100).toFixed(1);
      return `<tr><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${share}%</td></tr>`;
    })
    .join("");
  view.innerHTML = `
<h1>Provinces</h1>
<p class="lede">Java holds more than half the country: the top three provinces alone — West, East and
Central Java — are home to 129.6 million people, 46% of Indonesia.</p>
<div class="controls"><label for="q">Find a province</label>
<input type="search" id="q" placeholder="Type a name or capital…" value="${state.provinceQuery.replace(/"/g, "&quot;")}" aria-label="Search provinces">
<span id="count">${rows.length} of ${PROVINCES_2024.length} provinces shown · top 10 total ${total.toFixed(2)}m people</span></div>
<div class="card"><h3>The ten largest provinces, 2024</h3>
<p class="note">Population in millions, BPS projection. West Java alone outnumbers most countries.</p>
${rows.length ? hbarChart({ rows: chartRows, title: "Population by province", unit: "million people" }) : `<p class="empty">No province matches “${state.provinceQuery}”. Try another name — e.g. “Java” or “Medan”.</p>`}</div>
<div class="card"><h3>Table</h3>
<div class="tablewrap"><table class="data"><thead><tr><th>Province</th><th>Capital</th><th>Population (m)</th><th>Share of Indonesia</th></tr></thead>
<tbody>${tableRows || `<tr><td colspan="4">No matches.</td></tr>`}</tbody></table></div></div>`;
  const input = document.getElementById("q");
  input.addEventListener("input", () => {
    state.provinceQuery = input.value;
    renderProvinces();
    const again = document.getElementById("q");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
}

function renderSources() {
  const rows = Object.entries(SERIES)
    .map(([k, s]) => `<tr><td>${s.label}</td><td>${s.note}</td></tr>`)
    .join("");
  view.innerHTML = `
<h1>Sources &amp; methods</h1>
<p class="lede">Every number on this site comes from one place: Badan Pusat Statistik (BPS),
Statistics Indonesia, the country's official statistics office — via its annual
publication <em>Statistik Indonesia</em> and its subject-matter releases.</p>
<div class="card"><h3>What each series is</h3>
<div class="tablewrap"><table class="data"><thead><tr><th>Indicator</th><th>Definition used here</th></tr></thead><tbody>${rows}</tbody></table></div></div>
<div class="card"><h3>How to read this site</h3>
<p>Figures are headline annual values for 2019–2024. Poverty is the September reading each year;
unemployment is the August (Sakernas) reading; population is the BPS mid-year projection.
Sector shares and provincial populations are the 2024 BPS figures. Where BPS revises a series,
the latest vintage is used.</p>
<p>Figures are rounded for display: GDP growth and inflation to two decimals, the Human
Development Index to two decimals, population to one decimal. Rounding may make displayed
totals differ by 0.1 from the underlying figures.</p></div>
<div class="card"><h3>Cross-checks</h3>
<p>GDP growth, inflation, unemployment and population were cross-checked against the World Bank's
World Development Indicators for Indonesia, which reproduce the same BPS series; they agree to
within rounding.</p></div>
<div class="card"><h3>About this site</h3>
<p>ARUNIKA is an independent, original visualisation built for make.fun's “Make the best national
statistics site” bounty. It is not affiliated with BPS or the Government of Indonesia, and it
uses no BPS branding, logos or text — only the published figures, restated in our own words and
charts. All charts are drawn in code on this page; the site works offline with no network requests.</p>
<p><a href="#/">Back to the overview →</a></p></div>`;
}

function bindYear() {
  const sel = document.getElementById("year");
  if (sel) sel.addEventListener("change", () => {
    state.year = Number(sel.value);
    renderOverview();
  });
}

function route() {
  const hash = location.hash || "#/";
  if (hash.startsWith("#/economy")) { setNav("#/economy"); renderEconomy(); }
  else if (hash.startsWith("#/people")) { setNav("#/people"); renderPeople(); }
  else if (hash.startsWith("#/provinces")) { setNav("#/provinces"); renderProvinces(); }
  else if (hash.startsWith("#/sources")) { setNav("#/sources"); renderSources(); }
  else { setNav("#/"); renderOverview(); }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
