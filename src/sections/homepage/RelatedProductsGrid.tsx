/**
 * C11 — Related products grid (S05 «روغن موتور» / S14 «هدلایت»).
 * .card.related-product-container with header (title + more badge +
 * external pagination bullets) and the 6-per-view product slider.
 */

import type { RelatedGridData } from "@/types/models";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";
import RelatedProductCard from "@/components/products/related/RelatedProductCard";

export default function RelatedProductsGrid({ data }: { data: RelatedGridData }) {
  const { containerId, title, moreHref, products, sliderRef } = data;
  const paginationSel = `.swiper-related-product-pagination-${sliderRef}`;
  return (
    <div id={containerId} className="container" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="card related-product-container">
        <div className="row mb-2">
          <div className="col-12">
            <div className="d-flex align-items-center justify-content-between related-product--header mb-4">
              <div className="header-title-wrapper d-inline-flex align-items-center">
                <span className="lts-05 white-space-nowrap">{title}</span>
                <a
                  className="link bg-primary badge text-white shadow-primary lts-05 fs-9 ms-3"
                  href={moreHref ?? "#"}
                >
                  بیشتر <i className="ri-arrow-left-s-line ms-1" />
                </a>
              </div>
              <div className={`swiper-paginations swiper-related-product-pagination-${sliderRef} swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal`} />
            </div>
            <SwiperSlider
              config={sliderConfigs.relatedGrid1}
              className={`swiper-related-product-slider swiper-related-product-slider-${sliderRef}`}
              paginationEl={paginationSel}
            >
              {products.map((product) => (
                <div className="swiper-slide" key={product.title}>
                  <RelatedProductCard product={product} />
                </div>
              ))}
            </SwiperSlider>
          </div>
        </div>
      </div>
    </div>
  );
}
