export const supportedLanguages = [
  { code: "uz", label: "O‘zbekcha" },
  { code: "en", label: "English" },
  { code: "ru", label: "Русский" }
] as const

export type LanguageCode = (typeof supportedLanguages)[number]["code"]

export type TranslationContent = {
  languageName: string
  header: {
    languageLabel: string
  }
  nav: {
    about: string
    skills: string
    projects: string
    contact: string
    contactCta: string
  }
  hero: {
    titleStart: string
    highlightedName: string
    titleEnd: string
    subtitle: string
    ctaGithub: string
    ctaTelegram: string
    ctaResume: string
  }
  about: {
    badge: string
    paragraphs: string[]
    languagesTitle: string
    languageSkills: string[]
  }
  skills: {
    badge: string
    heading: string
    subtitle: string
    frontendTitle: string
    frontendDescription: string
    backendTitle: string
    backendDescription: string
    otherTitle: string
    otherDescription: string
  }
  projects: {
    badge: string
    heading: string
    subtitle: string
    viewSite: string
    viewGithub: string
    viewAll: string
    phoneTech: {
      badge: string
      description: string
    }
    firewise: {
      badge: string
      description: string
    }
    milliyCola: {
      badge: string
      description: string
    }
    mebelGo: {
      badge: string
      description: string
    }
    beshMarket: {
      badge: string
      description: string
    }
    ungOverseas: {
      badge: string
      description: string
    }
    ungAcademy: {
      badge: string
      description: string
    }
    gciLabs: {
      badge: string
      description: string
    }
    upcoming: {
      title: string
      description: string
    }
  }
  contact: {
    badge: string
    heading: string
    subtitle: string
    emailCardTitle: string
    emailButton: string
    telegramCardTitle: string
    telegramHandle: string
    telegramButton: string
    instagramCardTitle: string
    instagramHandle: string
    instagramButton: string
  }
  footer: {
    rights: string
    twitter: string
    github: string
    linkedin: string
  }
  mobileMenu: {
    openMenu: string
  }
  themeToggle: {
    ariaLabel: string
    light: string
    dark: string
    system: string
  }
}

