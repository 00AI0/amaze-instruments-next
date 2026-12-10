import Link from "next/link";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
        <div className="product-art"><span aria-hidden="true">{product.icon}</span></div>
      </Link>
      <div className="card-content">
        <span className="eyebrow">{product.category}</span>
        <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <Link className="text-link" href={`/products/${product.slug}`}>Explore product →</Link>
      </div>
    </article>
  );
}
