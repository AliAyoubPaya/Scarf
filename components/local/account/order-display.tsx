import type { AccountOrder } from "@/lib/commerce/account";

export function orderTotal(amount: string, currency: string) {
  return new Intl.NumberFormat("en-PK", { style: "currency", currency }).format(Number(amount));
}

export function orderDate(value: string | null) {
  return value ? new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeZone: "Asia/Karachi" }).format(new Date(value)) : "—";
}

export function OrderStatus({ order }: { order: AccountOrder }) {
  return <span className="rounded-full bg-brand-gold-soft px-3 py-1 text-xs font-medium text-brand-gold-ink">
    {order.status === "processing" ? "Preparing your order" : order.statusLabel}
  </span>;
}
