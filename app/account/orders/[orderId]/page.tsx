import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { OrderStatus, orderDate, orderTotal } from "@/components/local/account/order-display";
import { accountConfigured, accountSession, requestAccount, type AccountOrderDetails } from "@/lib/commerce/account";

export const dynamic = "force-dynamic";

export default async function AccountOrderPage({ params, searchParams }: PageProps<"/account/orders/[orderId]">) {
  if (!accountConfigured()) notFound();
  const { orderId } = await params;
  if (!/^[1-9]\d{0,9}$/.test(orderId)) notFound();
  const token = await accountSession();
  if (!token) redirect("/account");
  const reply = await requestAccount("order", token, { id: Number(orderId) }).catch(() => null);
  if (reply?.status === 401) redirect("/account");
  if (reply?.status === 404) notFound();
  if (!reply?.ok) return <p role="status">Order details couldn’t load. Please refresh and try again.</p>;
  const order = await reply.json() as AccountOrderDetails;
  const placed = (await searchParams).placed === "1";
  return <section className="mx-auto max-w-3xl rounded-xl border border-brand-gold-line bg-white p-5 sm:p-8">
    <Link href="/account" className="text-sm text-brand-gold-ink underline">Back to your orders</Link>
    {placed ? <p className="mt-6 text-brand-gold-ink" role="status">Thank you. Your order has been received.</p> : null}
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-heading text-3xl">Order #{order.number}</h1><OrderStatus order={order} />
    </div>
    <p className="mt-2 text-sm text-[#71695d]">{orderDate(order.createdAt)}{order.payment ? ` · ${order.payment}` : ""}</p>
    <h2 className="mt-8 font-heading text-xl">Order items</h2>
    <ul className="mt-3 divide-y divide-brand-gold-line border-y border-brand-gold-line">
      {order.items.map((item) => <li key={item.id} className="flex items-center justify-between gap-4 py-4">
        <div>{item.name}<p className="mt-1 text-sm text-[#71695d]">Quantity {item.quantity}</p></div>
        <p className="shrink-0">{orderTotal(item.total, order.currency)}</p>
      </li>)}
    </ul>
    <p className="mt-5 flex justify-between font-medium"><span>Total</span><span>{orderTotal(order.total, order.currency)}</span></p>
  </section>;
}
