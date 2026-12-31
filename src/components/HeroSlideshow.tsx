"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface HeroSlide {
  href: string;
  title: string;
  altTitle: string;
  genre: string;
  text: string;
  facts: { label: string; value: string }[];
  images: string[];
}

interface Props {
  locale: "ar" | "en";
  intro: { eyebrow: string; title: string; subtitle: string; ctaWork: string; ctaContact: string };
  slides: HeroSlide[];
  viewLabel: string;
}

const BOARDS = ["board-green", "board-black", "board-black-wash", "board-green-lines", "board-green-swirl"];
const INTERVAL = 6500;

const LABELS = {
  ar: { region: "أعمال مختارة", prev: "الشريحة السابقة", next: "الشريحة التالية", pause: "إيقاف العرض", play: "تشغيل العرض", go: "الشريحة" },
  en: { region: "Selected work", prev: "Previous slide", next: "Next slide", pause: "Pause slideshow", play: "Play slideshow", go: "Slide" },
};

function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`absolute ${className}`} fill="currentColor" aria-hidden="true">
      <path d="M50 2c3 0 4 3 4 6 2 24 14 36 38 38 3 0 6 1 6 4s-3 4-6 4c-24 2-36 14-38 38 0 3-1 6-4 6s-4-3-4-6C44 68 32 56 8 54c-3 0-6-1-6-4s3-4 6-4c24-2 36-14 38-38 0-3 1-6 4-6z" />
    </svg>
  );
}

