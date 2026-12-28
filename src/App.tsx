import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AllRoutes from "./shared/Routes/AllRoutes";
import SmoothScroll from "./shared/motion/SmoothScroll";
import CursorGlow from "./shared/motion/CursorGlow";
import ScrollProgress from "./shared/motion/ScrollProgress";
import { AnimatePresence } from "framer-motion";
import Intro from "./pages/Landing page/components/Intro";
import CoffeeLoader from "./pages/Landing page/components/CoffeeLoader";
// import { ScrollToTop } from "./shared/components/ScrollToTop";

export default function App() {
  const [loading, setLoading] = useState<boolean>(true);
  // شاشة الافتتاح: مرة واحدة في الجلسة وعلى الصفحة الرئيسية بس
  const [entered, setEntered] = useState<boolean>(() => {
    try {
      const home = ["", "#", "#/"].includes(window.location.hash);
      return !home || sessionStorage.getItem("fishawy_intro") === "1";
    } catch {
      return true;
    }
  });
  const enter = () => {
    try {
      sessionStorage.setItem("fishawy_intro", "1");
    } catch {
      /* ignore */
    }
    setEntered(true);
  };
  const { i18n } = useTranslation();
  useEffect(() => {
    if (!i18n.isInitialized) return;
    const lang = i18n.language.startsWith("ar") ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [i18n.isInitialized, i18n.language]);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);
  //test
  return loading ? (
    <CoffeeLoader />
  ) : (
    <div>
      <SmoothScroll />
      <ScrollProgress />
      <CursorGlow />
      <div aria-hidden="true" className="grain fixed inset-0 z-[80] pointer-events-none opacity-[0.07] dark:opacity-[0.1]" />
      {entered && <AllRoutes />}
      <AnimatePresence>{!entered && <Intro onEnter={enter} />}</AnimatePresence>
      {/* <Footer/> */}
    </div>
  );
}
