import { test } from "node:test";
import assert from "node:assert/strict";
import { buildIcs, fold, nextDate } from "../src/ics.js";
import { opportunities } from "../data/opportunities.js";

const today = new Date(2026, 11, 8); // 8 Dec 2026

test("next date: later this year, next year, or tomorrow in the same month", () => {
  assert.equal(nextDate(1, today).toDateString(), new Date(2027, 0, 1).toDateString());
  assert.equal(nextDate(12, today).toDateString(), new Date(2026, 11, 9).toDateString());
});

test("folded lines stay within 75 bytes, even in Russian", () => {
  const long = "DESCRIPTION:" + "Олимпиада по информатике и математике ".repeat(6);
  for (const line of fold(long).split("\r\n")) {
    assert.ok(new TextEncoder().encode(line).length <= 75);
  }
});

test("calendar has one event per month and skips year-round items", () => {
  const tech = opportunities.find((o) => o.id === "technovation");
  const cf = opportunities.find((o) => o.id === "codeforces");
  const ics = buildIcs([tech, cf], { lang: "en", today, title: "test" });
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, tech.months.length);
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.trimEnd().endsWith("END:VCALENDAR"));
  assert.ok(!ics.includes("Codeforces"));
});

test("commas and semicolons are escaped", () => {
  const item = { id: "x", months: [3], name: { en: "A, B; C" }, when: { en: "w" }, url: "https://e.org" };
  const ics = buildIcs([item], { lang: "en", today, title: "t" });
  assert.ok(ics.includes(String.raw`SUMMARY:A\, B\; C`));
});
