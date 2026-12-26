"use client"

import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Braces,
  CalendarDays,
  Cloud,
  Code2,
  Database,
  Download,
  Github,
  Instagram,
  Layers3,
  Mail,
  Network,
  Send,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react"

import { LanguageDropdown } from "@/components/language-dropdown"
import { MobileMenu } from "@/components/mobile-menu"
import { StructuredData } from "@/components/structured-data"
import { useLanguage } from "@/components/language-provider"
import type { LanguageCode } from "@/lib/translations"

const localContent: Record<
  LanguageCode,
  {
    eyebrow: string
    primaryCta: string
    secondaryCta: string
    allProjects: string
    projectHint: string
    stats: [string, string, string, string]
    fullCycle: string
    database: string
    databaseDescription: string
    devopsDescription: string
    aboutCta: string
    principles: [string, string, string]
    principleDescriptions: [string, string, string]
    contactHeading: string
    contactText: string
    contactCta: string
    builtWith: string
    mobileApp: string
    courierApp: string
  }
> = {
  uz: {
    eyebrow: "SALOM, MEN",
    primaryCta: "Loyihalarim",
    secondaryCta: "Mening yo‘lim",
    allProjects: "Barchasini ko‘rish",
    projectHint: "Saytni ochish",
    stats: ["Yillik tajriba", "Loyihalar", "Texnologiyalar", "To‘liq sikl"],
    fullCycle: "Frontenddan backendgacha",
    database: "Ma’lumotlar bazasi",
    databaseDescription: "Ma’lumotlarni loyihalash, saqlash va optimallashtirish.",
    devopsDescription: "Ilovalarni ishga tushirishga tayyorlash va serverga joylashtirish.",
    aboutCta: "Batafsil ma’lumot",
    principles: ["Toza kod", "Foydalanuvchi tajribasi", "Barqaror arxitektura"],
    principleDescriptions: [
      "Tushunarli, o‘qilishi oson va qo‘llab-quvvatlashga yengil kod yozaman.",
      "Foydalanuvchi ehtiyojini tushunib, qulay va intuitiv yechimlar yarataman.",
      "Kengaytiriladigan va ishonchli arxitektura orqali barqaror mahsulot quraman.",
    ],
    contactHeading: "Hamkorlik qilmoqchimisiz?",
    contactText: "Yangi loyiha g‘oyangiz bormi yoki mavjud mahsulotingizni yaxshilamoqchimisiz? Keling, birgalikda muhokama qilaylik.",
    contactCta: "Bog‘lanish",
    builtWith: "Next.js bilan yaratilgan",
    mobileApp: "Mobil ilova",
    courierApp: "Kuryer ilovasi",
  },
  en: {
    eyebrow: "HELLO, I’M",
    primaryCta: "My projects",
    secondaryCta: "My journey",
    allProjects: "View all",
    projectHint: "Open website",
    stats: ["Years of experience", "Projects", "Technologies", "Full cycle"],
    fullCycle: "From frontend to backend",
    database: "Database",
    databaseDescription: "Designing, storing, and optimizing application data.",
    devopsDescription: "Preparing and deploying applications to production.",
    aboutCta: "Learn more",
    principles: ["Clean code", "User experience", "Solid architecture"],
    principleDescriptions: [
      "I write readable, maintainable code that is easy to support.",
      "I turn user needs into clear, comfortable, and intuitive experiences.",
      "I build reliable products on scalable, well-structured foundations.",
    ],
    contactHeading: "Ready to work together?",
    contactText: "Have a new idea or want to improve an existing product? Let’s talk and turn it into a dependable digital experience.",
    contactCta: "Get in touch",
    builtWith: "Built with Next.js",
    mobileApp: "Mobile app",
    courierApp: "Courier app",
  },
  ru: {
    eyebrow: "ПРИВЕТ, Я",
    primaryCta: "Мои проекты",
    secondaryCta: "Мой путь",
    allProjects: "Смотреть все",
    projectHint: "Открыть сайт",
    stats: ["Опыт работы", "Проекты", "Технологии", "Полный цикл"],
    fullCycle: "От фронтенда до бэкенда",
    database: "Базы данных",
    databaseDescription: "Проектирование, хранение и оптимизация данных.",
    devopsDescription: "Подготовка и развёртывание приложений в рабочей среде.",
    aboutCta: "Подробнее",
    principles: ["Чистый код", "Пользовательский опыт", "Надёжная архитектура"],
    principleDescriptions: [
      "Пишу понятный и поддерживаемый код, который легко развивать.",
      "Превращаю потребности пользователей в удобные интерфейсы.",
      "Создаю стабильные продукты на масштабируемой архитектуре.",
    ],
    contactHeading: "Хотите работать вместе?",
    contactText: "Есть идея нового проекта или хотите улучшить существующий продукт? Давайте обсудим и найдём сильное решение.",
    contactCta: "Связаться",
    builtWith: "Создано на Next.js",
    mobileApp: "Мобильное приложение",
    courierApp: "Приложение курьера",
  },
}

type ProjectKey = "milliyCola" | "mebelGo" | "beshMarket" | "ungOverseas" | "ungAcademy" | "gciLabs" | "firewise"

