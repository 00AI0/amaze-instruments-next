import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[#102c52] text-white">
      <div className="absolute inset-0 opacity-30" aria-hidden="true" style={{ backgroundImage: "url('/images/hero-grid.svg'), radial-gradient(circle at 75% 45%, #4c9cf2 0, transparent 26%), linear-gradient(120deg, transparent 50%, #1d5e9d 100%)" }} />
      <div className="container relative grid min-h-[570px] items-center gap-8 py-16 md:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-2xl">
          <p className="eyebrow !text-blue-200">Precision for every process</p>
          <h1 className="mt-5 text-5xl font-bold leading-[1.06] tracking-[-.05em] sm:text-6xl">Better measurements.<br /><span className="text-blue-200">Bolder possibilities.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">Laboratory and industrial instruments selected for accuracy, backed by people who understand your work.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="button button-white" href="/products">Explore instruments <span aria-hidden="true">→</span></Link>
            <Link className="button border border-white/40 text-white hover:bg-white/10" href="/request-quote">Talk to an expert</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-blue-100"><span>✓ Application-led guidance</span><span>✓ Reliable global supply</span></div>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[410px] place-items-center rounded-full border border-white/15 bg-white/[.04]">
          <div className="absolute inset-[12%] rounded-full border border-white/15" />
          <div className="absolute inset-[25%] rounded-full border border-white/20" />
          <div className="relative grid h-48 w-48 place-items-center rounded-[2rem] border border-white/30 bg-gradient-to-br from-white/25 to-white/5 shadow-2xl backdrop-blur">
            <span className="text-8xl text-white" aria-hidden="true">◈</span>
          </div>
          <span className="absolute left-[8%] top-[23%] rounded-lg border border-white/20 bg-[#173b67] px-4 py-3 text-sm shadow-lg">Precision <strong className="ml-2 text-blue-200">in every detail</strong></span>
          <span className="absolute bottom-[18%] right-[4%] rounded-lg border border-white/20 bg-[#173b67] px-4 py-3 text-sm shadow-lg">Support <strong className="ml-1 text-blue-200">that lasts</strong></span>
          <span className="absolute right-[5%] top-[17%] size-3 rounded-full bg-sky-300 shadow-[0_0_22px_8px_#8dd8ff55]" />
        </div>
      </div>
    </section>
  );
}
