import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { company } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact", description: "Talk with an Amaze Instruments specialist about your instrument or application." };

export default function ContactPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">We’re here to help</span><h1>Let’s talk about your application.</h1><p>Ask us a question, discuss an instrument, or get help planning your next project.</p></div></section><section className="section"><div className="container grid gap-12 md:grid-cols-[.7fr_1.3fr]"><aside><span className="eyebrow">Get in touch</span><h2 className="mt-3 text-2xl font-bold">Real answers from real specialists.</h2><p className="mt-3 leading-7 text-slate-600">Share a few details and the right person from our team will follow up.</p><div className="mt-7 grid gap-5 text-sm"><div><strong className="block text-slate-900">Email</strong><a className="text-blue-700" href={`mailto:${company.email}`}>{company.email}</a></div><div><strong className="block text-slate-900">Phone</strong><a className="text-blue-700" href="tel:+18005550184">{company.phone}</a></div><div><strong className="block text-slate-900">Office</strong><span className="text-slate-600">{company.address}</span></div></div><Link className="mt-7 inline-block text-link" href="/request-quote">Need pricing? Request a quote →</Link></aside><EnquiryForm /></div></section></>;
}
