// Pure functions, no DOM: easy to test with `node --test`.

export function matches(item, { grade, country, field }) {
  const [lo, hi] = item.grades;
  if (grade < lo || grade > hi) return false;
  if (item.countries !== "all" && !item.countries.includes(country)) return false;
  if (field !== "any" && !item.fields.includes(field)) return false;
  return true;
}

// How many months from `from` (1-12) until `month`, 0 = this month.
export function monthsAhead(month, from) {
  return (month - from + 12) % 12;
}

// The next month this item happens, counting from `from`.
export function nextMonth(item, from) {
  if (item.every) return from;
  return item.months.reduce((best, m) =>
    monthsAhead(m, from) < monthsAhead(best, from) ? m : best
  );
}

// Twelve buckets starting at the current month. Year-round items go into a
// separate list, so the calendar part shows what is actually date-bound.
export function plan(items, prefs, from) {
  const picked = items.filter((it) => matches(it, prefs));
  const months = Array.from({ length: 12 }, (_, i) => ({
    month: ((from - 1 + i) % 12) + 1,
    items: []
  }));
  const anytime = [];
  for (const it of picked) {
    if (it.every) {
      anytime.push(it);
      continue;
    }
    const seen = new Set();
    for (const m of it.months) {
      if (seen.has(m)) continue;
      seen.add(m);
      months[monthsAhead(m, from)].items.push(it);
    }
  }
  return { months, anytime, count: picked.length };
}
