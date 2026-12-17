"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Script from "next/script";

const METRIKA_ID = 110069807;
const CONSENT_KEY = "kamvek-metrika-consent";

type Consent = "accepted" | "declined";
type ConsentState = Consent | "none" | "unknown";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function readConsent(): ConsentState {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    return "none";
  }
  return "none";
}

function readServerConsent(): ConsentState {
  return "unknown";
}

function storeConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    return;
  }
  listeners.forEach((listener) => listener());
}

function MetrikaScript() {
  return (
    <>
      <Script id="yandex-metrika" strategy="afterInteractive">
        {`
          (function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {
              if (document.scripts[j].src === r) { return; }
            }
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],
            k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

          ym(${METRIKA_ID}, 'init', {
            clickmap: true,
            trackLinks: true,
            accurateTrackBounce: true,
            webvisor: true,
            ecommerce: "dataLayer",
          });
        `}
      </Script>
      <noscript>
        <div>
          <img
            src={`https://mc.yandex.ru/watch/${METRIKA_ID}`}
            style={{ position: "absolute", left: "-9999px" }}
            alt=""
          />
        </div>
      </noscript>
    </>
  );
}

export function YandexMetrika() {
  const consent = useSyncExternalStore(subscribe, readConsent, readServerConsent);
  const showBanner = consent === "none";

  useEffect(() => {
    if (!showBanner) {
      document.documentElement.style.removeProperty("--consent-bar");
      return;
    }
    const bar = document.querySelector("[data-consent-bar]");
    if (!bar) return;
    const apply = () => {
      const height = `${bar.getBoundingClientRect().height}px`;
      document.documentElement.style.setProperty("--consent-bar", height);
      document.body.style.paddingBottom = height;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--consent-bar");
      document.body.style.paddingBottom = "";
    };
  }, [showBanner]);

  return (
    <>
      {consent === "accepted" ? <MetrikaScript /> : null}
      {showBanner ? (
        <aside
          data-consent-bar
          className="fixed inset-x-0 bottom-0 z-40 border-t border-marble-vein bg-surface"
          aria-label="Согласие на Яндекс Метрику"
        >
          <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
            <p className="text-sm leading-snug text-foreground-muted">
              Мы используем cookie, чтобы собирать статистику посещений в Яндекс Метрике.{" "}
              <Link
                href="/politika-konfidencialnosti"
                className="underline underline-offset-2 hover:text-foreground"
              >
                Политика конфиденциальности
              </Link>
            </p>
            <div className="flex gap-2 sm:shrink-0">
              <button
                type="button"
                onClick={() => storeConsent("accepted")}
                className="flex-1 rounded-md border border-accent px-4 py-2 text-sm text-accent hover:bg-accent/5 sm:flex-none sm:py-1.5"
              >
                Принять
              </button>
              <button
                type="button"
                onClick={() => storeConsent("declined")}
                className="flex-1 rounded-md border border-accent px-4 py-2 text-sm text-accent hover:bg-accent/5 sm:flex-none sm:py-1.5"
              >
                Отказаться
              </button>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}
