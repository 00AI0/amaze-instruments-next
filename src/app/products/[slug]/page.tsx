import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? { title: product.name, description: product.description, openGraph: { title: product.name, description: product.description } } : {};
}

export default async function ProductDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  return (
    <>
      <section className="page-hero"><div className="container"><Link className="text-sm font-bold text-blue-700" href="/products">← All instruments</Link><p className="eyebrow mt-6">{product.category}</p><h1>{product.name}</h1><p>{product.description}</p></div></section>
      <section className="section"><div className="container grid gap-12 md:grid-cols-[.8fr_1.2fr]">
        <div className="product-art min-h-[340px] rounded-lg"><span className="!size-40 !text-7xl">{product.icon}</span></div>
        <div><span className="eyebrow">Performance at a glance</span><h2 className="mt-3 text-3xl font-bold">Designed for dependable results.</h2><p className="mt-3 leading-7 text-slate-600">{product.description}</p><ul className="mt-6 grid gap-3">{product.specifications.map((spec) => <li key={spec} className="flex gap-3 text-slate-700"><span className="font-bold text-blue-700">✓</span>{spec}</li>)}</ul><Link href={`/request-quote?product=${encodeURIComponent(product.name)}`} className="button button-primary mt-8">Request product information →</Link></div>
      </div></section>
      <section className="bg-[#f5f8fc] py-16"><div className="container grid gap-10 md:grid-cols-[.7fr_1.3fr]"><div><span className="eyebrow">Get expert advice</span><h2 className="mt-3 text-3xl font-bold">Need a closer look?</h2><p className="mt-3 leading-7 text-slate-600">Tell us about your application and our team will be in touch.</p></div><EnquiryForm product={product.name} /></div></section>
    </>
  );
}
