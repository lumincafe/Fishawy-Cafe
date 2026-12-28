import { motion, useScroll, useSpring } from "framer-motion";

/** شريط تقدّم نحاسي أعلى الصفحة */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[70] bg-gradient-to-r from-[#9E7336] via-[#E0BC7A] to-[#9E7336] pointer-events-none"
    />
  );
}
