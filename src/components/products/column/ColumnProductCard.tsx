/**
 * V7 — Column product card (.card.product-horizontal, 305.4×132 @1280 /
 * 355.5×132 @1920, horizontal layout: image right, info left).
 */

import type { Product } from "@/types/models";
import { TomanUnit } from "@/components/common/PriceBlock";

export default function ColumnProductCard({ product }: { product: Product }) {
  const now = product.prices.find((p) => p.cls.includes("price-now"));
  return (
    <div className="card product-horizontal">
      <div className="card-body">
        <div className="product-horizontal--content d-flex flex-row align-items-center">
          {product.image ? <img src={product.image} alt={product.title} loading="lazy" /> : null}
          <h3>
            <a href={product.url ?? "#"}>{product.title}</a>
          </h3>
        </div>
        <div className="product-horizontal--footer d-flex flex-row align-items-center justify-content-between">
          <div>
            {product.colors.length ? (
              <ul className="product-colors el-center">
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
            ) : (
              <div />
            )}
          </div>
          <div style={{ height: 25 }}>
            {product.rating ? (
              <>
                <span className="product-rating-average">
                  {product.rating} <i className="ri-star-fill" />
                </span>
                <span className="divider">|</span>
              </>
            ) : null}
            <span className="product-price-now lts-05">
              {now ? now.text : null} <TomanUnit />
            </span>
          </div>
        </div>
        <a className="product--link" href={product.url ?? "#"} aria-label={product.title} />
      </div>
    </div>
  );
}
