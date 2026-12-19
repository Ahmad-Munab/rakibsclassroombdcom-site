"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  Home,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettings } from "@/db/schema";

interface NavbarProps {
  settings: SiteSettings;
}

export function Navbar({ settings }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্স সম্পর্কে জানতে ও ডিসকাউন্টে ভর্তি হতে চাই।"
  );

  const navLinks = [
    { href: "/", label: "হোম", icon: Home },
    { href: "/courses", label: "সব কোর্স", icon: BookOpen },
    { href: "/#how-it-works", label: "ডিসকাউন্ট ও গাইড", icon: Sparkles },
    { href: "/#contact", label: "যোগাযোগ", icon: MessageCircle },
  ];

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div
          className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] px-4 py-2.5 shadow-lg backdrop-blur-xl"
          style={{ backgroundColor: "var(--bg-glass)" }}
        >
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0097fe] to-[#0944df] text-white shadow-md shadow-[#0097fe]/25 transition group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)] sm:text-base">
                {settings.brandName}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0097fe]">
                <ShieldCheck className="h-3 w-3" />
                অফিশিয়াল অ্যাফিলিয়েট পার্টনার
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[#0097fe]/10 hover:text-[#0097fe]"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#052e16] shadow-md shadow-[#25D366]/20 transition hover:brightness-105"
            >
              <MessageCircle className="h-4 w-4 fill-current" />
              WhatsApp-এ কথা বলো
            </a>

            <Link
              href="/admin"
              className="hidden lg:inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-[#fbbf24]/50 hover:text-[#fbbf24]"
            >
              Admin
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] md:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="mt-2 rounded-2xl border border-[var(--border-subtle)] p-3 shadow-xl backdrop-blur-xl md:hidden"
            style={{ backgroundColor: "var(--bg-glass)" }}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[#0097fe]/10"
                  >
                    <Icon className="h-4 w-4 text-[#0097fe]" />
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-[#052e16]"
              >
                <MessageCircle className="h-4 w-4 fill-current" />
                সরাসরি WhatsApp-এ মেসেজ করো
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex items-center justify-center rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]"
              >
                Admin Panel
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
