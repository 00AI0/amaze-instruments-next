import Link from "next/link";
import { CategoryGrid } from "@/components/categories/category-grid";
import { HomeHero } from "@/components/hero/hero";
import { ProductCard } from "@/components/products/product-card";
import { products } from "@/data/products";

const reasons = [
  ["Engineered for accuracy", "Thoughtfully selected instruments with performance data you can trust."],
  ["Experts who listen", "Get recommendations shaped around your application, not a catalog script."],
  ["Support beyond delivery", "Calibration, onboarding, and responsive technical help throughout ownership."],
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Explore our range</span><h2>Purpose-built instruments for your world.</h2><p>From routine lab work to critical production controls, find the right tools for confident results.</p></div>
          <CategoryGrid />
        </div>
      </section>

      <section className="section bg-[#f5f8fc]">
        <div className="container grid items-center gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div className="section-heading mb-0"><span className="eyebrow">The Amaze difference</span><h2>Precision is only the beginning.</h2><p>Good instruments make better work possible. Great partnerships make it sustainable.</p><Link className="button button-primary mt-4" href="/about">Why Amaze Instruments →</Link></div>
          <div className="grid gap-5">
            {reasons.map(([title, description], index) => <div key={title} className="flex gap-5 rounded-lg border border-slate-200 bg-white p-5"><span className="grid size-11 shrink-0 place-items-center rounded-md bg-blue-50 font-bold text-blue-700">0{index + 1}</span><div><h3 className="font-bold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{description}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div className="section-heading mb-0"><span className="eyebrow">Selected instruments</span><h2>Trusted tools. Clear results.</h2></div><Link className="text-link" href="/products">View full catalog →</Link></div>
          <div className="grid-cards">{products.filter((product) => product.featured).slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>

      <section className="section bg-[#f5f8fc]">
        <div className="container grid gap-12 md:grid-cols-2">
          <div className="section-heading mb-0"><span className="eyebrow">Quality you can verify</span><h2>Confidence in every reading.</h2><p>Our quality-first approach connects instrument selection with traceable calibration, clear documentation, and dependable support.</p><Link className="text-link" href="/certifications">Our quality commitments →</Link></div>
          <div className="grid grid-cols-2 gap-3">{["Traceability options", "Calibration support", "Clear documentation", "Quality focused"].map((item) => <div key={item} className="grid min-h-28 place-items-center rounded-lg border border-slate-200 bg-white p-4 text-center text-sm font-bold text-slate-700"><span className="mb-2 text-xl text-blue-700">✓</span>{item}</div>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Serving critical work</span><h2>Built for industries that move the world.</h2></div>
          <div className="grid-cards">{["Pharmaceutical & biotech", "Food & beverage", "Energy & utilities", "Water & environmental", "Advanced manufacturing", "Research & education"].map((industry, index) => <div key={industry} className="flex items-center gap-4 rounded-lg border border-slate-200 p-5"><span className="text-2xl text-blue-700">{["⌬", "◌", "ϟ", "⌁", "⚙", "⌘"][index]}</span><span className="font-semibold">{industry}</span></div>)}</div>
        </div>
      </section>

      <section className="bg-[#f5f8fc] py-20">
        <div className="container grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center"><div><span className="eyebrow">Partner perspective</span><h2 className="mt-3 text-3xl font-bold tracking-tight">The right instrument—and the right advice—make all the difference.</h2></div><blockquote className="rounded-lg border border-slate-200 bg-white p-7 text-slate-600"><p className="leading-7">“Amaze helped our team compare options, get our measurement workflow in place, and stay on schedule. Their technical support feels like an extension of our lab.”</p><footer className="mt-5 font-bold text-slate-900">Sample testimonial <span className="font-normal text-slate-500">· Replace with an approved customer statement</span></footer></blockquote></div>
      </section>

      <section className="bg-blue-700 py-16 text-white"><div className="container flex flex-wrap items-center justify-between gap-7"><div><span className="eyebrow !text-blue-200">Let’s solve it together</span><h2 className="mt-2 text-3xl font-bold">Tell us what you need to measure.</h2><p className="mt-2 text-blue-100">Our specialists will help you find the right fit.</p></div><Link href="/request-quote" className="button button-white">Request a quote →</Link></div></section>
    </>
  );
}
