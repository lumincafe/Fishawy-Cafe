import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { images } from "../../../assets/images";
import { Ornament } from "../../../shared/heritage";
import AuroraBg from "../../../shared/motion/AuroraBg";
import GoldDust from "../../../shared/motion/GoldDust";
import RevealText from "../../../shared/motion/RevealText";
import ToggleLanguage from "./ToggleLanguage";

/** شاشة الافتتاح: جملة تحكي الحكاية + زرار "شوف الحكاية" */
export default function Intro({ onEnter }: { onEnter: () => void }) {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language.startsWith("ar");
  return (
    <motion.div
      className="fixed inset-0 z-[95] bg-[#2A1810] text-[#F2E6D0] flex flex-col items-center justify-center px-6 py-6 text-center overflow-y-auto overflow-x-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.25 } }}
    >
      <div className="pattern-star absolute inset-0 opacity-60 pointer-events-none" />
      <AuroraBg />
      <GoldDust count={34} />
      <div className="absolute top-5 end-5 z-10">
        <ToggleLanguage />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center my-auto"
        exit={{ opacity: 0, y: -30, scale: 0.97, transition: { duration: 0.45 } }}
      >
        <motion.img
          src={images.heroIcon}
          alt=""
          style={{ height: "clamp(56px, 12vh, 112px)" }}
          className="w-auto drop-shadow-[0_0_28px_rgba(201,161,91,0.55)]"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 1 },
            scale: { duration: 1.2, ease: [0.2, 0.7, 0.2, 1] },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
          }}
        />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }} style={{ marginTop: "clamp(8px, 2vh, 20px)" }}>
          <Ornament />
        </motion.div>
        <h1
          dir={isAr ? "rtl" : "ltr"}
          style={{ textAlign: "center", fontSize: "clamp(1.5rem, min(4.4vw, 7.2vh), 3.6rem)", marginTop: "clamp(10px, 3vh, 24px)" }}
          className={`max-w-3xl text-center leading-snug ${isAr ? "aref-ruqaa-regular" : "tangerine-regular"}`}
        >
          <RevealText text={t("intro_line")} delay={0.7} />
        </h1>
        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.9, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{ marginTop: "clamp(16px, 5vh, 40px)" }}
          className="btn-shine flex items-center gap-3 rounded-full bg-[#C9A15B] text-[#2A1810] px-10 py-3.5 text-lg md:text-xl font-semibold shadow-[0_0_40px_rgba(201,161,91,0.35)]"
        >
          {t("intro_btn")}
          <motion.svg
            viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M6 9l6 6 6-6" />
          </motion.svg>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
