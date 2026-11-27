import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { sanityFetch } from "@/sanity/lib/client";
import {
  CATEGORIES_QUERY,
  PRODUCTS_QUERY,
  type ProductCard as Product,
} from "@/sanity/lib/queries";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [products, categories] = await Promise.all([
    sanityFetch<Product[]>(PRODUCTS_QUERY, { category: category ?? null }),
    sanityFetch<string[]>(CATEGORIES_QUERY),
  ]);

  return (
    <>
      <section className="hero">
        <Image
          src="/images/x1.jpg"
          alt="Dark panelled living room with a cream sectional and pendant lamps"
          fill
          priority
          sizes="100vw"
        />
        <div className="hero-inner">
          <h1>Furniture made to the millimetre</h1>
          <p>Solid oak, hand-cut joints and every dimension published before you buy.</p>
          <Link href="#collection" className="btn">
            Discover our collection
          </Link>
        </div>
      </section>

      <section id="collection" className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>The collection</h2>
            <p>Built in our workshop, one piece at a time.</p>
          </div>

          {categories.length > 1 && (
            <nav className="chips" aria-label="Categories">
              <Link href="/#collection" className={`chip ${!category ? "active" : ""}`}>
                All
              </Link>
              {[...categories].sort().map((c) => (
                <Link
                  key={c}
                  href={`/?category=${encodeURIComponent(c)}#collection`}
                  className={`chip ${category === c ? "active" : ""}`}
                >
                  {c}
                </Link>
              ))}
            </nav>
          )}

          {products.length === 0 ? (
            <div className="empty">
              <h3>Products coming soon</h3>
              <p>Our workshop is preparing the first pieces. Please check back shortly.</p>
            </div>
          ) : (
            <div className="grid">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      <div className="wrap">
        <div className="strip">
          <div>
            <strong>10 years</strong>
            <span>Guarantee on every joint we cut, repaired in the same workshop.</span>
          </div>
          <div>
            <strong>Two people</strong>
            <span>Carried into the room you want it in, packaging taken away again.</span>
          </div>
          <div>
            <strong>Every mm</strong>
            <span>Width, depth, height and packed size published before you buy.</span>
          </div>
        </div>
      </div>
    </>
  );
}
