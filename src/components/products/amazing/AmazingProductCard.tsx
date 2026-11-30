/**
 * V1 — Amazing product card (slides inside the amazing-offers slider).
 * Structure mirrors reference DOM: .card.product.shadow-1 inside swiper-slide.
 */

import type { Product } from "@/types/models";
import { PriceRows } from "@/components/common/PriceBlock";
import CountdownTimer from "@/components/common/CountdownTimer";

export default function AmazingProductCard({ product }: { product: Product }) {
  return (
    <div className="swiper-slide">
      <div className="card product shadow-1">
        <div className="card-body">
          <div className="product-thumbnail">
            {product.image ? (
              <img src={product.image} alt={product.title} loading="lazy" />
            ) : null}
          </div>
          <div className="product-body">
            {product.rating ? (
              <span className="product-rating-average">
                {product.rating} <i className="ri-star-fill" />
              </span>
            ) : null}
            <h3 className="product-title">
              <a className="lts-05" href={product.url ?? "#"}>
                {product.title}
              </a>
            </h3>
          </div>
          <div className="product-footer d-flex justify-content-between">
            <div className="d-flex flex-row align-items-end" />
            <div className="d-flex flex-column justify-content-end">
              <PriceRows product={product} smallUnit />
            </div>
          </div>
          {product.discountPercent ? (
            <div className="discount-percent bg-secondary shadow-secondary shadow-1">
              {product.discountPercent}
              <i className="ri-percent-fill" />
            </div>
          ) : null}
          <a className="product--link" href={product.url ?? "#"} aria-label={product.title} />
          {product.countdown ? <CountdownTimer /> : null}
          {product.colors.length ? (
            <ul className="product-colors">
              {product.colors.map((c, i) => (
                <li
                  key={`${c.value}-${i}`}
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  title={c.title}
                  className={c.value === "rgb(255, 255, 255)" ? "color-is-white" : ""}
                  style={{ backgroundColor: c.value }}
                />
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}
