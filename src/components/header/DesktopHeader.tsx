/**
 * C02 — Desktop header (.page-header.d-md-block.d-none).
 * Static (non-sticky) — matches sticky-step0/900 evidence.
 * Row 1: logo + user helpers / search + archive button.
 * Row 2: vertical menu (CSS hover mega menu) + main nav + contact.
 */

import { homepage } from "@/data/homepage";
import LogoLockup from "@/components/common/LogoLockup";
import SearchBox from "./SearchBox";

export default function DesktopHeader() {
  return (
    <div className="page-header d-md-block d-none">
      <div className="container">
        <div className="page-header--middle">
          <div className="row align-items-center justify-content-between">
            <div className="col-md-8 d-flex align-items-center">
              <div className="logo-container">
                <a className="logo" href="/" aria-label="جنرال انرژی">
                  <LogoLockup />
                </a>
              </div>
              <div className="search-container flex-grow-1">
                <form method="get" action="/products" role="search">
                  <SearchBox />
                  <button type="button" className="btn search-button--popular-search lts-1">
                    آرشیو محصولات <i className="ri-arrow-left-s-line" />
                  </button>
                </form>
              </div>
            </div>
            <div className="col-md-2 d-flex justify-content-end align-items-center">
              <div className="d-inline-flex justify-content-end align-items-center user-helpers">
                <div className="user-helper user-helper--day-night-switch">
                  <button type="button" aria-label="تغییر تم">
                    <i className="ri-moon-line" />
                  </button>
                </div>
                <div className="user-helper user-helper--user-account el-center">
                  <a className="user-helper--user-account-link el-center" href="/login">
                    <i className="ri-user-6-fill" />
                  </a>
                </div>
                <div className="user-helper user-helper--shoping-cart el-center">
                  <a className="user-helper--shoping-cart-link btn btn-primary lts-05" href="/cart">
                    سبد خرید
                    <div className="count-badage el-center">
                      <span>0</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="page-header--bottom">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center flex-grow-1">
              <div className="vertical-menu me-4">
                <a className="vertical-menu-title" href="/products">
                  <i className="ri-menu-4-line" /> دسته‌بندی ها
                </a>
                <div className="vertical-menu-items shadow-1">
                  <ul>
                    {homepage.navigation.verticalItems.map((item) => (
                      <li className="vertical-menu-item" key={item.text}>
                        <a className={item.children.length ? "with-child" : ""} href={item.href ?? "#"}>
                          {item.text}
                        </a>
                        {item.children.length ? (
                          <div className="mega-menu-items shadow-1">
                            <ul>
                              {item.children.map((child) => (
                                <li className="mega-menu-item" key={child.text}>
                                  <a className={child.children.length ? "with-child" : ""} href={child.href ?? "#"}>
                                    {child.text}
                                  </a>
                                  {child.children.length ? (
                                    <div className="mega-menu-final-items shadow-1">
                                      <ul>
                                        {child.children.map((f) => (
                                          <li className="mega-menu-final-item" key={f.text}>
                                            <a href={f.href ?? "#"}>{f.text}</a>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ) : null}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <ul className="nav">
                {homepage.navigation.mainNav.map((item) => (
                  <li key={item.text}>
                    <a className="lts-05" href={item.href ?? "#"}>
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="d-flex align-items-center">
              <div className="d-flex align-items-center phone-number">
                <a href="tel:0211234567">0211234567</a>
                <i className="ri-customer-service-2-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
