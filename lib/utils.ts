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

export function normalizeWhatsappNumber(_raw?: string): string {
  void _raw;
  return "8801581981332";
}

export function buildWhatsAppUrl(_rawNumber: string, message: string): string {
  void _rawNumber;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/8801581981332?text=${encoded}`;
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
