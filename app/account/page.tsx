import Link from "next/link";
import { AccountForm, SignOut } from "@/components/local/account/account-form";
import { OrderStatus, orderDate, orderTotal } from "@/components/local/account/order-display";
import { accountConfigured, accountSession, requestAccount, type AccountOrder } from "@/lib/commerce/account";

export const dynamic = "force-dynamic";

export default async function AccountPage({ searchParams }: PageProps<"/account">) {
  const query = await searchParams;
  const pageValue = Number(query.page);
  const page = Number.isSafeInteger(pageValue) && pageValue > 0 && pageValue <= 10000 ? pageValue : 1;
  const token = accountConfigured() ? await accountSession() : undefined;
  let orders: { orders: AccountOrder[]; pages: number } | null = null;
  let unavailable = false;
  if (token) {
    try {
      const result = await requestAccount("orders", token, { page });
      if (result.ok) orders = await result.json();
      else unavailable = result.status !== 401;
    } catch { unavailable = true; }
  }

  return <>
    <h1 className="mb-8 text-center font-heading text-4xl">My Account</h1>
    {unavailable ? <div className="text-center"><p role="status">Your orders couldn’t load. Please refresh and try again.</p><SignOut /></div> : orders ? (
      <section className="mx-auto max-w-4xl rounded-xl border border-brand-gold-line bg-white p-5 sm:p-8">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-heading text-2xl">Your orders</h2><SignOut />
        </div>
        {orders.orders.length ? <ul className="divide-y divide-brand-gold-line">
          {orders.orders.map((order) => <li key={order.id} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-5">
            <div><Link href={`/account/orders/${order.id}`} className="font-medium text-brand-gold-ink underline">Order #{order.number}</Link><p className="mt-1 text-sm text-[#71695d]">{orderDate(order.createdAt)}</p></div>
            <OrderStatus order={order} /><p className="font-medium">{orderTotal(order.total, order.currency)}</p>
          </li>)}
        </ul> : <p className="py-7 text-sm text-[#71695d]">There are no orders on this page. <Link href="/collections/all" className="text-brand-gold-ink underline">Shop scarves</Link></p>}
        {orders.pages > 1 || page > 1 ? <nav aria-label="Order history pages" className="mt-4 flex justify-between gap-4 text-sm [&_a]:underline">
          {page > 1 ? <Link href={`/account?page=${page - 1}`}>Previous page</Link> : <span />}
          {page < orders.pages ? <Link href={`/account?page=${page + 1}`}>Next page</Link> : null}
        </nav> : null}
      </section>
    ) : <>
      {query.password === "updated" ? <p role="status" className="mb-4 text-center text-brand-gold-ink">Password saved. You can now sign in.</p> : null}
      <AccountForm initialMode={query.mode === "forgot" ? "forgot" : "login"} afterLogin={query.next === "checkout" ? "/checkout" : "/account"} />
    </>}
  </>;
}
