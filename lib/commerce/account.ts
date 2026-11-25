import "server-only";

import { cookies } from "next/headers";
import { wooBaseUrl } from "@/lib/commerce/config";

export const ACCOUNT_COOKIE = "hs_customer_session";
export const ACCOUNT_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 86_400,
} as const;

export type AccountOrder = {
  id: number;
  number: string;
  status: string;
  statusLabel: string;
  createdAt: string | null;
  total: string;
  currency: string;
};
export type AccountOrderDetails = AccountOrder & {
  payment: string;
  items: { id: number; name: string; quantity: number; total: string }[];
};

export const accountConfigured = () => (process.env.WOO_ACCOUNT_SECRET?.trim().length ?? 0) >= 32;
export const accountSession = async () => (await cookies()).get(ACCOUNT_COOKIE)?.value;
export const validAccountToken = (value: unknown): value is string =>
  typeof value === "string" && /^[1-9]\d{0,9}\.[a-zA-Z0-9]{43}$/.test(value);

type Action = "register" | "login" | "logout" | "forgot" | "reset" | "profile" | "orders" | "order" | "receipt";

export function accountHeaders(session?: string): Record<string, string> {
  if (!accountConfigured()) throw new Error("Account integration unavailable");
  return {
    "X-HS-Account-Secret": process.env.WOO_ACCOUNT_SECRET!.trim(),
    ...(session ? { "X-HS-Customer-Session": session } : {}),
  };
}

export function requestAccount(action: Action, session?: string, body: object = {}) {
  return fetch(new URL(`/wp-json/hs-account/v1/${action}`, wooBaseUrl()), {
    method: "POST",
    headers: { "Content-Type": "application/json", ...accountHeaders(session) },
    body: JSON.stringify(body),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(12000),
  });
}
