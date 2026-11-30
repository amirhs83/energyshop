"use client";

/**
 * Search interface — reference DOM: .search-dropdown.dropdown > input +
 * .dropdown-menu.dropdown-top panel (بازدید هفته products slider + hot searches).
 * Opens on input focus (Bootstrap dropdown pattern reimplemented with
 * focus + click-outside listeners; no fake autocomplete — documented).
 */

import { useEffect, useRef, useState } from "react";
import { homepage } from "@/data/homepage";
import { TomanUnit } from "@/components/common/PriceBlock";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";

export default function SearchBox() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div className="search-dropdown dropdown" ref={rootRef}>
      <input
        type="text"
        className="form-control search-field shadow-1 lts-05"
        name="search"
        placeholder="جستجوی سراسری ..."
        autoComplete="off"
        aria-label="جستجوی سراسری"
        onFocus={() => setOpen(true)}
      />
      {open ? (
        <div className="dropdown-menu dropdown-top shadow-1 show">
          <div className="history">
            <div className="title lts-05 mb-2">
              <i className="ri-eye-line me-2" /> محصولات پربازدید هفته
            </div>
            <div className="history-product-list">
              <SwiperSlider config={sliderConfigs.historyProducts} className="swiper-history-product-list">
                {homepage.navigation.historyProducts.map((p) => (
                  <div className="swiper-slide" key={p.title}>
                    <div className="sm-product-container">
                      <img src={p.image} alt={p.title} loading="lazy" />
                      <div>
                        <h4>
                          <a href={p.href ?? "#"}>{p.title}</a>
                        </h4>
                        <span>
                          {p.price} <TomanUnit small />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </SwiperSlider>
            </div>
            <hr />
            <div className="history-search">
              <div className="title lts-05 mb-2">
                <i className="ri-fire-line me-2 text-warning" /> بیشترین جستجو ها
              </div>
              <ul className="similar-search">
                {homepage.navigation.popularSearches.map((s) => (
                  <li key={s.text}>
                    <a href={s.href ?? "#"}>{s.text}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
