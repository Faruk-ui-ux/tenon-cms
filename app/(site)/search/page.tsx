import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { sanityFetch } from "@/sanity/lib/client";
import { SEARCH_QUERY, type ProductCard as Product } from "@/sanity/lib/queries";

export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const term = (q ?? "").trim();
  const results = term
    ? await sanityFetch<Product[]>(SEARCH_QUERY, { q: `${term.replace(/[*"\\]/g, "")}*` })
    : [];

  return (
    <div className="wrap search">
      <h1>Search</h1>
      <form action="/search" className="search-form" role="search">
        <input type="search" name="q" defaultValue={term} placeholder="Sofa, oak, lamp…" aria-label="Search products" autoFocus />
        <button type="submit" className="btn">
          Search
        </button>
      </form>
      {term && (
        <p className="search-count">
          {results.length} {results.length === 1 ? "result" : "results"} for “{term}”
        </p>
      )}
      {results.length > 0 && (
        <div className="grid">
          {results.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
