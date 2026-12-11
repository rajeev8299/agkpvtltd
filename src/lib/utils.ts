import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatCurrency(
  amount: number | string | null | undefined,
  currency = "USD",
  fallback = "Available Upon Request"
): string {
  if (amount === null || amount === undefined || amount === "") {
    return fallback;
  }
  const numeric = typeof amount === "string" ? Number(amount) : amount;
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return fallback;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(numeric);
}

/**
 * Strip control characters and basic HTML tags from plain text inputs
 * to mitigate stored XSS before persisting or rendering.
 */
export function sanitizePlainText(input: string): string {
  return input
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

export function buildWhatsAppUrl(
  phoneNumber: string | null | undefined,
  message: string
): string | null {
  const raw = (phoneNumber || "").replace(/[^\d]/g, "");
  if (!raw) return null;
  return `https://wa.me/${raw}?text=${encodeURIComponent(message)}`;
}

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");
  return raw.replace(/\/$/, "");
}