type Project = {
  key: ProjectKey
  title: string
  image: string
  href: string
  tags: string[]
  mobile?: boolean
  stores?: { label: string; href: string; courier?: boolean }[]
}

const projects: Project[] = [
  {
    key: "milliyCola",
    title: "Milliy Cola",
    image: "/milliy-cola-cover.webp",
    href: "https://sayhungroupbottlers.uz",
    tags: ["Next.js", "PostgreSQL", "Admin panel"],
  },
  {
    key: "mebelGo",
    title: "MebelGo",
    image: "/mebelgo-cover.webp",
    href: "https://play.google.com/store/apps/details?id=com.mebelgo",
    tags: ["React Native", "NestJS", "MongoDB"],
    mobile: true,
    stores: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mebelgo" },
      { label: "App Store", href: "https://apps.apple.com/uz/app/mebelgo-mebel-va-ustalar/id6823038061" },
    ],
  },
  {
    key: "beshMarket",
    title: "Besh Market",
    image: "/beshmarket-cover.webp",
    href: "https://play.google.com/store/apps/details?id=com.beshmarket",
    tags: ["React Native", "TypeScript", "Socket.IO"],
    mobile: true,
    stores: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.beshmarket" },
      { label: "App Store", href: "https://apps.apple.com/uz/app/besh-market/id6766221967" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.courier", courier: true },
    ],
  },
  {
    key: "ungOverseas",
    title: "UNG Overseas",
    image: "/ung-overseas-cover.webp",
    href: "https://ungoverseas.com",
    tags: ["Next.js", "Multilingual", "Corporate"],
  },
  {
    key: "ungAcademy",
    title: "UNG Academy",
    image: "/ung-academy-cover.webp",
    href: "https://ung.academy",
    tags: ["Next.js", "Multilingual", "Education"],
  },
  {
    key: "gciLabs",
    title: "GCI Labs",
    image: "/gci-labs-cover.webp",
    href: "https://gci-labs.uz",
    tags: ["Next.js", "Certificate System", "Multilingual"],
  },
  {
    key: "firewise",
    title: "Firewise.uz",
    image: "/firewise.png",
    href: "https://firewise.uz",
    tags: ["NestJS", "MongoDB", "REST API"],
  },
]