function Scribble({ n, className }: { n: number; className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/chalk/scribble-${n}.webp`} alt="" aria-hidden="true" className={`pointer-events-none absolute ${className}`} />;
}

/** Home slideshow, styled after the Tabshur 2026 portfolio: chalkboard, scribbles and framed stills. */
export default function HeroSlideshow({ locale, intro, slides, viewLabel }: Props) {
  const count = slides.length + 1;
  const L = LABELS[locale];
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((i: number) => setActive((i + count) % count), [count]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing || held || count < 2) return;
    const id = setTimeout(() => go(active + 1), INTERVAL);
    return () => clearTimeout(id);
  }, [playing, held, active, count, go]);

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    const forward = locale === "ar" ? dx > 0 : dx < 0;
    go(active + (forward ? 1 : -1));
  };

  const slideClass = (i: number) =>
    `col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-700 motion-reduce:transition-none ${
      i === active ? "visible opacity-100" : "invisible opacity-0"
    }`;
  const control =
    "flex h-11 w-11 items-center justify-center rounded-full border-2 border-white/40 text-white transition hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

  return (
    <section
      className="relative flex flex-col overflow-hidden bg-chalk-board pt-24 text-white lg:h-[100svh] lg:max-h-[1000px] lg:min-h-[660px]"
      aria-roledescription="carousel"
      aria-label={L.region}
      onFocus={(e) => setHeld((e.target as HTMLElement).matches(":focus-visible"))}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      {/* Chalkboards, cross-fading with the slides */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {BOARDS.map((b, i) => (
          <Image
            key={b}
            src={`/chalk/${b}.jpg`}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 ${i === active % BOARDS.length ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-black/25" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 px-5 lg:min-h-0">
        {/* Cover slide */}
        <div className={slideClass(0)} role="group" aria-roledescription="slide" aria-label={`1 / ${count}`}>
          <div className="grid h-full items-center gap-8 md:grid-cols-2">
            <div className="relative py-6">
              <p className="mb-4 inline-block rounded-stick bg-white/15 px-4 py-1.5 text-sm font-bold text-chalk-blush">{intro.eyebrow}</p>
              <h1 className="text-4xl font-bold leading-[1.25] text-chalk-blush md:text-5xl lg:text-6xl lg:leading-[1.2]">{intro.title}</h1>
              <p className="mt-6 text-lg leading-9 text-white/90">{intro.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={`/${locale}/work`} className="btn-primary text-base">{intro.ctaWork}</Link>
                <Link href={`/${locale}/contact`} className="inline-flex items-center justify-center gap-2 rounded-stick border-2 border-white/60 px-6 py-2.5 text-base font-bold text-white transition hover:border-white hover:bg-white/10">
                  {intro.ctaContact}
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[540px]" aria-hidden="true">
              <Scribble n={16} className="-top-[6%] left-0 w-[20%]" />
              <Scribble n={10} className="-top-[8%] right-0 w-[24%]" />
              <Scribble n={17} className="bottom-0 left-[12%] w-[80%]" />
              <Star className="-left-[5%] top-[12%] w-[46%] text-chalk-clay" />
              <Star className="-right-[5%] top-[30%] w-[46%] text-chalk-clay" />
              <Star className="right-[6%] top-[10%] w-[16%] text-chalk-blush" />
              <Star className="right-0 top-[32%] w-[10%] text-chalk-red" />
              <Star className="bottom-[14%] left-[4%] w-[10%] text-chalk-red" />
              <Image src="/chalk/tv-original.webp" alt="" width={1320} height={1240} priority sizes="(min-width: 768px) 440px, 75vw" className="relative mx-auto w-[78%]" />
            </div>
          </div>
        </div>

        {/* One slide per film */}
        {slides.map((s, i) => (
          <div key={s.href} className={slideClass(i + 1)} role="group" aria-roledescription="slide" aria-label={`${i + 2} / ${count}`}>
            <div className="flex h-full flex-col gap-6 lg:min-h-0">
              <div className="grid gap-6 pt-2 md:grid-cols-[1.7fr_1fr] md:gap-12">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <h2 className="text-3xl font-bold text-chalk-blush md:text-4xl">{s.title}</h2>
                    <div className="border-s-[3px] border-chalk-peach ps-4">
                      {s.altTitle && s.altTitle !== s.title && <p className="text-lg font-bold leading-snug" lang={locale === "ar" ? "en" : "ar"}>{s.altTitle}</p>}
                      {s.genre && <p className="text-sm text-white/85">{s.genre}</p>}
                    </div>
                  </div>
                  <p className="mt-3 line-clamp-4 leading-7 text-white/90 md:line-clamp-3">{s.text}</p>
                </div>
                <dl className="flex flex-wrap content-start gap-x-10 gap-y-3 md:justify-end">
                  {s.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-sm text-chalk-peach">{f.label}</dt>
                      <dd className="font-bold">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <Link
                href={s.href}
                className="group relative flex aspect-[4/3] w-full gap-1 overflow-hidden rounded-[2rem] bg-black/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:aspect-[2/1] lg:aspect-auto lg:min-h-0 lg:flex-1"
              >
                {s.images.map((src, k) => (
                  <span key={src} className={`relative h-full flex-1 overflow-hidden ${k > 0 ? "hidden sm:block" : ""}`}>
                    <Image
                      src={src}
                      alt={k === 0 ? s.title : ""}
                      fill
                      sizes={s.images.length > 1 ? "(min-width: 1152px) 576px, 100vw" : "(min-width: 1152px) 1112px, 100vw"}
                      className="object-cover object-[50%_38%] transition duration-700 group-hover:scale-[1.03]"
                    />
                  </span>
                ))}
                <span className="absolute bottom-5 right-5 rounded-stick bg-chalk-red px-5 py-2 text-sm font-bold text-white transition group-hover:bg-white group-hover:text-chalk-red">
                  {viewLabel}
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Controls: chalk sticks as slide markers */}
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5">
        <div className="flex items-center">
          {Array.from({ length: count }, (_, i) => (
            <button key={i} type="button" onClick={() => go(i)} aria-label={`${L.go} ${i + 1}`} aria-current={i === active} className="group flex h-11 items-center px-1.5">
              <span className={`block h-2.5 rounded-stick transition-all duration-500 ${i === active ? "w-10 bg-chalk-peach" : "w-5 bg-white/40 group-hover:bg-white/70"}`} />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className={control} onClick={() => setPlaying(!playing)} aria-label={playing ? L.pause : L.play}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              {playing ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7z" />}
            </svg>
          </button>
          {([-1, 1] as const).map((d) => (
            <button key={d} type="button" className={control} onClick={() => go(active + d)} aria-label={d < 0 ? L.prev : L.next}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="rtl:-scale-x-100" aria-hidden="true">
                <path d={d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
