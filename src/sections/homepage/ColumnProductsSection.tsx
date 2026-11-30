/**
 * C15 — Column products section (S09 «محبوب ترین محصولات» / S12
 * «پربازدید ترین محصولات»). 12 cards in col-lg-3 col-md-6 grid.
 */

import type { ColumnsData } from "@/types/models";
import ColumnProductCard from "@/components/products/column/ColumnProductCard";

export default function ColumnProductsSection({ data }: { data: ColumnsData }) {
  const { containerId, title, subtitle, moreHref, headerIcon, products } = data;
  return (
    <div id={containerId} className="container column-product-container" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="row">
        <div className="col-12">
          <div className="product-list-header d-flex justify-content-between align-items-center">
            <div className="d-inline-flex align-items-center product-list-header--title">
              <span className="icon el-center">
                <i className={headerIcon || "ri-instance-line"} />
              </span>
              <div className="d-inline-flex flex-column">
                <span className="text lts-05 mb-1 mt-1">{title}</span>
                <span className="text-gray fs-9">{subtitle}</span>
              </div>
            </div>
            <a
              className="product-list-header--more bg-primary badge text-white shadow-primary fs-8 lts-05 el-center"
              href={moreHref ?? "#"}
            >
              بیشتر <i className="ri-arrow-left-s-line ms-1" />
            </a>
          </div>
        </div>
      </div>
      <div className="row column-product">
        {products.map((product) => (
          <div className="col-lg-3 col-md-6" key={product.title}>
            <ColumnProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
