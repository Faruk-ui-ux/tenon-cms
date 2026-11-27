import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const { photos, products } = JSON.parse(
  fs.readFileSync(path.join(here, "..", "seed", "tenon-data.json"), "utf8"),
);

const money = (s) => (s ? Number(String(s).replace(/[^\d.]/g, "")) : undefined);
const cm = (s) => (s ? Number.parseFloat(s) : undefined);
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const asset = (key) => ({
  _type: "image",
  _sanityAsset: `image@${pathToFileURL(path.join(here, "..", "public", photos[key])).href}`,
});

const lines = products.map((p, i) => {
  const slug = slugify(p.name);
  const doc = {
    _id: `product-${slug}`,
    _type: "product",
    name: p.name,
    slug: { _type: "slug", current: slug },
    category: p.category,
    tagline: p.tagline,
    description: p.copy,
    price: money(p.price),
    oldPrice: money(p.oldPrice),
    badge: p.badge,
    status: "in-stock",
    width: cm(p.w),
    depth: cm(p.d),
    height: cm(p.h),
    packed: p.packed,
    rating: Number(p.rating),
    reviewCount: p.reviewCount,
    sortOrder: i + 1,
    mainImage: { ...asset(p.photo), alt: p.name },
    gallery: p.views.slice(1).map((v, n) => ({
      ...asset(v),
      _key: `${slug}-${n + 1}`,
      alt: `${p.name}, view ${n + 2}`,
    })),
  };
  return JSON.stringify(doc);
});

fs.writeFileSync(path.join(here, "..", "seed", "products.ndjson"), lines.join("\n") + "\n");
console.log(`Wrote ${lines.length} products to seed/products.ndjson`);
