import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

interface FloatingWhatsappProps {
  whatsappNumber: string;
}

export function FloatingWhatsapp({ whatsappNumber }: FloatingWhatsappProps) {
  const href = buildWhatsAppUrl(
    whatsappNumber,
    "হ্যালো! আমি Rakib's Classroom-এর কোর্স কিনতে চাই এবং ডিসকাউন্ট সম্পর্কে জানতে চাই।"
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Helpline"
      className="rc-helpline-pulse fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border-2 border-white/80 bg-gradient-to-r from-[#f97316] to-[#f59e0b] px-4 py-2.5 text-sm font-bold text-white shadow-xl transition hover:scale-105"
    >
      <MessageCircle className="h-5 w-5 fill-white text-[#f97316]" />
      <span>হেল্পলাইন • WhatsApp</span>
    </a>
  );
}
