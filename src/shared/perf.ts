import { useEffect, useRef, useState } from "react";

/** جهاز ضعيف أو شاشة صغيرة → نقلّل/نوقف الزخارف التقيلة */
export const isMobileScreen = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

export const isFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

/** بيرجّع ref + هل العنصر ظاهر في الشاشة (عشان نوقف الأنيميشن اللي بره الشاشة) */
export function useOnScreen<T extends HTMLElement>(rootMargin = "100px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, visible] as const;
}
