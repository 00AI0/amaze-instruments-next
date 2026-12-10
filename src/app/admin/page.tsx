import type { Metadata } from "next";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <section className="section"><div className="container max-w-2xl"><span className="eyebrow">Administration</span><h1 className="mt-3 text-4xl font-bold">Content dashboard</h1><p className="mt-4 leading-7 text-slate-600">This starter reserves a home for product and enquiry management. Connect Firebase Authentication and enforce server-side authorization before exposing admin data or actions.</p><div className="notice mt-7">Admin authentication and role-based access must be configured before production use. Public access to this page does not grant access to data.</div></div></section>;
}
