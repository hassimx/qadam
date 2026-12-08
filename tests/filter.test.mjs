import { test } from "node:test";
import assert from "node:assert/strict";
import { matches, monthsAhead, plan } from "../src/filter.js";
import { opportunities } from "../data/opportunities.js";

const kz10 = { grade: 10, country: "kz", field: "any" };

test("months ahead wraps around the year", () => {
  assert.equal(monthsAhead(12, 12), 0);
  assert.equal(monthsAhead(1, 12), 1);
  assert.equal(monthsAhead(11, 12), 11);
});

test("country-only entries are hidden for other countries", () => {
  const rep = opportunities.find((o) => o.id === "republican-olympiad");
  assert.ok(matches(rep, kz10));
  assert.ok(!matches(rep, { ...kz10, country: "uz" }));
});

test("grade limits are inclusive", () => {
  const mext = opportunities.find((o) => o.id === "mext");
  assert.ok(!matches(mext, kz10));
  assert.ok(matches(mext, { ...kz10, grade: 11 }));
});

test("the plan starts at the current month and keeps year-round items apart", () => {
  const p = plan(opportunities, kz10, 12);
  assert.equal(p.months.length, 12);
  assert.equal(p.months[0].month, 12);
  assert.equal(p.months[1].month, 1);
  assert.ok(p.anytime.every((it) => it.every));
  assert.ok(p.months.every((m) => m.items.every((it) => !it.every)));
});

test("every entry has text in both languages and an https link", () => {
  for (const o of opportunities) {
    for (const key of ["name", "what", "when", "steps"]) {
      assert.ok(o[key].en && o[key].ru, `${o.id}.${key}`);
    }
    assert.match(o.url, /^https:\/\//, o.id);
    assert.ok(o.every || o.months.every((m) => m >= 1 && m <= 12), o.id);
  }
});
