import { lazy, Suspense, useEffect, useRef } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { images } from "../../assets/images";
import Home from "../../pages/Landing page/Home";

const loaders = {
  menu: () => import("../../pages/Menu/Menu"),
  about: () => import("../../pages/About/About"),
  contact: () => import("../../pages/Contact/Contact"),
  booking: () => import("../../pages/Booking/Booking"),
  category: () => import("../../pages/Menu/components/SingleCategory"),
};
const Menu = lazy(loaders.menu);
const About = lazy(loaders.about);
const Contact = lazy(loaders.contact);
const Booking = lazy(loaders.booking);
const SingleCategory = lazy(loaders.category);

const STRIPS = 5;
let hasLoadedOnce = false;

/** ستارة من 5 شرائط: تغطي الشاشة ثم ترتفع بتتابع (الصفحة بتتبدّل وهي مغطّاة) */
function Curtain() {
  const first = useRef(!hasLoadedOnce).current;
  useEffect(() => {
    hasLoadedOnce = true;
  }, []);
  return (
    <div className="fixed inset-0 z-[90] pointer-events-none flex">
      {Array.from({ length: STRIPS }).map((_, i) => (
        <motion.div
          key={i}
          className="flex-1 bg-[#2A1810] border-x border-[#C9A15B]/15"
          initial={{ y: first ? "0%" : "100%" }}
          animate={{ y: first ? ["0%", "-100%"] : ["100%", "0%", "0%", "-100%"] }}
          transition={{
            duration: first ? 1.0 : 1.35,
            times: first ? [0, 1] : [0, 0.4, 0.62, 1],
            delay: (first ? 0.15 : 0) + i * 0.06,
            ease: [0.76, 0, 0.24, 1],
          }}
        />
      ))}
      <motion.img
        src={images.heroIcon}
        alt=""
        className="absolute top-1/2 left-1/2 w-20 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: first ? 1 : 0 }}
        animate={{ opacity: first ? [1, 0] : [0, 1, 1, 0] }}
        transition={{ duration: first ? 0.6 : 1.5, times: first ? [0, 1] : [0, 0.4, 0.62, 0.8] }}
      />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  // تحميل مسبق لباقي الصفحات عشان الانتقال ما يتأخرش
  useEffect(() => {
    const run = () => Object.values(loaders).forEach((l) => l());
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const id = ric ? ric(run, { timeout: 4000 }) : window.setTimeout(run, 2500);
    return () => {
      if (!ric) window.clearTimeout(id);
    };
  }, []);

  return (
    <>
      <Curtain key={location.pathname} />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.999, transition: { duration: 0.8 } }}
          transition={{ duration: 0.5 }}
        >
          <Suspense fallback={null}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/menu/:id" element={<SingleCategory />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default function AllRoutes() {
  return (
    <div>
      <HashRouter>
        <AnimatedRoutes />
      </HashRouter>
    </div>
  );
}
