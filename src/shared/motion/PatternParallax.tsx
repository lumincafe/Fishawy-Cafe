import { motion, useScroll, useTransform } from "framer-motion";
import { isMobileScreen } from "../perf";

/** نقشة المشربية بتتحرك بسرعة مختلفة عن الصفحة (parallax) */
export default function PatternParallax({ className = "" }: { className?: string }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 3000], [0, isMobileScreen() ? 0 : -220]);
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <motion.div style={{ y }} className="pattern-star absolute -inset-x-0 -top-40 -bottom-60" />
    </div>
  );
}
