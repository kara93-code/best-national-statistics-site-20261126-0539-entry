// NusaStat charts: small SVG chart builders, no library.
// barChart and lineChart take a series of {year, value} and return an
// SVG string. highlightYear draws that bar/point in the accent colour.

const NS = "http://www.w3.org/2000/svg";

function fmt(value, decimals) {
  return value.toFixed(decimals === undefined ? 2 : decimals);
}

function niceStep(x) {
  if (x <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(x)));
  const n = x / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function chartFrame(width, height) {
  return {
    w: width, h: height,
    padL: 46, padR: 12, padT: 14, padB: 30,
    innerW: width - 46 - 12, innerH: height - 14 - 30,
  };
}

function yTicks(max, min) {
  const span = max - min;
  const step = niceStep(span / 4);
  const ticks = [];
  let t = Math.ceil(min / step) * step;
  while (t <= max + 1e-9) { ticks.push(t); t += step; }
  return ticks;
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

export function barChart(series, opts) {
  const o = opts || {};
  const f = chartFrame(o.width || 640, o.height || 300);
  const values = series.map((r) => r.value);
  const min = Math.min(0, ...values);
  const rawMax = Math.max(...values) * 1.05;
  const step = niceStep(rawMax / 4);
  const max = Math.ceil(rawMax / step) * step;
  const y = (v) => f.padT + ((max - v) / (max - min)) * f.innerH;
  const slot = f.innerW / series.length;
  const barW = Math.min(34, slot * 0.62);
  let s = `<svg viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="${esc(o.label || "Bar chart")}" xmlns="${NS}">`;
  for (const t of yTicks(max, min)) {
    s += `<line x1="${f.padL}" y1="${y(t)}" x2="${f.w - f.padR}" y2="${y(t)}" stroke="#dfe6ea" stroke-width="1"/>`;
    s += `<text x="${f.padL - 6}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5b6b76">${fmt(t, o.decimals || 0)}</text>`;
  }
  s += `<line x1="${f.padL}" y1="${y(0)}" x2="${f.w - f.padR}" y2="${y(0)}" stroke="#8a9aa5" stroke-width="1"/>`;
  series.forEach((r, i) => {
    const x = f.padL + i * slot + (slot - barW) / 2;
    const top = y(Math.max(r.value, 0));
    const bottom = y(Math.min(r.value, 0));
    const hot = o.highlightYear === r.year;
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${barW}" height="${Math.max(1, bottom - top).toFixed(1)}" fill="${hot ? "#c2410c" : "#1f6f8b"}" rx="2"><title>${r.year}: ${fmt(r.value, o.decimals || 0)}${o.unit || ""}</title></rect>`;
    if (i % 2 === 0 || series.length <= 6) {
      s += `<text x="${(x + barW / 2).toFixed(1)}" y="${f.h - 10}" text-anchor="middle" font-size="11" fill="#5b6b76">${r.year}</text>`;
    }
  });
  s += "</svg>";
  return s;
}

export function lineChart(series, opts) {
  const o = opts || {};
  const f = chartFrame(o.width || 640, o.height || 300);
  const values = series.map((r) => r.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  const x = (i) => f.padL + (i / (series.length - 1)) * f.innerW;
  const y = (v) => f.padT + ((max - v) / (max - min)) * f.innerH;
  let s = `<svg viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="${esc(o.label || "Line chart")}" xmlns="${NS}">`;
  for (const t of yTicks(max, min)) {
    s += `<line x1="${f.padL}" y1="${y(t)}" x2="${f.w - f.padR}" y2="${y(t)}" stroke="#dfe6ea" stroke-width="1"/>`;
    s += `<text x="${f.padL - 6}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5b6b76">${fmt(t, o.decimals || 0)}</text>`;
  }
  const points = series.map((r, i) => `${x(i).toFixed(1)},${y(r.value).toFixed(1)}`).join(" ");
  s += `<polyline points="${points}" fill="none" stroke="#1f6f8b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((r, i) => {
    const hot = o.highlightYear === r.year;
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(r.value).toFixed(1)}" r="${hot ? 6 : 3.5}" fill="${hot ? "#c2410c" : "#ffffff"}" stroke="#1f6f8b" stroke-width="2"><title>${r.year}: ${fmt(r.value, o.decimals || 0)}${o.unit || ""}</title></circle>`;
    if (i % 2 === 0 || series.length <= 6) {
      s += `<text x="${x(i).toFixed(1)}" y="${f.h - 10}" text-anchor="middle" font-size="11" fill="#5b6b76">${r.year}</text>`;
    }
  });
  s += "</svg>";
  return s;
}
