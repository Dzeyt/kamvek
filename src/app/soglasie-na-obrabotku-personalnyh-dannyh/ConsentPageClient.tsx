"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CONTACTS } from "@/data/contacts";

export function ConsentPageClient() {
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
            Согласие на обработку персональных данных
          </h1>

          <div className="prose prose-neutral dark:prose-invert max-w-none text-foreground-muted space-y-6 text-sm md:text-base">
            <p className="text-foreground/90">
              Отправляя заявку на сайте, вы разрешаете {CONTACTS.requisites.name} обработать
              данные из этой формы.
            </p>

            <div className="bg-marble-light/60 rounded-lg p-5 text-sm space-y-1 border border-marble-vein/40">
              <p className="font-medium text-foreground">Оператор</p>
              <p>{CONTACTS.requisites.name}</p>
              <p>
                ИНН: {CONTACTS.requisites.inn} / КПП: {CONTACTS.requisites.kpp}
              </p>
              <p>ОГРН: {CONTACTS.requisites.ogrn}</p>
              <p>Юридический адрес: {CONTACTS.requisites.legalAddress}</p>
            </div>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Какие данные
            </h2>
            <p>Имя, телефон, комментарий и страница, с которой отправили заявку.</p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Зачем
            </h2>
            <p>Чтобы связаться с вами по заявке.</p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Куда уходит заявка
            </h2>
            <p>
              На почту Яндекса —{" "}
              <a href={CONTACTS.email.href} className="text-accent hover:underline">
                {CONTACTS.email.display}
              </a>{" "}
              — и в Telegram. Telegram — сервис вне России, запросы идут на api.telegram.org.
            </p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Срок
            </h2>
            <p>До отзыва согласия или пока заявка не закрыта.</p>

            <h2
              className="text-xl font-semibold text-foreground mt-8 mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Как отозвать
            </h2>
            <p>
              Напишите на{" "}
              <a href={CONTACTS.email.href} className="text-accent hover:underline">
                {CONTACTS.email.display}
              </a>
              . После письма не используем эти данные, чтобы связываться по заявке.
            </p>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
