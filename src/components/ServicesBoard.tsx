"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { ServiceIcon } from "@/components/cards";

interface Props {
  title: string;
  services: { id: string; icon: string; title: string; desc: string }[];
}

const LIFE = 1500; // ms a chalk mark stays on the board
const STEP = 3; // px between marks along the stroke
const MAX_MARKS = 1500;

/** Lets the mouse write on the board: chalk marks that fade away like wiped dust. */
function useChalkTrail() {
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = panel.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!box || !cv || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let marks: { born: number; specks: number[] }[] = [];
    let last: { x: number; y: number } | null = null;
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = box.clientWidth * dpr;
      cv.height = box.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const mark = (x: number, y: number) => {
      // x, y, size for each grain of chalk
      const specks: number[] = [];
      for (let i = 0; i < 5; i++) specks.push(x + (Math.random() - 0.5) * 6, y + (Math.random() - 0.5) * 6, 0.6 + Math.random() * 1.5);
      marks.push({ born: performance.now(), specks });
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, box.clientWidth, box.clientHeight);
      marks = marks.filter((m) => now - m.born < LIFE).slice(-MAX_MARKS);
      ctx.fillStyle = "#fff";
      for (const m of marks) {
        ctx.globalAlpha = Math.max(0, Math.min(1, 1 - (now - m.born) / LIFE)) * 0.6;
        for (let i = 0; i < m.specks.length; i += 3) ctx.fillRect(m.specks[i], m.specks[i + 1], m.specks[i + 2], m.specks[i + 2]);
      }
      frame = marks.length ? requestAnimationFrame(draw) : 0;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = box.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (last) {
        const n = Math.floor(Math.hypot(p.x - last.x, p.y - last.y) / STEP);
        for (let i = 1; i <= n; i++) mark(last.x + ((p.x - last.x) * i) / n, last.y + ((p.y - last.y) * i) / n);
        if (n > 0) last = p;
      } else last = p;
      if (!frame && marks.length) frame = requestAnimationFrame(draw);
    };
    const leave = () => (last = null);

    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, []);

  return { panel, canvas };
}

export default function ServicesBoard({ title, services }: Props) {
  const { panel, canvas } = useChalkTrail();
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // Touch screens have no hover: the service in the middle of the screen becomes the active one
  useEffect(() => {
    if (!list.current || !window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const i = Number((e.target as HTMLElement).dataset.i);
          setActive((cur) => (e.isIntersecting ? i : cur === i ? null : cur));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    list.current.querySelectorAll("[data-i]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={panel} className="relative overflow-hidden rounded-[2rem] bg-chalk-board text-white">
      <Image src="/chalk/board-green-wash.jpg" alt="" fill sizes="(min-width: 1152px) 1112px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/25" />
      <Image src="/chalk/scribble-18.webp" alt="" width={800} height={486} className="pointer-events-none absolute -end-8 -top-4 w-40 md:w-64" />
      <Image src="/chalk/scribble-20.webp" alt="" width={800} height={586} className="pointer-events-none absolute -bottom-8 -start-8 w-36 md:w-52" />
      <canvas ref={canvas} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* Roughens the frame strokes so they read as chalk */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <filter id="chalk-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="5" result="rough" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 5.6" result="holes" />
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
      </svg>

      <div className="relative px-7 pb-36 pt-28 md:px-14 md:pb-40 md:pt-24">
        <Reveal>
          <h2 className="text-4xl font-bold leading-snug text-chalk-blush md:text-5xl">
            <span className="chalk-underline is-on">{title}</span>
          </h2>
        </Reveal>
        <div ref={list} className="mt-14 grid gap-x-14 gap-y-14 md:grid-cols-2">
          {services.map((s, i) => {
            const on = active === i;
            return (
              <Reveal key={s.id} delay={(i % 2) * 100} className="h-full">
                <div
                  data-i={i}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
                  className={`relative h-full transition-opacity duration-500 ${active !== null && !on ? "md:opacity-60" : ""}`}
                >
                  <svg
                    className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] overflow-visible md:-inset-6 md:h-[calc(100%+3rem)] md:w-[calc(100%+3rem)]"
                    aria-hidden="true"
                  >
                    <rect className={`chalk-frame ${on ? "is-on" : ""}`} width="100%" height="100%" rx="26" pathLength={1} filter="url(#chalk-rough)" />
                  </svg>
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition duration-500 motion-reduce:transition-none ${
                      on ? "-rotate-6 scale-110 bg-chalk-red text-white" : "bg-chalk-blush text-chalk-red"
                    }`}
                  >
                    <ServiceIcon name={s.icon} />
                  </div>
                  <h3 className="mt-5 text-2xl font-bold text-chalk-blush">
                    <span className={`chalk-underline ${on ? "is-on" : ""}`}>{s.title}</span>
                  </h3>
                  <p className="mt-3 text-lg leading-9 text-white/90">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
