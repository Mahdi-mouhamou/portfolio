/** Une seule ligne continue, angles à 45° comme sur un plan de transport. */
export const MONOGRAM_PATH = "M16 124V20l45 45 45-45v104h48V20l45 45 45-45v104";

export const MONOGRAM_STATIONS: { x: number; y: number; color?: string }[] = [
  { x: 16, y: 124 },
  { x: 16, y: 20 },
  { x: 61, y: 65, color: "var(--line-shop)" },
  { x: 106, y: 20 },
  { x: 130, y: 124, color: "var(--line-job)" },
  { x: 154, y: 20 },
  { x: 199, y: 65, color: "var(--line-fibladi)" },
  { x: 244, y: 20 },
  { x: 244, y: 124 },
];

export function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 260 140" aria-hidden="true" focusable="false">
      <path d={MONOGRAM_PATH} fill="none" stroke="var(--petrol)" strokeWidth="14" strokeLinejoin="round" />
      {MONOGRAM_STATIONS.map(({ x, y, color }) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r="10"
          fill={color ?? "var(--surface)"}
          stroke={color ? "var(--surface)" : "var(--petrol)"}
          strokeWidth="5"
        />
      ))}
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 122 140" aria-hidden="true" focusable="false">
      <path d="M16 124V20l45 45 45-45v104" fill="none" stroke="var(--petrol)" strokeWidth="18" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="61" cy="65" r="15" fill="var(--line-shop)" stroke="var(--bg)" strokeWidth="6" />
    </svg>
  );
}
