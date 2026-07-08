"use client";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Suspense } from "react";
import { ProjectCard } from "@/components/cards";
import { dict, t } from "@/lib/i18n";
import type { Locale, Project, Category } from "@/lib/types";

function Grid({ projects, categories, locale }: { projects: Project[]; categories: Category[]; locale: Locale }) {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const active = sp.get("cat") || "all";
  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  const setCat = (id: string) => {
    router.replace(id === "all" ? pathname : `${pathname}?cat=${id}`, { scroll: false });
  };

  return (
    <>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label={t(dict.footer.categories, locale)}>
        {[{ id: "all", label: dict.work.all }, ...categories].map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={active === c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-stick px-5 py-2 text-sm font-bold transition ${
              active === c.id ? "bg-chalk-red text-white" : "bg-chalk-blush text-chalk-ink hover:bg-chalk-peach"
            }`}
          >
            {t(c.label, locale)}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-lg text-chalk-ink/60">{t(dict.work.empty, locale)}</p>
      ) : (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} locale={locale} categories={categories} />
          ))}
        </div>
      )}
    </>
  );
}

export default function WorkGrid(props: { projects: Project[]; categories: Category[]; locale: Locale }) {
  return (
    <Suspense>
      <Grid {...props} />
    </Suspense>
  );
}
