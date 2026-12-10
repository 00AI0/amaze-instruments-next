import Link from "next/link";
import { categories, company } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="text-xl font-extrabold tracking-wide text-white">AMAZE <span className="text-blue-300">INSTRUMENTS</span></Link>
            <p className="max-w-sm">Precision instruments and practical expertise to help your team make confident decisions.</p>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <div><h3>Explore</h3><div className="footer-links"><Link href="/about">About us</Link><Link href="/products">All products</Link><Link href="/certifications">Quality & certifications</Link></div></div>
          <div><h3>Categories</h3><div className="footer-links">{categories.slice(0, 3).map((category) => <Link key={category.slug} href={`/categories/${category.slug}`}>{category.name}</Link>)}</div></div>
          <div><h3>Talk to an expert</h3><p>{company.phone}<br />{company.address}</p><Link href="/contact" className="text-white">Contact our team →</Link></div>
        </div>
        <div className="footer-bottom">© {new Date().getFullYear()} {company.name}. Built around accuracy, service, and trust.</div>
      </div>
    </footer>
  );
}
