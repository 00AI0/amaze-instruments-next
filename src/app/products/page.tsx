import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/product-catalog";

export const metadata: Metadata = { title: "Instrument Catalog", description: "Search and filter laboratory and industrial instruments from Amaze Instruments." };

export default function ProductsPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Product catalog</span><h1>Find the right instrument for the job.</h1><p>Explore reliable measurement and testing equipment, selected for the work you do every day.</p></div></section><section className="section"><div className="container"><ProductCatalog /></div></section></>;
}
