const GROUPS = 7;

/**
 * The page's signature: a voice waveform whose outline is a gable roof.
 * `ridge` is where the peak sits (0-1), `lit` is how many bars (from the left) are orange.
 */
export function GableWave({
  bars = 48,
  ridge = 0.5,
  eave = 0.18,
  lit = 0,
  base = false,
  animate = true,
  className,
}: {
  bars?: number;
  ridge?: number;
  eave?: number;
  lit?: number;
  base?: boolean;
  animate?: boolean;
  className?: string;
}) {
  // Bars are merged into a few paths that animate as groups. One element per bar cost over a second
  // of main-thread time on phones.
  const paths = new Map<string, { group: number; on: boolean; d: string }>();
  for (let i = 0; i < bars; i++) {
    const p = (i + 0.5) / bars;
    const slope = p < ridge ? p / ridge : (1 - p) / (1 - ridge);
    const texture = 0.86 + 0.14 * Math.sin(i * 2.4) * Math.cos(i * 0.9);
    const h = Math.round((eave + (1 - eave) * slope) * texture * 200);
    const group = (i * 3) % GROUPS;
    const on = i < lit;
    const key = `${group}${on}`;
    const entry = paths.get(key) ?? { group, on, d: "" };
    entry.d += `M${i * 10 + 3} ${base ? 200 - h : (200 - h) / 2}h4v${h}h-4z`;
    paths.set(key, entry);
  }
  return (
    <svg viewBox={`0 0 ${bars * 10} 200`} preserveAspectRatio="none" className={className} aria-hidden="true">
      {[...paths].map(([key, { group, on, d }]) => (
        <path
          key={key}
          d={d}
          className={animate ? `wave-bar ${base ? "from-base" : ""}` : undefined}
          style={{ animationDelay: `${-group * 0.47}s`, animationDuration: `${1.1 + group * 0.13}s` }}
          fill={on ? "var(--color-orange)" : "currentColor"}
        />
      ))}
    </svg>
  );
}
