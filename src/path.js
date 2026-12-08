// The "path": twelve stepping stones, one per month starting now.
// A stone grows with the number of things happening that month.

const NS = "http://www.w3.org/2000/svg";
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const COLOR = {
  olympiad: "var(--lapis)",
  contest: "var(--sage)",
  hackathon: "var(--apricot)",
  program: "var(--rose)",
  scholarship: "var(--rose)"
};

function node(tag, attrs) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

// Points along a gentle wave so the line reads as a walked path, not a chart axis.
function points(width, height, n) {
  const pad = 40;
  const step = (width - pad * 2) / (n - 1);
  return Array.from({ length: n }, (_, i) => ({
    x: pad + i * step,
    y: height / 2 + Math.sin(i * 0.9) * (height * 0.22)
  }));
}

// A thin ring split into one arc per item, so a month with an olympiad and a
// hackathon shows both colours instead of only the first.
function ring(g, radius, colors) {
  const c = 2 * Math.PI * radius;
  const seg = c / colors.length;
  const gap = Math.min(4, seg * 0.2);
  colors.forEach((color, k) => {
    g.append(node("circle", {
      r: radius,
      fill: "none",
      stroke: color,
      "stroke-width": 4,
      "stroke-dasharray": `${seg - gap} ${c - seg + gap}`,
      "stroke-dashoffset": `${-k * seg}`,
      transform: "rotate(-90)",
      class: "arc"
    }));
  });
}

function smooth(pts) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mx = (a.x + b.x) / 2;
    d += ` C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
  }
  return d;
}

export function drawPath(svg, months, onPick) {
  const width = 1000;
  const height = 220;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.replaceChildren();

  const pts = points(width, height, months.length);
  const line = node("path", { d: smooth(pts), class: "trail" });
  svg.append(line);

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const len = line.getTotalLength();
  if (!reduce) {
    line.style.strokeDasharray = `${len}`;
    line.style.strokeDashoffset = `${len}`;
    line.getBoundingClientRect();
    line.style.transition = "stroke-dashoffset 900ms cubic-bezier(.6,.1,.2,1)";
    line.style.strokeDashoffset = "0";
  }

  months.forEach((m, i) => {
    const p = pts[i];
    const count = m.items.length;
    const g = node("g", { class: count ? "stone has" : "stone", transform: `translate(${p.x} ${p.y})` });
    const r = count ? 12 + Math.min(count, 4) * 5 : 6;
    const main = count ? COLOR[m.items[0].type] : "var(--line)";
    g.append(node("circle", { r, fill: main }));
    if (count > 1) ring(g, r + 6, m.items.map((it) => COLOR[it.type]));
    if (count > 1) {
      g.append(node("text", { class: "num", "text-anchor": "middle", dy: "0.35em" }));
      g.lastChild.textContent = String(count);
    }
    const label = node("text", { class: "mlabel", "text-anchor": "middle", y: r + 22 });
    label.textContent = SHORT[m.month - 1];
    g.append(label);
    if (i === 0) {
      const here = node("text", { class: "here", "text-anchor": "middle", y: -r - 12 });
      here.textContent = "now";
      g.append(here);
    }
    if (count) {
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `${SHORT[m.month - 1]}: ${count}`);
      g.addEventListener("click", () => onPick(m.month));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(m.month); }
      });
    }
    if (!reduce) {
      g.style.opacity = "0";
      g.style.transition = "opacity 300ms ease";
      setTimeout(() => { g.style.opacity = "1"; }, 120 + i * 60);
    }
    svg.append(g);
  });
}
