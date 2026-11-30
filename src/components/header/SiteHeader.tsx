/**
 * Header shell — reference nests campaign banner + desktop header +
 * mobile header inside `.header-two` (see 00-header-two.html).
 * The extracted CSS scopes several overrides under `.header-two`
 * (search 50px, logo 38px, helpers pill) so the wrapper is required.
 */

import CampaignBanner from "./CampaignBanner";
import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";

export default function SiteHeader() {
  return (
    <div className="header-two">
      <CampaignBanner />
      <DesktopHeader />
      <MobileHeader />
    </div>
  );
}
