import Link from "next/link";
import Image from "next/image";
import ChalkPattern from "@/components/ChalkPattern";
import SketchBackground from "@/components/SketchBackground";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { ProjectCard, ServiceIcon } from "@/components/cards";
import { readContent } from "@/lib/content";
import { dict, t } from "@/lib/i18n";
import type { Locale, Settings, Service, Stat, Client, Project, Category } from "@/lib/types";

export const revalidate = 120;

export default async function HomePage({ params }: { params: { locale: Locale } }) {
  const l = params.locale;
  const [settings, services, stats, clients, projects, categories] = await Promise.all([
    readContent<Settings>("settings"),
    readContent<Service[]>("services"),
    readContent<Stat[]>("stats"),
    readContent<Client[]>("clients"),
    readContent<Project[]>("projects"),
    readContent<Category[]>("categories"),
  ]);
  const featured = projects.filter((p) => p.published && p.featured).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 text-white">
        <SketchBackground src="/backgrounds/bg-sun.jpg" portrait="/backgrounds/bg-sun-portrait.jpg" overlay="bg-gradient-to-t from-black/55 via-black/20 to-black/30" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-16">
          <Reveal>
            <p className="mb-4 inline-block rounded-stick bg-white/15 px-4 py-1.5 text-sm font-bold text-chalk-blush backdrop-blur-sm">
              {t(settings.hero.eyebrow, l)}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.15] md:text-7xl">
              {t(settings.hero.title, l)}
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg leading-9 text-white/85 md:text-xl">
              {t(settings.hero.subtitle, l)}
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href={`/${l}/work`} className="btn-primary text-base">{t(settings.hero.ctaWork, l)}</Link>
              <Link href={`/${l}/contact`} className="inline-flex items-center justify-center gap-2 rounded-stick border-2 border-white/60 px-6 py-2.5 text-base font-bold text-white transition hover:border-white hover:bg-white/10">{t(settings.hero.ctaContact, l)}</Link>
            </div>
          </Reveal>
        </div>
        <ChalkPattern seed={5} rows={1} animate className="pointer-events-none absolute -bottom-6 w-full" opacity={0.35} />
      </section>

      {/* About */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="text-4xl font-bold md:text-5xl">
              <span className="chalk-underline is-on">{t(settings.about.title, l)}</span>
            </h2>
            <p className="mt-6 text-lg leading-9 text-chalk-ink/75">{t(settings.about.body, l)}</p>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="overflow-hidden rounded-3xl">
              <Image src={featured[0]?.cover || "/work/yemeni-spirit/08.jpg"} alt="" width={900} height={640} className="aspect-[4/3] w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -start-6 hidden h-24 w-24 rounded-3xl bg-chalk-peach md:block" aria-hidden />
          </Reveal>
        </div>
      </section>

      {/* Founder message */}
      {settings.founder.show && (
        <section className="relative overflow-hidden py-28 text-white">
          <SketchBackground src="/backgrounds/bg-frame.jpg" portrait="/backgrounds/bg-frame-portrait.jpg" overlay="bg-black/30" />
          <div className="relative mx-auto max-w-3xl px-8 text-center sm:px-16">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-chalk-peach">{t(settings.founder.role, l)}</p>
              <blockquote className="mt-6 text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
                “{t(settings.founder.quote, l)}”
              </blockquote>
              <p className="mt-6 text-lg text-white/80">— {t(settings.founder.name, l)}</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <h2 className="text-center text-4xl font-bold md:text-5xl">{t(dict.sections.services, l)}</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 100}>
              <div className="group h-full rounded-3xl border border-chalk-blush bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-chalk-blush">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-chalk-blush text-chalk-red transition group-hover:bg-chalk-red group-hover:text-white">
                  <ServiceIcon name={s.icon} />
                </div>
                <h3 className="mt-5 text-xl font-bold">{t(s.title, l)}</h3>
                <p className="mt-3 leading-8 text-chalk-ink/70">{t(s.desc, l)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Statistics */}
      <section className="relative overflow-hidden py-24 text-white">
        <SketchBackground src="/backgrounds/bg-lines.jpg" overlay="bg-chalk-red/40" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="text-center text-4xl font-bold md:text-5xl">{t(dict.sections.stats, l)}</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-10 text-center md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.id} delay={i * 100}>
                <div className="text-5xl font-bold md:text-6xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </div>
                <p className="mt-3 text-chalk-blush">{t(s.label, l)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-bold md:text-5xl">{t(dict.sections.featured, l)}</h2>
            <Link href={`/${l}/work`} className="font-bold text-chalk-red">
              <span className="chalk-underline">{t(dict.sections.viewAll, l)}</span>
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 100}>
              <ProjectCard project={p} locale={l} categories={categories} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Clients */}
      {clients.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-8">
          <Reveal>
            <h2 className="text-center text-4xl font-bold md:text-5xl">{t(dict.sections.clients, l)}</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-3 items-center gap-8 sm:grid-cols-4 md:grid-cols-6">
            {clients.map((c, i) => (
              <Reveal key={c.id} delay={(i % 6) * 60}>
                <Image src={c.logo} alt={c.name} width={200} height={120} className="mx-auto h-16 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0" />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
