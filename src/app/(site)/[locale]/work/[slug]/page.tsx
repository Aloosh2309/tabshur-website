import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/content";
import { dict, t } from "@/lib/i18n";
import type { Locale, Project, Category } from "@/lib/types";
import type { Metadata } from "next";

export const revalidate = 120;

export async function generateStaticParams() {
  const projects = await readContent<Project[]>("projects");
  const params: { locale: string; slug: string }[] = [];
  for (const locale of ["ar", "en"]) {
    for (const p of projects.filter((x) => x.published)) params.push({ locale, slug: p.slug });
  }
  return params;
}

export async function generateMetadata({ params }: { params: { locale: Locale; slug: string } }): Promise<Metadata> {
  const projects = await readContent<Project[]>("projects");
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: t(p.title, params.locale), description: t(p.description, params.locale).slice(0, 160) };
}

export default async function ProjectPage({ params }: { params: { locale: Locale; slug: string } }) {
  const l = params.locale;
  const [projects, categories] = await Promise.all([
    readContent<Project[]>("projects"),
    readContent<Category[]>("categories"),
  ]);
  const published = projects.filter((p) => p.published);
  const idx = published.findIndex((p) => p.slug === params.slug);
  if (idx === -1) notFound();
  const p = published[idx];
  const prev = published[(idx - 1 + published.length) % published.length];
  const next = published[(idx + 1) % published.length];
  const cat = categories.find((c) => c.id === p.category);

  const facts: { label: { ar: string; en: string }; value: string }[] = [
    { label: dict.project.client, value: t(p.client, l) },
    { label: dict.project.location, value: t(p.location, l) },
    { label: dict.project.size, value: t(p.size, l) },
    { label: dict.project.duration, value: t(p.duration, l) },
    { label: dict.project.services, value: t(p.services, l) },
  ].filter((f) => f.value);

  return (
    <>
      <section className="relative pt-28">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            {cat && (
              <Link href={`/${l}/work?cat=${cat.id}`} className="inline-block rounded-stick bg-chalk-blush px-4 py-1.5 text-sm font-bold text-chalk-red">
                {t(cat.label, l)}
              </Link>
            )}
            <h1 className="mt-4 text-4xl font-bold md:text-6xl">{t(p.title, l)}</h1>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-10 overflow-hidden rounded-3xl">
              <Image src={p.cover} alt={t(p.title, l)} width={1600} height={900} priority className="aspect-[16/9] w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1fr_1.8fr]">
        <Reveal>
          <div className="rounded-3xl bg-chalk-blush/60 p-8">
            <dl className="space-y-5">
              {facts.map((f, i) => (
                <div key={i}>
                  <dt className="text-xs font-bold uppercase tracking-widest text-chalk-red">{t(f.label, l)}</dt>
                  <dd className="mt-1 text-lg font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="text-2xl font-bold">
            <span className="chalk-underline is-on">{t(dict.project.about, l)}</span>
          </h2>
          <p className="mt-5 whitespace-pre-line text-lg leading-9 text-chalk-ink/75">{t(p.description, l)}</p>
        </Reveal>
      </section>

      {p.gallery.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-8">
          <Reveal>
            <h2 className="text-2xl font-bold">{t(dict.project.gallery, l)}</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {p.gallery.map((g, i) => (
              <Reveal key={i} delay={(i % 2) * 100}>
                <Image src={g} alt={`${t(p.title, l)} ${i + 1}`} width={1000} height={700} className="aspect-[4/3] w-full rounded-3xl object-cover" />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-8" aria-label={t(dict.sections.relatedNav, l)}>
        <Link href={`/${l}/work/${prev.slug}`} className="btn-ghost">
          {t(dict.sections.prev, l)} — {t(prev.title, l)}
        </Link>
        <Link href={`/${l}/work/${next.slug}`} className="btn-ghost">
          {t(next.title, l)} — {t(dict.sections.next, l)}
        </Link>
      </nav>
    </>
  );
}
