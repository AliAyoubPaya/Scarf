import Link from "next/link";
import { CheckoutExperience } from "@/components/local/checkout/checkout-experience";
import { SiteFooter } from "@/components/local/site-footer";
import { SiteHeader } from "@/components/local/site-header";
import { SiteContainer } from "@/components/local/site-container";
import { accountConfigured, accountSession } from "@/lib/commerce/account";

export const metadata = { title: "Secure checkout — HS by Saman", robots: { index: false, follow: false } };

export default async function CheckoutPage() {
  const showSignIn = accountConfigured() && !(await accountSession());
  return <div className="min-h-screen bg-[#fbfaf8] text-[#302a23]">
    <SiteHeader />
    <main>
      {showSignIn ? <SiteContainer className="pt-5">
        <p className="rounded-md border border-brand-gold-line bg-white px-4 py-3 text-sm">
          Already have an account? <Link href="/account?next=checkout" className="text-brand-gold-ink underline">Sign in</Link> to save this order to My Account. If you’re new, we’ll email you a link to set your password after checkout.
        </p>
      </SiteContainer> : null}
      <CheckoutExperience />
    </main>
    <SiteFooter />
  </div>;
}
