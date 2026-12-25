import ChalkPattern from "@/components/ChalkPattern";
import SketchBackground from "@/components/SketchBackground";
import Reveal from "@/components/Reveal";
import ContactForm from "./ContactForm";
import { SocialIcon } from "@/components/Footer";
import { readContent } from "@/lib/content";
import { dict, t } from "@/lib/i18n";
import type { Locale, Settings } from "@/lib/types";
import type { Metadata } from "next";

export const revalidate = 120;

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return { title: t(dict.nav.contact, params.locale) };
}

export default async function ContactPage({ params }: { params: { locale: Locale } }) {
  const l = params.locale;
  const settings = await readContent<Settings>("settings");

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-40 text-white">
        <SketchBackground src="/backgrounds/bg-lines.jpg" overlay="bg-black/35" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <h1 className="text-5xl font-bold md:text-6xl">
              <span className="chalk-underline is-on">{t(dict.contact.title, l)}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-9 text-white/85">{t(dict.contact.subtitle, l)}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <ContactForm locale={l} />
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-3xl bg-chalk-blush/60 p-8">
            <h2 className="text-xl font-bold">{t(dict.contact.info, l)}</h2>
            <ul className="mt-6 space-y-4 text-lg">
              <li><a href={`mailto:${settings.contact.email}`} className="font-bold text-chalk-red hover:underline">{settings.contact.email}</a></li>
              <li><a href={`tel:${settings.contact.phone.replace(/\s/g, "")}`} dir="ltr" className="hover:underline">{settings.contact.phone}</a></li>
              <li className="text-chalk-ink/75">{t(settings.contact.address, l)}</li>
            </ul>
            {Object.values(settings.social).some(Boolean) && <h3 className="mt-8 text-sm font-bold uppercase tracking-widest text-chalk-red">{t(dict.contact.follow, l)}</h3>}
            <div className="mt-3 flex gap-2">
              {Object.entries(settings.social).map(([k, v]) => (
                <SocialIcon key={k} name={k} href={v} />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {settings.contact.mapEmbed && (
        <section className="mx-auto max-w-6xl px-5">
          <Reveal>
            <iframe
              src={settings.contact.mapEmbed}
              className="h-96 w-full rounded-3xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t(settings.contact.address, l)}
            />
          </Reveal>
        </section>
      )}
    </>
  );
}
