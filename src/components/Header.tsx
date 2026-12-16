"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallRequestModal } from "@/components/CallRequestModalContext";
import { CONTACTS } from "@/data/contacts";

const HEADER_PHONES = CONTACTS.phones.slice(0, 2);

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.82.37 1.6.72 2.33a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.73-1.28a2 2 0 0 1 2.11-.45c.73.35 1.51.6 2.33.72A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

type NavItem = {
  href: string;
  label: string;
};

const NAV: NavItem[] = [
  { href: "/", label: "Главная" },
  { href: "/uslugi", label: "Услуги" },
  { href: "/katalog-kamnya", label: "Каталог камня" },
  { href: "/portfolio", label: "Портфолио" },
  { href: "/o-kompanii", label: "О компании" },
  { href: "/kontakty", label: "Контакты" },
];

export function Header() {
  const pathname = usePathname();
  const { open } = useCallRequestModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMobileOpen(false);
  }

  const activeHref = useMemo(() => {
    // simple active matching: exact for "/", prefix for others
    if (pathname === "/") return "/";
    const found = NAV.find((x) => x.href !== "/" && pathname?.startsWith(x.href));
    return found?.href ?? null;
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-marble-vein">
        <div className="container h-[var(--header-height)] flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-[72px] h-[72px] relative overflow-hidden">
              <Image
                src="/logo/logo-primary.jpg"
                alt="КАМВЕК"
                fill
                sizes="72px"
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <div
                className="text-xl font-semibold text-foreground"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                КАМВЕК
              </div>
              <div className="text-xs text-foreground-muted -mt-0.5 whitespace-nowrap">
                Натуральный камень
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden header:flex items-center gap-5">
            {NAV.map((item) => {
              const isActive = item.href === activeHref;
              const isCurrent = pathname === item.href;
              const className = isActive
                ? "relative text-sm text-foreground whitespace-nowrap after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-accent"
                : "text-sm text-foreground-muted hover:text-foreground transition-colors whitespace-nowrap";
              if (isCurrent) {
                return (
                  <span
                    key={item.href}
                    className={`${className} cursor-default`}
                    aria-current="page"
                  >
                    {item.label}
                  </span>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={className}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden header:flex flex-col justify-center gap-0.5">
              {HEADER_PHONES.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex items-center justify-end gap-2 text-[13px] leading-tight text-foreground hover:text-accent transition-colors whitespace-nowrap tabular-nums tracking-wide"
                >
                  <PhoneIcon className="w-3.5 h-3.5 shrink-0 text-accent" />
                  {phone.display}
                </a>
              ))}
            </div>

          {/* Mobile burger */}
          <button
            className="header:hidden relative w-9 h-9 flex items-center justify-center"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={mobileOpen}
          >
            <span
              className={clsx(
                "absolute block h-[1.5px] w-5 bg-foreground transition-all duration-300 origin-center",
                mobileOpen ? "rotate-45" : "-translate-y-[7px]"
              )}
            />
            <span
              className={clsx(
                "absolute block h-[1.5px] bg-foreground transition-all duration-300 origin-center",
                mobileOpen ? "w-0 opacity-0" : "w-5 opacity-100"
              )}
            />
            <span
              className={clsx(
                "absolute block h-[1.5px] w-5 bg-foreground transition-all duration-300 origin-center",
                mobileOpen ? "-rotate-45" : "translate-y-[7px]"
              )}
            />
          </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="header:hidden">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 top-[var(--header-height)] bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-[var(--header-height)] right-0 bottom-0 w-full max-w-full min-[440px]:max-w-sm bg-background-dark text-foreground-on-dark z-50 flex flex-col shadow-[var(--shadow-lg)] border-l border-marble-vein/40"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.32, 0, 0.67, 0] }}
            >
              <nav className="flex-1 overflow-y-auto px-6 pt-8 pb-4 flex flex-col gap-1">
                {NAV.map((item, i) => {
                  const isActive = item.href === activeHref;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.05, duration: 0.25 }}
                    >
                      {pathname === item.href ? (
                        <span
                          className="block px-3 py-3.5 text-lg font-medium text-foreground-on-dark border-b border-marble-vein/30 cursor-default"
                          style={{ fontFamily: "var(--font-heading)" }}
                          aria-current="page"
                        >
                          {item.label}
                        </span>
                      ) : (
                        <Link
                          href={item.href}
                          className={
                            isActive
                              ? "block px-3 py-3.5 text-lg font-medium text-foreground-on-dark border-b border-marble-vein/30 transition-colors"
                              : "block px-3 py-3.5 text-lg text-foreground-on-dark/60 hover:text-foreground-on-dark border-b border-marble-vein/20 transition-colors"
                          }
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {item.label}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              <div className="px-6 py-6 border-t border-marble-vein/30">
                <div className="mb-4 flex flex-col items-center gap-2">
                  {HEADER_PHONES.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="flex items-center justify-center gap-2 text-lg text-foreground-on-dark"
                    >
                      <PhoneIcon className="w-5 h-5" />
                      {phone.display}
                    </a>
                  ))}
                </div>
                <button
                  onClick={() => { open(); setMobileOpen(false); }}
                  className="w-full px-5 py-4 rounded-md bg-accent text-foreground-on-dark hover:bg-accent-hover transition-colors font-medium"
                >
                  Заказать звонок
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

