// Builds an .ics calendar file. Works in the browser and in Node (for tests).

function esc(s) {
  return String(s)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}

// RFC 5545 asks for lines of at most 75 octets. Cyrillic letters take two
// bytes in UTF-8, so fold by bytes, never in the middle of a character.
export function fold(line) {
  const enc = new TextEncoder();
  const out = [];
  let cur = "";
  let bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    const limit = out.length === 0 ? 75 : 74;
    if (bytes + b > limit) {
      out.push(cur);
      cur = "";
      bytes = 0;
    }
    cur += ch;
    bytes += b;
  }
  out.push(cur);
  return out.join("\r\n ");
}

const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;

// The next date in `month` (1-12), counting from `today`. In the current
// month that is tomorrow; later months start on the 1st.
export function nextDate(month, today) {
  const m = today.getMonth() + 1;
  if (month === m) {
    const d = new Date(today);
    d.setDate(d.getDate() + 1);
    return d;
  }
  const year = month > m ? today.getFullYear() : today.getFullYear() + 1;
  return new Date(year, month - 1, 1);
}

// One all-day reminder per item per month, with a 9:00 alert that morning.
export function buildIcs(items, { lang, today = new Date(), title }) {
  const stamp = today.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//qadam//steps//EN",
    "CALSCALE:GREGORIAN",
    `X-WR-CALNAME:${esc(title)}`
  ];
  for (const it of items) {
    if (it.every) continue;
    for (const month of new Set(it.months)) {
      const start = nextDate(month, today);
      const end = new Date(start);
      end.setDate(end.getDate() + 1);
      lines.push(
        "BEGIN:VEVENT",
        `UID:${it.id}-${ymd(start)}@qadam`,
        `DTSTAMP:${stamp}`,
        `DTSTART;VALUE=DATE:${ymd(start)}`,
        `DTEND;VALUE=DATE:${ymd(end)}`,
        `SUMMARY:${esc(it.name[lang])}`,
        `DESCRIPTION:${esc(`${it.when[lang]}\n${it.url}`)}`,
        `URL:${it.url}`,
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${esc(it.name[lang])}`,
        "TRIGGER:PT9H",
        "END:VALARM",
        "END:VEVENT"
      );
    }
  }
  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function download(text, filename) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
