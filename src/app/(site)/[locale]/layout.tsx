import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { readContent } from "@/lib/content";
import { locales, t } from "@/lib/i18n";
import type { Locale, Settings, Category } from "@/lib/types";

export const revalidate = 120;

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const settings = await readContent<Settings>("settings");
  const l = params.locale;
  return {
    title: { default: t(settings.seo.title, l), template: `%s | ${l === "ar" ? "طبشور" : "Tabshur"}` },
    description: t(settings.seo.description, l),
    icons: { icon: "/brand/favicon-src.png" },
    openGraph: {
      title: t(settings.seo.title, l),
      description: t(settings.seo.description, l),
      images: ["/brand/logo-full.png"],
    },
    alternates: { languages: { ar: "/ar", en: "/en" } },
  };
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(params.locale as Locale)) notFound();
  const locale = params.locale as Locale;
  const settings = await readContent<Settings>("settings");
  const categories = await readContent<Category[]>("categories");

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-chalk-red focus:px-4 focus:py-2 focus:text-white">
          {locale === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} settings={settings} categories={categories} />
      </body>
    </html>
  );
}
