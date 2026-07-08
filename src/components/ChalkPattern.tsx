// Deterministic chalk-stick pattern, drawn from the brand's own visual language.
const PALETTE = ["#B82132", "#D2665A", "#F2B28C", "#F6DED8"];

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function ChalkPattern({
  seed = 7,
  rows = 2,
  className = "",
  opacity = 1,
  animate = false,
}: {
  seed?: number;
  rows?: number;
  className?: string;
  opacity?: number;
  animate?: boolean;
}) {
  const rand = rng(seed);
  const cols = 16;
  const W = 1600;
  const H = rows * 150;
  const sticks: { x: number; y: number; w: number; h: number; c: string; slow: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (rand() < 0.25) continue;
      const w = 26 + rand() * 14;
      const h = 70 + rand() * 90;
      sticks.push({
        x: c * (W / cols) + rand() * 40,
        y: r * 140 + rand() * 60 - 20,
        w,
        h,
        c: PALETTE[Math.floor(rand() * PALETTE.length)],
        slow: rand() > 0.5,
      });
    }
  }
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      style={{ opacity }}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      {sticks.map((s, i) => (
        <rect
          key={i}
          x={s.x}
          y={s.y}
          width={s.w}
          height={s.h}
          rx={s.w / 2}
          fill={s.c}
          className={animate ? (s.slow ? "stick-drift-slow" : "stick-drift") : undefined}
          style={animate ? { animationDelay: `${(i % 7) * -1.3}s` } : undefined}
        />
      ))}
    </svg>
  );
}
