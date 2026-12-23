"use client";

import Image from "next/image";
import heroIllustration from "../public/academy-hero.webp";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Blocks, BookOpen, Brain, CheckCircle2, ChevronRight, GraduationCap, HeartHandshake, Languages, MapPin, Menu, Navigation, Palette, Puzzle, Quote, RotateCcw, Smile, Sparkles, UsersRound, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { SeasonalWorkshop, workshopTitle } from "./seasonal-workshop";
import { TeacherCards } from "./teacher-cards";

const navigation = [
  ["Программы", "#programs"],
  ["Педагоги", "#teachers"],
  ["Филиалы", "#contacts"],
  ["Отзывы", "#reviews"],
];

const footerNavigation = [
  ...navigation,
  ["О клубе", "#about"],
  ["Запись на занятия", "#signup"],
  ["Спецпроект", "#workshop"],
];

const contactMethods = ["Телефонный звонок", "Сообщение ВКонтакте"];

const ages = [
  { id: "pre", label: "3–7 лет", description: "Для дошкольников", icon: Blocks },
  { id: "school", label: "7–12 лет", description: "Для школьников", icon: BookOpen },
];

const programs = [
  { name: "Комплексное раннее развитие", ages: ["pre"], label: "3–4 года", info: "Развивающие занятия для младших дошкольников.", icon: Blocks, art: "build", benefit: "Тренировать внимание и мелкую моторику." },
  { name: "Подготовка к школе и лицею", ages: ["pre", "school"], label: "4–7 лет", info: "Курс для будущих первоклассников.", icon: GraduationCap, art: "school", benefit: "Освоить базовые навыки, которые пригодятся в первом классе." },
  { name: "Экспресс-подготовка к школе", ages: ["pre", "school"], label: "4–7 лет", info: "Для ребят, которым скоро в школу и которые не прошли полный курс подготовки.", icon: BookOpen, art: "express", benefit: "Повторить основы перед поступлением в школу." },
  { name: "Олимпиадная математика", ages: ["school"], label: "1–4 класс", info: "Занятия для школьников, которые интересуются олимпиадными задачами.", icon: Brain, art: "math", benefit: "Развивать логику и пробовать разные способы решения." },
  { name: "Подготовка к межпредметным олимпиадам", ages: ["school"], label: "1–7 класс", info: "Подготовка к олимпиадам по нескольким предметам.", icon: Puzzle, art: "contest", benefit: "Учиться соединять знания из разных предметов." },
  { name: "Английский язык", ages: ["pre", "school"], label: "4–12 лет", info: "Игровое погружение в язык для дошкольников и школьников.", icon: Languages, art: "language", benefit: "Пополнять словарный запас и привыкать к звучанию английской речи." },
  { name: "Керамика для детей", ages: ["pre", "school"], label: "От 5 лет", info: "Творческие занятия с глиной.", icon: Palette, art: "art", benefit: "Развивать мелкую моторику и воплощать собственные идеи в глине." },
  { name: "Занятия с логопедом", ages: ["pre", "school"], label: "4–7 лет", info: "Занятия по развитию речи.", icon: UsersRound, art: "speech", benefit: "Практиковать произношение и связную речь." },
];

const branches = [
  { address: "Красногеройская, 18", phone: "+7 950 164-52-44", tel: "+79501645244" },
  { address: "Союзная, 107", phone: "+7 950 164-67-44", tel: "+79501646744" },
  { address: "Оружейников, 3/3", phone: "+7 950 164-30-75", tel: "+79501643075" },
];

const communityUrl = "https://vk.ru/smaylik_academy";

