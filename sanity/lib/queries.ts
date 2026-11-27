import type { SanityImageSource } from "@sanity/image-url";

export type SanityImage = SanityImageSource & { alt?: string };

export type ProductCard = {
  _id: string;
  name: string;
  slug: string;
  category: string;
  tagline?: string;
  price: number;
  oldPrice?: number;
  badge?: "New" | "Sale";
  status: "in-stock" | "made-to-order" | "sold-out";
  rating?: number;
  reviewCount?: number;
  mainImage: SanityImage;
};

export type ProductDetail = ProductCard & {
  description?: string;
  gallery?: SanityImage[];
  width?: number;
  depth?: number;
  height?: number;
  packed?: string;
};

const CARD_FIELDS = `
  _id, name, "slug": slug.current, category, tagline, price, oldPrice,
  badge, status, rating, reviewCount, mainImage
`;

export const PRODUCTS_QUERY = `*[_type == "product" && defined(slug.current) && (!defined($category) || category == $category)]
  | order(coalesce(sortOrder, 9999) asc, name asc) { ${CARD_FIELDS} }`;

export const CATEGORIES_QUERY = `array::unique(*[_type == "product" && defined(category)].category)`;

export const PRODUCT_QUERY = `*[_type == "product" && slug.current == $slug][0] {
  ${CARD_FIELDS}, description, gallery, width, depth, height, packed
}`;

export const PRODUCT_SLUGS_QUERY = `*[_type == "product" && defined(slug.current)].slug.current`;

export const SEARCH_QUERY = `*[_type == "product" && defined(slug.current) && (
    name match $q || category match $q || tagline match $q || description match $q
  )] | order(coalesce(sortOrder, 9999) asc, name asc) { ${CARD_FIELDS} }`;

export type Item = { _key: string; title?: string; text?: string };

export type HomePage = {
  heroTitle?: string;
  heroText?: string;
  heroCta?: string;
  heroImage?: SanityImage;
  tiles?: (Item & { category?: string })[];
  collectionTitle?: string;
  collectionText?: string;
  promises?: Item[];
  promoBadge?: string;
  promoEyebrow?: string;
  promoTitle?: string;
  promoText?: string;
  promoButton?: string;
  promoLink?: string;
  promoImage?: SanityImage;
  servicesEyebrow?: string;
  servicesTitle?: string;
  servicesText?: string;
  services?: Item[];
  reviewsEyebrow?: string;
  reviewsTitle?: string;
  reviews?: { _key: string; quote?: string; meta?: string }[];
  workshopEyebrow?: string;
  workshopTitle?: string;
  workshopText?: string;
  workshopImage?: SanityImage;
};

export const HOME_QUERY = `*[_type == "homePage" && _id == "homePage"][0]`;
