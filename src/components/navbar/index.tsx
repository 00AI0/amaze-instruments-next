import Link from "next/link";
import Image from "next/image";
import { categories, company } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="container flex min-h-[76px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Amaze Instruments home">
          <Image src="/logos/amaze-mark.svg" width={40} height={40} alt="" aria-hidden="true" />
          <span className="leading-tight">
            <strong className="block text-[1.05rem] tracking-tight text-slate-900">AMAZE</strong>
            <span className="text-[.63rem] font-bold tracking-[.19em] text-slate-500">INSTRUMENTS</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-700 md:flex" aria-label="Main navigation">
          <details className="group relative">
            <summary className="cursor-pointer list-none py-4 hover:text-blue-700">Products <span aria-hidden="true">⌄</span></summary>
            <div className="absolute left-1/2 top-full grid w-[540px] -translate-x-1/2 grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-white p-5 shadow-xl">
              {categories.map((category) => (
                <Link key={category.slug} href={`/categories/${category.slug}`} className="rounded-md p-3 hover:bg-blue-50">
                  <span className="block text-sm font-bold text-slate-900">{category.name}</span>
                  <span className="mt-1 block text-xs font-normal leading-relaxed text-slate-500">{category.description}</span>
                </Link>
              ))}
              <Link href="/products" className="col-span-2 border-t border-slate-100 pt-3 text-blue-700">Browse all products →</Link>
            </div>
          </details>
          <Link href="/about" className="hover:text-blue-700">About</Link>
          <Link href="/certifications" className="hover:text-blue-700">Quality</Link>
          <Link href="/contact" className="hover:text-blue-700">Contact</Link>
          <Link href="/request-quote" className="button button-primary min-h-10">Request a quote</Link>
        </nav>
        <details className="group relative md:hidden">
          <summary className="grid size-11 cursor-pointer list-none place-items-center rounded-md border border-slate-200 text-xl" aria-label="Open navigation menu">☰</summary>
          <nav className="absolute right-0 top-[52px] grid w-64 gap-1 rounded-lg border border-slate-200 bg-white p-3 shadow-xl" aria-label="Mobile navigation">
            <Link className="rounded p-3 hover:bg-blue-50" href="/products">Products</Link>
            <Link className="rounded p-3 hover:bg-blue-50" href="/about">About</Link>
            <Link className="rounded p-3 hover:bg-blue-50" href="/certifications">Quality & certifications</Link>
            <Link className="rounded p-3 hover:bg-blue-50" href="/contact">Contact</Link>
            <Link className="button button-primary mt-2" href="/request-quote">Request a quote</Link>
          </nav>
        </details>
      </div>
      <span className="sr-only">{company.name}</span>
    </header>
  );
}
