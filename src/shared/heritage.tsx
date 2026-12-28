import { useId } from "react";
import { motion } from "framer-motion";

/** فاصل زخرفي: خط ونجمة ثمانية (الخاتم السليماني) */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-[#C9A15B]" />
      <svg viewBox="-14 -14 28 28" className="w-6 h-6" fill="none" stroke="#C9A15B" strokeWidth="1.6">
        <rect x="-8" y="-8" width="16" height="16" />
        <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
        <circle r="1.8" fill="#C9A15B" stroke="none" />
      </svg>
      <span className="h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-[#C9A15B]" />
    </div>
  );
}

/** شريط عقود (أروقة القاهرة القديمة) */
export function ArchBand({
  stroke = "#C9A15B",
  fill = "rgba(201,161,91,0.10)",
  className = "",
}: {
  stroke?: string;
  fill?: string;
  className?: string;
}) {
  const id = "arch" + useId().replace(/:/g, "");
  return (
    <svg className={`w-full h-8 block ${className}`} aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="32" patternUnits="userSpaceOnUse">
          <animate attributeName="x" from="0" to="56" dur="14s" repeatCount="indefinite" />
          <path d="M6 32 V18 Q6 6 28 1 Q50 6 50 18 V32" fill={fill} stroke={stroke} strokeWidth="1.4" />
          <path d="M13 32 V19 Q13 11 28 7 Q43 11 43 19 V32" fill="none" stroke={stroke} strokeOpacity="0.5" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** عقد قاهري مزدوج بنقشة النجمة خلف مشهد الهيرو */
export function ArchFrame() {
  const id = "arf" + useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 480" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <defs>
        <pattern id={id} width="44" height="44" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#C9A15B" strokeOpacity="0.35" strokeWidth="1">
            <rect x="12" y="12" width="20" height="20" />
            <rect x="12" y="12" width="20" height="20" transform="rotate(45 22 22)" />
          </g>
        </pattern>
      </defs>
      <motion.path d="M62 440 V225 Q62 95 200 14 Q338 95 338 225 V440 Z" fill={`url(#${id})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 1.2 }} />
      <motion.path d="M44 440 V225 Q44 80 200 4 Q356 80 356 225 V440" fill="none" stroke="#C9A15B" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.3, ease: "easeInOut" }} />
      <motion.path d="M62 440 V225 Q62 95 200 14 Q338 95 338 225 V440" fill="none" stroke="#C9A15B" strokeWidth="1.4" strokeOpacity="0.8" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, delay: 0.6, ease: "easeInOut" }} />
      <motion.path d="M30 440 H370" stroke="#C9A15B" strokeWidth="4" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }} />
    </svg>
  );
}
