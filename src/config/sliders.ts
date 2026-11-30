/**
 * VimaShop slider configurations — verbatim from
 * vimashop-architecture/configuration/slider-configurations.json.
 * 17 Swiper 11 instances; values left "unset" in the reference keep
 * Swiper defaults (represented here as undefined / omitted params).
 */

export interface SliderBreakpoint {
  slidesPerView: number;
  spaceBetween?: number;
}

export interface SliderConfig {
  id: string;
  ref: string;
  slidesPerView: number | "auto";
  spaceBetween?: number;
  loop?: boolean;
  autoplayDelay?: number | false;
  speed?: number;
  effect?: "slide" | "fade";
  fadeEffect?: { crossFade: boolean };
  pagination?: boolean;
  paginationClickable?: boolean;
  grabCursor?: boolean;
  freeMode?: boolean;
  breakpoints?: Record<string, SliderBreakpoint>;
}

const globals = {
  speed: 300,
  freeMode: true,
  autoplayDisableOnInteraction: false,
  navigation: false,
  scrollbar: false,
};

function bp(map: Record<string, SliderBreakpoint> | null): Record<string, SliderBreakpoint> | undefined {
  return map ?? undefined;
}

export const sliderConfigs = {
  /* SLD-00 / SLD-01 — hidden search-history widgets */
  historyProducts: {
    id: "SLD-00",
    ref: "swiper-history-product-list",
    slidesPerView: "auto",
    spaceBetween: 10,
    loop: false,
    autoplayDelay: 3000,
    ...globals,
  } as SliderConfig,

  /* SLD-02 — stories */
  stories: {
    id: "SLD-02",
    ref: "swiper-stories-slider",
    slidesPerView: 12,
    spaceBetween: 0,
    loop: false,
    autoplayDelay: 3000,
    breakpoints: bp({
      "120": { slidesPerView: 3, spaceBetween: 0 },
      "350": { slidesPerView: 4, spaceBetween: 0 },
      "480": { slidesPerView: 5, spaceBetween: 0 },
      "610": { slidesPerView: 6, spaceBetween: 0 },
      "768": { slidesPerView: 7, spaceBetween: 0 },
      "992": { slidesPerView: 9, spaceBetween: 0 },
      "1100": { slidesPerView: 11, spaceBetween: 0 },
      "1200": { slidesPerView: 12, spaceBetween: 0 },
      "1300": { slidesPerView: 13, spaceBetween: 0 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-05 — hero */
  hero: {
    id: "SLD-05",
    ref: "swiper-main-slider",
    slidesPerView: 1,
    spaceBetween: 0,
    loop: true,
    autoplayDelay: 7000,
    effect: "fade",
    fadeEffect: { crossFade: true },
    pagination: true,
    paginationClickable: true,
    ...globals,
  } as SliderConfig,

  /* SLD-06 / SLD-11 / SLD-13 — amazing offers (shared params, 3 instances) */
  amazing: {
    id: "SLD-06",
    ref: "swiper-amazing-product-slider",
    slidesPerView: 6,
    spaceBetween: 0,
    loop: true,
    autoplayDelay: 15000,
    breakpoints: bp({
      "120": { slidesPerView: 1, spaceBetween: 0 },
      "360": { slidesPerView: 2, spaceBetween: 0 },
      "530": { slidesPerView: 3, spaceBetween: 0 },
      "768": { slidesPerView: 4, spaceBetween: 0 },
      "992": { slidesPerView: 5, spaceBetween: 0 },
      "1250": { slidesPerView: 6, spaceBetween: 0 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-07 — categories */
  categories: {
    id: "SLD-07",
    ref: "swiper-categories-slider",
    slidesPerView: 10,
    spaceBetween: 15,
    loop: false,
    autoplayDelay: 10000,
    breakpoints: bp({
      "120": { slidesPerView: 2, spaceBetween: 5 },
      "320": { slidesPerView: 4, spaceBetween: 8 },
      "540": { slidesPerView: 5, spaceBetween: 10 },
      "768": { slidesPerView: 6, spaceBetween: 10 },
      "992": { slidesPerView: 7, spaceBetween: 15 },
      "1200": { slidesPerView: 9, spaceBetween: 15 },
      "1250": { slidesPerView: 10, spaceBetween: 15 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-08 — related grid #1 (روغن موتور) */
  relatedGrid1: {
    id: "SLD-08",
    ref: "swiper-related-product-slider",
    slidesPerView: 6,
    spaceBetween: 3,
    loop: true,
    autoplayDelay: 8000,
    breakpoints: bp({
      "120": { slidesPerView: 1, spaceBetween: 1 },
      "360": { slidesPerView: 2, spaceBetween: 3 },
      "600": { slidesPerView: 3, spaceBetween: 3 },
      "768": { slidesPerView: 4, spaceBetween: 3 },
      "992": { slidesPerView: 5, spaceBetween: 3 },
      "1205": { slidesPerView: 6, spaceBetween: 3 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-14 — related grid #2 (هدلایت) */
  relatedGrid2: {
    id: "SLD-14",
    ref: "swiper-related-product-slider",
    slidesPerView: 6,
    spaceBetween: 3,
    loop: true,
    autoplayDelay: 8000,
    breakpoints: bp({
      "120": { slidesPerView: 1, spaceBetween: 1 },
      "360": { slidesPerView: 2, spaceBetween: 3 },
      "600": { slidesPerView: 3, spaceBetween: 3 },
      "768": { slidesPerView: 4, spaceBetween: 3 },
      "992": { slidesPerView: 5, spaceBetween: 3 },
      "1205": { slidesPerView: 6, spaceBetween: 3 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-09 — smart products */
  smart: {
    id: "SLD-09",
    ref: "swiper-smart-product-slider",
    slidesPerView: 3,
    spaceBetween: 18,
    loop: true,
    autoplayDelay: 8000,
    breakpoints: bp({
      "120": { slidesPerView: 1, spaceBetween: 15 },
      "600": { slidesPerView: 1, spaceBetween: 15 },
      "768": { slidesPerView: 2, spaceBetween: 15 },
      "992": { slidesPerView: 3, spaceBetween: 18 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-10 — timed offers (rp-* secondary slider) */
  timedOffers: {
    id: "SLD-10",
    ref: "swiper-related-product-slider-487291",
    slidesPerView: 9.5,
    spaceBetween: 22,
    loop: false,
    autoplayDelay: 8000,
    grabCursor: true,
    breakpoints: bp({
      "120": { slidesPerView: 2.5, spaceBetween: 8 },
      "340": { slidesPerView: 3.5, spaceBetween: 8 },
      "576": { slidesPerView: 4.5, spaceBetween: 12 },
      "768": { slidesPerView: 5.5, spaceBetween: 16 },
      "992": { slidesPerView: 7.5, spaceBetween: 18 },
      "1200": { slidesPerView: 9.5, spaceBetween: 22 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-12 — single product slider */
  singleProduct: {
    id: "SLD-12",
    ref: "swiper-related-product-slider",
    slidesPerView: 5,
    spaceBetween: 15,
    loop: true,
    autoplayDelay: 8000,
    breakpoints: bp({
      "120": { slidesPerView: 1, spaceBetween: 1 },
      "350": { slidesPerView: 2, spaceBetween: 5 },
      "550": { slidesPerView: 2, spaceBetween: 5 },
      "768": { slidesPerView: 3, spaceBetween: 5 },
      "992": { slidesPerView: 4, spaceBetween: 10 },
      "1205": { slidesPerView: 5, spaceBetween: 15 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-15 — blog articles */
  blog: {
    id: "SLD-15",
    ref: "swiper-normal-article-slider",
    slidesPerView: 4,
    spaceBetween: 17,
    loop: true,
    autoplayDelay: 8000,
    breakpoints: bp({
      "120": { slidesPerView: 1, spaceBetween: 15 },
      "600": { slidesPerView: 2, spaceBetween: 15 },
      "768": { slidesPerView: 3, spaceBetween: 16 },
      "992": { slidesPerView: 4, spaceBetween: 17 },
    }),
    ...globals,
  } as SliderConfig,

  /* SLD-16 — brands */
  brands: {
    id: "SLD-16",
    ref: "swiper-brands-slider",
    slidesPerView: 7,
    spaceBetween: 0,
    loop: true,
    autoplayDelay: 10000,
    breakpoints: bp({
      "120": { slidesPerView: 2 },
      "320": { slidesPerView: 3 },
      "540": { slidesPerView: 4 },
      "768": { slidesPerView: 5 },
      "992": { slidesPerView: 6 },
      "1200": { slidesPerView: 7 },
    }),
    ...globals,
  } as SliderConfig,
} as const;

export type SliderConfigKey = keyof typeof sliderConfigs;
