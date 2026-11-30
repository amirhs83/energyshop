/**
 * C09 — Amazing offers section (S03 / S10 / S13 instances).
 * Wrapper .card.amazing-product--card with per-instance inline bg,
 * controller column (banner img + CTA + prev/next) + product slider.
 */

import type { AmazingOffersData } from "@/types/models";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";
import AmazingProductCard from "@/components/products/amazing/AmazingProductCard";

export default function AmazingOffersSection({ data }: { data: AmazingOffersData }) {
  const { containerId, sliderRef, controllerImage, controllerAlt, label, viewAllHref, bg, products } = data;
  return (
    <div id={containerId} className="container amazing-product-container" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="card amazing-product--card shadow-1" style={{ backgroundColor: bg ?? undefined }}>
        <div className="card-body">
          <div className="row">
            <div className="col-xl-2 col-md-3 amazing-product--controller d-flex align-items-center justify-content-between flex-md-column flex-row justify-content-md-center">
              <img className="d-md-block d-none mb-4" src={controllerImage} alt={controllerAlt} loading="lazy" />
              <span className="label text-dark d-md-none d-block fs-8 fw-bold">{label}</span>
              <div className="d-flex align-items-center justify-content-between flex-md-column flex-row justify-content-md-center">
                <a
                  className="btn btn-white shadow-1 lts-05 fs-7 fw-normal py-2 px-3 br-10 mb-md-3 mb-0"
                  href={viewAllHref ?? "#"}
                >
                  مشاهده محصولات
                </a>
                <div className="swiper-slider-controller d-flex el-center shadow-2 br-10">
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
            </div>
            <div className="col-xl-10 col-md-9 amazing-product--slider">
              <SwiperSlider
                config={sliderConfigs.amazing}
                className={`swiper-amazing-product-slider swiper-amazing-product-slider-${sliderRef}`}
                prevEl={`.swiper-button-prev-${sliderRef}`}
                nextEl={`.swiper-button-next-${sliderRef}`}
              >
                {products.map((product) => (
                  <AmazingProductCard key={product.title} product={product} />
                ))}
              </SwiperSlider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
