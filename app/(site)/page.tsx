import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { sanityFetch } from "@/sanity/lib/client";
import { imageUrl } from "@/sanity/lib/image";
import {
  CATEGORIES_QUERY,
  HOME_QUERY,
  PRODUCTS_QUERY,
  type HomePage,
  type ProductCard as Product,
  type SanityImage,
} from "@/sanity/lib/queries";

function Photo({
  image,
  fallback,
  alt,
  priority,
}: {
  image?: SanityImage;
  fallback?: string;
  alt: string;
  priority?: boolean;
}) {
  if (image) {
    return (
      <Image
        src={imageUrl(image, 2000)}
        alt={image.alt || alt}
        fill
        unoptimized
        priority={priority}
        sizes="100vw"
      />
    );
  }
  if (!fallback) return null;
  return <Image src={fallback} alt={alt} fill priority={priority} sizes="100vw" />;
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [home, products, categories] = await Promise.all([
    sanityFetch<HomePage | null>(HOME_QUERY),
    sanityFetch<Product[]>(PRODUCTS_QUERY, { category: category ?? null }),
    sanityFetch<string[]>(CATEGORIES_QUERY),
  ]);
  const h: HomePage = home ?? {};

  return (
    <>
      <section className="hero">
        <Photo image={h.heroImage} fallback="/images/x1.jpg" alt="Tenon living room" priority />
        <div className="hero-inner">
          {h.heroTitle && <h1>{h.heroTitle}</h1>}
          {h.heroText && <p>{h.heroText}</p>}
          {h.heroCta && (
            <Link href="#collection" className="btn">
              {h.heroCta}
            </Link>
          )}
        </div>
        {h.tiles && h.tiles.length > 0 && (
          <div className="tiles">
            {h.tiles.map((t) => (
              <Link
                key={t._key}
                href={t.category ? `/?category=${encodeURIComponent(t.category)}#collection` : "#collection"}
                className="tile"
              >
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section id="collection" className="section">
        <div className="wrap">
          <div className="section-head">
            {h.collectionTitle && <h2>{h.collectionTitle}</h2>}
            {h.collectionText && <p>{h.collectionText}</p>}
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

      {h.promises && h.promises.length > 0 && (
        <div className="wrap">
          <div className="strip">
            {h.promises.map((p) => (
              <div key={p._key}>
                <strong>{p.title}</strong>
                <span>{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {h.promoTitle && (
        <section className="promo-wrap">
          <div className="wrap">
            <div className="promo">
              <div className="promo-copy">
                {h.promoBadge && <span className="promo-badge">{h.promoBadge}</span>}
                {h.promoEyebrow && <div className="eyebrow light">{h.promoEyebrow}</div>}
                <h2>{h.promoTitle}</h2>
                {h.promoText && <p>{h.promoText}</p>}
                {h.promoButton && (
                  <Link href={h.promoLink || "#collection"} className="btn">
                    {h.promoButton}
                  </Link>
                )}
              </div>
              <div className="promo-media">
                <Photo image={h.promoImage} alt={h.promoTitle} />
              </div>
            </div>
          </div>
        </section>
      )}

      {h.servicesTitle && (
        <section id="services" className="section">
          <div className="wrap">
            <div className="section-head">
              {h.servicesEyebrow && <div className="eyebrow">{h.servicesEyebrow}</div>}
              <h2>{h.servicesTitle}</h2>
              {h.servicesText && <p>{h.servicesText}</p>}
            </div>
            <div className="services">
              {(h.services ?? []).map((s, i) => (
                <div key={s._key} className="service">
                  <span className="service-no">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {h.reviews && h.reviews.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              {h.reviewsEyebrow && <div className="eyebrow">{h.reviewsEyebrow}</div>}
              {h.reviewsTitle && <h2>{h.reviewsTitle}</h2>}
            </div>
            <div className="reviews">
              {h.reviews.map((r) => (
                <figure key={r._key} className="review">
                  <div className="stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <blockquote>{r.quote}</blockquote>
                  <figcaption>{r.meta}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {h.workshopTitle && (
        <section id="workshop" className="workshop">
          <Photo image={h.workshopImage} fallback="/images/x3.jpg" alt={h.workshopTitle} />
          <div className="wrap workshop-inner">
            {h.workshopEyebrow && <div className="eyebrow light">{h.workshopEyebrow}</div>}
            <h2>{h.workshopTitle}</h2>
            {h.workshopText && <p>{h.workshopText}</p>}
          </div>
        </section>
      )}
    </>
  );
}
