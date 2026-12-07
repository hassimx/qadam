// Every entry links to the official page. Months are when something usually
// happens (registration or the main round); organisers move dates every year,
// so the site always tells people to check the official page before relying on them.
//
// months: 1-12. `every` marks things that run all year round.
// grades: school grades (inclusive). countries: "all" or ISO codes.

export const FIELDS = ["code", "ai", "math", "build"];
export const COUNTRIES = ["kz", "uz", "kg", "tj", "tm", "other"];

export const opportunities = [
  {
    id: "technovation",
    type: "program",
    girls: true,
    fields: ["build", "code", "ai"],
    grades: [3, 12],
    countries: "all",
    format: "online",
    months: [10, 4],
    url: "https://technovationchallenge.org/",
    name: { en: "Technovation Girls", ru: "Technovation Girls" },
    what: {
      en: "A season-long challenge for girls aged 8–18: pick a problem in your community and build a mobile app or AI project about it, with a mentor.",
      ru: "Сезонный конкурс для девочек 8–18 лет: выбираешь проблему своего города и делаешь про неё мобильное приложение или AI-проект вместе с ментором."
    },
    when: {
      en: "Teams form in autumn, projects are submitted in spring.",
      ru: "Команды собираются осенью, проекты сдают весной."
    },
    steps: {
      en: ["Find one or more teammates (up to 5 in a team)", "Register on the official site and look for a mentor", "Follow the curriculum: idea, user research, prototype", "Submit the app, a pitch video and a short business plan"],
      ru: ["Найди 1–4 человек в команду", "Зарегистрируйся на сайте и найди ментора", "Пройди программу: идея, разговор с пользователями, прототип", "Сдай приложение, видео-питч и короткий бизнес-план"]
    }
  },
  {
    id: "space-apps",
    type: "hackathon",
    fields: ["build", "code", "ai"],
    grades: [7, 12],
    countries: "all",
    format: "mixed",
    months: [9, 10],
    url: "https://www.spaceappschallenge.org/",
    name: { en: "NASA Space Apps Challenge", ru: "NASA Space Apps Challenge" },
    what: {
      en: "NASA's global 48-hour hackathon. Teams pick a challenge built on real NASA data, online or at a local event.",
      ru: "Мировой 48-часовой хакатон NASA. Команды берут задачу на реальных данных NASA — онлайн или на локальной площадке."
    },
    when: {
      en: "Registration in September, the hackathon itself in early October.",
      ru: "Регистрация в сентябре, сам хакатон в начале октября."
    },
    steps: {
      en: ["Register and choose a local event or the online one", "Read the list of challenges when it is published", "Build during the weekend and record a 30-second video", "Submit before the deadline in your local time"],
      ru: ["Зарегистрируйся и выбери локальную площадку или онлайн", "Прочитай список задач, когда его опубликуют", "Сделай проект за выходные и запиши видео на 30 секунд", "Сдай до дедлайна по своему времени"]
    }
  },
  {
    id: "republican-olympiad",
    type: "olympiad",
    fields: ["code", "math"],
    grades: [7, 11],
    countries: ["kz"],
    format: "offline",
    months: [10, 12, 1, 3],
    url: "https://daryn.kz/",
    name: { en: "Republican School Olympiad (Kazakhstan)", ru: "Республиканская олимпиада школьников" },
    what: {
      en: "The main national olympiad in Kazakhstan, in informatics, maths and other subjects. Prize-winners get admission benefits.",
      ru: "Главная олимпиада Казахстана по информатике, математике и другим предметам. Призёрам дают льготы при поступлении."
    },
    when: {
      en: "School stage in autumn, district and regional stages in winter, the final in spring.",
      ru: "Школьный этап осенью, районный и областной зимой, заключительный весной."
    },
    steps: {
      en: ["Ask your informatics or maths teacher when the school stage is", "Solve past papers from the regional stage", "Pass the school and district stages", "Prepare for the regional stage in January"],
      ru: ["Спроси учителя информатики или математики, когда школьный этап", "Прорешай задачи прошлых лет областного этапа", "Пройди школьный и районный этапы", "Готовься к областному этапу в январе"]
    }
  },
  {
    id: "zhautykov",
    type: "olympiad",
    fields: ["code", "math"],
    grades: [9, 11],
    countries: "all",
    format: "offline",
    months: [1],
    url: "https://izho.kz/",
    name: { en: "International Zhautykov Olympiad", ru: "Международная Жаутыковская олимпиада" },
    what: {
      en: "An international olympiad in maths, physics and informatics held in Almaty. Teams come from schools across many countries.",
      ru: "Международная олимпиада по математике, физике и информатике в Алматы. Команды приезжают от школ из многих стран."
    },
    when: { en: "Every January.", ru: "Каждый январь." },
    steps: {
      en: ["Ask your school whether it sends a team", "Solve problems from previous years", "Get selected into the school team", "Travel to Almaty in January"],
      ru: ["Узнай, отправляет ли твоя школа команду", "Прорешай задачи прошлых лет", "Пройди отбор в школьную команду", "Поезжай в Алматы в январе"]
    }
  },
  {
    id: "innopolis-open",
    type: "olympiad",
    fields: ["code", "math", "ai"],
    grades: [7, 11],
    countries: "all",
    format: "mixed",
    months: [10, 11, 1, 2],
    url: "https://dovuz.innopolis.university/",
    name: { en: "Innopolis Open", ru: "Innopolis Open" },
    what: {
      en: "An international olympiad by Innopolis University in informatics, maths, AI, robotics and information security.",
      ru: "Международная олимпиада Университета Иннополис по информатике, математике, AI, робототехнике и информационной безопасности."
    },
    when: {
      en: "Online qualifying rounds from October to January, the final in February–March.",
      ru: "Онлайн-отборы с октября по январь, финал в феврале–марте."
    },
    steps: {
      en: ["Register before the first qualifying round", "Take one of the online qualifying rounds", "Wait for the list of finalists", "Go to the final in Innopolis"],
      ru: ["Зарегистрируйся до первого отборочного тура", "Пройди один из онлайн-отборов", "Дождись списка финалистов", "Поезжай на финал в Иннополис"]
    }
  },
  {
    id: "ioai",
    type: "olympiad",
    fields: ["ai", "code"],
    grades: [8, 12],
    countries: "all",
    format: "offline",
    months: [3, 8],
    url: "https://ioai-official.org/",
    name: { en: "International Olympiad in Artificial Intelligence", ru: "Международная олимпиада по искусственному интеллекту (IOAI)" },
    what: {
      en: "The international olympiad in AI for school students. Each country selects its team through a national round.",
      ru: "Международная олимпиада по AI для школьников. Каждая страна отбирает команду через национальный этап."
    },
    when: {
      en: "National selections in the first half of the year, the international final in summer.",
      ru: "Национальные отборы в первой половине года, международный финал летом."
    },
    steps: {
      en: ["Find your country's national organiser on the official site", "Learn basic machine learning in Python", "Take the national selection", "Prepare with the team for the summer final"],
      ru: ["Найди на сайте организатора своей страны", "Изучи основы машинного обучения на Python", "Пройди национальный отбор", "Готовься с командой к летнему финалу"]
    }
  },
  {
    id: "usaco",
    type: "olympiad",
    fields: ["code"],
    grades: [6, 12],
    countries: "all",
    format: "online",
    months: [1, 2, 3],
    url: "https://usaco.org/",
    name: { en: "USACO", ru: "USACO" },
    what: {
      en: "The USA Computing Olympiad. Online contests are open to students from any country, with four levels from Bronze to Platinum.",
      ru: "Американская олимпиада по программированию. Онлайн-туры открыты для школьников из любой страны, четыре уровня от Bronze до Platinum."
    },
    when: {
      en: "Several online contests in winter, each open for a few days.",
      ru: "Несколько онлайн-туров зимой, каждый открыт несколько дней."
    },
    steps: {
      en: ["Create an account on usaco.org", "Practise with the free USACO Guide", "Take a contest window when it opens", "Move up a level when you get a full score"],
      ru: ["Создай аккаунт на usaco.org", "Тренируйся по бесплатному USACO Guide", "Реши тур, когда он откроется", "Набери полный балл и перейдёшь на уровень выше"]
    }
  },
  {
    id: "prod",
    type: "olympiad",
    fields: ["code", "math"],
    grades: [9, 11],
    countries: "all",
    format: "online",
    months: [11, 12],
    url: "https://prodcontest.com/",
    name: { en: "PROD Olympiad", ru: "Олимпиада PROD" },
    what: {
      en: "An IT olympiad by Central University and T-Bank, with tracks in development, data and product.",
      ru: "IT-олимпиада Центрального университета и Т-Банка: разработка, данные, продукт."
    },
    when: {
      en: "Registration in autumn, the first online stage in early December.",
      ru: "Регистрация осенью, первый онлайн-этап в начале декабря."
    },
    steps: {
      en: ["Register on the official site", "Take the two-hour online test", "Pass to the next stage", "Do the team project round"],
      ru: ["Зарегистрируйся на сайте", "Пройди онлайн-тест на два часа", "Пройди в следующий этап", "Сделай командный проект"]
    }
  },
  {
    id: "codeforces",
    type: "contest",
    fields: ["code"],
    grades: [5, 12],
    countries: "all",
    format: "online",
    every: true,
    url: "https://codeforces.com/contests",
    name: { en: "Codeforces rounds", ru: "Раунды Codeforces" },
    what: {
      en: "Two-hour programming contests with a public rating. Div. 3 and Div. 4 rounds are made for beginners.",
      ru: "Двухчасовые контесты по программированию с публичным рейтингом. Div. 3 и Div. 4 — для начинающих."
    },
    when: { en: "Several rounds every week.", ru: "Несколько раундов каждую неделю." },
    steps: {
      en: ["Create an account", "Register for a Div. 3 or Div. 4 round", "Solve problems A and B, then try C", "Read the editorial after the round"],
      ru: ["Создай аккаунт", "Зарегистрируйся на раунд Div. 3 или Div. 4", "Реши задачи A и B, потом попробуй C", "После раунда прочитай разбор"]
    }
  },
  {
    id: "atcoder",
    type: "contest",
    fields: ["code", "math"],
    grades: [5, 12],
    countries: "all",
    format: "online",
    every: true,
    url: "https://atcoder.jp/contests/",
    name: { en: "AtCoder Beginner Contest", ru: "AtCoder Beginner Contest" },
    what: {
      en: "A 100-minute contest from Japan with clean, well-written problems. A good weekly habit.",
      ru: "Контест из Японии на 100 минут с аккуратными задачами. Хорошая еженедельная привычка."
    },
    when: { en: "Most Saturdays.", ru: "Почти каждую субботу." },
    steps: {
      en: ["Create an account", "Join the contest on Saturday", "Aim for problems A–C", "Upsolve one problem you missed"],
      ru: ["Создай аккаунт", "Зайди на контест в субботу", "Цель — задачи A–C", "Дорешай одну задачу, которую не успела"]
    }
  },
  {
    id: "kaggle",
    type: "contest",
    fields: ["ai", "code"],
    grades: [8, 12],
    countries: "all",
    format: "online",
    every: true,
    url: "https://www.kaggle.com/competitions",
    name: { en: "Kaggle competitions", ru: "Соревнования Kaggle" },
    what: {
      en: "Machine learning and optimisation competitions with medals and a public leaderboard. Beginner “Playground” contests run every month.",
      ru: "Соревнования по машинному обучению и оптимизации с медалями и публичным лидербордом. Учебные Playground-контесты идут каждый месяц."
    },
    when: { en: "Open all year.", ru: "Открыты круглый год." },
    steps: {
      en: ["Create an account and finish the free Intro to ML course", "Join a Playground competition", "Read the top public notebooks and the discussion", "Improve one idea at a time and submit"],
      ru: ["Создай аккаунт и пройди бесплатный курс Intro to ML", "Вступи в Playground-соревнование", "Почитай лучшие публичные ноутбуки и обсуждения", "Улучшай по одной идее и отправляй"]
    }
  },
  {
    id: "devpost",
    type: "hackathon",
    fields: ["build", "code", "ai"],
    grades: [7, 12],
    countries: "all",
    format: "online",
    every: true,
    url: "https://devpost.com/hackathons?challenge_type[]=online&open_to[]=public",
    name: { en: "Online student hackathons on Devpost", ru: "Онлайн-хакатоны для школьников на Devpost" },
    what: {
      en: "Dozens of free online hackathons run by students every month, many with a separate track for high school.",
      ru: "Каждый месяц десятки бесплатных онлайн-хакатонов от студентов, у многих есть отдельный зачёт для школьников."
    },
    when: { en: "Every month.", ru: "Каждый месяц." },
    steps: {
      en: ["Filter for online hackathons open to the public", "Check the age rules before joining", "Build something small that works", "Record a 2-minute demo and submit"],
      ru: ["Отфильтруй онлайн-хакатоны, открытые для всех", "Проверь возрастные правила", "Сделай небольшой, но работающий проект", "Запиши демо на 2 минуты и сдай"]
    }
  },
  {
    id: "mlh",
    type: "hackathon",
    fields: ["build", "code"],
    grades: [8, 12],
    countries: "all",
    format: "online",
    every: true,
    url: "https://ghw.mlh.com/",
    name: { en: "MLH Global Hack Week", ru: "MLH Global Hack Week" },
    what: {
      en: "A free week of short online challenges and workshops on one theme, made for beginners.",
      ru: "Бесплатная неделя коротких онлайн-заданий и воркшопов на одну тему, для новичков."
    },
    when: { en: "A new themed week most months.", ru: "Почти каждый месяц новая тема." },
    steps: {
      en: ["Sign up for the next week", "Join the Discord", "Do a few daily challenges", "Share what you built at the end"],
      ru: ["Запишись на ближайшую неделю", "Зайди в Discord", "Выполни несколько ежедневных заданий", "В конце покажи, что сделала"]
    }
  },
  {
    id: "veritas",
    type: "hackathon",
    fields: ["ai", "build"],
    grades: [9, 12],
    countries: "all",
    format: "online",
    months: [11],
    url: "https://www.veritasai.com/",
    name: { en: "Veritas AI High School Hackathon", ru: "Хакатон Veritas AI для школьников" },
    what: {
      en: "A weekend AI hackathon for high school students from around the world, with project briefs and workshops.",
      ru: "AI-хакатон на выходные для старшеклассников со всего мира, с готовыми заданиями и воркшопами."
    },
    when: { en: "Usually in November.", ru: "Обычно в ноябре." },
    steps: {
      en: ["Register on the official site", "Attend the prep workshops", "Pick one project brief", "Submit your project by Sunday night"],
      ru: ["Зарегистрируйся на сайте", "Сходи на подготовительные воркшопы", "Выбери одно задание", "Сдай проект до вечера воскресенья"]
    }
  },
  {
    id: "mext",
    type: "scholarship",
    fields: ["code", "ai", "math", "build"],
    grades: [11, 12],
    countries: "all",
    format: "offline",
    months: [4, 5],
    url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/",
    name: { en: "MEXT scholarship (Japan)", ru: "Стипендия MEXT (Япония)" },
    what: {
      en: "A full scholarship from the Government of Japan for undergraduate study, through the Japanese embassy in your country.",
      ru: "Полная стипендия правительства Японии на бакалавриат, через японское посольство в твоей стране."
    },
    when: {
      en: "Embassies usually take applications in spring.",
      ru: "Посольства обычно принимают документы весной."
    },
    steps: {
      en: ["Check the Japanese embassy website in your country", "Prepare transcripts and a recommendation", "Take the written exams in maths and science", "Pass the interview"],
      ru: ["Посмотри сайт японского посольства в своей стране", "Подготовь табель и рекомендацию", "Сдай письменные экзамены по математике и естественным наукам", "Пройди собеседование"]
    }
  }
];
