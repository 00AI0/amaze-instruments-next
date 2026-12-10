import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export const metadata: Metadata = { title: "Request a Quote", description: "Tell us what you need and get a tailored instrument recommendation and quote." };

export default async function RequestQuotePage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const { product } = await searchParams;
  const requestedProduct = Array.isArray(product) ? product[0] : product;
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Request a quote</span><h1>Let’s find the right fit.</h1><p>Tell us about your application and requirements. Our team will follow up with helpful recommendations and pricing.</p></div></section><section className="section"><div className="container grid gap-12 md:grid-cols-[.7fr_1.3fr]"><aside><h2 className="text-2xl font-bold">A little context goes a long way.</h2><p className="mt-3 leading-7 text-slate-600">Include the measurement range, environment, or timeline if you have it. We’ll take it from there.</p><div className="notice mt-6">No obligation. Your information is only used to respond to your request.</div></aside><EnquiryForm product={requestedProduct} /></div></section></>;
}
