import { opportunities } from "../data/opportunities.js";
import { plan } from "./filter.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];
const TYPE = { olympiad: "Olympiad", contest: "Contest", hackathon: "Hackathon",
  program: "Programme", scholarship: "Scholarship" };
const FORMAT = { online: "Online", offline: "In person", mixed: "Online or in person" };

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

function card(item) {
  const steps = el("ol", { class: "steps" },
    ...item.steps[lang].map((s) => el("li", {}, s)));
  const more = el("details", {},
    el("summary", {}, "How to start"), steps);
  return el("li", { class: `card t-${item.type}` },
    el("p", { class: "meta" }, `${TYPE[item.type]}, ${FORMAT[item.format].toLowerCase()}`),
    el("h3", {}, item.name[lang]),
    el("p", {}, item.what[lang]),
    el("p", { class: "when" }, item.when[lang]),
    more,
    el("a", { class: "go", href: item.url, target: "_blank", rel: "noopener" }, "Official page"));
}

function render() {
  const from = new Date().getMonth() + 1;
  const p = plan(opportunities, readPrefs(), from);

  document.getElementById("count").textContent =
    p.count === 0
      ? "Nothing fits these choices yet. Try “everything” or another grade."
      : `${p.count} things fit you.`;

  const list = document.getElementById("months");
  list.replaceChildren(...p.months
    .filter((m) => m.items.length)
    .map((m) => el("li", { class: "month" },
      el("h3", { class: "mname" }, MONTHS[m.month - 1]),
      el("ul", { class: "cards" }, ...m.items.map(card)))));

  document.getElementById("anytime").replaceChildren(...p.anytime.map(card));
}

form.addEventListener("change", render);
render();
