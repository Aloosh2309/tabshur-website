import Image from "next/image";
import type { Client } from "@/lib/types";

/** Client logos in one line, moving from left to right without a visible restart. */
export default function ClientsBar({ clients }: { clients: Client[] }) {
  if (!clients.length) return null;
  // The track holds two equal halves; a short list is repeated so one half always fills the bar
  const repeat = Math.ceil(8 / clients.length);
  const half = Array.from({ length: repeat }, () => clients).flat();

  return (
    <div className="clients-bar" dir="ltr">
      <ul className="clients-track" style={{ animationDuration: `${half.length * 4}s` }}>
        {[...half, ...half].map((c, i) => {
          const copy = i >= clients.length;
          return (
            <li key={i} className={`mx-6 shrink-0 md:mx-10 ${copy ? "clients-copy" : ""}`} aria-hidden={copy || undefined}>
              <Image
                src={c.logo}
                alt={copy ? "" : c.name}
                width={200}
                height={120}
                loading="eager"
                className="h-16 w-auto max-w-none object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