const values = [
  { name: "Подбор по возрасту", info: "В каталоге указаны возраст или класс для каждого направления. Можно сразу открыть программы для дошкольников или школьников.", icon: Puzzle },
  { name: "Разные направления", info: "Подготовку к школе, английский, олимпиадную математику и творческие занятия можно сравнить в одном каталоге.", icon: HeartHandshake },
  { name: "Три филиала в Ижевске", info: "Адреса и телефоны собраны в разделе «Контакты». Там можно выбрать удобный филиал и уточнить расписание.", icon: MapPin },
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Смайлик Академия — на главную">
    <span className="brand-icon" aria-hidden="true"><Smile size={24} strokeWidth={2.2} /><GraduationCap className="brand-cap" size={22} strokeWidth={2.4} /></span>
    <span>Смайлик <strong>Академия</strong></span>
  </a>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [age, setAge] = useState("all");
  const [selected, setSelected] = useState("");
  const [branch, setBranch] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const visiblePrograms = age === "all" ? programs : programs.filter((program) => program.ages.includes(age));

  function selectProgram(name: string) {
    setSelected(name);
    setSubmitted(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <>
    <a className="skip" href="#main">К содержанию</a>
    <header className="header" id="top">
      <div className="wrap header-inner">
        <Brand />
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Главное меню" className={menuOpen ? "nav is-open" : "nav"} onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMenuOpen(false);
            document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
          }
        }}>
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="button header-cta mobile-cta" href="#signup" onClick={() => setMenuOpen(false)}>Записаться <ArrowUpRight size={17} /></a>
        </nav>
        <a className="button header-cta desktop-cta" href="#signup">Записаться <ArrowUpRight size={17} /></a>
      </div>
    </header>

    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><MapPin size={15} aria-hidden="true" /> Детский интеллект-клуб · Ижевск</p>
            <h1 id="hero-title">Занятия для детей <span>от 3 до 12 лет</span></h1>
            <p className="hero-text">Раннее развитие, подготовка к школе и лицею, олимпиадная математика, английский и творчество. Сравните программы по возрасту или классу.</p>
            <div className="hero-actions">
              <a className="button primary" href="#signup">Записаться на занятие <ArrowUpRight size={19} aria-hidden="true" /></a>
              <a className="text-link" href="#programs" onClick={() => setAge("all")}>Все программы <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <div className="age-grid" aria-label="Подбор по возрасту">
              {ages.map(({ id, label, description, icon: Icon }) =>
                <a key={id} href="#programs" className="age-card" onClick={() => setAge(id)}>
                  <Icon className="age-icon" size={21} strokeWidth={1.8} aria-hidden="true" />
                  <span><strong>{label}</strong><small>{description}</small></span>
                  <ChevronRight className="age-arrow" size={17} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          <figure className="hero-visual">
            <div className="hero-photo">
              <Image src={heroIllustration} alt="Иллюстрация: дети в академических шапочках за развивающим занятием" preload sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1300px) 46vw, 560px" />
            </div>
            <figcaption className="hero-caption">Изображение создано для демоверсии</figcaption>
          </figure>
        </div>
      </section>

      <section className="catalog section-space" id="programs" aria-labelledby="program-title">
        <div className="wrap">
          <h2 id="program-title">Образовательные программы</h2>
          <p className="intro">Выберите возраст, чтобы сравнить подходящие направления. Актуальное расписание и стоимость уточняйте в клубе.</p>
          <div className="filters" role="group" aria-label="Фильтр по возрасту">
            {[{ id: "all", label: "Все возрасты" }, ...ages].map(({ id, label }) =>
              <button type="button" key={id} aria-pressed={age === id} onClick={() => setAge(id)}>{label}</button>
            )}
          </div>
          <div className="filter-results">
            <p role="status">Показано направлений: {visiblePrograms.length} из {programs.length}</p>
            <button type="button" className="text-link filter-reset" disabled={age === "all"} onClick={() => setAge("all")}>
              <RotateCcw size={16} aria-hidden="true" /> Сбросить фильтр
            </button>
          </div>
          <div className="program-grid">
            {visiblePrograms.map(({ name, label, info, benefit, art, icon: Icon }) =>
              <article className="program-card" key={name}>
                <div className={`program-illustration program-illustration--${art}`} aria-hidden="true">
                  <Icon className="program-subject" size={54} strokeWidth={1.45} />
                  <Sparkles className="program-sparkles" size={23} strokeWidth={1.65} />
                </div>
                <div className="program-body">
                  <p className="program-age">{label}</p>
                  <h3>{name}</h3>
                  <p>{info}</p>
                  <p className="program-benefit"><strong>Цель занятия:</strong> {benefit}</p>
                  <a className="text-link" href="#signup" aria-label={`Выбрать занятие: ${name}`} onClick={() => selectProgram(name)}>Выбрать занятие <ArrowRight size={16} aria-hidden="true" /></a>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="wrap section-space" id="signup" aria-labelledby="signup-title">
        <div className="signup">
          <div>
            <p className="section-label"><span /> Демонстрационная форма</p>
            <h2 id="signup-title">Записаться на занятие</h2>
            <p>Выберите программу, филиал и удобный способ связи. Это демонстрация записи: личные данные не запрашиваются, заявка не отправляется, клуб не будет связываться с вами.</p>
          </div>
          {submitted ? <div className="confirmation" role="status">
            <CheckCircle2 size={26} /><h3>Демонстрация завершена</h3>
            <dl className="signup-summary">
              <div><dt>Программа</dt><dd>{selected}</dd></div>
              <div><dt>Филиал</dt><dd>ул. {branch}</dd></div>
              <div><dt>Способ связи</dt><dd>{contactMethod}</dd></div>
            </dl>
            <p>Заявка не отправлена.</p>
            <button type="button" className="text-link" onClick={() => setSubmitted(false)}><ArrowLeft size={16} aria-hidden="true" /> Изменить выбор</button>
          </div> : <form onSubmit={submit}>
            <label htmlFor="signup-program">Программа</label>
            <select id="signup-program" required value={selected} onChange={(event) => setSelected(event.target.value)}>
              <option value="" disabled>Выберите программу</option>
              {programs.map(({ name }) => <option key={name}>{name}</option>)}
              <option>{workshopTitle}</option>
            </select>
            <label htmlFor="signup-branch">Филиал</label>
            <select id="signup-branch" required value={branch} onChange={(event) => setBranch(event.target.value)}>
              <option value="" disabled>Выберите филиал</option>
              {branches.map(({ address }) => <option key={address} value={address}>ул. {address}</option>)}
            </select>
            <label htmlFor="signup-method">Удобный способ связи</label>
            <select id="signup-method" required value={contactMethod} onChange={(event) => setContactMethod(event.target.value)}>
              <option value="" disabled>Выберите способ связи</option>
              {contactMethods.map((method) => <option key={method}>{method}</option>)}
            </select>
            <button className="button primary" type="submit">Попробовать запись <ArrowUpRight size={19} aria-hidden="true" /></button>
          </form>}
        </div>
      </section>

      <section className="wrap section-space" id="about">
        <p className="section-label"><span /> О клубе</p>
        <h2>Как выбрать подходящие занятия</h2>
        <div className="values-grid">
          {values.map(({ name, info, icon: Icon }) => <article key={name}>
            <span className="value-icon"><Icon size={24} /></span><h3>{name}</h3><p>{info}</p>
          </article>)}
        </div>
      </section>

      <TeacherCards />

      <section className="branches section-space" id="contacts" aria-labelledby="branch-title">
        <div className="wrap">
          <h2 id="branch-title">Филиалы в Ижевске</h2>
          <div className="branch-grid">
            {branches.map(({ address, phone, tel }) => (
              <article className="branch-card" key={tel}>
                <span className="value-icon"><MapPin size={24} aria-hidden="true" /></span>
                <h3>ул. {address}</h3>
                <a className="text-link branch-phone" href={`tel:${tel}`}>{phone}</a>
                <a className="button route-link" href={`https://yandex.ru/maps/?rtext=~${encodeURIComponent(`Ижевск, улица ${address}`)}&rtt=auto`} aria-label={`Построить маршрут: ул. ${address}`}>
                  <Navigation size={17} aria-hidden="true" /> Построить маршрут
                </a>
              </article>
            ))}
          </div>
          <a className="text-link branch-community" href={communityUrl}>Сообщество ВКонтакте <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="wrap section-space" id="reviews" aria-labelledby="review-title">
        <h2 id="review-title">Отзывы родителей</h2>
        <div className="review-placeholder">
          <span className="value-icon"><Quote size={24} aria-hidden="true" /></span>
          <p>Здесь появятся отзывы родителей после согласования материалов с клубом.</p>
        </div>
      </section>

      <SeasonalWorkshop onSelect={() => selectProgram(workshopTitle)} />
    </main>
    <footer>
      <div className="wrap footer-inner">
        <div>
          <Brand />
          <p className="footer-note">Демонстрационный сайт детского интеллект-клуба в Ижевске. Форма записи не отправляет заявки.</p>
        </div>
        <nav className="footer-nav" aria-label="Навигация в подвале">
          {footerNavigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="footer-contacts" aria-label="Контакты филиалов">
          {branches.map(({ address, phone, tel }) => <a key={tel} href={`tel:${tel}`}><span>ул. {address}</span><strong>{phone}</strong></a>)}
          <a className="text-link" href={communityUrl}>ВКонтакте <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  </>;
}
