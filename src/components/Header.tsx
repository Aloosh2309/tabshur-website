"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";
import { dict, t } from "@/lib/i18n";

export default function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: `/${locale}`, label: t(dict.nav.home, locale) },
    { href: `/${locale}/work`, label: t(dict.nav.work, locale) },
    { href: `/${locale}/media`, label: t(dict.nav.media, locale) },
    { href: `/${locale}/contact`, label: t(dict.nav.contact, locale) },
  ];
  const other: Locale = locale === "ar" ? "en" : "ar";
  const switchHref = pathname.replace(`/${locale}`, `/${other}`) || `/${other}`;
  const isActive = (href: string) =>
    href === `/${locale}` ? pathname === href : pathname.startsWith(href);

  // Pages whose top section is a dark chalk-sketch background
  const darkTop =
    pathname === `/${locale}` ||
    pathname === `/${locale}/work` ||
    pathname === `/${locale}/media` ||
    pathname === `/${locale}/contact`;
  const onDark = darkTop && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "bg-chalk-paper/90 shadow-sm backdrop-blur" : open ? "bg-chalk-paper" : "bg-transparent"
      } ${onDark ? "text-white" : "text-chalk-ink"}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href={`/${locale}`} aria-label="Tabshur طبشور">
          <Image
            src={onDark ? "/brand/logo-full-light.png" : "/brand/logo-full.png"}
            alt="طبشور Tabshur"
            width={140}
            height={52}
            priority
            className="h-10 w-auto md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-bold">
              <span className={`chalk-underline ${isActive(l.href) ? `is-on ${onDark ? "text-chalk-peach" : "text-chalk-red"}` : ""}`}>{l.label}</span>
            </Link>
          ))}
          <Link
            href={switchHref}
            className={`rounded-stick border-2 px-4 py-1.5 text-xs font-bold transition ${
              onDark ? "border-white/50 hover:border-white hover:bg-white/10" : "border-chalk-ink/15 hover:border-chalk-red hover:text-chalk-red"
            }`}
          >
            {other === "ar" ? "العربية" : "English"}
          </Link>
        </nav>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={locale === "ar" ? "القائمة" : "Menu"}
        >
          <span className={`h-0.5 w-6 rounded-full transition ${onDark ? "bg-white" : "bg-chalk-ink"} ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded-full transition ${onDark ? "bg-white" : "bg-chalk-ink"} ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded-full transition ${onDark ? "bg-white" : "bg-chalk-ink"} ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="border-t border-chalk-blush bg-chalk-paper px-5 pb-6 pt-2 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={`block py-3 text-lg font-bold ${isActive(l.href) ? "text-chalk-red" : ""}`}>
              {l.label}
            </Link>
          ))}
          <Link href={switchHref} className="mt-2 inline-block rounded-stick border-2 border-chalk-ink/15 px-5 py-2 text-sm font-bold">
            {other === "ar" ? "العربية" : "English"}
          </Link>
        </nav>
      )}
    </header>
  );
}
