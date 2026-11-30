"use client";

/**
 * C03 — Mobile header (.page-header-responsive.d-md-none, h=115).
 * Hamburger opens the .dropdown-menu (NOT a drawer) — 160×257.5,
 * translateY(42px), r18, below the button, per mobile-navigation-panel.
 * Click-outside closes (Bootstrap dropdown equivalent).
 */

import { useEffect, useRef, useState } from "react";
import { homepage } from "@/data/homepage";
import SearchBox from "./SearchBox";

export default function MobileHeader() {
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
    <div className="page-header-responsive d-md-none pb-2">
      <div className="page-header-responsive-row mb-2 pb-1">
        <div className="d-flex align-items-center">
          <div className="navigation-container dropdown" ref={rootRef}>
            <a
              className="navigation-container--icon el-center shadow-1"
              href="#"
              role="button"
              aria-expanded={open}
              aria-controls="mobile-main-menu"
              aria-label="منوی اصلی"
              onClick={(e) => {
                e.preventDefault();
                setOpen((o) => !o);
              }}
            >
              <i className="ri-menu-3-line" />
            </a>
            {open ? (
              <ul className="dropdown-menu shadow-1 show" id="mobile-main-menu">
                {homepage.navigation.mainNav.map((item) => (
                  <li key={item.text}>
                    <a className="dropdown-item lts-05" href={item.href ?? "#"} onClick={() => setOpen(false)}>
                      {item.text}
                    </a>
                  </li>
                ))}
                <li>
                  <div className="d-flex align-items-center dropdown-item">
                    <div className="d-flex align-items-center phone-number">
                      <a href="tel:0211234567">0211234567</a>
                      <i className="ri-customer-service-2-fill" />
                    </div>
                  </div>
                </li>
              </ul>
            ) : null}
          </div>
          <a className="logo" href="/" aria-label="فروشگاه اینترنتی ویماشاپ">
            <img src={homepage.logo} alt="فروشگاه اینترنتی ویماشاپ" />
          </a>
        </div>
        <div className="d-flex user-helpers">
          <div className="d-flex align-items-center user-helper--day-night-switch user-helper">
            <button type="button" aria-label="تغییر تم">
              <i className="ri-moon-line" />
            </button>
          </div>
          <div className="user-helper user-helper--user-account el-center">
            <a className="user-helper--user-account-link el-center" href="/login" aria-label="ناحیه کاربری">
              <i className="ri-user-6-fill" />
            </a>
          </div>
          <div className="d-flex align-items-center user-helper-cart user-helper">
            <a className="user-helper--shoping-cart-link lts-05" href="/cart" aria-label="سبد خرید، 0 کالا">
              <i className="ri-shopping-cart-line" />
              <div className="count-badage el-center">
                <span>0</span>
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className="page-header-responsive-row">
        <div className="search-container flex-grow-1">
          <form method="get" action="/products" role="search">
            <SearchBox />
            <button type="button" className="btn search-button--popular-search lts-1">
              آرشیو محصولات <i className="ri-arrow-left-s-line" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
