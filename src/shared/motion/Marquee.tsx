import { motion } from "framer-motion";

const isAr = (s: string) => /[\u0600-\u06FF]/.test(s);

function Star() {
  return (
    <svg viewBox="-14 -14 28 28" className="w-5 h-5 shrink-0" fill="none" stroke="#C9A15B" strokeWidth="1.6" aria-hidden="true">
      <rect x="-8" y="-8" width="16" height="16" />
      <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
      <circle r="1.8" fill="#C9A15B" stroke="none" />
    </svg>
  );
}

/** شريط نصوص متحرك بلا نهاية بفواصل النجمة الثمانية */
export default function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = (k: string) => (
    <div className="flex shrink-0 items-center" aria-hidden={k === "b"}>
      {items.map((txt, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`px-8 text-2xl md:text-3xl whitespace-nowrap ${
              isAr(txt) ? "aref-ruqaa-regular" : "tangerine-regular tracking-[0.25em] text-xl md:text-2xl"
            }`}
          >
            {txt}
          </span>
          <Star />
        </span>
      ))}
    </div>
  );
  return (
    <div dir="ltr" className={`overflow-hidden py-5 ${className}`}>
      <motion.div
        className="flex w-max"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 45, ease: "linear", repeat: Infinity }}
      >
        {row("a")}
        {row("b")}
      </motion.div>
    </div>
  );
}
