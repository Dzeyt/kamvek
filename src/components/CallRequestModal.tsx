"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACTS } from "@/data/contacts";

type Props = {
  open: boolean;
  onClose: () => void;
};

type YmFn = (counterId: number, method: "reachGoal", goal: string) => void;

function formatPhone(input: string): string {
  const digits = input.replace(/\D/g, "");

  // Нормализуем: убираем ведущую 7 или 8, берём максимум 10 цифр
  let local = digits;
  if (local.startsWith("7") || local.startsWith("8")) {
    local = local.slice(1);
  }
  local = local.slice(0, 10);

  if (local.length === 0) return digits.length > 0 ? "+7" : "";
  if (local.length <= 3) return `+7(${local}`;
  if (local.length <= 6) return `+7(${local.slice(0, 3)})${local.slice(3)}`;
  if (local.length <= 8) return `+7(${local.slice(0, 3)})${local.slice(3, 6)}-${local.slice(6)}`;
  return `+7(${local.slice(0, 3)})${local.slice(3, 6)}-${local.slice(6, 8)}-${local.slice(8, 10)}`;
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  let local = digits;
  if (local.startsWith("7") || local.startsWith("8")) local = local.slice(1);
  return local.length === 10;
}

export function CallRequestModal({ open, onClose }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [honeypot, setHoneypot] = useState(""); // Honeypot field
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const canSubmit = useMemo(() => {
    return name.trim().length > 0 && isValidPhone(phone) && consent && status !== "loading";
  }, [name, phone, consent, status]);

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = e.target.value;
    setName(val.length > 0 ? val.charAt(0).toUpperCase() + val.slice(1) : val);
  }

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPhone(formatPhone(e.target.value));
  }

  // Reset status on open
  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setConsent(false);
  }, [open]);

  // Lock body scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = ""; };
    }
    document.body.style.overflow = "";
  }, [open]);

  // Escape key
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  function resetForm() {
    setName("");
    setPhone("");
    setComment("");
    setHoneypot("");
    setConsent(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;

    if (honeypot) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          comment,
          page: window.location.pathname,
          website: honeypot,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      const ym = (window as Window & { ym?: YmFn }).ym;
      if (typeof ym === "function") {
        ym(110069807, "reachGoal", "form_submit");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            className="w-full max-w-lg rounded-xl overflow-hidden border border-marble-vein/40"
            style={{ boxShadow: "var(--shadow-lg)" }}
            initial={{ y: 8, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 8, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Тёмная шапка */}
            <div className="bg-background-dark px-6 py-5 flex items-center justify-between gap-4">
              <div>
                <h3
                  id="modal-title"
                  className="text-2xl font-semibold text-foreground-on-dark"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Заказать звонок
                </h3>
                <p className="text-sm text-foreground-on-dark/60 mt-1">
                  Мы свяжемся с вами в течение рабочего дня.
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-marble-vein/40 hover:border-white/40 text-foreground-on-dark/60 hover:text-foreground-on-dark transition-colors flex items-center justify-center shrink-0"
                aria-label="Закрыть"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Светлое тело с формой */}
            <div className="bg-surface text-foreground border-x border-b border-marble-vein/60 rounded-b-xl px-6 py-6">
              {status === "success" ? (
                <div className="text-center py-6">
                  <p
                    className="text-3xl font-semibold text-gradient mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Спасибо!
                  </p>
                  <p className="text-foreground-muted">
                    Заявка отправлена. Мы свяжемся с вами в течение рабочего дня.
                  </p>
                  <div className="mt-6 flex justify-center">
                    <button
                      className="px-5 py-3 rounded-md bg-accent text-foreground-on-dark hover:bg-accent-hover transition-colors"
                      onClick={() => { resetForm(); onClose(); }}
                    >
                      Закрыть
                    </button>
                  </div>
                </div>
              ) : status === "error" ? (
                <div className="text-center py-6">
                  <p
                    className="text-2xl font-semibold text-foreground mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Что-то пошло не так
                  </p>
                  <p className="text-foreground-muted mb-2">
                    Заявка не отправилась — попробуйте ещё раз или свяжитесь с нами напрямую:
                  </p>
                  <a
                    href={CONTACTS.phones[0].href}
                    className="inline-block text-accent font-semibold text-lg hover:underline"
                  >
                    {CONTACTS.phones[0].display}
                  </a>
                  <div className="mt-6 flex justify-center">
                    <button
                      className="px-5 py-3 rounded-md bg-accent text-foreground-on-dark hover:bg-accent-hover transition-colors"
                      onClick={() => setStatus("idle")}
                    >
                      Попробовать снова
                    </button>
                  </div>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                  <div className="space-y-1.5">
                    <label htmlFor="modal-name" className="text-sm text-foreground-muted">
                      Имя
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={handleNameChange}
                      className="w-full px-4 py-3 rounded-lg border border-marble-vein bg-background focus:outline-none focus:border-accent transition-colors"
                      placeholder="Ваше имя"
                      autoComplete="name"
                      autoCapitalize="words"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="modal-phone" className="text-sm text-foreground-muted">
                      Телефон
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={handlePhoneChange}
                      className="w-full px-4 py-3 rounded-lg border border-marble-vein bg-background focus:outline-none focus:border-accent transition-colors"
                      placeholder="+7(___) ___-__-__"
                      inputMode="tel"
                      autoComplete="tel"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="modal-comment" className="text-sm text-foreground-muted">
                      Комментарий
                    </label>
                    <textarea
                      id="modal-comment"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full px-4 py-3 rounded-md border border-marble-vein bg-background focus:outline-none focus:border-accent transition-colors min-h-[110px] resize-none"
                      placeholder="Коротко опишите задачу (необязательно)"
                    />
                  </div>

                  {/* Honeypot field — скрыто от людей, видно ботам */}
                  <div style={{ position: "absolute", left: "-9999px", opacity: 0, pointerEvents: "none" }} aria-hidden="true">
                    <label htmlFor="modal-website">Website</label>
                    <input
                      id="modal-website"
                      type="text"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="flex items-start gap-3 text-sm text-foreground-muted">
                    <input
                      id="modal-consent"
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-accent"
                    />
                    <span>
                      <label htmlFor="modal-consent" className="cursor-pointer">
                        Даю согласие на{" "}
                      </label>
                      <Link
                        href="/soglasie-na-obrabotku-personalnyh-dannyh"
                        className="text-accent hover:underline"
                        onClick={onClose}
                      >
                        обработку персональных данных
                      </Link>
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!canSubmit}
                    className="w-full px-6 py-4 rounded-md bg-accent text-foreground-on-dark hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-accent transition-colors"
                  >
                    {status === "loading" ? "Отправляем…" : "Отправить заявку"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
