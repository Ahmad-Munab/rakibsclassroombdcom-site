import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBDT(amount: number): string {
  if (amount <= 0) return "ফ্রি";
  return `৳${amount.toLocaleString("en-US")}`;
}

export function calculateDiscountedPrice(
  originalPrice: number,
  discountPercent: number
): number {
  if (originalPrice <= 0) return 0;
  const clamped = Math.max(0, Math.min(95, discountPercent));
  return Math.round(originalPrice * (1 - clamped / 100));
}

export function normalizeWhatsappNumber(raw: string): string {
  const trimmed = (raw || "").trim();
  // Support WhatsApp username handles like "@md.salman7" or "md.salman7"
  if (/[a-zA-Z]/.test(trimmed)) {
    return trimmed.replace(/^@+/, "");
  }
  const digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("01") && digits.length === 11) {
    return `88${digits}`;
  }
  return digits;
}

export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const clean = normalizeWhatsappNumber(rawNumber);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${clean}?text=${encoded}`;
}

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `item-${Date.now()}`;
}
