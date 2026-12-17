"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { CONTACTS } from "@/data/contacts";

export function PrivacyPageClient() {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.5 },
      };

  return (
    <main className="min-h-screen bg-background">
      <motion.section className="py-16 md:py-20" {...reveal}>
        <div className="container max-w-3xl">
          <h1
            className="text-4xl md:text-5xl font-semibold text-foreground mb-8"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Политика конфиденциальности
          </h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground-muted space-y-6 text-sm md:text-base">
            <p className="text-foreground/90">
              Настоящая политика конфиденциальности определяет порядок обработки и защиты
              персональных данных пользователей сайта (далее — Сайт), принадлежащего Обществу
              с ограниченной ответственностью «Камвек» (далее — Оператор).
            </p>

            <div className="bg-marble-light/60 rounded-lg p-5 text-sm space-y-1 border border-marble-vein/40">
              <p className="font-medium text-foreground">Реквизиты Оператора</p>
              <p>{CONTACTS.requisites.name}</p>
              <p>ИНН: {CONTACTS.requisites.inn} / КПП: {CONTACTS.requisites.kpp}</p>
              <p>ОГРН: {CONTACTS.requisites.ogrn}</p>
              <p>Юридический адрес: {CONTACTS.requisites.legalAddress}</p>
              <p>E-mail: <a href={CONTACTS.email.href} className="text-accent hover:underline">{CONTACTS.email.display}</a></p>
              <p>Телефон: <a href={CONTACTS.phones[0].href} className="text-accent hover:underline">{CONTACTS.phones[0].display}</a></p>
            </div>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              1. Общие положения
            </h2>
            <p>
              Оператор обрабатывает персональные данные в соответствии с Федеральным законом от
              27.07.2006 № 152-ФЗ «О персональных данных». Данные из формы заявки обрабатываем
              только после отдельного согласия. Текст — на странице{" "}
              <Link
                href="/soglasie-na-obrabotku-personalnyh-dannyh"
                className="text-accent hover:underline"
              >
                «Согласие на обработку персональных данных»
              </Link>
              .
            </p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              2. Какие данные мы собираем
            </h2>
            <p>
              При заполнении формы «Заказать звонок» и иных форм на Сайте мы можем запрашивать:
              имя, номер телефона, адрес электронной почты и иные сведения, необходимые для связи
              и оказания услуг.
            </p>
            <p>
              На сайте стоит Яндекс Метрика, счётчик 110069807. Счётчик использует cookie и
              вебвизор, чтобы собирать статистику визитов: сколько человек зашло и какие страницы
              открывали. Счётчик включается только после кнопки «Принять» в плашке на сайте.
            </p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              3. Цели обработки
            </h2>
            <p>
              Персональные данные используются для связи с пользователем, обработки заявок,
              консультаций и заключения договоров. Заявка с формы уходит на почту Яндекса и в
              Telegram. Telegram — сервис вне России, запросы идут на api.telegram.org.
            </p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              4. Защита данных
            </h2>
            <p>
              Оператор принимает необходимые организационные и технические меры для защиты
              персональных данных от неправомерного доступа, уничтожения, изменения или
              блокирования.
            </p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              5. Права пользователя
            </h2>
            <p>
              Пользователь вправе запросить доступ к своим персональным данным, их уточнение,
              блокирование или уничтожение, направив письменный запрос по адресу:{" "}
              <a href={CONTACTS.email.href} className="text-accent hover:underline">
                {CONTACTS.email.display}
              </a>
              .
            </p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              6. Изменения
            </h2>
            <p>
              Оператор вправе вносить изменения в настоящую политику. Актуальная версия всегда
              доступна на данной странице. Просмотр сайта согласием на обработку данных не
              считается.
            </p>

            <p className="mt-8 text-foreground/60 text-xs">
              {CONTACTS.requisites.name} — ОГРН {CONTACTS.requisites.ogrn}, ИНН {CONTACTS.requisites.inn}
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  );
}