export const translations: Record<LanguageCode, TranslationContent> = {
  uz: {
    languageName: "O‘zbekcha",
    header: {
      languageLabel: "Til",
    },
    nav: {
      about: "Haqimda",
      skills: "Ko‘nikmalar",
      projects: "Loyihalar",
      contact: "Aloqa",
      contactCta: "Bog‘lanish",
    },
    hero: {
      titleStart: "Salom, men",
      highlightedName: "Abdulazizbek Abdusodiqov",
      titleEnd: "Full-stack dasturchi",
      subtitle: "G‘oyalarni kodga aylantiraman va real foyda keltiruvchi veb-ilovalar yarataman. Toza kod, yaxshi arxitektura, ishonchli natija.",
      ctaGithub: "Loyihalarim",
      ctaTelegram: "Telegram",
      ctaResume: "Rezyumeni yuklab olish",
    },
    about: {
      badge: "Haqimda",
      paragraphs: [
        "Men Abdulazizbek Abdusodiqov — 20 yoshli full-stack dasturchiman. 2006-yil may oyida tug‘ilganman va o‘rta maxsus ma’lumotga egaman.",
        "Zamonaviy veb-texnologiyalar bilan ishlashni yaxshi ko‘raman va doimo yangi bilimlarni o‘rganishga intilaman. Frontend hamda backend texnologiyalarini uyg‘unlashtirib, to‘liq funksional veb-ilovalar yarataman.",
      ],
      languagesTitle: "Til ko‘nikmalari:",
      languageSkills: [
        "O‘zbek tili: ona tili",
        "Rus tili: A2 (boshlang‘ich)",
        "Ingliz tili: A2 (boshlang‘ich)",
      ],
    },
    skills: {
      badge: "Ko‘nikmalar",
      heading: "Mening texnik ko‘nikmalarim",
      subtitle: "Men quyidagi texnologiyalar bilan ishlashda tajribaga egaman:",
      frontendTitle: "Frontend",
      frontendDescription: "HTML, CSS, SCSS, JavaScript, React, Next.js, Tailwind CSS",
      backendTitle: "Backend",
      backendDescription: "Node.js, NestJS, MongoDB, MySQL, PostgreSQL, Sequelize, Prisma",
      otherTitle: "Boshqalar",
      otherDescription: "Git, GitHub, RESTful API, TypeScript",
    },
    projects: {
      badge: "Loyihalar",
      heading: "So‘nggi loyihalar",
      subtitle: "Men yaratgan loyihalar va veb-saytlar",
      viewSite: "Saytni ko‘rish",
      viewGithub: "GitHub’da ko‘rish",
      viewAll: "Barcha loyihalarni GitHub’da ko‘rish",
      phoneTech: {
        badge: "E-commerce",
        description:
          "Telefon va texnika e’lonlari uchun zamonaviy marketpleys. Frontend qismi React va Next.js, backend qismi esa NestJS va PostgreSQL asosida yaratilgan. Platforma foydalanuvchilarga qurilmalarni sotish va xarid qilish imkonini beradi.",
      },
      firewise: {
        badge: "Backend API",
        description:
          "Yong‘in xavfsizligi uskunalari uchun korporativ veb-sayt. NestJS va MongoDB asosida mahsulotlarni boshqarish, buyurtmalar, ko‘p tillilik hamda boshqaruv paneli uchun API ishlab chiqdim.",
      },
      milliyCola: {
        badge: "Korporativ",
        description:
          "Milliy Cola (Sayhun Group Bottlers) uchun uz/ru/en tillaridagi korporativ sayt. Mahsulotlar, yangiliklar, diler arizalari va murojaatlar uchun alohida admin panel.",
      },
      mebelGo: {
        badge: "Marketpleys",
        description:
          "Mebel do‘konlari, ustalar va b/u mebel e’lonlari bitta ilovada: xaritada yaqin ustalar, buyurtmalar, hamyon va Payme/Click to‘lovlari. Backend NestJS, admin panel Next.js.",
      },
      beshMarket: {
        badge: "Yetkazib berish",
        description:
          "Ovqat va mahsulot yetkazib berish platformasining mijoz va kuryer ilovalari: Yandex xaritalari, Firebase push-bildirishnomalar, Socket.IO orqali real vaqt. Backend NestJS + MongoDB.",
      },
      ungOverseas: {
        badge: "Korporativ",
        description:
          "Uzbekneftegazning xalqaro energetika savdosi, moliyalashtirish va investitsiya yo‘nalishlarini taqdim etuvchi zamonaviy ko‘p tilli korporativ platforma.",
      },
      ungAcademy: {
        badge: "Ta’lim",
        description:
          "Energetika sohasi mutaxassislari uchun o‘quv dasturlari, hamkorlik imkoniyatlari va arizalarni birlashtirgan ko‘p tilli ta’lim platformasi.",
      },
      gciLabs: {
        badge: "Laboratoriya",
        description:
          "Qimmatbaho toshlar va zargarlik buyumlarini sertifikatlash xizmatlari hamda sertifikatlarni onlayn tekshirish tizimiga ega korporativ platforma.",
      },
      upcoming: {
        title: "Keyingi loyiha",
        description: "Tez orada yangi loyihalar qo‘shiladi",
      },
    },
    contact: {
      badge: "Aloqa",
      heading: "Men bilan bog‘laning",
      subtitle: "Loyihangiz haqida gaplashmoqchimisiz? Menga xabar yuboring.",
      emailCardTitle: "Email",
      emailButton: "Email yuborish",
      telegramCardTitle: "Telegram",
      telegramHandle: "@dev_abu",
      telegramButton: "Telegram orqali bog‘lanish",
      instagramCardTitle: "Instagram",
      instagramHandle: "@abu_dev0",
      instagramButton: "Instagram profilini ochish",
    },
    footer: {
      rights: "Abdulaziz-dev (Abdulazizbek Abdusodiqov). Barcha huquqlar himoyalangan.",
      twitter: "Twitter",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    mobileMenu: {
      openMenu: "Menyuni ochish",
    },
    themeToggle: {
      ariaLabel: "Mavzuni o‘zgartirish",
      light: "Yorug‘",
      dark: "Qorong‘i",
      system: "Tizim",
    },
  },
  en: {
    languageName: "English",
    header: {
      languageLabel: "Language",
    },
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      contactCta: "Contact",
    },
    hero: {
      titleStart: "Hi, I'm",
      highlightedName: "Abdulazizbek Abdusodiqov",
      titleEnd: "Full-stack developer",
      subtitle: "I turn ideas into code and build useful web applications with clean architecture, careful execution, and dependable results.",
      ctaGithub: "My projects",
      ctaTelegram: "Telegram",
      ctaResume: "Download Resume",
    },
    about: {
      badge: "About",
      paragraphs: [
        "I’m Abdulazizbek Abdusodiqov, a 20-year-old full-stack developer. I was born in May 2006 and hold a specialized secondary education qualification.",
        "I enjoy working with modern web technologies and constantly seek new knowledge. I combine frontend and backend tools to deliver complete, production-ready web applications.",
      ],
      languagesTitle: "Language skills:",
      languageSkills: [
        "Uzbek: Native",
        "Russian: A2 (elementary)",
        "English: A2 (elementary)",
      ],
    },
    skills: {
      badge: "Skills",
      heading: "My technical skills",
      subtitle: "I've gained hands-on experience with the technologies below:",
      frontendTitle: "Frontend",
      frontendDescription: "HTML, CSS, SCSS, JavaScript, React, Next.js, Tailwind CSS",
      backendTitle: "Backend",
      backendDescription: "Node.js, NestJS, MongoDB, MySQL, PostgreSQL, Sequelize, Prisma",
      otherTitle: "Other",
      otherDescription: "Git, GitHub, RESTful API, TypeScript",
    },
    projects: {
      badge: "Projects",
      heading: "Recent projects",
      subtitle: "Web projects and products I've built",
      viewSite: "View site",
      viewGithub: "View on GitHub",
      viewAll: "See all projects on GitHub",
      phoneTech: {
        badge: "E-commerce",
        description:
          "A modern marketplace platform for phone and tech listings. Built with React and Next.js on the frontend, NestJS and PostgreSQL on the backend, enabling users to sell and purchase devices.",
      },
      firewise: {
        badge: "Backend API",
        description:
          "A corporate website for fire safety equipment. I delivered the backend: product management, ordering system, multilingual support, and admin panel APIs powered by NestJS and MongoDB.",
      },
      milliyCola: {
        badge: "Corporate",
        description:
          "A uz/ru/en corporate website for Milliy Cola (Sayhun Group Bottlers) with its own admin panel for products, news, dealer applications and leads.",
      },
      mebelGo: {
        badge: "Marketplace",
        description:
          "Furniture stores, craftsmen and second-hand listings in one app: nearby craftsmen on a map, orders, a wallet and Payme / Click payments. NestJS backend, Next.js admin.",
      },
      beshMarket: {
        badge: "Delivery",
        description:
          "Customer and courier apps for a food and grocery delivery platform: Yandex Maps, Firebase push notifications and real-time updates via Socket.IO. NestJS + MongoDB backend.",
      },
      ungOverseas: {
        badge: "Corporate",
        description:
          "A modern multilingual corporate platform presenting Uzbekneftegaz’s international energy trading, structured finance, and investment activities.",
      },
      ungAcademy: {
        badge: "Education",
        description:
          "A multilingual education platform bringing together energy-sector training programmes, partnership opportunities, and applications.",
      },
      gciLabs: {
        badge: "Laboratory",
        description:
          "A corporate platform for gemstone and jewellery certification services with an integrated online certificate verification system.",
      },
      upcoming: {
        title: "Next project",
        description: "New projects are coming soon",
      },
    },
    contact: {
      badge: "Contact",
      heading: "Get in touch",
      subtitle: "Want to discuss your project? Send me a message.",
      emailCardTitle: "Email",
      emailButton: "Send email",
      telegramCardTitle: "Telegram",
      telegramHandle: "@dev_abu",
      telegramButton: "Message on Telegram",
      instagramCardTitle: "Instagram",
      instagramHandle: "@abu_dev0",
      instagramButton: "Visit Instagram",
    },
    footer: {
      rights: "Abdulaziz-dev (Abdulazizbek Abdusodiqov). All rights reserved.",
      twitter: "Twitter",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    mobileMenu: {
      openMenu: "Open menu",
    },
    themeToggle: {
      ariaLabel: "Toggle theme",
      light: "Light",
      dark: "Dark",
      system: "System",
    },
  },
  ru: {
    languageName: "Русский",
    header: {
      languageLabel: "Язык",
    },
    nav: {
      about: "Обо мне",
      skills: "Навыки",
      projects: "Проекты",
      contact: "Контакты",
      contactCta: "Связаться",
    },
    hero: {
      titleStart: "Привет, я",
      highlightedName: "Абдулазизбек Абдусодиков",
      titleEnd: "Full-stack разработчик",
      subtitle: "Превращаю идеи в код и создаю полезные веб-приложения с чистой архитектурой, вниманием к деталям и надёжным результатом.",
      ctaGithub: "Мои проекты",
      ctaTelegram: "Telegram",
      ctaResume: "Скачать резюме",
    },
    about: {
      badge: "Обо мне",
      paragraphs: [
        "Я Абдулазизбек Абдусодиков (Abdulaziz-dev), 19-летний fullstack-разработчик. Родился в мае 2006 года и имею среднее специальное образование.",
        "Мне нравится работать с современными веб-технологиями и постоянно учиться новому. Я совмещаю инструменты фронтенда и бекенда, чтобы создавать полноценные веб-приложения.",
      ],
      languagesTitle: "Языковые навыки:",
      languageSkills: [
        "Узбекский: родной",
        "Русский: A2 (элементарный)",
        "Английский: A2 (элементарный)",
      ],
    },
    skills: {
      badge: "Навыки",
      heading: "Мои технические навыки",
      subtitle: "У меня практический опыт работы со следующими технологиями:",
      frontendTitle: "Фронтенд",
      frontendDescription: "HTML, CSS, SCSS, JavaScript, React, Next.js, Tailwind CSS",
      backendTitle: "Бэкенд",
      backendDescription: "Node.js, NestJS, MongoDB, MySQL, PostgreSQL, Sequelize, Prisma",
      otherTitle: "Другое",
      otherDescription: "Git, GitHub, RESTful API, TypeScript",
    },
    projects: {
      badge: "Проекты",
      heading: "Последние проекты",
      subtitle: "Веб-проекты и продукты, которые я создал",
      viewSite: "Посмотреть сайт",
      viewGithub: "Посмотреть на GitHub",
      viewAll: "Все проекты на GitHub",
      phoneTech: {
        badge: "E-commerce",
        description:
          "Современная платформа объявлений по продаже телефонов и техники. Фронтенд на React и Next.js, бэкенд на NestJS и PostgreSQL, что позволяет пользователям продавать и покупать устройства.",
      },
      firewise: {
        badge: "Backend API",
        description:
          "Корпоративный сайт для оборудования по пожарной безопасности. Я разработал только бэкенд: управление товарами, система заказов, мультиязычность и API админ-панели на NestJS и MongoDB.",
      },
      milliyCola: {
        badge: "Корпоративный",
        description:
          "Корпоративный сайт Milliy Cola (Sayhun Group Bottlers) на uz/ru/en с собственной админ-панелью для продукции, новостей, заявок дилеров и обращений.",
      },
      mebelGo: {
        badge: "Маркетплейс",
        description:
          "Мебельные магазины, мастера и б/у мебель в одном приложении: мастера на карте, заказы, кошелёк и оплата Payme / Click. Бэкенд на NestJS, админка на Next.js.",
      },
      beshMarket: {
        badge: "Доставка",
        description:
          "Приложения клиента и курьера для платформы доставки еды и товаров: Яндекс Карты, push-уведомления Firebase и real-time на Socket.IO. Бэкенд на NestJS + MongoDB.",
      },
      ungOverseas: {
        badge: "Корпоративный",
        description:
          "Современная многоязычная корпоративная платформа о международной торговле энергоресурсами, финансировании и инвестиционных направлениях Uzbekneftegaz.",
      },
      ungAcademy: {
        badge: "Образование",
        description:
          "Многоязычная образовательная платформа, объединяющая учебные программы для энергетической отрасли, партнёрские возможности и подачу заявок.",
      },
      gciLabs: {
        badge: "Лаборатория",
        description:
          "Корпоративная платформа услуг по сертификации драгоценных камней и ювелирных изделий со встроенной онлайн-проверкой сертификатов.",
      },
      upcoming: {
        title: "Следующий проект",
        description: "Скоро появятся новые проекты",
      },
    },
    contact: {
      badge: "Контакты",
      heading: "Свяжитесь со мной",
      subtitle: "Хотите обсудить проект? Напишите мне.",
      emailCardTitle: "Email",
      emailButton: "Отправить email",
      telegramCardTitle: "Telegram",
      telegramHandle: "@dev_abu",
      telegramButton: "Связаться в Telegram",
      instagramCardTitle: "Instagram",
      instagramHandle: "@abu_dev0",
      instagramButton: "Открыть Instagram",
    },
    footer: {
      rights: "Abdulaziz-dev (Абдулазизбек Абдусодиков). Все права защищены.",
      twitter: "Twitter",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
    mobileMenu: {
      openMenu: "Открыть меню",
    },
    themeToggle: {
      ariaLabel: "Сменить тему",
      light: "Светлая",
      dark: "Тёмная",
      system: "Системная",
    },
  },
}

export const defaultLanguage: LanguageCode = "uz"
