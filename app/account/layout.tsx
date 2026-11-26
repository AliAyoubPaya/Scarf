import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { accountConfigured } from "@/lib/commerce/account";
import { SiteHeader } from "@/components/local/site-header";
import { SiteFooter } from "@/components/local/site-footer";
import { SiteContainer } from "@/components/local/site-container";

export const metadata: Metadata = {
  title: "My Account — HS by Saman",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-[#fbfaf8] text-[#302a23]">
    <SiteHeader />
    <main className="py-(--site-section-space)">
      <SiteContainer>{accountConfigured() ? children : <section className="mx-auto max-w-lg rounded-xl border border-brand-gold-line bg-white p-7 sm:p-10">
        <h1 className="font-heading text-4xl">My Account</h1>
        <p className="mt-4 text-[#71695d]">Customer sign-in is not available yet. You can still place an order as a guest and get an order number at checkout.</p>
        <p className="mt-3 text-[#71695d]">For an existing order, send our team your order number and tell us what you need help with.</p>
        <Link href="/pages/contact#contact-message" className="mt-6 inline-flex min-h-11 items-center text-brand-gold-ink underline">Ask about an order</Link>
      </section>}</SiteContainer>
    </main>
    <SiteFooter />
  </div>;
}
