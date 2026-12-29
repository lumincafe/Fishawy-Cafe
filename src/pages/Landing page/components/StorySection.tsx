import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { images } from "../../../assets/images";
import { Ornament } from "../../../shared/heritage";
import AuroraBg from "../../../shared/motion/AuroraBg";
import FloatingStars from "../../../shared/motion/FloatingStars";
import PatternParallax from "../../../shared/motion/PatternParallax";
import RevealText from "../../../shared/motion/RevealText";

const chapters = [
  { k: "story1", img: images.discover, sign: false },
  { k: "story2", img: images.turkish_coffe_s, sign: false },
  { k: "story3", img: images.fishawySign, sign: true },
];

function Star() {
  return (
    <svg viewBox="-14 -14 28 28" className="w-7 h-7" fill="none" stroke="#C9A15B" strokeWidth="1.6" aria-hidden="true">
      <rect x="-8" y="-8" width="16" height="16" className="fill-[#F7F0E1] dark:fill-[#2A1810]" />
      <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" className="fill-[#F7F0E1] dark:fill-[#2A1810]" />
      <circle r="1.8" fill="#C9A15B" stroke="none" />
    </svg>
  );
}

/** رحلة الحكاية: 3 فصول (القاهرة القديمة ← قهوة على أصلها ← الدمام) بخط بيترسم مع السكرول */
export default function StorySection() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language.startsWith("ar");
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const nums = isAr ? ["١", "٢", "٣"] : ["01", "02", "03"];

  return (
    <section
      id="story"
      ref={ref}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#F7F0E1] to-amber-100 dark:from-[#2A1810] dark:to-neutral-800 px-6 lg:px-24 py-24 lg:py-32"
    >
      <AuroraBg />
      <PatternParallax className="opacity-70" />
      <FloatingStars />

      <div className="relative z-10 text-center flex flex-col items-center gap-4 mb-16 lg:mb-24">
        <h2 className={`text-5xl lg:text-7xl text-amber-900 dark:text-amber-400 ${isAr ? "aref-ruqaa-regular" : "tangerine-regular"}`}>
          <RevealText inView text={t("story_title")} />
        </h2>
        <Ornament />
        <p className="max-w-xl text-base lg:text-lg text-[#5A4034] dark:text-[#CDBB9A]">{t("story_sub")}</p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-24 lg:gap-32">
        {/* الخط الرأسي اللي بيترسم مع السكرول */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#C9A15B]/20">
          <motion.div style={{ scaleY: lineScale, transformOrigin: "top" }} className="w-full h-full bg-gradient-to-b from-[#E0BC7A] via-[#C9A15B] to-[#9E7336]" />
        </div>

        {chapters.map((c, i) => (
          <div key={c.k} className="relative grid lg:grid-cols-2 items-center gap-10 lg:gap-28">
            <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <Star />
            </div>

            {/* الصورة */}
            <motion.div
              initial={{ opacity: 0, y: 70, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
              className={`flex justify-center ${i % 2 ? "lg:order-2" : ""}`}
            >
              <div
                className={`relative w-[78%] max-w-[360px] aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-3xl border-[3px] border-[#C9A15B] p-2 shadow-2xl ${
                  c.sign ? "bg-[#2A1810]" : "bg-[#F2E6D0] dark:bg-[#3A2218]"
                }`}
              >
                {c.sign && <div className="pattern-star absolute inset-0 opacity-80" />}
                <img
                  src={c.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`relative w-full h-full rounded-t-[999px] rounded-b-2xl ${c.sign ? "object-contain p-3" : "object-cover"}`}
                />
              </div>
            </motion.div>

            {/* النص */}
            <motion.div
              initial={{ opacity: 0, x: (i % 2 ? -1 : 1) * (isAr ? -1 : 1) * 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 1, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
              className="flex flex-col gap-4 text-center lg:text-start"
            >
              <span className="text-7xl lg:text-8xl font-bold text-transparent [-webkit-text-stroke:1.5px_#C9A15B] opacity-80 leading-none">
                {nums[i]}
              </span>
              <h3 className={`text-3xl lg:text-5xl text-amber-900 dark:text-amber-400 ${isAr ? "aref-ruqaa-regular" : "tangerine-regular"}`}>
                {t(`${c.k}_title`)}
              </h3>
              <p className="text-base lg:text-lg leading-loose text-[#5A4034] dark:text-[#CDBB9A]">{t(`${c.k}_text`)}</p>
            </motion.div>
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mt-20 flex flex-wrap items-center justify-center gap-4"
      >
        <Link to="/menu" className="btn-shine rounded-full bg-[#2A1810] text-[#F2E6D0] dark:bg-[#C9A15B] dark:text-[#2A1810] px-9 py-3 font-semibold hover:opacity-90 transition-opacity">
          {t("Hero_cta")}
        </Link>
        <Link to="/booking" className="btn-shine rounded-full border-2 border-[#C9A15B] text-amber-900 dark:text-amber-400 px-9 py-3 font-semibold hover:bg-[#C9A15B]/15 transition-colors">
          {t("Header_Booking")}
        </Link>
      </motion.div>
    </section>
  );
}
