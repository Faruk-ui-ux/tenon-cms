import Image from "next/image";
import Link from "next/link";
import { imageUrl } from "@/sanity/lib/image";
import type { ProductCard as Product } from "@/sanity/lib/queries";
import { STATUS_LABEL, formatPrice } from "./format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="card">
      <div className="card-media">
        <Image
          src={imageUrl(product.mainImage, 900)}
          alt={product.mainImage.alt || product.name}
          fill
          unoptimized
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
        {product.badge && (
          <span className={`badge ${product.badge === "Sale" ? "badge-sale" : ""}`}>
            {product.badge}
          </span>
        )}
      </div>
      <div className="card-body">
        <div className="eyebrow">{product.category}</div>
        <h3 className="card-title">{product.name}</h3>
        {product.tagline && <p className="card-tagline">{product.tagline}</p>}
        <div className="card-foot">
          <div className="price-row">
            <span className="price">{formatPrice(product.price)}</span>
            {product.oldPrice && <span className="old-price">{formatPrice(product.oldPrice)}</span>}
          </div>
          <span className={`status status-${product.status}`}>{STATUS_LABEL[product.status]}</span>
        </div>
      </div>
    </Link>
  );
}
