/**
 * S02 — Double middle banner (.banner-middle-2th) — two col-md-6 banners.
 */

import { homepage } from "@/data/homepage";

export default function DoubleBannerSection() {
  return (
    <div id="component-120952" className="container banner-middle-2th" style={{ marginTop: 0, marginBottom: 20 }}>
      <div className="row">
        {homepage.doubleBanners.map((banner) => (
          <div className="col-md-6" key={banner.alt}>
            <a href={banner.href ?? "#"} aria-label={banner.alt} />
            <img className="shadow-1" src={banner.image ?? undefined} alt={banner.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
