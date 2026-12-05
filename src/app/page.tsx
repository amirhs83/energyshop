/**
 * EnergyShop homepage — assembled to mirror the reference DOM shell exactly
 * (car→energy rebrand; layout/geometry preserved 1:1):
 *
 *   body#light > #app > .page-wrapper (fs 14px base, flex column, min-h-100vh)
 *     ├── .header-two          (campaign banner + desktop + mobile headers)
 *     ├── .page-content        (h1 d-none + 17 sections in section-map order)
 *     ├── .container > footer  (sticky footer via flex wrapper)
 *     ├── .bottom-navigation-bar (≤767)
 *     └── .support-floating-button
 */

import SiteHeader from "@/components/header/SiteHeader";
import SiteFooter from "@/components/footer/SiteFooter";
import FloatingSupportButton from "@/components/floating/FloatingSupportButton";
import MobileBottomNavigation from "@/components/floating/MobileBottomNavigation";

import StoriesCarousel from "@/sections/homepage/StoriesCarousel";
import HeroSection from "@/sections/homepage/HeroSection";
import DoubleBannerSection from "@/sections/homepage/DoubleBannerSection";
import AmazingOffersSection from "@/sections/homepage/AmazingOffersSection";
import CategoryCarousel from "@/sections/homepage/CategoryCarousel";
import RelatedProductsGrid from "@/sections/homepage/RelatedProductsGrid";
import SingleBannerSection from "@/sections/homepage/SingleBannerSection";
import SmartProductsSection from "@/sections/homepage/SmartProductsSection";
import TimedOffersSection from "@/sections/homepage/TimedOffersSection";
import ColumnProductsSection from "@/sections/homepage/ColumnProductsSection";
import SingleProductCarousel from "@/sections/homepage/SingleProductCarousel";
import BlogArticlesCarousel from "@/sections/homepage/BlogArticlesCarousel";
import BrandsCarousel from "@/sections/homepage/BrandsCarousel";

import { homepage } from "@/data/homepage";

export default function HomePage() {
  return (
    <div id="app">
      <div className="page-wrapper">
        <SiteHeader />

        <div className="page-content">
          <h1 className="d-none">خرید تجهیزات انرژی از جنرال انرژی | General Energy</h1>

          {/* S00 */}
          <StoriesCarousel />
          {/* S01 */}
          <HeroSection />
          {/* S02 */}
          <DoubleBannerSection />
          {/* S03 */}
          <AmazingOffersSection data={homepage.amazing.first} />
          {/* S04 */}
          <CategoryCarousel />
          {/* S05 */}
          <RelatedProductsGrid data={homepage.relatedGrids.first} />
          {/* S06 */}
          <SingleBannerSection />
          {/* S07 */}
          <SmartProductsSection />
          {/* S08 */}
          <TimedOffersSection />
          {/* S09 */}
          <ColumnProductsSection data={homepage.columns.first} />
          {/* S10 */}
          <AmazingOffersSection data={homepage.amazing.second} />
          {/* S11 */}
          <SingleProductCarousel />
          {/* S12 */}
          <ColumnProductsSection data={homepage.columns.second} />
          {/* S13 */}
          <AmazingOffersSection data={homepage.amazing.third} />
          {/* S14 */}
          <RelatedProductsGrid data={homepage.relatedGrids.second} />
          {/* S15 */}
          <BlogArticlesCarousel />
          {/* S16 */}
          <BrandsCarousel />
        </div>

        <div className="container">
          <SiteFooter />
        </div>

        {/* floating elements */}
        <MobileBottomNavigation />
        <FloatingSupportButton />
      </div>
    </div>
  );
}
