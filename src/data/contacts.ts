/**
 * Контактные данные и реквизиты ООО «Камвек» — единый источник
 * для страницы контактов, футера, политики конфиденциальности и плавающих кнопок.
 */
export const CONTACTS = {
  requisites: {
    name: "ООО «Камвек»",
    inn: "5005045558",
    kpp: "500501001",
    ogrn: "1075005002148",
    legalAddress:
      "140200, Московская область, г. Воскресенск, ул. Гаражная, д. 1-А, этаж 1",
  },
  address: {
    line: "г. Воскресенск, ул. Гаражная, д. 1-А",
    /** Поисковая строка для встроенной карты (виджет) */
    yandexMapCoords: { lat: 55.248758, lon: 38.750667 },
  },
  phones: [
    { display: "+7 (916) 380-50-90", href: "tel:+79163805090" },
    { display: "+7 (916) 358-85-79", href: "tel:+79163588579" },
    { display: "+7 (926) 684-48-20", href: "tel:+79266844820" },
  ],
  email: {
    display: "kamenveka@yandex.ru",
    href: "mailto:kamenveka@yandex.ru",
  },
  messengers: [
    { name: "Telegram", href: "https://t.me/RUSKamVek", label: "Написать в Telegram" },
    { name: "MAX", href: "https://max.ru/id5005045558_biz", label: "Написать в MAX" },
    { name: "VK", href: "https://vk.ru/kamenveka", label: "Написать ВКонтакте" },
  ],
  workingHours: "Пн–Вс: 9:00 – 21:00",
  responseNote: "Мы свяжемся с вами в течение рабочего дня.",
  /** Карточка организации в Яндекс Картах: 130264019843 */
  yandex: {
    orgId: "130264019843",
    cardUrl: "https://yandex.ru/maps/org/kamvek/130264019843/",
    reviewsUrl: "https://yandex.ru/maps/org/kamvek/130264019843/reviews/",
  },
} as const;
