import type { Metadata } from "next";
import { CategoryGrid } from "@/components/categories/category-grid";

export const metadata: Metadata = { title: "Instrument Categories", description: "Browse laboratory and industrial instrument categories." };

export default function CategoriesPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Explore by application</span><h1>Solutions for every measurement.</h1><p>Browse instrument families to find the equipment, expertise, and support your process needs.</p></div></section><section className="section"><div className="container"><CategoryGrid /></div></section></>;
}
