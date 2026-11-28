// charts.js — small inline-SVG chart builders. No libraries, no network.
// Every chart is a plain <svg> string with big labels so it stays readable
// when a screenshot is shrunk to a contact sheet.
const INK = "#14312e";
const MUTED = "#5c6f6b";
const TEAL = "#0e6b5c";
const AMBER = "#d98e1f";
const GRID = "#dfe7e3";
const RED = "#b3402e";

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

function frame(w, h, inner) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="chart" ` +
    `style="display:block;height:auto">${inner}</svg>`;
}

// Vertical bars. points: [{label, value}], fmt: value -> label text.
export function barChart(points, { fmt, color = TEAL, unit = "" } = {}) {
  const W = 640, H = 300, padL = 52, padB = 34, padT = 30, padR = 12;
  const max = Math.max(...points.map((p) => p.value), 1);
  const min = Math.min(0, ...points.map((p) => p.value));
  const span = max - min || 1;
  const cw = W - padL - padR, ch = H - padT - padB;
  const y = (v) => padT + ch - ((v - min) / span) * ch;
  const bw = cw / points.length;
  let s = "";
  // gridlines + y labels (3 ticks)
  for (let i = 0; i <= 2; i++) {
    const v = min + (span * i) / 2;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 5}" text-anchor="end" font-size="14" fill="${MUTED}">${fmt ? fmt(v) : v}${unit}</text>`;
  }
  // zero line when negatives exist
  if (min < 0) s += `<line x1="${padL}" y1="${y(0)}" x2="${W - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1.5"/>`;
  points.forEach((p, i) => {
    const x = padL + i * bw + bw * 0.16;
    const w = bw * 0.68;
    const top = y(Math.max(p.value, 0)), bot = y(Math.min(p.value, 0));
    const c = p.value < 0 ? RED : color;
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(bot - top, 2).toFixed(1)}" rx="4" fill="${c}"/>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${(top - 8).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${fmt ? fmt(p.value) : p.value}</text>`;
    s += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="14" fill="${MUTED}">${esc(p.label)}</text>`;
  });
  return frame(W, H, s);
}

// Horizontal bars for ranked lists (long labels). points: [{label, value}]
export function hbarChart(points, { fmt, color = TEAL } = {}) {
  const W = 640, rowH = 34, padL = 210, padR = 64, padT = 8;
  const H = padT + points.length * rowH + 8;
  const max = Math.max(...points.map((p) => p.value), 1);
  let s = "";
  points.forEach((p, i) => {
    const y = padT + i * rowH;
    const w = ((W - padL - padR) * p.value) / max;
    s += `<text x="${padL - 10}" y="${y + 21}" text-anchor="end" font-size="14" fill="${INK}">${esc(p.label)}</text>`;
    s += `<rect x="${padL}" y="${y + 6}" width="${w.toFixed(1)}" height="20" rx="4" fill="${color}"/>`;
    s += `<text x="${(padL + w + 8).toFixed(1)}" y="${y + 22}" font-size="14" font-weight="700" fill="${INK}">${fmt ? fmt(p.value) : p.value}</text>`;
  });
  return frame(W, H, s);
}

// Line chart with points. series: [{label, value}] (values in %).
export function lineChart(points, { color = TEAL, fmt } = {}) {
  const W = 640, H = 280, padL = 52, padB = 34, padT = 26, padR = 20;
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  const pad = (max - min) * 0.25 || 1;
  min -= pad; max += pad;
  const cw = W - padL - padR, ch = H - padT - padB;
  const x = (i) => padL + (cw * i) / (points.length - 1);
  const y = (v) => padT + ch - ((v - min) / (max - min)) * ch;
  let s = "";
  for (let i = 0; i <= 2; i++) {
    const v = min + ((max - min) * i) / 2;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${W - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${yy + 5}" text-anchor="end" font-size="14" fill="${MUTED}">${fmt ? fmt(v) : v.toFixed(1)}</text>`;
  }
  const path = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  s += `<path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="5" fill="#fff" stroke="${color}" stroke-width="3"/>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 12).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${fmt ? fmt(p.value) : p.value}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="14" fill="${MUTED}">${esc(p.label)}</text>`;
  });
  // second line in amber, drawn by caller via overlay? kept single-series by design.
  return frame(W, H, s);
}
