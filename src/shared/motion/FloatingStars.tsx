import { isMobileScreen, useOnScreen } from "../perf";

const SPOTS = [
  { l: "6%", t: "12%", s: 34, d: 18 }, { l: "90%", t: "18%", s: 26, d: 24 },
  { l: "14%", t: "70%", s: 22, d: 20 }, { l: "82%", t: "76%", s: 38, d: 28 },
  { l: "48%", t: "8%", s: 18, d: 22 }, { l: "52%", t: "90%", s: 24, d: 26 },
];

/** نجوم ثمانية صغيرة بتدور وتطفو (CSS فقط، وبتختفي على الموبايل عشان الأداء) */
export default function FloatingStars({ className = "" }: { className?: string }) {
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  if (isMobileScreen()) return null;
  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden pointer-events-none ${visible ? "" : "anim-paused"} ${className}`} aria-hidden="true">
      {SPOTS.map((p, i) => (
        <div key={i} className="fs-float absolute" style={{ left: p.l, top: p.t, width: p.s, height: p.s, ["--d" as string]: `${p.d / 2}s` }}>
          <svg
            viewBox="-14 -14 28 28"
            className="fs-spin w-full h-full"
            style={{ ["--d" as string]: `${p.d * 2}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
            fill="none" stroke="#C9A15B" strokeWidth="1.2" strokeOpacity="0.55"
          >
            <rect x="-8" y="-8" width="16" height="16" />
            <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
            <circle r="1.6" fill="#C9A15B" stroke="none" />
          </svg>
        </div>
      ))}
    </div>
  );
}
