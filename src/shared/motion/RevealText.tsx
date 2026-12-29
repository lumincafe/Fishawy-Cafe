import { Fragment, useRef } from "react";
import { motion, useInView } from "framer-motion";

/** ظهور الكلمات واحدة واحدة من تحت قناع (reveal احترافي للعناوين)
 *  inView=true → يشتغل لما العنوان يظهر في الشاشة أثناء السكرول */
export default function RevealText({
  text,
  delay = 0,
  inView = false,
}: {
  text: string;
  delay?: number;
  inView?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: "some" });
  const show = inView ? seen : true;
  return (
    <span ref={ref} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom py-[0.25em] -my-[0.25em]" aria-hidden="true">
            <motion.span
              className="inline-block"
              initial={{ y: "115%", rotate: 4 }}
              animate={show ? { y: "0%", rotate: 0 } : { y: "115%", rotate: 4 }}
              transition={{ duration: 0.95, delay: delay + i * 0.14, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {w}
            </motion.span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}
