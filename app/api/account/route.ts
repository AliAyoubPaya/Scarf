import { cookies } from "next/headers";
import {
  ACCOUNT_COOKIE, ACCOUNT_COOKIE_OPTIONS, accountConfigured, requestAccount, validAccountToken,
} from "@/lib/commerce/account";
import { sameOrigin } from "@/lib/commerce/security";
import { CART_COOKIE } from "@/lib/commerce/woo-cart";
import { ORDER_CONFIRMATION_COOKIE } from "@/lib/commerce/order-confirmation";

const unavailable = "Customer accounts are temporarily unavailable. Please try again later.";
const json = (message: string, status = 200) =>
  Response.json({ message }, { status, headers: { "Cache-Control": "private, no-store" } });

export async function POST(request: Request) {
  if (!sameOrigin(request)) return json("Invalid request origin.", 403);
  if (!accountConfigured()) return json(unavailable, 503);
  if (Number(request.headers.get("content-length")) > 4096) return json("Request is too large.", 413);
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > 4096) return json("Request is too large.", 413);
    let input;
    try { input = JSON.parse(raw); } catch { return json("Please check the form and try again.", 400); }
    if (!input || typeof input !== "object") return json("Please check the form and try again.", 400);
    const { action, email, password, login, key } = input;
    if (action !== "register" && action !== "forgot" && action !== "reset" && action !== "login" && action !== "logout") {
      return json("Unsupported account action.", 400);
    }
    if (input.website) return json("Please check the form and try again.", 400);
    const jar = await cookies();
    const previousToken = jar.get(ACCOUNT_COOKIE)?.value;
    if (action === "logout") {
      if (previousToken) {
        const result = await requestAccount("logout", previousToken);
        if (!result.ok && result.status !== 401) return json(unavailable, 502);
      }
      jar.delete(ACCOUNT_COOKIE);
      jar.delete(CART_COOKIE);
      jar.delete(ORDER_CONFIRMATION_COOKIE);
      return json("Signed out.");
    }

    const reply = await requestAccount(action, undefined, { email, password, login, key });
    const data = await reply.json();
    if (!reply.ok) {
      const messages: Record<number, string> = {
        400: "Please check your details. If your password link expired, request a new one.",
        401: "Check your email and password, or request a new password link.",
        429: "Too many attempts. Please try again later.",
      };
      return json(messages[reply.status] || unavailable, messages[reply.status] ? reply.status : 502);
    }
    if (action === "login") {
      if (!validAccountToken(data.token)) return json(unavailable, 502);
      jar.set(ACCOUNT_COOKIE, data.token, ACCOUNT_COOKIE_OPTIONS);
      jar.delete(ORDER_CONFIRMATION_COOKIE);
      return json("Signed in.");
    }
    if (action === "reset") {
      if (data.updated !== true) return json(unavailable, 502);
      return json("Password saved. You can now sign in.");
    }
    if (data.accepted !== true) return json(unavailable, 502);
    return json("If this email can receive an account link, check your inbox or spam folder.");
  } catch {
    return json(unavailable, 502);
  }
}
