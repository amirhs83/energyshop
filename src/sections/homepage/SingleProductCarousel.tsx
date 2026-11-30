/**
 * S11 — Single product slider (.single-product-slider, «لوازم مکانیکی»).
 * Header with title + divider + more + prev/next controller (SLD-12).
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";
import SingleProductCard from "@/components/products/single-slider/SingleProductCard";

export default function SingleProductCarousel() {
  const { title, moreHref, products, sliderRef } = homepage.singleProductSlider;
  return (
    <div id="component-672837" className="container" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="single-product-slider">
        <div className="row">
          <div className="col-12">
            <div className="single-product-slider--header d-flex align-items-end justify-content-between mb-2 mt-2">
              <div className="d-flex align-items-center">
                <div className="related-product-title lts-05">{title}</div>
                <span className="divider" />
                <a className="product-list-header--more lts-05 fs-9" href={moreHref ?? "#"}>
                  بیشتر
                </a>
              </div>
              <div className="swiper-slider-controller d-flex el-center shadow-primary">
                <div
                  className={`swiper-button-prev swiper-button-prev-${sliderRef}`}
                  role="button"
                  aria-label="اسلاید قبلی"
                  tabIndex={0}
                />
                <span>|</span>
                <div
                  className={`swiper-button-next swiper-button-next-${sliderRef}`}
                  role="button"
                  aria-label="اسلاید بعدی"
                  tabIndex={0}
                />
              </div>
            </div>
            <SwiperSlider
              config={sliderConfigs.singleProduct}
              className={`swiper swiper-related-product-slider swiper-related-product-slider-${sliderRef}`}
              prevEl={`.swiper-button-prev-${sliderRef}`}
              nextEl={`.swiper-button-next-${sliderRef}`}
            >
              {products.map((product) => (
                <div className="swiper-slide" key={product.title}>
                  <SingleProductCard product={product} />
                </div>
              ))}
            </SwiperSlider>
          </div>
        </div>
      </div>
    </div>
  );
}
