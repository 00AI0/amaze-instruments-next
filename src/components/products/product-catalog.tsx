"use client";

import { useMemo, useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/products/product-card";

export function ProductCatalog({ category }: { category?: string }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(category ?? "All categories");
  const { products, loading } = useProducts();
  const categoryOptions = ["All categories", ...new Set(products.map((product) => product.category))];
  const filtered = useMemo(() => products.filter((product) => {
    const matchesText = `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = selectedCategory === "All categories" || product.category === selectedCategory;
    return matchesText && matchesCategory;
  }), [products, query, selectedCategory]);

  return (
    <>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="Search products" placeholder="Search instruments..." value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <label className="sr-only" htmlFor="category-filter">Filter by category</label>
        <select id="category-filter" className="min-h-12 rounded-md border border-slate-300 bg-white px-3 text-sm text-slate-700" value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
          {categoryOptions.map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      {loading && <p className="mb-4 text-sm text-slate-500" role="status">Loading the latest instruments…</p>}
      {filtered.length ? <div className="grid-cards">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <p className="rounded-md bg-slate-50 p-8 text-center text-slate-600">No instruments match your search. Try another term or category.</p>}
    </>
  );
}
