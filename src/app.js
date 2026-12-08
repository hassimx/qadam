import { opportunities } from "../data/opportunities.js";
import { plan } from "./filter.js";
import { drawPath } from "./path.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
const TYPE = { olympiad: "Olympiad", contest: "Contest", hackathon: "Hackathon",
  program: "Programme", scholarship: "Scholarship" };
const FORMAT = { online: "online", offline: "in person", mixed: "online or in person" };

const form = document.getElementById("prefs");
const lang = "en";

function readPrefs() {
  const d = new FormData(form);
  return { grade: Number(d.get("grade")), country: d.get("country"), field: d.get("field") };
}

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else n.setAttribute(k, v);
  }
  for (const k of kids) n.append(k);
  return n;
}

// One row per opportunity: name and type up front, the rest opens on demand.
function row(item) {
  const steps = el("ol", { class: "steps" }, ...item.steps[lang].map((s) => el("li", {}, s)));
  return el("li", { class: `item t-${item.type}` },
    el("details", {},
      el("summary", {},
        el("span", { class: "dot", "aria-hidden": "true" }),
        el("span", { class: "iname" }, item.name[lang]),
        el("span", { class: "itype" }, `${TYPE[item.type]}, ${FORMAT[item.format]}`)),
      el("div", { class: "body" },
        el("p", {}, item.what[lang]),
        el("p", { class: "when" }, item.when[lang]),
        el("h4", {}, "How to start"),
        steps,
        el("a", { class: "go", href: item.url, target: "_blank", rel: "noopener" }, "Official page"))));
}

function jump(month) {
  const target = document.getElementById(`m-${month}`);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  target.classList.remove("flash");
  void target.offsetWidth;
  target.classList.add("flash");
}

function render() {
  const from = new Date().getMonth() + 1;
  const p = plan(opportunities, readPrefs(), from);

  document.getElementById("count").textContent =
    p.count === 0
      ? "Nothing fits these choices yet. Try “everything” or another grade."
      : `${p.count} things fit you. Tap a stone to jump to that month.`;

  drawPath(document.getElementById("path"), p.months, jump);

  document.getElementById("months").replaceChildren(...p.months
    .filter((m) => m.items.length)
    .map((m) => el("li", { class: "month", id: `m-${m.month}` },
      el("h3", { class: "mname" }, MONTHS[m.month - 1]),
      el("ul", { class: "items" }, ...m.items.map(row)))));

  document.getElementById("anytime").replaceChildren(...p.anytime.map(row));
}

// A select is as wide as its longest option; size each one to the chosen text
// so the sentence reads like a sentence.
const measure = document.createElement("canvas").getContext("2d");
function fit() {
  for (const s of form.querySelectorAll("select")) {
    const cs = getComputedStyle(s);
    measure.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const w = measure.measureText(s.options[s.selectedIndex].text).width;
    s.style.width = `calc(${Math.ceil(w)}px + 2.2em)`;
  }
}

form.addEventListener("change", () => { fit(); render(); });
document.fonts.ready.then(fit);
fit();
render();
