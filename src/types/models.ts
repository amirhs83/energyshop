/**
 * VimaShop reconstruction — typed data models.
 * Contracts follow vimashop-architecture/data-contracts/*.json
 * (product / category / banner / brand / navigation schemas).
 */

export interface PriceSpan {
  /** reference CSS classes of the price element */
  cls: string;
  /** raw price text — latin digits + comma, or «استعلام موجودی» */
  text: string;
}

export interface ProductColor {
  /** css color value, e.g. rgb(135, 206, 250) */
  value: string;
  /** optional tooltip title captured from reference */
  title?: string;
}

export interface Product {
  title: string;
  url: string | null;
  image: string | null;
  /** ordered price rows exactly as in reference DOM (old → now) */
  prices: PriceSpan[];
  discountPercent: string | null;
  rating: string | null;
  colors: ProductColor[];
  specialBadge: boolean;
  /** reference card variant id (V1..V7) */
  variant: string;
  /** has countdown timer in reference DOM */
  countdown?: boolean;
}

export interface Story {
  text: string;
  image: string;
  href: string | null;
}

export interface HeroSlide {
  image: string;
  alt: string;
  href: string | null;
}

export interface Banner {
  image: string | null;
  alt: string;
  href: string | null;
}

export interface Category {
  text: string;
  image: string;
  href: string | null;
}

export interface Brand {
  name: string;
  image: string;
  href: string | null;
}

export interface BlogArticle {
  title: string;
  image: string | null;
  href: string | null;
  authorName: string | null;
  authorAvatar: string | null;
  authorHref: string | null;
  date: string | null;
  categoryText: string | null;
  categoryHref: string | null;
}

export interface NavLink {
  text: string;
  href: string | null;
}

export interface MegaMenuItem {
  text: string;
  href: string | null;
  children: NavLink[];
}

export interface VerticalMenuItem {
  text: string;
  href: string | null;
  children: MegaMenuItem[];
}

export interface FooterColumn {
  title: string;
  icon: string | null;
  links: NavLink[];
}

/* ---------- section payloads ---------- */

export interface AmazingOffersData {
  sectionId: string;
  containerId: string;
  sliderRef: string;
  controllerImage: string;
  controllerAlt: string;
  label: string;
  viewAllHref: string | null;
  bg: string | null;
  products: Product[];
}

export interface RelatedGridData {
  sectionId: string;
  containerId: string;
  title: string;
  moreHref: string | null;
  products: Product[];
  sliderRef: string | null;
}

export interface SmartGroupData {
  title: string;
  description: string;
  moreHref: string | null;
  products: Product[];
}

export interface TimedOffersData {
  sectionId: string;
  containerId: string;
  title: string;
  moreHref: string | null;
  products: Product[];
}

export interface ColumnsData {
  sectionId: string;
  containerId: string;
  title: string;
  subtitle: string;
  moreHref: string | null;
  headerIcon: string;
  products: Product[];
}

export interface SingleProductSliderData {
  sectionId: string;
  title: string;
  moreHref: string | null;
  products: Product[];
  sliderRef: string;
}

export interface InstantOffersData {
  title: string;
  subtitle: string;
  moreHref: string | null;
  products: Product[];
}
