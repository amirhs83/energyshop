/**
 * S01 — Main hero slider (3 fade slides, loop, 7000ms, pagination bullets)
 * + instant offers panel (V6).
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";
import SmProductList from "@/components/products/small-list/SmProductList";

export default function HeroSection() {
  const { instantOffers } = homepage;
  return (
    <div id="component-335511" className="container" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="row">
        <div className="col-lg-8 swiper-container mb-3 mb-lg-0">
          <SwiperSlider
            config={sliderConfigs.hero}
            className="swiper-main-slider swiper-main-slider-type-3 swiper-main-slider-335511"
          >
            {homepage.heroSlides.map((slide) => (
              <div className="swiper-slide" key={slide.alt}>
                <a href={slide.href ?? "/products"} aria-label={slide.alt} />
                <div className="image" style={{ backgroundImage: `url("${slide.image}")` }} />
                <img src={slide.image} alt={slide.alt} className="d-none" />
              </div>
            ))}
          </SwiperSlider>
        </div>
        <SmProductList
          title={instantOffers.title}
          subtitle={instantOffers.subtitle}
          moreHref={instantOffers.moreHref}
          products={[...instantOffers.products]}
        />
      </div>
    </div>
  );
}
