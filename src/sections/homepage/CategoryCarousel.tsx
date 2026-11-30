/**
 * S04 — Automotive categories carousel (.swiper-categories-slider).
 * Header with title + dynamic pagination bullets.
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";

export default function CategoryCarousel() {
  return (
    <div id="component-710525" className="container" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="row">
        <div className="col-12">
          <div
            className="swiper-categories-slider-container"
            style={{ background: "none !important", padding: "0px !important" }}
          >
            <div
              id="swiper-categories-slider-header"
              className="d-flex align-items-center justify-content-between swiper-categories-slider--header mb-2 centered"
            >
              <span className="align-items-center lts-05">{homepage.categoriesHeader}</span>
              <div className="swiper-paginations swiper-pagination-categories-710525 swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal swiper-pagination-bullets-dynamic swiper-pagination-lock" />
            </div>
            <SwiperSlider
              config={sliderConfigs.categories}
              className="swiper-categories-slider swiper-categories-slider-710525"
              paginationEl=".swiper-pagination-categories-710525"
            >
              {homepage.categories.map((cat) => (
                <div className="swiper-slide" key={cat.text}>
                  <div className="card" style={{ border: "none !important" }}>
                    <div className="card-body el-center">
                      <img className="product-simple--img" src={cat.image} alt={cat.text} loading="lazy" />
                      <h3 className="product-simple--title lts-05">{cat.text}</h3>
                      <a className="product-simple--link" href={cat.href ?? "#"} aria-label={cat.text} />
                    </div>
                  </div>
                </div>
              ))}
            </SwiperSlider>
          </div>
        </div>
      </div>
    </div>
  );
}
