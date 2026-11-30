/**
 * V6 — Sm product list panel (.sm-product-list-type-1) —
 * the «پیشنهادات لحظه ای» column next to the hero slider (S01).
 * First item horizontal with price; then 4 .product-simple-box tiles.
 */

import type { Product } from "@/types/models";
import { TomanUnit, isNoPrice } from "@/components/common/PriceBlock";

export interface SmProductListProps {
  title: string;
  subtitle: string;
  moreHref: string | null;
  products: Product[];
}

export default function SmProductList({ title, subtitle, moreHref, products }: SmProductListProps) {
  const [first, ...rest] = products;
  const firstPrice = first?.prices.find((p) => p.cls.includes("price-now"));

  return (
    <div className="col-lg-4 d-flex sm-product-list-type-1">
      <div className="products-container">
        <div className="sm-product-list-type-1--header">
          <div className="d-flex align-items-center justify-content-between">
            <span className="lts-05">{title}</span>
            <a className="bg-secondary text-white badge shadow-secondary link fs-9" href={moreHref ?? "#"}>
              بیشتر
            </a>
          </div>
          <span className="fw-light fs-10 text-gray lts-05">{subtitle}</span>
        </div>
        <div className="d-flex flex-column flex-grow-1">
          <div className="product-simple-list mb-3">
            {first ? (
              <div className="product--body">
                {first.image ? (
                  <img
                    className="product--img shadow-smooth-1"
                    src={first.image}
                    alt={first.title}
                    loading="lazy"
                  />
                ) : null}
                <div className="product--meta">
                  <h2 className="product--title lts-05">{first.title}</h2>
                  <div className="product--price">
                    {isNoPrice(first.prices) ? (
                      <span>استعلام موجودی</span>
                    ) : (
                      <>
                        <span>{firstPrice?.text}</span>
                        <TomanUnit small />
                      </>
                    )}
                  </div>
                </div>
                <a className="product--link" href={first.url ?? "#"} aria-label={first.title} />
              </div>
            ) : null}
          </div>
          <div className="row pe-1 ps-1">
            {rest.map((p) => (
              <div className="col-3" key={p.title}>
                <div className="product-simple-box">
                  <div className="product--body">
                    <div className="w-100 el-center">
                      {p.image ? <img className="product--img" src={p.image} alt={p.title} loading="lazy" /> : null}
                    </div>
                    <h2 className="product--title lts-05">{p.title}</h2>
                    <a className="product--link" href={p.url ?? "#"} aria-label={p.title} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
