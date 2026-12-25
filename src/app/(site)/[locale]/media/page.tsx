import ChalkPattern from "@/components/ChalkPattern";
import SketchBackground from "@/components/SketchBackground";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/content";
import { dict, t } from "@/lib/i18n";
import type { Locale, MediaItem } from "@/lib/types";
import type { Metadata } from "next";

export const revalidate = 120;

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return { title: t(dict.media.title, params.locale) };
}

function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
}

function Embed({ item, locale }: { item: MediaItem; locale: Locale }) {
  if (item.type === "youtube") {
    const id = youtubeId(item.url);
    if (id) {
      return (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={t(item.title, locale)}
          className="aspect-video w-full rounded-3xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      );
    }
  }
  if (item.type === "video") {
    return <video src={item.url} controls poster={item.thumb} className="aspect-video w-full rounded-3xl bg-chalk-ink object-cover" />;
  }
  // Instagram or anything else: card linking out
  return (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-3xl bg-chalk-blush">
      {item.thumb ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.thumb} alt={t(item.title, locale)} className="aspect-video w-full object-cover transition duration-700 group-hover:scale-105" />
      ) : (
        <div className="aspect-video w-full" />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-chalk-ink/30 opacity-0 transition group-hover:opacity-100">
        <span className="rounded-stick bg-white px-5 py-2 text-sm font-bold text-chalk-red">{item.url.includes("instagram.com") ? "Instagram" : locale === "ar" ? "شاهد العمل" : "Watch"} ↗</span>
      </span>
    </a>
  );
}

export default async function MediaPage({ params }: { params: { locale: Locale } }) {
  const l = params.locale;
  const media = (await readContent<MediaItem[]>("media")).filter((m) => m.published);

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-40 text-white">
        <SketchBackground src="/backgrounds/bg-circle.jpg" overlay="bg-black/30" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <h1 className="text-5xl font-bold md:text-6xl">
              <span className="chalk-underline is-on">{t(dict.media.title, l)}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-9 text-white/85">{t(dict.media.subtitle, l)}</p>
          </Reveal>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        {media.length === 0 ? (
          <p className="text-center text-lg text-chalk-ink/60">{t(dict.media.empty, l)}</p>
        ) : (
          <div className="grid gap-10 md:grid-cols-2">
            {media.map((m, i) => (
              <Reveal key={m.id} delay={(i % 2) * 100}>
                <Embed item={m} locale={l} />
                <h2 className="mt-4 px-1 text-lg font-bold">{t(m.title, l)}</h2>
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
