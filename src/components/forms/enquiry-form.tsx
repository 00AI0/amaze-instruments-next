"use client";

import { useState, type FormEvent } from "react";
import { submitEnquiry } from "@/services/enquiries";

export function EnquiryForm({ product }: { product?: string }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setStatus("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      await submitEnquiry({
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        company: String(formData.get("company") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        product: product ?? String(formData.get("product") ?? ""),
        message: String(formData.get("message") ?? ""),
      });
      setStatus("Thank you — your enquiry has been sent. Our team will be in touch shortly.");
      form.reset();
    } catch (error) {
      setStatus(error instanceof Error && error.message.startsWith("Enquiry submission is not configured")
        ? error.message
        : "We couldn't send your enquiry right now. Please try again or email hello@amazeinstruments.com.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" autoComplete="name" required maxLength={120} /></div>
        <div className="field"><label htmlFor="email">Work email *</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" maxLength={160} /></div>
        <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
        {product && <p className="notice field-full">Product of interest: <strong>{product}</strong></p>}
        {!product && <div className="field field-full"><label htmlFor="product">Product of interest</label><input id="product" name="product" maxLength={160} /></div>}
        <div className="field field-full"><label htmlFor="message">How can we help? *</label><textarea id="message" name="message" required maxLength={3000} /></div>
      </div>
      <div><button className="button button-primary" type="submit" disabled={pending}>{pending ? "Sending..." : "Send enquiry →"}</button></div>
      <p className="text-sm text-slate-500">Fields marked * are required. Your details are used only to respond to your enquiry.</p>
      {status && <p className="notice" role="status">{status}</p>}
    </form>
  );
}
