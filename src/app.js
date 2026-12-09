import { opportunities } from "../data/opportunities.js";
import { plan } from "./filter.js";
import { drawPath } from "./path.js";
import { T, pickLang, saveLang } from "./i18n.js";
import { buildIcs, download } from "./ics.js";

const form = document.getElementById("prefs");
const langBtn = document.getElementById("lang");
let lang = pickLang();
let current = { months: [], anytime: [] };

// Things she has decided to do, remembered in this browser only.
const DONE_KEY = "qadam-doing";
function loadDone() {
  try { return new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]")); } catch { return new Set(); }
}
const doing = loadDone();
function saveDone() {
  try { localStorage.setItem(DONE_KEY, JSON.stringify([...doing])); } catch { /* storage blocked */ }
}

// A shared link carries the three choices and the language.
function applyUrl() {
  const q = new URLSearchParams(location.search);
  for (const name of ["grade", "country", "field"]) {
    const v = q.get(name);
    if (v && [...form[name].options].some((o) => o.value === v)) form[name].value = v;
  }
}
function shareUrl() {
  const p = readPrefs();
  const q = new URLSearchParams({ grade: p.grade, country: p.country, field: p.field, lang });
  return `${location.origin}${location.pathname}?${q}`;
}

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
function row(item, where) {
  const t = T[lang];
  const steps = el("ol", { class: "steps" }, ...item.steps[lang].map((s) => el("li", {}, s)));
  const on = doing.has(item.id);

  const mark = el("button", { type: "button", class: "btn small mark", "aria-pressed": String(on) },
    on ? t.marked : t.mark);
  mark.addEventListener("click", () => {
    if (doing.has(item.id)) doing.delete(item.id); else doing.add(item.id);
    saveDone();
    render();
  });

  const tools = el("div", { class: "row-tools" }, mark);
  if (!item.every) {
    const remind = el("button", { type: "button", class: "btn small" }, t.remind);
    remind.addEventListener("click", () =>
      download(buildIcs([item], { lang, title: item.name[lang] }), `qadam-${item.id}.ics`));
    tools.append(remind);
  }
  tools.append(el("a", { class: "go", href: item.url, target: "_blank", rel: "noopener" }, t.official));

  return el("li", { class: `item t-${item.type}${on ? " doing" : ""}`, "data-key": `${where}:${item.id}` },
    el("details", {},
      el("summary", {},
        el("span", { class: "dot", "aria-hidden": "true" }),
        el("span", { class: "iname" }, item.name[lang]),
        el("span", { class: "itype" }, `${t.type[item.type]}, ${t.format[item.format]}`),
        on ? el("span", { class: "tick" }, t.marked) : ""),
      el("div", { class: "body" },
        el("p", {}, item.what[lang]),
        el("p", { class: "when" }, item.when[lang]),
        el("h4", {}, t.start),
        steps,
        tools)));
}

function jump(month) {
  const target = document.getElementById(`m-${month}`);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  target.classList.remove("flash");
  void target.offsetWidth;
  target.classList.add("flash");
}

// Static text and the option labels of the three pickers.
function translate() {
  const t = T[lang];
  document.documentElement.lang = lang;
  for (const n of document.querySelectorAll("[data-t]")) n.textContent = t[n.dataset.t];
  for (const o of form.grade.options) o.text = t.grades[o.value];
  for (const o of form.country.options) o.text = t.countries[o.value];
  for (const o of form.field.options) o.text = t.fields[o.value];
  document.getElementById("path").setAttribute("aria-label", t.path);
  langBtn.textContent = t.switchTo;
  langBtn.lang = lang === "en" ? "ru" : "en";
}

function render() {
  const t = T[lang];
  const from = new Date().getMonth() + 1;
  const p = plan(opportunities, readPrefs(), from);
  current = p;
  // Keep which rows were open, so marking something doesn't fold the list.
  const open = new Set([...document.querySelectorAll(".item details[open]")]
    .map((d) => d.closest(".item").dataset.key));

  document.getElementById("count").textContent = p.count === 0 ? t.none : t.count(p.count);

  drawPath(document.getElementById("path"), p.months, jump, { short: t.short, now: t.now });

  document.getElementById("months").replaceChildren(...p.months
    .filter((m) => m.items.length)
    .map((m) => el("li", { class: "month", id: `m-${m.month}` },
      el("h3", { class: "mname" }, t.months[m.month - 1]),
      el("ul", { class: "items" }, ...m.items.map((it) => row(it, m.month))))));

  document.getElementById("anytime").replaceChildren(...p.anytime.map((it) => row(it, "any")));
  for (const li of document.querySelectorAll(".item")) {
    if (open.has(li.dataset.key)) li.querySelector("details").open = true;
  }
}

function toast(text) {
  const n = document.getElementById("toast");
  n.textContent = text;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { n.textContent = ""; }, 2500);
}

document.getElementById("remind-all").addEventListener("click", () => {
  const items = current.months.flatMap((m) => m.items);
  const unique = [...new Map(items.map((it) => [it.id, it])).values()];
  download(buildIcs(unique, { lang, title: T[lang].calTitle }), "qadam-year.ics");
});

document.getElementById("share").addEventListener("click", async () => {
  const url = shareUrl();
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    // No clipboard access: put the link in the address bar so it can be copied from there.
    history.replaceState(null, "", url);
    return;
  }
  history.replaceState(null, "", url);
  toast(T[lang].copied);
});

// A select is as wide as its longest option; size each one to the chosen text
// so the sentence reads like a sentence.
const measure = document.createElement("canvas").getContext("2d");
function fit() {
  for (const s of form.querySelectorAll("select")) {
    const cs = getComputedStyle(s);
    measure.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const w = measure.measureText(s.options[s.selectedIndex].text).width;
    s.style.width = `calc(${Math.ceil(w)}px + 2.6em)`;
  }
}

langBtn.addEventListener("click", () => {
  lang = lang === "en" ? "ru" : "en";
  saveLang(lang);
  translate();
  fit();
  render();
});

form.addEventListener("change", () => { fit(); render(); });
document.fonts.ready.then(fit);
// Cyrillic glyphs load as a separate font file, so measure again once they arrive.
document.fonts.addEventListener("loadingdone", fit);
applyUrl();
translate();
fit();
render();
