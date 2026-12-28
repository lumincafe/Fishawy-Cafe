import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** هالة نحاسية ناعمة بتتبع الماوس (ديسكتوب فقط) */
export default function CursorGlow() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 110, damping: 24 });
  const sy = useSpring(y, { stiffness: 110, damping: 24 });
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const m = (e: MouseEvent) => { x.set(e.clientX - 220); y.set(e.clientY - 220); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full pointer-events-none z-[65] bg-[radial-gradient(circle,rgba(201,161,91,0.16),transparent_65%)] hidden md:block"
    />
  );
}