export default function Home() {
  const { t, language } = useLanguage()
  const copy = localContent[language]
  const currentYear = new Date().getFullYear()
  const accessibilityCopy = {
    home: language === "uz" ? "Bosh sahifa" : language === "ru" ? "Главная" : "Home",
    mainNavigation:
      language === "uz" ? "Asosiy navigatsiya" : language === "ru" ? "Основная навигация" : "Main navigation",
    experience:
      language === "uz" ? "Tajriba ko‘rsatkichlari" : language === "ru" ? "Показатели опыта" : "Experience highlights",
    projectPreview:
      language === "uz" ? "loyihasining ko‘rinishi" : language === "ru" ? "— изображение проекта" : "project preview",
  }

  const skillGroups = [
    {
      title: t.skills.frontendTitle,
      description: t.skills.frontendDescription,
      icon: Code2,
      items: ["React", "Next.js", "TypeScript", "HTML / CSS", "Tailwind CSS"],
    },
    {
      title: t.skills.backendTitle,
      description: t.skills.backendDescription,
      icon: Server,
      items: ["Node.js", "NestJS", "Express.js", "REST API", "JWT / Auth"],
    },
    {
      title: copy.database,
      description: copy.databaseDescription,
      icon: Database,
      items: ["MongoDB", "PostgreSQL", "MySQL", "Mongoose / Prisma", "Redis"],
    },
    {
      title: "Deploy & DevOps",
      description: copy.devopsDescription,
      icon: Cloud,
      items: ["Vercel", "Docker", "Nginx", "Git / GitHub", "CI / CD"],
    },
  ]

  const principles = [
    { icon: Braces, title: copy.principles[0], description: copy.principleDescriptions[0] },
    { icon: Sparkles, title: copy.principles[1], description: copy.principleDescriptions[1] },
    { icon: Workflow, title: copy.principles[2], description: copy.principleDescriptions[2] },
  ]

  return (
    <div className="portfolio-shell">
      <StructuredData />

      <header className="site-header">
        <div className="site-container header-inner">
          <Link href="#home" className="brand" aria-label={`Abdulazizbek — ${accessibilityCopy.home}`}>
            abdulazizbek<span>.uz</span>
          </Link>
          <nav className="desktop-nav" aria-label={accessibilityCopy.mainNavigation}>
            <Link href="#home">{accessibilityCopy.home}</Link>
            <Link href="#about">{t.nav.about}</Link>
            <Link href="#projects">{t.nav.projects}</Link>
            <Link href="#skills">{t.nav.skills}</Link>
            <Link href="#contact">{t.nav.contact}</Link>
          </nav>
          <div className="header-actions">
            <LanguageDropdown wrapperClassName="language-control" triggerClassName="language-trigger" />
            <Link href="#contact" className="button button-primary header-cta">
              {t.nav.contactCta}
            </Link>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <Image
            src="/hero-portrait-v2.png"
            alt={`Abdulazizbek Abdusodiqov — ${t.hero.titleEnd}`}
            className="hero-image"
            width={1672}
            height={941}
            priority
            sizes="100vw"
          />
          <div className="hero-overlay" />
          <div className="site-container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{copy.eyebrow}</p>
              <h1>{t.hero.highlightedName}</h1>
              <p className="hero-role">{t.hero.titleEnd}</p>
              <p className="hero-description">{t.hero.subtitle}</p>
              <div className="hero-buttons">
                <Link href="#projects" className="button button-primary">
                  {copy.primaryCta}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="site-container">
          <section className="stats-panel" aria-label={accessibilityCopy.experience}>
            <div className="stat-item">
              <CalendarDays />
              <div><strong>2+</strong><span>{copy.stats[0]}</span></div>
            </div>
            <div className="stat-item">
              <Layers3 />
              <div><strong>10+</strong><span>{copy.stats[1]}</span></div>
            </div>
            <div className="stat-item">
              <Network />
              <div><strong>15+</strong><span>{copy.stats[2]}</span></div>
            </div>
            <div className="stat-item stat-wide">
              <Workflow />
              <div><strong>{copy.stats[3]}</strong><span>{copy.fullCycle}</span></div>
            </div>
          </section>

          <section id="projects" className="content-section">
            <div className="section-heading-row">
              <h2>{t.projects.heading}</h2>
              <Link href="https://github.com/abudev0" target="_blank" rel="noopener noreferrer" className="text-link">
                {copy.allProjects}<ArrowRight />
              </Link>
            </div>
            <div className="project-grid">
              {projects.map((project) => {
                const translation = t.projects[project.key]
                return (
                  <article className="project-card" key={project.title}>
                    <Link href={project.href} target="_blank" rel="noopener noreferrer" className="project-image-link">
                      <Image
                        src={project.image}
                        alt={`${project.title} ${accessibilityCopy.projectPreview}`}
                        width={1200}
                        height={638}
                        sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      />
                      <span>{copy.projectHint}<ArrowRight /></span>
                    </Link>
                    <div className="project-body">
                      <div className="project-title-row">
                        <h3>{project.title}</h3>
                        <span>{translation.badge}</span>
                      </div>
                      <p>{translation.description}</p>
                      <div className="tag-list">
                        {project.mobile && <span className="tag-highlight">{copy.mobileApp}</span>}
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      {project.stores && (
                        <div className="store-links">
                          {project.stores.map((store) => (
                            <Link key={store.href} href={store.href} target="_blank" rel="noopener noreferrer">
                              {store.courier ? `${copy.courierApp} · ${store.label}` : store.label}
                              <ArrowRight aria-hidden="true" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section id="skills" className="content-section">
            <div className="section-heading-row">
              <h2>{t.skills.badge}</h2>
            </div>
            <div className="skills-grid">
              {skillGroups.map(({ title, description, icon: Icon, items }) => (
                <article className="skill-card" key={title}>
                  <div className="skill-title">
                    <Icon aria-hidden="true" />
                    <h3>{title}</h3>
                  </div>
                  <p>{description}</p>
                  <ul>
                    {items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section id="about" className="content-section about-section">
            <div className="about-copy">
              <h2>{t.about.badge}</h2>
              <p>{t.about.paragraphs[0]}</p>
              <p>{t.about.paragraphs[1]}</p>
              <Link href="mailto:abdulazizbekabdusodiqov467@gmail.com" className="button button-secondary button-small">
                {copy.aboutCta}<ArrowRight />
              </Link>
            </div>
            <div className="principles-grid">
              {principles.map(({ icon: Icon, title, description }) => (
                <article className="principle" key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="contact-card">
            <div className="contact-visual" aria-hidden="true">
              <Image src="/hero-portrait-v2.png" alt="" width={1672} height={941} sizes="(max-width: 760px) 100vw, 45vw" />
            </div>
            <div className="contact-copy">
              <p className="eyebrow">{t.contact.badge}</p>
              <h2>{copy.contactHeading}</h2>
              <p>{copy.contactText}</p>
              <div className="contact-actions">
                <Link href="https://t.me/dev_abu" target="_blank" rel="noopener noreferrer" className="button button-primary">
                  {copy.contactCta}<Send />
                </Link>
                <Link href="mailto:abdulazizbekabdusodiqov467@gmail.com" className="icon-button" aria-label="Email">
                  <Mail />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <p>© {currentYear} abdulazizbek.uz. {t.footer.rights.split(". ").slice(-1)}</p>
          <div className="footer-links">
            <Link href="https://github.com/abudev0" target="_blank" rel="noopener noreferrer"><Github />GitHub</Link>
            <Link href="https://t.me/dev_abu" target="_blank" rel="noopener noreferrer"><Send />Telegram</Link>
            <Link href="https://www.instagram.com/abu_dev0" target="_blank" rel="noopener noreferrer"><Instagram />Instagram</Link>
            <Link href="/resume/Abdulazizbek_Abdusodiqov_Resume.pdf" download><Download />{t.hero.ctaResume}</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
