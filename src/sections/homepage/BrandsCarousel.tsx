/**
 * S16 — Brands carousel (.brands-widget) — 12 brand logos, SLD-16.
 * Header «برند ها» + notch subtitle «Our Brands».
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";

export default function BrandsCarousel() {
  const { headerTitle, subtitle, brands } = homepage.brands;
  return (
    <div id="component-202563" className="container" style={{ marginTop: 20, marginBottom: 25 }}>
      <div className="brands-widget swiper-brands-slider-container">
        <div className="brands-widget__header">
          <h2 className="brands-widget__title text-dark">{headerTitle}</h2>
        </div>
        <div className="brands-widget__box">
          <div className="brands-widget__notch">
            <span className="brands-widget__subtitle">{subtitle}</span>
          </div>
          <SwiperSlider config={sliderConfigs.brands} className="swiper swiper-brands-slider swiper-brands-slider-202563">
            {brands.map((brand) => (
              <div className="swiper-slide brands-widget__slide" key={brand.name}>
                <a className="brands-widget__item" href={brand.href ?? "#"}>
                  <span className="brands-widget__img-wrap">
                    <img className="brands-widget__img" src={brand.image} alt={brand.name} loading="lazy" />
                  </span>
                  <span className="brands-widget__name">{brand.name}</span>
                </a>
              </div>
            ))}
          </SwiperSlider>
        </div>
      </div>
    </div>
  );
}
