/**
 * S06 — Single middle banner (.banner-middle-1th) — desktop + mobile images.
 */

import { homepage } from "@/data/homepage";

export default function SingleBannerSection() {
  const { desktop, mobile, href } = homepage.singleBanner;
  return (
    <div id="component-982514" className="container banner-middle-1th" style={{ marginTop: 0, marginBottom: 25 }}>
      <div className="row">
        <div className="col-12 px-2">
          <a href={href ?? "#"} aria-label={desktop.alt} />
          <img
            className="shadow-1 d-none d-sm-block"
            src={desktop.image ?? undefined}
            alt={desktop.alt}
            loading="lazy"
          />
          <img
            className="shadow-1 d-block d-sm-none"
            src={mobile.image ?? undefined}
            alt={mobile.alt}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
