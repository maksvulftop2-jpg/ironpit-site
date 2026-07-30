"use client";

import { useState } from "react";
import BookingForm from "./components/BookingForm";

const services = [
  {
    icon: "🔧",
    title: "Ремонт двигателя",
    description: "Комплексний ремонт двигуна від діагностики до капітального відновлення.",
    price: "500–1 500 грн / 2 500–12 000 грн / 25 000–80 000+ грн",
    details: [
      "Комп’ютерна діагностика двигуна",
      "Перевірка компресії",
      "Перевірка системи охолодження",
      "Перевірка системи запалювання",
      "Заміна свічок",
      "Заміна ременя або ланцюга ГРМ",
      "Заміна водяної помпи",
      "Заміна прокладки ГБЦ",
      "Капітальний ремонт двигуна",
    ],
    fullText: "Ремонт двигуна — це комплекс робіт, який починається з точного визначення причини несправності. Ми проводимо діагностику, перевіряємо компресію, систему охолодження, зажигання та стан ГРМ. При необхідності виконуємо заміну свічок, водяної помпи, прокладок або повний капітальний ремонт з розбиранням, заміною зношених деталей і якісною збіркою.",
    pricing: [
      { label: "Діагностика двигуна", value: "500–1 500 грн" },
      { label: "Заміна свічок", value: "300–800 грн" },
      { label: "Заміна ременя ГРМ", value: "2 500–6 000 грн" },
      { label: "Заміна ланцюга ГРМ", value: "5 000–12 000 грн" },
      { label: "Заміна прокладки ГБЦ", value: "8 000–20 000 грн" },
      { label: "Капітальний ремонт", value: "25 000–80 000+ грн" },
    ],
  },
  {
    icon: "🧠",
    title: "Комп’ютерна діагностика",
    description: "Сканування несправностей, перевірка датчиків і електронних систем авто.",
    price: "500–1 500 грн",
    details: ["Підключення сканера", "Читання помилок", "Перевірка двигуна, АКПП, ABS, ESP", "Скидання помилок після ремонту"],
    fullText: "Комп’ютерна діагностика дозволяє швидко знайти причину несправності без зайвого розбирання. Ми підключаємо сучасний сканер, зчитуємо коди помилок, перевіряємо датчики, електронні блоки управління та системи безпеки. Це ефективний спосіб поставити точний діагноз і уникнути непотрібних витрат.",
    pricing: [{ label: "Діагностика", value: "500–1 500 грн" }],
  },
  {
    icon: "⚙️",
    title: "Підвіска",
    description: "Ремонт підвіски, виявлення люфтів та заміна зношених деталей.",
    price: "300–2 000 грн",
    details: ["Діагностика ходової", "Заміна амортизаторів", "Заміна шарових опор", "Заміна сайлентблоків", "Розвал-сходження окремо"],
    fullText: "Підвіска впливає на комфорт, керованість і безпеку. Ми перевіряємо люфти, знос деталей, стан амортизаторів, стабілізаторів, шарових опор і сайлентблоків. Після ремонту виконуємо точне регулювання геометрії коліс, щоб авто було стабільним на дорозі.",
    pricing: [
      { label: "Діагностика", value: "300–800 грн" },
      { label: "Заміна амортизатора", value: "800–2 000 грн/шт." },
      { label: "Заміна шарової", value: "500–1 200 грн" },
      { label: "Розвал-сходження", value: "800–2 000 грн" },
    ],
  },
  {
    icon: "⚡",
    title: "Електрика",
    description: "Пошук несправностей в бортовій мережі та ремонт електрообладнання.",
    price: "500–3 000 грн",
    details: ["Перевірка акумулятора", "Перевірка генератора", "Перевірка стартера", "Пошук КЗ", "Ремонт проводки", "Заміна датчиків"],
    fullText: "Електричні системи сучасного авто дуже складні, тому навіть незначний дефект може впливати на запуск, освітлення або роботу допоміжних функцій. Ми проводимо повну перевірку акумулятора, генератора, стартера, проводки та датчиків, виявляємо короткі замикання і виконуємо якісний ремонт.",
    pricing: [
      { label: "Діагностика", value: "500–1 500 грн" },
      { label: "Заміна акумулятора", value: "300–800 грн" },
      { label: "Ремонт проводки", value: "1 000–5 000 грн" },
      { label: "Заміна стартера", value: "800–2 500 грн" },
    ],
  },
  {
    icon: "🛠️",
    title: "Заміна масла",
    description: "Планове технічне обслуговування з заміною масла та фільтрів.",
    price: "400–2 500 грн",
    details: ["Злив старого масла", "Заміна масляного фільтра", "Заливка нового масла", "Перевірка рівня", "Перевірка на витоку"],
    fullText: "Регулярна заміна масла — це простий і дуже важливий крок для збереження ресурсу двигуна. Ми зливаємо старе масло, замінюємо фільтр, перевіряємо рівень, підбираємо відповідний тип масла під конкретну модель авто і контролюємо відсутність течі після сервісу.",
    pricing: [
      { label: "Заміна масла", value: "400–1 000 грн" },
      { label: "Комплексне ТО", value: "800–2 500 грн" },
    ],
  },
  {
    icon: "❄️",
    title: "Кондиціонер",
    description: "Діагностика, заправка та ремонт кліматичної системи авто.",
    price: "500–10 000+ грн",
    details: ["Перевірка тиску", "Перевірка герметичності", "Вакуумування системи", "Заправка фреоном", "Пошук витоків", "Дезінфекція системи"],
    fullText: "Кондиціонер потребує професійного сервісу, якщо він слабко охолоджує або працює нестабільно. Ми перевіряємо тиск, виявляємо витоки, вакуумуємо систему, заправляємо її фреоном і проводимо дезінфекцію, щоб повітря в салоні було чистим і комфортним.",
    pricing: [
      { label: "Діагностика", value: "500–1 000 грн" },
      { label: "Заправка кондиціонера", value: "1 000–2 500 грн" },
      { label: "Пошук витоку", value: "500–2 000 грн" },
      { label: "Ремонт компресора", value: "3 000–10 000+ грн" },
    ],
  },
];

