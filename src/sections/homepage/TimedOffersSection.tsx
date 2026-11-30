/**
 * S08 — Timed instant offers (rp-* widget, component-487291).
 * Header: title + more arrow link. Slider SLD-10 (9.5 per view @1200).
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";


export default function TimedOffersSection() {
  const { containerId, title, moreHref, products } = homepage.timedOffers;
  const splitPrice = (text: string): [string, string | null] => {
    const parts = text.split(" ");
    return [parts[0], parts.length > 1 ? parts.slice(1).join(" ") : null];
  };
  return (
    <div id={containerId} className="container" style={{ marginTop: 20, marginBottom: 35 }}>
      <div className="rp-section">
        <div className="rp-header">
          <h2 className="rp-title">
            <i className="ri-list-check-2" /> {title}
          </h2>
          <a className="rp-more" aria-label="بیشتر" href={moreHref ?? "#"}>
            <i className="ri-arrow-left-line" />
          </a>
        </div>
        <SwiperSlider
          config={sliderConfigs.timedOffers}
          className="swiper swiper-related-product-slider-487291"
        >
          {products.map((product) => {
            const nowRaw = product.prices.find((p) => p.cls.includes("rp-price-now"))?.text ?? "";
            const oldRaw = product.prices.find((p) => p.cls.includes("rp-price-old"))?.text ?? "";
            const [nowNum, nowUnit] = splitPrice(nowRaw);
            return (
              <div className="swiper-slide" key={product.title}>
                <div className="rp-item">
                  <div className="rp-box">
                    {product.discountPercent ? (
                      <div className="rp-discount">
                        {product.discountPercent}
                        <i className="ri-percent-fill" />
                      </div>
                    ) : null}
                    {product.colors.length ? (
                      <ul className="rp-colors">
                        {product.colors.map((c, i) => (
                          <li key={`${c.value}-${i}`} title={c.title} style={{ backgroundColor: c.value }} />
                        ))}
                      </ul>
                    ) : null}
                    {product.image ? <img src={product.image} alt={product.title} loading="lazy" /> : null}
                    {product.rating ? (
                      <span className="rp-rating">
                        {product.rating} <i className="ri-star-fill" />
                      </span>
                    ) : null}
                  </div>
                  <h3 className="rp-product-title">
                    <a title={product.title} href={product.url ?? "#"}>
                      {product.title}
                    </a>
                  </h3>
                  <div className="rp-prices">
                    <span className="rp-price-now">
                      {nowNum}
                      {nowUnit ? <small>{nowUnit}</small> : null}
                    </span>
                    <span className="rp-price-old">{oldRaw}</span>
                  </div>
                  <a className="rp-link" aria-label={product.title} href={product.url ?? "#"} />
                </div>
              </div>
            );
          })}
        </SwiperSlider>
      </div>
    </div>
  );
}
