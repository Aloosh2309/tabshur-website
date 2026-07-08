import ChalkPattern from "@/components/ChalkPattern";
import SketchBackground from "@/components/SketchBackground";
import Reveal from "@/components/Reveal";
import WorkGrid from "./WorkGrid";
import { readContent } from "@/lib/content";
import { dict, t } from "@/lib/i18n";
import type { Locale, Project, Category } from "@/lib/types";
import type { Metadata } from "next";

export const revalidate = 120;

export function generateMetadata({ params }: { params: { locale: Locale } }): Metadata {
  return { title: t(dict.work.title, params.locale) };
}

export default async function WorkPage({ params }: { params: { locale: Locale } }) {
  const l = params.locale;
  const [projects, categories] = await Promise.all([
    readContent<Project[]>("projects"),
    readContent<Category[]>("categories"),
  ]);
  const published = projects.filter((p) => p.published);

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-40 text-white">
        <SketchBackground src="/backgrounds/bg-mountain.jpg" overlay="bg-black/30" />
        <div className="relative mx-auto max-w-6xl px-5">
          <Reveal>
            <h1 className="text-5xl font-bold md:text-6xl">
              <span className="chalk-underline is-on">{t(dict.work.title, l)}</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-9 text-white/85">{t(dict.work.subtitle, l)}</p>
          </Reveal>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <WorkGrid projects={published} categories={categories} locale={l} />
      </section>
    </>
  );
}
