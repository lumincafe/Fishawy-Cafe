import { motion } from "framer-motion";

const SPOTS = [
  { l: "6%", t: "12%", s: 34, d: 18 }, { l: "90%", t: "18%", s: 26, d: 24 },
  { l: "14%", t: "70%", s: 22, d: 20 }, { l: "82%", t: "76%", s: 38, d: 28 },
  { l: "48%", t: "8%", s: 18, d: 22 }, { l: "52%", t: "90%", s: 24, d: 26 },
];

/** نجوم ثمانية صغيرة بتدور وتطفو ببطء في الخلفية */
export default function FloatingStars({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {SPOTS.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="-14 -14 28 28"
          className="absolute"
          style={{ left: p.l, top: p.t, width: p.s, height: p.s }}
          fill="none" stroke="#C9A15B" strokeWidth="1.2" strokeOpacity="0.55"
          animate={{ rotate: i % 2 ? -360 : 360, y: [0, -18, 0] }}
          transition={{
            rotate: { duration: p.d * 2, repeat: Infinity, ease: "linear" },
            y: { duration: p.d / 2, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <rect x="-8" y="-8" width="16" height="16" />
          <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
          <circle r="1.6" fill="#C9A15B" stroke="none" />
        </motion.svg>
      ))}
    </div>
  );
}
