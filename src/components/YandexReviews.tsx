import { CONTACTS } from "@/data/contacts";

const WIDGET_SRC = `https://yandex.ru/maps-reviews-widget/${CONTACTS.yandex.orgId}?comments`;
const BADGE_SRC = `https://yandex.ru/sprav/widget/rating-badge/${CONTACTS.yandex.orgId}?type=rating`;

/**
 * Официальный виджет отзывов Яндекс Карт.
 * Ширина 300–760 px, высота от 500 px — иначе Яндекс обрезает блок.
 */
export function YandexReviews() {
  return (
    <div className="mx-auto w-full max-w-[760px]">
      <div className="relative -mx-4 h-[720px] overflow-hidden sm:mx-0 sm:h-[800px]">
        <iframe
          title="Отзывы о Камвек на Яндекс Картах"
          src={WIDGET_SRC}
          loading="lazy"
          className="h-full w-full rounded-lg border border-[#e6e6e6] bg-white"
        />
        <a
          href={CONTACTS.yandex.cardUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-2 left-0 block w-full overflow-hidden text-ellipsis whitespace-nowrap px-4 text-center text-[10px] leading-[14px] text-[#b3b3b3] no-underline"
        >
          Камвек на карте Воскресенска — Яндекс Карты
        </a>
      </div>
    </div>
  );
}

/** Бейдж рейтинга Яндекс Карт, 150×50 px. Тёмная тема — для тёмного фона. */
export function YandexRatingBadge({
  className = "",
  theme = "light",
}: {
  className?: string;
  theme?: "light" | "dark";
}) {
  const src = theme === "dark" ? `${BADGE_SRC}&theme=dark` : BADGE_SRC;
  return (
    <iframe
      title="Рейтинг Камвек на Яндекс Картах"
      src={src}
      width={150}
      height={50}
      scrolling="no"
      loading={theme === "dark" ? "lazy" : undefined}
      className={`block h-[50px] w-[150px] shrink-0 border-0 ${className}`}
    />
  );
}
