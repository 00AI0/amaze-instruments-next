import Link from "next/link";
import { categories } from "@/lib/constants";

export function CategoryGrid() {
  return (
    <div className="grid-cards">
      {categories.map((category) => (
        <Link key={category.slug} href={`/categories/${category.slug}`} className="card p-6">
          <span className="grid size-12 place-items-center rounded-md bg-blue-50 text-2xl text-blue-700">{category.icon}</span>
          <h3 className="mt-5 text-lg font-bold">{category.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{category.description}</p>
          <span className="mt-3 inline-block text-sm font-bold text-blue-700">View category →</span>
        </Link>
      ))}
    </div>
  );
}
