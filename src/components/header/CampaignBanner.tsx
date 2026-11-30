/**
 * C01 — Campaign banner (.top-banner-section ×2, desktop + mobile).
 * NOTE: rendered inside the .header-two wrapper (see SiteHeader) —
 * reference DOM nests banners + headers under .header-two, which the
 * extracted CSS requires for scoped overrides (e.g. search-field,
 * logo size, user helpers pill).
 */

import { homepage } from "@/data/homepage";

export default function CampaignBanner() {
  const { desktop, mobile } = homepage.campaign;
  return (
    <>
      <div className="top-banner-section d-md-block d-none" style={{ fontSize: 0 }}>
        <a href={desktop.href ?? "/products"}>
          <img src={desktop.image ?? undefined} alt={desktop.alt} className="w-100" />
        </a>
      </div>
      <div className="top-banner-section d-md-none" style={{ fontSize: 0 }}>
        <a href={mobile.href ?? "/products"}>
          <img src={mobile.image ?? undefined} alt={mobile.alt} className="w-100" />
        </a>
      </div>
    </>
  );
}
