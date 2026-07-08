import Link from "next/link";
import Image from "next/image";
import type { Locale, Settings, Category } from "@/lib/types";
import { dict, t } from "@/lib/i18n";
import ChalkPattern from "./ChalkPattern";

const ICONS: Record<string, string> = {
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.3 2.2 12s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 2.2a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm6.4-3.8a1.44 1.44 0 1 0 0 2.9 1.44 1.44 0 0 0 0-2.9z",
  twitter:
    "M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L1.6 2H8l4.4 5.8L18.9 2zm-1.1 18.1h1.7L7.1 3.8H5.3l12.5 16.3z",
  linkedin:
    "M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.25h4.52V23H.24V8.25zM8.34 8.25h4.33v2h.06c.6-1.14 2.07-2.34 4.27-2.34 4.56 0 5.4 3 5.4 6.9V23h-4.5v-7.1c0-1.7-.03-3.9-2.37-3.9-2.38 0-2.74 1.85-2.74 3.77V23H8.34V8.25z",
  youtube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z",
  tiktok:
    "M12.8 2h3.2c.2 1.7 1.3 3.9 3.9 4.2v3.2c-1.5 0-2.9-.5-3.9-1.2v6.9a6.6 6.6 0 1 1-6.6-6.6c.3 0 .7 0 1 .1v3.4a3.2 3.2 0 1 0 2.4 3.1V2z",
  whatsapp:
    "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.3c-.2.7-1.3 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1a16 16 0 0 1-6.9-6.1c-.8-1.3-1.2-2.7-.9-3.6.2-.7 1-1.6 1.5-1.6h.8c.2 0 .5-.1.8.6l1 2.4c.1.2.1.4 0 .6l-.5.8c-.1.2-.3.4-.1.7a10 10 0 0 0 4.4 3.9c.3.1.4.1.6-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4.1.2.1.7-.1 1.1z",
};

export function SocialIcon({ name, href, light = false }: { name: string; href: string; light?: boolean }) {
  const d = ICONS[name];
  if (!d || !href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
        light ? "bg-white/10 text-white hover:bg-chalk-red" : "bg-chalk-blush text-chalk-ink hover:bg-chalk-red hover:text-white"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" width="18" height="18" fill="currentColor">
        <path d={d} />
      </svg>
    </a>
  );
}

export default function Footer({
  locale,
  settings,
  categories,
}: {
  locale: Locale;
  settings: Settings;
  categories: Category[];
}) {
  return (
    <footer className="relative mt-24 overflow-hidden bg-chalk-ink text-white">
      <ChalkPattern seed={12} rows={1} className="absolute -top-8 w-full" opacity={0.12} />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <Image src="/brand/logo-full-light.png" alt="طبشور Tabshur" width={160} height={60} className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/70">{t(settings.seo.description, locale)}</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold text-chalk-peach">{t(dict.footer.contact, locale)}</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li><a href={`mailto:${settings.contact.email}`} className="hover:text-chalk-peach">{settings.contact.email}</a></li>
            <li><a href={`tel:${settings.contact.phone.replace(/\s/g, "")}`} dir="ltr" className="hover:text-chalk-peach">{settings.contact.phone}</a></li>
            <li>{t(settings.contact.address, locale)}</li>
          </ul>
          <div className="mt-4 flex gap-2">
            {Object.entries(settings.social).map(([k, v]) => (
              <SocialIcon key={k} name={k} href={v} light />
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold text-chalk-peach">{t(dict.footer.categories, locale)}</h3>
          <ul className="space-y-2 text-sm text-white/80">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/${locale}/work?cat=${c.id}`} className="hover:text-chalk-peach">{t(c.label, locale)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-bold text-chalk-peach">{t(dict.footer.sitemap, locale)}</h3>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link href={`/${locale}`} className="hover:text-chalk-peach">{t(dict.nav.home, locale)}</Link></li>
            <li><Link href={`/${locale}/work`} className="hover:text-chalk-peach">{t(dict.nav.work, locale)}</Link></li>
            <li><Link href={`/${locale}/media`} className="hover:text-chalk-peach">{t(dict.nav.media, locale)}</Link></li>
            <li><Link href={`/${locale}/contact`} className="hover:text-chalk-peach">{t(dict.nav.contact, locale)}</Link></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Tabshur طبشور — {t(dict.footer.rights, locale)}
      </div>
    </footer>
  );
}
