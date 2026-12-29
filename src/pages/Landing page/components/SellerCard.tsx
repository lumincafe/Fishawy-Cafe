import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Props {
  imgSrc: string;
  text01: string;
}

export default function SellerCard({ imgSrc, text01 }: Props) {
  const { t, i18n } = useTranslation();
  const isArabic: boolean = i18n.language === "ar";
  const cardRef = useRef<HTMLDivElement>(null);
  const seen = useInView(cardRef, { once: true, amount: "some" });
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-7, 7]), { stiffness: 150, damping: 18 });
  const sheen = useTransform(
    [mx, my],
    ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,232,185,0.38), transparent 45%)`
  );
  return (
    <motion.div
      ref={cardRef}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onMouseLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="relative w-full lg:w-[30%] bg-white dark:bg-neutral-800 shadow-xl flex flex-col gap-6 justify-center items-center pb-8 rounded-3xl overflow-hidden cursor-pointer group hover:shadow-2xl transition-all duration-500"
    >
      <motion.div
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      />
      {/* Image */}
      <motion.div
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: seen ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
        className="relative w-[84%] mt-6 overflow-hidden rounded-t-[999px] rounded-b-2xl border-[3px] border-[#C9A15B] p-1.5 bg-[#F2E6D0] dark:bg-[#3A2218]">
        <motion.img
          src={imgSrc}
          alt={text01}
          loading="lazy"
          decoding="async"
          className="w-full h-[380px] object-cover rounded-t-[999px] rounded-b-xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ scale: 1.1 }}
        />
        <div className="absolute inset-1.5 rounded-t-[999px] rounded-b-xl bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      </motion.div>

      {/* Text */}
      <motion.p
        className="text-3xl font-bold text-amber-900 dark:text-amber-400"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
      >
        {text01}
      </motion.p>

      {/* Button */}
      <div
        className={`border-4 border-amber-900 ${
          isArabic ? "px-0.5 py-4" : "px-0.5 py-3"
        } w-fit relative rounded-lg`}
      >
        <Link
          to="/menu"
          className="relative overflow-hidden w-fit px-8 py-2 text-2xl text-white bg-amber-900 hover:bg-amber-950 dark:bg-[#C9A15B] dark:text-[#2A1810] dark:hover:bg-[#E0BC7A] transition-all duration-300 font-bold group"
        >
          <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
          {t("seller_btn")}
        </Link>
      </div>
    </motion.div>
  );
}
