import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories } from "@/lib/constants";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  return category ? { title: category.name, description: category.description } : {};
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const items = products.filter((product) => product.category.toLowerCase().includes(category.name.toLowerCase().replace(/s$/, "")) || product.category === category.name);
  return <><section className="page-hero"><div className="container"><Link href="/categories" className="text-sm font-bold text-blue-700">← All categories</Link><p className="eyebrow mt-6">Instrument category</p><h1>{category.name}</h1><p>{category.description}</p></div></section><section className="section"><div className="container">{items.length ? <div className="grid-cards">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="rounded-lg bg-slate-50 p-8 text-slate-600">Our team can help you source the right {category.name.toLowerCase()} equipment. <Link className="font-bold text-blue-700" href="/contact">Talk to a specialist →</Link></div>}</div></section></>;
}
