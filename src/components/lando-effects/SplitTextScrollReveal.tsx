import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function SplitTextScrollReveal({
  top = "Beyond",
  bottom = "ordinary",
  kicker = "Star motion language",
}: {
  top?: string;
  bottom?: string;
  kicker?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftX = useTransform(scrollYProgress, [0, 0.5, 1], ["-10%", "0%", "8%"]);
  const rightX = useTransform(scrollYProgress, [0, 0.5, 1], ["10%", "0%", "-8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.82, 1], [0.25, 1, 1, 0.25]);

  return (
    <section ref={ref} className="grid min-h-screen place-items-center overflow-hidden px-4 py-24">
      <div className="w-full text-center">
        <p className="mb-8 text-xs font-black uppercase tracking-[0.48em] text-cortex-cyan">
          {kicker}
        </p>
        <motion.h2
          className="text-[18vw] font-black uppercase leading-[0.74] tracking-tight text-white"
          style={{ opacity }}
        >
          <motion.span className="block" style={{ x: leftX }}>
            {top}
          </motion.span>
          <motion.span className="block text-gradient" style={{ x: rightX }}>
            {bottom}
          </motion.span>
        </motion.h2>
      </div>
    </section>
  );
}
