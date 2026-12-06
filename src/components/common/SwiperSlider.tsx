"use client";

/**
 * Shared Swiper 11 infrastructure for all 17 slider instances.
 *
 * - Configuration comes from src/config/sliders.ts (verbatim reference values).
 * - External prev/next controllers are wired via CSS selectors exactly like
 *   the reference (`.swiper-button-prev-<id>` buttons may live outside the
 *   swiper container — Swiper resolves selectors document-wide).
 * - External pagination containers (headers) are wired via `paginationEl`.
 * - RTL is inherited from <html dir="rtl"> (swiper-rtl is applied by Swiper).
 */

import { useEffect, useRef } from "react";
import Swiper from "swiper";
import { Autoplay, EffectFade, FreeMode, Navigation, Pagination } from "swiper/modules";
import type { SliderConfig } from "@/config/sliders";

export interface SwiperSliderProps {
  config: SliderConfig;
  /** extra class for the .swiper element (reference instance class) */
  className?: string;
  /** selector of external "previous" controller button */
  prevEl?: string;
  /** selector of external "next" controller button */
  nextEl?: string;
  /** selector of external pagination container (bullets appended inside) */
  paginationEl?: string;
  children: React.ReactNode;
}

export default function SwiperSlider({
  config,
  className,
  prevEl,
  nextEl,
  paginationEl,
  children,
}: SwiperSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const modules = [Autoplay, FreeMode];
    if (config.effect === "fade") modules.push(EffectFade);
    if (config.pagination || paginationEl) modules.push(Pagination);
    if (prevEl || nextEl) modules.push(Navigation);

    const instance = new Swiper(el, {
      modules,
      slidesPerView: config.slidesPerView,
      spaceBetween: config.spaceBetween ?? 0,
      loop: config.loop ?? false,
      speed: config.speed,
      freeMode: config.freeMode ?? false,
      grabCursor: config.grabCursor ?? false,
      autoplay:
        config.autoplayDelay && config.autoplayDelay > 0
          ? { delay: config.autoplayDelay, disableOnInteraction: false }
          : false,
      effect: config.effect,
      fadeEffect: config.fadeEffect,
      navigation:
        prevEl || nextEl
          ? {
              prevEl: prevEl as string,
              nextEl: nextEl as string,
            }
          : undefined,
      pagination:
        config.pagination || paginationEl
          ? {
              el: paginationEl ?? ".swiper-pagination",
              clickable: config.paginationClickable ?? false,
              ...(config.id === "SLD-07" ? { dynamicBullets: true, dynamicMainBullets: 1 } : {}),
            }
          : undefined,
      breakpoints: config.breakpoints as never,
    });

    return () => {
      instance.destroy(true, true);
    };
  }, []);

  return (
    <div
      className={`swiper ${className ?? ""}`}
      ref={containerRef}
      data-ssr-sizes=""
      style={
        {
          /* Pre-hydration slide sizing (mirrors Swiper's JS layout —
             prevents the stacked/squeezed FOUC before init). Numeric
             slidesPerView only; "auto" leaves slides at natural width. */
          ...(typeof config.slidesPerView === "number"
            ? {
                "--ssr-spv": config.slidesPerView,
                "--ssr-gap": `${config.spaceBetween ?? 0}px`,
              }
            : {}),
        } as React.CSSProperties
      }
    >
      <div className="swiper-wrapper">{children}</div>
      {!paginationEl && (config.pagination || false) ? <div className="swiper-pagination" /> : null}
      <span className="swiper-notification" aria-live="assertive" aria-atomic="true" />
    </div>
  );
}
