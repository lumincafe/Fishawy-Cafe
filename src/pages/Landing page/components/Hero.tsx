import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import CoffeePour, { type PourVariant } from "./CoffeePour";
import { HERO_VIDEO } from "../../../shared/heroConfig";
import { ArchFrame } from "../../../shared/heritage";
import AuroraBg from "../../../shared/motion/AuroraBg";
import GoldDust from "../../../shared/motion/GoldDust";
import Magnetic from "../../../shared/motion/Magnetic";
import { scrollToId } from "../../../shared/motion/scrollToId";
import RevealText from "../../../shared/motion/RevealText";

const slides: PourVariant[] = ["coffee", "tea"];
const base = import.meta.env.BASE_URL;

export default function Hero() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");
  const [slide, setSlide] = useState(0);
  const align = isArabic ? "text-right" : "text-left";
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const cupX = useTransform(sx, [-0.5, 0.5], [-18, 18]);
  const cupY = useTransform(sy, [-0.5, 0.5], [-12, 12]);
  const archX = useTransform(sx, [-0.5, 0.5], [9, -9]);
  const archY = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  useEffect(() => {
    if (HERO_VIDEO) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % slides.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      onMouseMove={onMove}
      dir="ltr"
      className="relative w-full min-h-dvh bg-[#F7F0E1] dark:bg-[#2A1810] text-[#2A1810] dark:text-[#F2E6D0] grid lg:grid-cols-2 items-center gap-4 lg:gap-10 px-6 lg:px-20 pt-28 pb-24 lg:py-0 overflow-hidden"
    >
      <AuroraBg />
      <GoldDust count={32} />

      {/* visual */}
      <div className={`relative h-[46vh] lg:h-[78vh] order-1 ${isArabic ? "lg:order-1" : "lg:order-2"}`}>
        <motion.div style={{ x: archX, y: archY }} className="absolute inset-0 pointer-events-none">
          <ArchFrame />
        </motion.div>
        <motion.div style={{ x: cupX, y: cupY }} className="relative z-10 w-full h-full">
          {HERO_VIDEO ? (
            <video src={base + HERO_VIDEO} autoPlay muted loop playsInline className="w-full h-full object-contain" />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                className="relative z-10 w-full h-full"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.6 }}
              >
                <CoffeePour variant={slides[slide]} />
              </motion.div>
            </AnimatePresence>
          )}
        </motion.div>
      </div>

      {/* text */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`relative z-10 order-2 ${isArabic ? "lg:order-2 items-end" : "lg:order-1 items-start"} flex flex-col gap-4 lg:gap-5`}
      >
        <p dir={isArabic ? "rtl" : "ltr"} className={`${align} text-xs lg:text-sm ${isArabic ? "" : "tracking-[0.3em]"} text-[#8A6122] dark:text-[#C9A15B] font-semibold`}>
          {t("Hero_label")}
        </p>
        <h1 dir={isArabic ? "rtl" : "ltr"} className={`${align} text-6xl lg:text-8xl leading-tight ${isArabic ? "aref-ruqaa-regular" : "tangerine-regular"}`}>
          <RevealText text={t("Hero_title")} delay={0.5} />
        </h1>
        <h2 dir={isArabic ? "rtl" : "ltr"} className={`${align} text-lg lg:text-2xl ${isArabic ? "" : "tracking-[0.25em]"} text-[#5A4034] dark:text-[#E6D6B8]`}>
          {t("Hero_sub")}
        </h2>
        <p dir={isArabic ? "rtl" : "ltr"} className={`${align} max-w-md text-sm lg:text-base leading-relaxed text-[#5A4034] dark:text-[#CDBB9A]`}>
          {t("Hero_sec")}
        </p>
        <Magnetic>
          <Link
            to="/menu"
            className="btn-shine mt-2 inline-block rounded-full bg-[#2A1810] text-[#F2E6D0] dark:bg-[#C9A15B] dark:text-[#2A1810] px-9 py-3 text-sm lg:text-base font-semibold hover:opacity-90 transition-opacity duration-300"
          >
            {t("Hero_cta")}
          </Link>
        </Magnetic>
      </motion.div>

      {/* slider dots */}
      {!HERO_VIDEO && (
        <div className="absolute bottom-6 start-6 lg:start-20 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => setSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === slide ? "w-8 bg-[#2A1810] dark:bg-[#C9A15B]" : "w-3 bg-[#2A1810]/30 dark:bg-[#F2E6D0]/30"}`}
            />
          ))}
        </div>
      )}

      {/* دعوة للنزول لقسم الحكاية */}
      <motion.button
        type="button"
        onClick={() => scrollToId("story")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-xs tracking-widest text-[#8A6122] dark:text-[#C9A15B] hover:opacity-80"
      >
        {t("hero_scroll")}
        <motion.svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <path d="M6 9l6 6 6-6" />
        </motion.svg>
      </motion.button>

      {/* floating booking button */}
      <Link
        to="/booking"
        aria-label={t("Header_Booking")}
        className="absolute bottom-5 end-5 lg:end-12 w-14 h-14 rounded-full border-2 border-[#C9A15B] bg-[#F2E6D0] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
      >
        <img src={base + "logo.png"} alt="" className="w-8 h-8 object-contain" />
      </Link>
    </section>
  );
}
