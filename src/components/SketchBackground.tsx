import Image from "next/image";

/**
 * Full-bleed chalk-sketch background with a legibility overlay.
 * Pass `portrait` to swap in a vertical crop on small screens.
 */
export default function SketchBackground({
  src,
  portrait,
  overlay = "bg-black/25",
  className = "",
}: {
  src: string;
  portrait?: string;
  overlay?: string;
  className?: string;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`object-cover ${portrait ? "hidden sm:block" : ""}`}
      />
      {portrait && (
        <Image src={portrait} alt="" fill priority sizes="100vw" className="object-cover sm:hidden" />
      )}
      <div className={`absolute inset-0 ${overlay}`} />
    </div>
  );
}
