/**
 * C19 — Mobile bottom navigation (fixed bottom, ≤767 only).
 * Items in DOM order: مجله / دسته‌بندی / خانه (active) / سبد خرید /
 * ناحیه کاربری — active styling via CSS li.active (primary pill).
 */

export default function MobileBottomNavigation() {
  return (
    <section className="bottom-navigation-bar d-block d-md-none">
      <div className="bottom-navigation">
        <ul>
          <li className="">
            <a href="/blog">
              <i className="ri-blogger-line" />
              <span>مجله</span>
            </a>
          </li>
          <li className="">
            <a href="/categories">
              <i className="ri-apps-2-line" />
              <span>دسته‌بندی</span>
            </a>
          </li>
          <li className="active">
            <a href="/" aria-current="page">
              <i className="ri-home-6-line" />
              <span>خانه</span>
            </a>
          </li>
          <li className="">
            <a href="/cart">
              <i className="ri-shopping-basket-line" />
              <span>سبد خرید</span>
            </a>
          </li>
          <li className="">
            <a href="/user/dashboard">
              <i className="ri-user-smile-line" />
              <span>ناحیه کاربری</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
