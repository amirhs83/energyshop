/**
 * V2 — Smart product tile (.product-square) inside a smart slider slide.
 */

import type { Product } from "@/types/models";
import { PriceRows } from "@/components/common/PriceBlock";

export default function SmartProductTile({ product }: { product: Product }) {
  return (
    <div className="product-square card flex-grow-1">
      <div className="card-body d-flex flex-column el-center">
        <div className="product-thumbnail">
          {product.image ? (
            <img className="product--img ms-0" src={product.image} alt={product.title} loading="lazy" />
          ) : null}
        </div>
        <h3 className="product--title lts-05 mt-3 mb-2 ms-0">{product.title}</h3>
        <div className="product-footer d-flex justify-content-between">
          <div className="d-flex flex-row align-items-end">
            {product.rating ? (
              <span className="product-rating-average">
                {product.rating} <i className="ri-star-fill" />
              </span>
            ) : null}
          </div>
          <div className="d-flex flex-column justify-content-end">
            <PriceRows product={product} smallUnit />
          </div>
        </div>
        <a className="product-link" href={product.url ?? "#"} aria-label={product.title} />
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
  );
}
