/**
 * C18 — Site footer (footer.ft-footer).
 * Structure from 99-footer.html: ft-toprow (scroll-top + phone + logo +
 * slogan), ft-card with 5 columns (3/2/2/2/3) + newsletter + trust
 * badges, apps divider, bottom (copyright + 4 social icons).
 */

import { homepage } from "@/data/homepage";

export default function SiteFooter() {
  const { about, address, slogan, phone, columns, badges, socials } = homepage.footer;
  return (
    <footer className="ft-footer" dir="rtl">
      <div className="ft-wrap">
        <div className="ft-toprow">
          <div className="ft-tab">
            <button type="button" className="ft-up" aria-label="Scroll to top">
              <i className="ri-arrow-up-s-line" />
            </button>
            <a href="tel:0211234567" className="ft-phone">
              <span className="ft-phone__icon">
                <i className="ri-customer-service-2-fill" />
              </span>
              <span className="ft-phone__num" dir="ltr">
                0211234567
              </span>
            </a>
          </div>
          <div className="ft-head">
            <span className="ft-halo" />
            <div className="ft-brand">
              <a className="ft-logo" href="/">
                <img src={homepage.logo} alt="فروشگاه اینترنتی ویماشاپ" />
              </a>
              <span className="divider" />
              <span className="ft-slogan">{slogan}</span>
            </div>
          </div>
        </div>

        <div className="ft-card">
          <div className="row g-4 ft-cols">
            <div className="col-12 col-lg-3">
              <div className="ft-title">
                <i className="ri-information-line" />
                <span>فروشگاه اینترنتی ویماشاپ</span>
              </div>
              <p className="ft-about ft-about--clamp">{about}</p>
              <button type="button" className="ft-toggle">
                بیشتر <i className="ri-arrow-down-s-line" />
              </button>
              <p className="mt-3 lh-25 address-text mb-0">
                <span className="fw-bold text-dark">نشانی: </span>
                {address.replace("نشانی:", "").trim()}
              </p>
            </div>

            {columns
              .filter((col) => col.links.length > 0)
              .map((col) => (
                <div
                  className={
                    col.title === "همراه با ما"
                      ? "col-12 col-md-4 col-lg-2"
                      : "col-6 col-md-4 col-lg-2"
                  }
                  key={col.title}
                >
                  <div className="ft-title">
                    <i className={col.icon ?? "ri-menu-4-line"} />
                    <span>{col.title}</span>
                  </div>
                  <ul className="ft-links">
                    {col.links.map((link) => (
                      <li key={`${col.title}-${link.text}`}>
                        <a href={link.href ?? "#"}>{link.text}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            <div className="col-12 col-lg-3">
              <div className="ft-title ft-title--top">
                <i className="ri-chat-1-line" />
                <span>در خبرنامه عضو شوید</span>
              </div>
              <form className="ft-nl" action="#" method="post">
                <input className="ft-nl__input" name="email_or_phone" placeholder="ایمیل یا شماره همراه" />
                <button className="ft-nl__btn" type="submit">
                  عضویت <i className="ri-arrow-left-s-line" />
                </button>
              </form>
              <div className="ft-perm">
                <div className="ft-perm__title">
                  <i className="ri-shield-check-line" />
                  <span>مجوز های فروشگاه</span>
                </div>
                <div className="ft-perm__logos">
                  {badges.map((badge) => (
                    <div className="ft-perm__box" key={badge.image}>
                      <img src={badge.image} alt={badge.alt} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="ft-apps mt-5 mb-3">
            <span className="ft-apps__line" />
          </div>

          <div className="ft-bottom">
            <span className="copyright ft-copy lts-05">
              تمامی حقوق برای ویماشاپ محفوظ است - توسعه توسط{" "}
              <a className="link ft-copy__link" href="/">
                ویماشاپ
              </a>
            </span>
            <ul className="ft-social">
              {socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener" aria-label={socialLabel(s.href)}>
                    <i className={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

function socialLabel(href: string): string {
  if (href.includes("instagram")) return "Instagram";
  if (href.includes("telegram")) return "Telegram";
  if (href.includes("x.com")) return "X";
  if (href.includes("facebook")) return "Facebook";
  return "social";
}
