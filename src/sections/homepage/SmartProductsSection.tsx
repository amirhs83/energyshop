/**
 * S07 — Smart products (.smart-product-container).
 * Slides are full cards: .smart-product--card > header (title/desc + more)
 * + .smart-product--section with 4 product-square tiles.
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";
import SmartProductTile from "@/components/products/smart/SmartProductTile";

export default function SmartProductsSection() {
  return (
    <div id="component-588972" className="container smart-product-container" style={{ marginTop: 20, marginBottom: 20 }}>
      <div className="smart-product--card">
        <SwiperSlider
          config={sliderConfigs.smart}
          className="swiper-smart-product-slider swiper-smart-product-slider-588972"
        >
          {homepage.smartGroups.map((group) => (
            <div className="swiper-slide card" key={group.title}>
              <div className="smart-product--header d-flex align-items-start justify-content-between">
                <div>
                  <div className="smart-product--title mb-0">{group.title}</div>
                  <span className="smart-product--description lts-05">{group.description}</span>
                </div>
                <a className="text-white bg-primary badge link fs-9 shadow-primary" href={group.moreHref ?? "#"}>
                  بیشتر
                </a>
              </div>
              <div className="smart-product--section">
                {group.products.map((product) => (
                  <SmartProductTile key={product.title} product={product} />
                ))}
              </div>
            </div>
          ))}
        </SwiperSlider>
      </div>
    </div>
  );
}