const prices = [
  { title: "Діагностика двигуна", price: "500–1 500 ₴" },
  { title: "Заміна свічок", price: "300–800 ₴" },
  { title: "Заміна ременя ГРМ", price: "2 500–6 000 ₴" },
  { title: "Заміна ланцюга ГРМ", price: "5 000–12 000 ₴" },
  { title: "Заміна прокладки ГБЦ", price: "8 000–20 000 ₴" },
  { title: "Капітальний ремонт двигуна", price: "25 000–80 000+ ₴" },
];

const reviews = [
  { name: "Олександр", rating: "5/5", text: "Швидко, чесно і без зайвих обіцянок. Авто забрав у найкращому стані." },
  { name: "Марина", rating: "5/5", text: "Професійно замінили гальма і пояснили все доступно." },
  { name: "Ігор", rating: "5/5", text: "Відчутно, що тут працюють справжні майстри." },
];

const benefits = [
  "Більше 500 задоволених клієнтів",
  "Працюємо щодня",
  "Гарантія на роботи",
  "Оригінальні запчастини",
  "Досвідчені майстри",
  "Сучасне обладнання",
];

export default function Home() {
  const [view, setView] = useState<"home" | "services" | "booking">("home");
  const [selectedService, setSelectedService] = useState<(typeof services)[number] | null>(null);

  const renderHero = () => (
    <section className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')", backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />

      <div className="relative flex min-h-screen items-end justify-center px-4 pb-8 sm:px-6 sm:pb-16">
        <div className="w-full max-w-3xl rounded-[1.5rem] border border-white/10 bg-black/40 p-3 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-md sm:rounded-[2rem] sm:p-6">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center sm:gap-3">
            <button type="button" onClick={() => setView("booking")} className="w-full rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-[0.98] sm:px-6 sm:py-3 sm:text-base sm:w-auto">Записатися на ремонт</button>
            <button type="button" onClick={() => setView("services")} className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-red-500 hover:bg-white/10 active:scale-[0.98] sm:px-6 sm:py-3 sm:text-base sm:w-auto">Подивитися послуги</button>
          </div>
        </div>
      </div>
    </section>
  );

  const renderServices = () => (
    <section className="bg-[#070707] px-4 py-14 sm:px-12 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-red-500 sm:text-sm">Наші послуги</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">Професійний сервіс для кожного авто</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-400 sm:mt-4 sm:text-base">Від діагностики до складного ремонту — ми робимо роботу швидко, якісно і з гарантією.</p>
          </div>
          <button type="button" onClick={() => setView("home")} className="inline-flex items-center justify-center rounded-full border border-gray-700 bg-black/70 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:border-red-500 hover:text-white">На головну</button>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <button
              key={service.title}
              type="button"
              onClick={() => setSelectedService(service)}
              className="group rounded-[1.25rem] border border-gray-800 bg-[#111111] p-4 text-left shadow-[0_20px_60px_-45px_rgba(0,0,0,0.85)] transition duration-300 hover:-translate-y-1 hover:border-red-500/70 hover:bg-[#161616] hover:shadow-[0_25px_90px_-50px_rgba(255,69,96,0.25)] sm:rounded-[2rem] sm:p-8"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-2xl ring-1 ring-red-500/10 transition group-hover:scale-105 sm:h-16 sm:w-16 sm:text-3xl">
                  {service.icon}
                </div>
                <span className="rounded-full border border-gray-800 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-gray-400 transition group-hover:border-red-500/50 group-hover:text-red-400 sm:px-3 sm:text-xs">
                  Детальніше
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white sm:mt-5 sm:text-2xl">{service.title}</h3>
              <p className="mt-2 text-sm leading-7 text-gray-400 sm:mt-3 sm:text-base">{service.description}</p>
              <div className="mt-4 rounded-[1rem] border border-gray-800 bg-black/60 p-3 sm:mt-5 sm:rounded-2xl sm:p-4">
                <p className="text-[11px] uppercase tracking-[0.24em] text-red-500 sm:text-sm">Що входить</p>
                <ul className="mt-2 space-y-2 text-xs leading-6 text-gray-300 sm:mt-3 sm:text-sm">
                  {service.details.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-sm font-semibold text-red-400 sm:mt-5">{service.price}</p>
            </button>
          ))}
        </div>

        {selectedService && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-3 py-4 backdrop-blur-sm sm:px-4 sm:py-6">
            <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[1.25rem] border border-red-500/20 bg-[#111111]/95 p-4 shadow-[0_25px_90px_-30px_rgba(255,69,96,0.45)] sm:rounded-[1.75rem] sm:p-6 lg:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-red-500">Детально</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white sm:mt-3 sm:text-3xl">{selectedService.title}</h3>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-300 sm:mt-4 sm:text-base sm:leading-8">{selectedService.fullText}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-200 transition hover:border-red-500 hover:text-white"
                >
                  Закрити
                </button>
              </div>

              <div className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[1.25rem] border border-gray-800 bg-black/60 p-4 sm:rounded-[1.5rem] sm:p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-red-500">Що входить</p>
                  <ul className="mt-3 space-y-2 text-sm text-gray-300 sm:mt-4 sm:space-y-3 sm:text-base">
                    {selectedService.details.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-red-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.25rem] border border-gray-800 bg-black/60 p-4 sm:rounded-[1.5rem] sm:p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-red-500">Середня вартість</p>
                  <ul className="mt-3 space-y-2 text-sm text-gray-300 sm:mt-4 sm:space-y-3 sm:text-base">
                    {selectedService.pricing.map((item) => (
                      <li key={item.label} className="flex items-center justify-between gap-3 border-b border-gray-800 pb-2 last:border-none last:pb-0">
                        <span>{item.label}</span>
                        <span className="font-semibold text-red-400">{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-4 rounded-[1.25rem] border border-gray-800 bg-black/60 p-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:rounded-[1.5rem] sm:p-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-red-500">Перевага сервісу</p>
                  <p className="mt-2 text-sm leading-7 text-gray-300 sm:mt-3 sm:text-base">Професійний підхід, прозорі ціни, гарантія якості та сучасне обладнання.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setView("booking")}
                  className="rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:px-5 sm:py-3 sm:text-base"
                >
                  Записатися
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );

  const renderBooking = () => (
    <section className="bg-[#090909] px-4 py-14 sm:px-12 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-red-500 sm:text-sm">Онлайн запис</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">Залиште заявку на ремонт</h2>
            <p className="mt-3 text-sm leading-7 text-gray-400 sm:mt-4 sm:text-base">Ми зв’яжемося з вами, підберемо зручний час і підготуємо план робіт.</p>
          </div>
          <button type="button" onClick={() => setView("home")} className="inline-flex items-center justify-center rounded-full border border-gray-700 bg-black/70 px-5 py-3 text-sm font-semibold text-gray-200 transition hover:border-red-500 hover:text-white">На головну</button>
        </div>
        <BookingForm />
      </div>
    </section>
  );

  return (
    <main className="bg-black text-white">
      {view === "home" && (
        <>
          {renderHero()}

          <section className="bg-[#0b0b0b] px-4 py-14 sm:px-12 sm:py-20">
            <div className="mx-auto max-w-7xl grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-red-500 sm:text-sm">Про компанію</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">IRONPIT — сервіс, який не підводить</h2>
                <p className="mt-4 text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8">Ми створили автосервіс нового покоління для клієнтів, які цінують швидкість, якість та прозорість. Тут працюють досвідчені майстри, а кожен ремонт проходить під контролем професіоналів.</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                {benefits.map((item) => (
                  <div key={item} className="rounded-[1.25rem] border border-gray-800 bg-[#111111] p-4 text-sm text-gray-300 sm:rounded-[1.5rem] sm:p-5 sm:text-base">{item}</div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#070707] px-4 py-14 sm:px-12 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 text-center sm:mb-10">
                <p className="text-xs uppercase tracking-[0.32em] text-red-500 sm:text-sm">Ціни</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">Прозорі тарифи для ремонту</h2>
              </div>
              <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
                {prices.map((item) => (
                  <div key={item.title} className="rounded-[1.5rem] border border-gray-800 bg-[#111111] p-5 sm:rounded-[2rem] sm:p-8">
                    <h3 className="text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                    <p className="mt-3 text-red-500 text-xl font-bold sm:mt-4 sm:text-2xl">{item.price}</p>
                    <button type="button" onClick={() => setView("booking")} className="mt-5 w-full rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 sm:mt-6 sm:px-5 sm:py-3 sm:text-base">Записатися</button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#0b0b0b] px-4 py-14 sm:px-12 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 text-center sm:mb-10">
                <p className="text-xs uppercase tracking-[0.32em] text-red-500 sm:text-sm">Відгуки</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">Що кажуть наші клієнти</h2>
              </div>
              <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
                {reviews.map((review) => (
                  <div key={review.name} className="rounded-[1.5rem] border border-gray-800 bg-[#111111] p-5 sm:rounded-[2rem] sm:p-8">
                    <p className="text-red-500">{review.rating}</p>
                    <h3 className="mt-3 text-lg font-semibold text-white sm:text-xl">{review.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-gray-400 sm:mt-4 sm:text-base">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#070707] px-4 py-14 sm:px-12 sm:py-20">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 text-center sm:mb-10">
                <p className="text-xs uppercase tracking-[0.32em] text-red-500 sm:text-sm">Контакти</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:mt-4 sm:text-4xl lg:text-5xl">Завжди на зв’язку</h2>
              </div>
              <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_0.95fr]">
                <div className="rounded-[1.5rem] border border-gray-800 bg-[#111111] p-5 sm:rounded-[2rem] sm:p-8">
                  <p className="text-sm text-gray-400 sm:text-base">Адреса: Київ, вул. Автомобільна, 12</p>
                  <p className="mt-3 text-sm text-gray-400 sm:text-base">Телефон: +38 (044) 123 45 67</p>
                  <p className="mt-3 text-sm text-gray-400 sm:text-base">Email: info@ironpit.ua</p>
                </div>
                <div className="overflow-hidden rounded-[1.5rem] border border-gray-800 sm:rounded-[2rem]">
                  <iframe className="h-[260px] w-full border-0 sm:h-[320px]" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!3d50.4501!2d30.5234!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4ce5555555555%3A0xabcdefabcdefabcdef!2sKyiv%2C%20Ukraine!5e0!3m2!1sen!2sua!4v1700000000000" loading="lazy" title="Карта IRONPIT" />
                </div>
              </div>
            </div>
          </section>

          <footer className="border-t border-gray-900 bg-black px-4 py-8 text-center text-sm text-gray-500 sm:px-12">
            © 2026 IRONPIT — автосервіс нового покоління.
          </footer>
        </>
      )}
      {view === "services" && renderServices()}
      {view === "booking" && renderBooking()}
    </main>
  );
}
