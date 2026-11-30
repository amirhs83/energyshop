"use client";

/**
 * C20 — Floating support button (.support-floating-button).
 * 58×58 desktop / 55×55 mobile, fixed right 28/20px bottom, z-9999.
 * Panel with contact links (reference placeholder numbers preserved).
 */

import { useState } from "react";

export default function FloatingSupportButton() {
  const [active, setActive] = useState(false);

  return (
    <div className="support-floating-button">
      <div className={`support-message${active ? " visible" : ""}`}>
        <i className="ri-customer-service-fill" />
        <span>پشتیبانی آنلاین</span>
      </div>
      <button
        type="button"
        className={active ? "active" : ""}
        aria-expanded={active}
        aria-label="پشتیبانی آنلاین"
        onClick={() => setActive((a) => !a)}
      >
        <i className="ri-customer-service-fill" />
      </button>
      <div className={`panel${active ? " active" : ""}`}>
        <ul>
          <li className="lts-05">
            <a href="tel:0999999999999">تلفن همراه</a>
            <i className="ri-arrow-left-double-line" />
          </li>
          <li className="lts-05">
            <a href="tel:0999999999999">تلفن ثابت</a>
            <i className="ri-arrow-left-double-line" />
          </li>
          <li className="lts-05">
            <a href="https://t.me/0999999999999" target="_blank" rel="noopener noreferrer">
              پشتیبانی تلگرام
            </a>
            <i className="ri-arrow-left-double-line" />
          </li>
          <li className="lts-05">
            <a href="https://wa.me/0999999999999" target="_blank" rel="noopener noreferrer">
              پشتیبانی واتساپ
            </a>
            <i className="ri-arrow-left-double-line" />
          </li>
        </ul>
      </div>
    </div>
  );
}
