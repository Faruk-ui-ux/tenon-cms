import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { STATUS_LABEL, formatPrice } from "@/components/format";
import { sanityFetch } from "@/sanity/lib/client";
import { imageUrl } from "@/sanity/lib/image";
import { PRODUCT_QUERY, type ProductDetail } from "@/sanity/lib/queries";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await sanityFetch<ProductDetail | null>(PRODUCT_QUERY, { slug });
  if (!product) return { title: "Not found" };
  return { title: product.name, description: product.tagline };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await sanityFetch<ProductDetail | null>(PRODUCT_QUERY, { slug });
  if (!product) notFound();

  const images = [product.mainImage, ...(product.gallery ?? [])];
  const specs: [string, string][] = [];
  if (product.width) specs.push(["Width", `${product.width} cm`]);
  if (product.depth) specs.push(["Depth", `${product.depth} cm`]);
  if (product.height) specs.push(["Height", `${product.height} cm`]);
  if (product.packed) specs.push(["Packed size", product.packed]);
  specs.push(["Availability", STATUS_LABEL[product.status]]);

  return (
    <div className="wrap">
      <Link href="/#collection" className="back">
        ← All products
      </Link>
      <div className="product">
        <div className="gallery">
          {images.map((img, i) => (
            <div key={i} className="gallery-item">
              <Image
                src={imageUrl(img, i === 0 ? 1400 : 800)}
                alt={img.alt || product.name}
                fill
                unoptimized
                priority={i === 0}
                sizes="(max-width: 900px) 100vw, 55vw"
              />
            </div>
          ))}
        </div>

        <div className="product-info">
          <div className="eyebrow">{product.category}</div>
          <h1>{product.name}</h1>
          {product.tagline && <p className="product-tagline">{product.tagline}</p>}
          <div className="product-price">
            <span className="price">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="old-price">{formatPrice(product.oldPrice)}</span>}
          </div>
          {product.description && <p className="product-desc">{product.description}</p>}
          <dl className="specs">
            {specs.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
