"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookMarked,
  BookOpen,
  FileText,
  HelpCircle,
  Home,
  Menu,
  MessageCircle,
  Tag,
  X,
} from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettings } from "@/db/schema";

interface NavbarProps {
  settings: SiteSettings;
}

const RC_LOGO_DARK =
  "https://assets.codervai.com/site/1779644840327-cropped-image.webp";
const RC_LOGO_LIGHT =
  "https://assets.codervai.com/site/1779645739472-cropped-image.webp";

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

  // Ensure every new page navigation starts cleanly at the top (y=0),
  // while Back/Forward browser history preserves previous scroll position.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "auto";
    }
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsappNumber,
    "আসসালামু আলাইকুম! আমি Rakib's Classroom-এর কোর্স সম্পর্কে জানতে ও ডিসকাউন্টে ভর্তি হতে চাই।"
  );

  const navLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/courses", label: "Courses", icon: BookOpen },
    { href: "/books", label: "Store", icon: BookMarked },
    { href: "/promo-code", label: "Promo", icon: Tag },
    { href: "/how-to-enroll", label: "Guide", icon: HelpCircle },
    { href: "/blog", label: "Blog", icon: FileText },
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
            {/* Official Rakib's Classroom × ACS Logo (Native Light & Dark variants) */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={RC_LOGO_LIGHT}
                alt={settings.brandName}
                width={140}
                height={40}
                className="h-8 sm:h-9 w-auto max-w-36 object-contain transition-transform duration-200 group-hover:scale-[1.02] [html[data-theme='dark']_&]:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={RC_LOGO_DARK}
                alt={settings.brandName}
                width={140}
                height={40}
                className="hidden h-8 sm:h-9 w-auto max-w-36 object-contain transition-transform duration-200 group-hover:scale-[1.02] [html[data-theme='dark']_&]:block"
              />
              <span className="inline-flex items-center rounded-full border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[var(--rc-blue)] shrink-0">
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
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm rounded-xl transition-all duration-200 hover:bg-black/[0.045] [html[data-theme='dark']_&]:hover:bg-white/[0.07] after:absolute after:bottom-0.5 after:left-3.5 after:right-3.5 after:h-[2.5px] after:rounded-full after:bg-current after:transition-transform after:origin-left after:duration-300 ${
                      isActive
                        ? "text-[var(--text-primary)] font-bold after:scale-x-100"
                        : "text-[var(--text-muted)] font-semibold hover:text-[var(--text-primary)] after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    <Icon className="h-4 w-4 opacity-85" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile quick actions stay clean in right controls to avoid cramped phone header */}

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
                <span>WhatsApp</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Helpline"
                className="sm:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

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
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
