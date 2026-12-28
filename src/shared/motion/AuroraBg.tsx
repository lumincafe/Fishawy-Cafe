import { motion } from "framer-motion";

/** بقع ضوء نحاسية/فيروزية ناعمة بتتحرك ببطء خلف المحتوى (gradients بدل blur عشان الأداء) */
export default function AuroraBg({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <motion.div
        className="absolute -top-1/4 -left-1/4 w-[60vw] h-[60vw] rounded-full will-change-transform bg-[radial-gradient(circle,rgba(201,161,91,0.22),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(201,161,91,0.26),transparent_68%)]"
        animate={{ x: [0, 90, 0], y: [0, 60, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-1/3 -right-1/4 w-[65vw] h-[65vw] rounded-full will-change-transform bg-[radial-gradient(circle,rgba(201,161,91,0.12),transparent_68%)] dark:bg-[radial-gradient(circle,rgba(30,77,74,0.28),transparent_68%)]"
        animate={{ x: [0, -80, 0], y: [0, -50, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
