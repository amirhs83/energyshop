/**
 * Price rendering — shared product-card logic (V1..V7).
 *
 * Reference behaviour:
 * - prices are latin digits + comma, left-aligned inside RTL layout
 * - unit toman is an inline SVG background (.unit / .unit-sm classes
 *   from the extracted stylesheet, asset rewritten to /fonts/toman-*.svg)
 * - products without public price show «استعلام موجودی» (fs-8)
 * - discounted rows: old price (line-through via CSS) then price-now
 */

import type { PriceSpan, Product } from "@/types/models";

const NO_PRICE_LABEL = "استعلام موجودی";

export function TomanUnit({ small = false }: { small?: boolean }) {
  return <i className={small ? "unit unit-sm" : "unit"} />;
}

export function isNoPrice(prices: PriceSpan[]): boolean {
  return prices.length === 0 || prices.every((p) => !/\d/.test(p.text));
}

export function oldPriceOf(product: Product): PriceSpan | null {
  return product.prices.find((p) => p.cls.includes("price-old")) ?? null;
}

export function nowPriceOf(product: Product): PriceSpan | null {
  const now = product.prices.find((p) => p.cls.includes("price-now") || p.cls.includes("rp-price-now"));
  return now ?? null;
}

/** Renders the ordered price rows exactly like the reference card footers. */
export function PriceRows({ product, smallUnit = false }: { product: Product; smallUnit?: boolean }) {
  const old = oldPriceOf(product);
  const now = nowPriceOf(product);

  if (isNoPrice(product.prices)) {
    return (
      <span className="product-price-now lts-05 fs-8">{NO_PRICE_LABEL}</span>
    );
  }

  return (
    <>
      {old ? <span className={old.cls}>{old.text}</span> : null}
      {now ? (
        <span className={now.cls}>
          {now.text} <TomanUnit small={smallUnit} />
        </span>
      ) : null}
    </>
  );
}
