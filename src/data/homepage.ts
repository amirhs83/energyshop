/**
 * EnergyShop homepage data provider.
 *
 * Data flow (per DATA_ARCHITECTURE):
 *   Energy dataset (energy-data.json — rebrand content, same contract)
 *     → this provider (normalized typed models)
 *     → UI components
 *
 * The original Stage-1 snapshot stays untouched at reference-data.json
 * (archival). Rerunning data extraction only rewrites the snapshot and
 * never the energy dataset.
 *
 * Future backend swap point: replace these static imports with an
 * API adapter returning the same typed models.
 */
import reference from "./energy-data.json";
import type {
  AmazingOffersData,
  Banner,
  BlogArticle,
  Brand,
  Category,
  ColumnsData,
  FooterColumn,
  HeroSlide,
  InstantOffersData,
  MegaMenuItem,
  NavLink,
  Product,
  RelatedGridData,
  SingleProductSliderData,
  SmartGroupData,
  Story,
  TimedOffersData,
  VerticalMenuItem,
} from "@/types/models";

/* ---------- raw JSON typing helpers ---------- */
interface RawColor {
  value: string;
  title?: string;
}
interface RawProduct {
  title: string;
  url: string | null;
  image: string | null;
  prices: { cls: string; text: string }[];
  discountText: string | null;
  discountCls?: string | null;
  rating: string | null;
  colors: string[];
  colorTitles?: (string | undefined)[];
  specialBadge: boolean;
  countdown?: boolean;
  variant: string;
}

function mapProduct(p: RawProduct): Product {
  return {
    title: p.title,
    url: p.url,
    image: p.image,
    prices: p.prices,
    discountPercent: p.discountText,
    rating: p.rating,
    colors: (p.colors as Array<string | RawColor>).map((c, i) =>
      typeof c === "string" ? { value: c, title: (p as { colorTitles?: (string | undefined)[] }).colorTitles?.[i] } : c,
    ),
    specialBadge: p.specialBadge,
    countdown: p.countdown,
    variant: p.variant,
  };
}

function mapProducts(list: RawProduct[]): Product[] {
  return (list || []).map(mapProduct);
}

interface RawAmazing {
  sectionId: string;
  containerId: string;
  sliderRef: string;
  controllerImage: string;
  controllerAlt: string;
  label: string;
  viewAllHref: string | null;
  bg: string | null;
  products: RawProduct[];
}
function mapAmazing(a: RawAmazing): AmazingOffersData {
  return { ...a, products: mapProducts(a.products) };
}

interface RawGrid {
  sectionId: string;
  containerId: string;
  title: string;
  moreHref: string | null;
  products: RawProduct[];
  sliderRef: string | null;
}
function mapGrid(g: RawGrid): RelatedGridData {
  return { ...g, products: mapProducts(g.products) };
}

interface RawSmart {
  title: string;
  description: string;
  moreHref: string | null;
  products: RawProduct[];
}
function mapSmart(s: RawSmart): SmartGroupData {
  return { ...s, products: mapProducts(s.products) };
}

interface RawTimed {
  sectionId: string;
  containerId: string;
  title: string;
  moreHref: string | null;
  products: RawProduct[];
}
function mapTimed(t: RawTimed): TimedOffersData {
  return { ...t, products: mapProducts(t.products) };
}

interface RawCols {
  sectionId: string;
  containerId: string;
  title: string;
  subtitle: string;
  moreHref: string | null;
  headerIcon: string;
  products: RawProduct[];
}
function mapCols(c: RawCols): ColumnsData {
  return { ...c, products: mapProducts(c.products) };
}

interface RawSingle {
  sectionId: string;
  title: string;
  moreHref: string | null;
  products: RawProduct[];
  sliderRef: string;
}
function mapSingle(s: RawSingle): SingleProductSliderData {
  return { ...s, products: mapProducts(s.products) };
}

interface RawInstant {
  title: string;
  subtitle: string;
  moreHref: string | null;
  products: RawProduct[];
}
function mapInstant(i: RawInstant): InstantOffersData {
  return { ...i, products: mapProducts(i.products) };
}

interface RawReference {
  stories: Story[];
  heroSlides: HeroSlide[];
  instantOffers: RawProduct[];
  instantOffersHeader: { title: string; subtitle: string; moreHref: string | null };
  doubleBanners: Banner[];
  singleBanner: { desktop: Banner; mobile: Banner; href: string | null };
  amazing1: RawAmazing;
  amazing2: RawAmazing;
  amazing3: RawAmazing;
  categories: Category[];
  categoriesHeader: string;
  relatedGrid1: RawGrid;
  relatedGrid2: RawGrid;
  smartGroups: RawSmart[];
  timedOffers: RawTimed;
  columns1: RawCols;
  columns2: RawCols;
  singleProductSlider: RawSingle;
  blog: { headerTitle: string; moreHref: string | null; articles: BlogArticle[] };
  brands: { headerTitle: string; subtitle: string; brands: Brand[] };
  navigation: {
    verticalItems: VerticalMenuItem[];
    mainNav: NavLink[];
    popularSearches: NavLink[];
    historyProducts: { title: string; image: string; price: string; href: string | null }[];
  };
  footer: {
    about: string;
    address: string;
    slogan: string;
    phone: string;
    columns: FooterColumn[];
    badges: { image: string; alt: string }[];
    socials: { href: string; icon: string }[];
  };
  campaign: { desktop: Banner; mobile: Banner };
  logo: string;
}

const raw = reference as unknown as RawReference;

/* ---------- normalized homepage model ---------- */
export const homepage = {
  /* shell */
  campaign: raw.campaign,
  logo: raw.logo,

  /* S00 */
  stories: raw.stories,

  /* S01 */
  heroSlides: raw.heroSlides,
  instantOffers: mapInstant({
    ...raw.instantOffersHeader,
    products: raw.instantOffers,
  }),

  /* S02 */
  doubleBanners: raw.doubleBanners,

  /* S03 / S10 / S13 */
  amazing: {
    first: mapAmazing(raw.amazing1),
    second: mapAmazing(raw.amazing2),
    third: mapAmazing(raw.amazing3),
  },

  /* S04 */
  categories: raw.categories,
  categoriesHeader: raw.categoriesHeader,

  /* S05 / S14 */
  relatedGrids: {
    first: mapGrid(raw.relatedGrid1),
    second: mapGrid(raw.relatedGrid2),
  },

  /* S06 */
  singleBanner: raw.singleBanner,

  /* S07 */
  smartGroups: raw.smartGroups.map(mapSmart),

  /* S08 */
  timedOffers: mapTimed(raw.timedOffers),

  /* S09 / S12 */
  columns: {
    first: mapCols(raw.columns1),
    second: mapCols(raw.columns2),
  },

  /* S11 */
  singleProductSlider: mapSingle(raw.singleProductSlider),

  /* S15 */
  blog: raw.blog,

  /* S16 */
  brands: raw.brands,

  /* header + footer navigation */
  navigation: raw.navigation,
  footer: raw.footer,
} as const;

export type HomepageData = typeof homepage;
