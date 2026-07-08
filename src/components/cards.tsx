import Link from "next/link";
import Image from "next/image";
import type { Locale, Project, Category } from "@/lib/types";
import { t } from "@/lib/i18n";

export function ProjectCard({
  project,
  locale,
  categories,
}: {
  project: Project;
  locale: Locale;
  categories: Category[];
}) {
  const cat = categories.find((c) => c.id === project.category);
  return (
    <Link href={`/${locale}/work/${project.slug}`} className="group block">
      <div className="relative overflow-hidden rounded-3xl bg-chalk-blush">
        <Image
          src={project.cover}
          alt={t(project.title, locale)}
          width={800}
          height={520}
          className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-chalk-ink/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
        <h3 className="text-lg font-bold">
          <span className="chalk-underline">{t(project.title, locale)}</span>
        </h3>
        {cat && <span className="shrink-0 rounded-stick bg-chalk-blush px-3 py-1 text-xs font-bold text-chalk-red">{t(cat.label, locale)}</span>}
      </div>
    </Link>
  );
}

const PATHS: Record<string, React.ReactNode> = {
  story: <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5zM7 7h9M7 11h9" />,
  campaign: <path d="M3 11l14-6v14L3 13v-2zm14 1h2a2 2 0 0 0 0-4M6 13v5a2 2 0 0 0 4 0v-3" />,
  experience: <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9L9.5 8 12 3z" />,
  content: <path d="M4 7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7zm12 3l4-2v8l-4-2" />,
  identity: <path d="M12 3a9 9 0 1 0 9 9c0-1.5-1.2-2.5-2.5-2.5H16a2 2 0 0 1 0-4h.5M7.5 10.5h.01M10.5 7h.01M12 21v-4" />,
  strategy: <path d="M4 20V10m6 10V4m6 16v-7M2 20h20" />,
  default: <path d="M5 12h14M12 5v14" />,
};

export function ServiceIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] || PATHS.default}
    </svg>
  );
}
