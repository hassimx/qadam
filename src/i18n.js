// Interface text in English and Russian. Opportunity text lives in the data file.

export const T = {
  en: {
    title: "Find your next step in STEM",
    im: "I'm in", grade: "grade in", like: "and I like",
    grades: { 7: "7th", 8: "8th", 9: "9th", 10: "10th", 11: "11th", 12: "12th" },
    countries: { kz: "Kazakhstan", uz: "Uzbekistan", kg: "Kyrgyzstan", tj: "Tajikistan", tm: "Turkmenistan", other: "another country" },
    fields: { any: "everything", code: "coding", ai: "AI and data", math: "maths", build: "building apps" },
    planH: "Your year, month by month",
    anyH: "Open any week",
    foot: "Dates move a little every year. Always check the official page before you plan around a deadline.",
    none: "Nothing fits these choices yet. Try “everything” or another grade.",
    count: (n) => `${n} things fit you. Tap a stone to jump to that month.`,
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    short: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    now: "now",
    type: { olympiad: "Olympiad", contest: "Contest", hackathon: "Hackathon", program: "Programme", scholarship: "Scholarship" },
    format: { online: "online", offline: "in person", mixed: "online or in person" },
    start: "How to start",
    official: "Official page",
    switchTo: "Русский",
    path: "The next twelve months",
    remind: "Add a reminder",
    remindAll: "Add my year to a calendar",
    mark: "I'm doing this",
    marked: "Doing this",
    share: "Copy a link to this plan",
    copied: "Link copied",
    calTitle: "Qadam: my STEM year",
    planNote: "Reminders open in Google Calendar, Apple Calendar or Outlook."
  },
  ru: {
    title: "Найди свой следующий шаг в STEM",
    im: "Я в", grade: "классе, живу в", like: "и мне нравится",
    grades: { 7: "7", 8: "8", 9: "9", 10: "10", 11: "11", 12: "12" },
    countries: { kz: "Казахстане", uz: "Узбекистане", kg: "Кыргызстане", tj: "Таджикистане", tm: "Туркменистане", other: "другой стране" },
    fields: { any: "всё", code: "программирование", ai: "AI и данные", math: "математика", build: "делать приложения" },
    planH: "Твой год по месяцам",
    anyH: "Можно в любую неделю",
    foot: "Даты каждый год немного сдвигаются. Перед тем как планировать, проверь официальную страницу.",
    none: "Под такие условия пока ничего нет. Попробуй «всё» или другой класс.",
    count: (n) => `Подходит: ${n}. Нажми на камень, чтобы перейти к месяцу.`,
    months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    short: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
    now: "сейчас",
    type: { olympiad: "Олимпиада", contest: "Контест", hackathon: "Хакатон", program: "Программа", scholarship: "Стипендия" },
    format: { online: "онлайн", offline: "очно", mixed: "онлайн или очно" },
    start: "С чего начать",
    official: "Официальная страница",
    switchTo: "English",
    path: "Ближайшие двенадцать месяцев",
    remind: "Добавить напоминание",
    remindAll: "Добавить мой год в календарь",
    mark: "Я участвую",
    marked: "Участвую",
    share: "Скопировать ссылку на этот план",
    copied: "Ссылка скопирована",
    calTitle: "Qadam: мой год в STEM",
    planNote: "Напоминания открываются в Google Календаре, Apple Календаре и Outlook."
  }
};

export function pickLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl === "en" || fromUrl === "ru") return fromUrl;
  try {
    const saved = localStorage.getItem("qadam-lang");
    if (saved === "en" || saved === "ru") return saved;
  } catch { /* storage can be blocked; fall through */ }
  return (navigator.language || "en").startsWith("ru") ? "ru" : "en";
}

export function saveLang(lang) {
  try { localStorage.setItem("qadam-lang", lang); } catch { /* ignore */ }
}
