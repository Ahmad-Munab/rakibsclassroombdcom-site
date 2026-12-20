"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Compass,
  Home,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettings } from "@/db/schema";

interface NavbarProps {
  settings: SiteSettings;
}

const RC_LOGO_URL =
  "https://assets.codervai.com/site/1779644840327-cropped-image.webp";

export function Navbar({ settings }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্স সম্পর্কে জানতে ও ডিসকাউন্টে ভর্তি হতে চাই।"
  );

  const navLinks = [
    { href: "/", label: "হোম", icon: Home },
    { href: "/courses", label: "সকল কোর্স", icon: BookOpen },
    { href: "/#premium-courses", label: "প্রিমিয়াম", icon: Sparkles },
    { href: "/#contact", label: "যোগাযোগ", icon: Compass },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none md:pt-4 md:px-6">
      <div className="pointer-events-auto md:max-w-6xl md:mx-auto">
        <nav
          className={`rc-navbar transition-all duration-300 md:rounded-2xl backdrop-blur-xl border-b md:border ${
            scrolled ? "rc-navbar--scrolled" : ""
          }`}
        >
          <div className="flex items-center justify-between h-16 md:h-14 px-4 sm:px-6 gap-3">
            {/* Official Rakib's Classroom Logo + Partner Pill */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={RC_LOGO_URL}
                alt={settings.brandName}
                width={140}
                height={40}
                className="h-9 sm:h-10 w-auto max-w-36 object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="hidden lg:inline-flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--rc-blue)]">
                Partner · RCSAVE
              </span>
            </Link>

            {/* Desktop Nav Links with underline animation matching Rakib's Classroom */}
            <div className="hidden md:flex items-center gap-0.5">
              {navLinks.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/courses"
                      ? pathname.startsWith("/courses")
                      : false;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-sm rounded-xl transition-all duration-200 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-current after:transition-transform after:origin-left after:duration-300 ${
                      isActive
                        ? "text-[var(--text-primary)] font-semibold after:scale-x-100"
                        : "text-[var(--text-muted)] font-medium hover:text-[var(--text-primary)] after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 opacity-80" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile inline quick tabs (like Rakib's Classroom mobile nav) */}
            <div className="md:hidden flex items-center gap-1 mx-auto">
              <Link
                href="/courses"
                className={`inline-flex items-center px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  pathname.startsWith("/courses")
                    ? "text-[var(--text-primary)] bg-[var(--bg-soft)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                Courses
              </Link>
              <Link
                href="/#premium-courses"
                className="inline-flex items-center px-2.5 py-1.5 text-xs font-semibold rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
              >
                Bundles
              </Link>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-full bg-[var(--text-primary)] text-[var(--bg-page)] hover:opacity-90 transition-all hover:scale-[1.03] active:scale-[0.97]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp হেল্প</span>
              </a>

              <Link
                href="/admin"
                className="hidden lg:inline-flex items-center rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                Admin
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle mobile menu"
                className="md:hidden p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-soft)] rounded-xl transition-colors cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="mx-3 mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--rc-nav-scrolled)] p-3 shadow-2xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-soft)]"
                  >
                    <Icon className="h-4 w-4 text-[var(--rc-blue)]" />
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
