import { ImageResponse } from "next/og";
import { MONOGRAM_PATH, MONOGRAM_STATIONS } from "@/components/Monogram";
import { person, stages } from "@/content/site";

export const alt = "Mahdi Mouhamou, Laravel, React, Next.js";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const lineColors: Record<string, string> = {
  "var(--line-shop)": "#d9540b",
  "var(--line-job)": "#8400b1",
  "var(--line-fibladi)": "#248c00",
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#edf2f5",
          color: "#14212b",
        }}
      >
        <svg width="460" height="248" viewBox="0 0 260 140">
          <path d={MONOGRAM_PATH} fill="none" stroke="#1f4e5f" strokeWidth="14" strokeLinejoin="round" />
          {MONOGRAM_STATIONS.map(({ x, y, color }) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill={color ? lineColors[color] : "#fff"} stroke={color ? "#fff" : "#1f4e5f"} strokeWidth="5" />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700 }}>{person.name}</div>
          <div style={{ fontSize: 40, color: "#4d5c66" }}>{stages.join(" → ")}</div>
        </div>
      </div>
    ),
    size,
  );
}
