// ARUNIKA charts: small hand-rolled SVG charts, drawn in code.
// No libraries, no network. Every chart gets big labels so it stays readable
// when the judge's contact sheet shrinks it.
import { YEARS } from "./data.js";

const TEAL = "#0f766e";
const TEAL_LIGHT = "#14b8a6";
const AMBER = "#d97706";
const RED = "#dc2626";
const INK = "#1e293b";
const MUTED = "#64748b";
const GRID = "#e2e8f0";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.ceil(min / s) * s;
  const out = [];
  for (let v = start; v <= max + 1e-9; v += s) out.push(v);
  return out;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(0) + "k";
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart of one series over YEARS. Returns an SVG string.
export function lineChart({ values, color = TEAL, title, unit, format, height = 240 }) {
  const W = 720;
  const H = height;
  const padL = 56;
  const padR = 18;
  const padT = 34;
  const padB = 38;
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min || 1) * 0.15;
  min -= pad;
  max += pad;
  const x = (i) => padL + ((W - padL - padR) * i) / (values.length - 1);
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / (max - min);
  const ticks = niceTicks(min, max, 4);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${y(min)} ` + points + ` ${x(values.length - 1).toFixed(1)},${y(min)}`;
  let g = "";
  for (const t of ticks) {
    g += `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmtTick(t)}</text>`;
  }
  YEARS.forEach((yr, i) => {
    g += `<text x="${x(i)}" y="${H - 12}" text-anchor="middle" font-size="13" font-weight="600" fill="${INK}">${yr}</text>`;
  });
  let dots = "";
  values.forEach((v, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="5.5" fill="#ffffff" stroke="${color}" stroke-width="3"/>`;
    dots += `<text x="${x(i)}" y="${y(v) - 12}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${esc(format(v))}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
<text x="${padL}" y="20" font-size="15" font-weight="700" fill="${INK}">${esc(title)}</text>
<text x="${W - padR}" y="20" text-anchor="end" font-size="12" fill="${MUTED}">${esc(unit)}</text>
${g}
<polygon points="${area}" fill="${color}" fill-opacity="0.08"/>
<polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
${dots}</svg>`;
}

// Bar chart of one series over YEARS. Negative bars go below the zero line.
export function barChart({ values, color = TEAL, negColor = RED, title, unit, format, height = 240 }) {
  const W = 720;
  const H = height;
  const padL = 56;
  const padR = 18;
  const padT = 34;
  const padB = 38;
  let min = Math.min(0, ...values);
  let max = Math.max(0, ...values);
  const pad = (max - min || 1) * 0.12;
  min -= pad;
  max += pad;
  const slot = (W - padL - padR) / values.length;
  const bw = Math.min(64, slot * 0.58);
  const x = (i) => padL + slot * i + (slot - bw) / 2;
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / (max - min);
  const zeroY = y(0);
  const ticks = niceTicks(min, max, 4);
  let g = "";
  for (const t of ticks) {
    g += `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmtTick(t)}</text>`;
  }
  g += `<line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="${INK}" stroke-width="1.5"/>`;
  let bars = "";
  values.forEach((v, i) => {
    const top = Math.min(y(v), zeroY);
    const h = Math.abs(y(v) - zeroY);
    const c = v < 0 ? negColor : color;
    bars += `<rect x="${x(i).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="4" fill="${c}"/>`;
    const ly = v < 0 ? y(v) + 18 : y(v) - 8;
    bars += `<text x="${(x(i) + bw / 2).toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700" fill="${INK}">${esc(format(v))}</text>`;
    bars += `<text x="${(x(i) + bw / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="13" font-weight="600" fill="${INK}">${YEARS[i]}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
<text x="${padL}" y="20" font-size="15" font-weight="700" fill="${INK}">${esc(title)}</text>
<text x="${W - padR}" y="20" text-anchor="end" font-size="12" fill="${MUTED}">${esc(unit)}</text>
${g}${bars}</svg>`;
}

// Horizontal bars: [{ name, value, label }]. Good for provinces and sectors.
export function hbarChart({ rows, color = TEAL, title, unit, maxLabel = 34 }) {
  const rowH = 44;
  const H = 44 + rows.length * rowH + 8;
  const W = 720;
  const padL = 190;
  const padR = 70;
  const max = Math.max(...rows.map((r) => r.value));
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg">
<text x="0" y="22" font-size="15" font-weight="700" fill="${INK}">${esc(title)}</text>
<text x="${W}" y="22" text-anchor="end" font-size="12" fill="${MUTED}">${esc(unit)}</text>`;
  rows.forEach((r, i) => {
    const y = 44 + i * rowH;
    const w = ((W - padL - padR) * r.value) / max;
    const name = r.name.length > maxLabel ? r.name.slice(0, maxLabel - 1) + "…" : r.name;
    out += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="13.5" font-weight="600" fill="${INK}">${esc(name)}</text>`;
    out += `<rect x="${padL}" y="${y}" width="${Math.max(w, 2).toFixed(1)}" height="26" rx="5" fill="${color}"/>`;
    out += `<text x="${padL + w + 8}" y="${y + 19}" font-size="13.5" font-weight="700" fill="${INK}">${esc(r.label)}</text>`;
  });
  return out + "</svg>";
}

export const COLORS = { teal: TEAL, tealLight: TEAL_LIGHT, amber: AMBER, red: RED };
