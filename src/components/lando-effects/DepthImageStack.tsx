import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const panels = [
  { title: "Campaign", top: "8%", left: "6%", rotate: -8 },
  { title: "Product", top: "22%", left: "34%", rotate: 5 },
  { title: "Mobile shop", top: "48%", left: "12%", rotate: 7 },
  { title: "Checkout", top: "54%", left: "52%", rotate: -5 },
];

export function DepthImageStack() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 1], [0.92, 1, 1.04]);

  return (
    <section ref={ref} className="relative min-h-[120vh] overflow-hidden border-y border-white/10">
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cortex-cyan/10 blur-3xl" />
        {panels.map((panel, index) => (
          <motion.div
            key={panel.title}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="absolute h-[34vh] w-[48vw] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_40px_120px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:w-[34vw]"
            style={{
              top: panel.top,
              left: panel.left,
              rotate: panel.rotate,
            }}
            data-cursor="focus"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.25),transparent_30%),radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.25),transparent_30%)]" />
            <div className="relative z-10 flex h-full flex-col justify-end">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-cortex-cyan">
                Star
              </p>
              <h3 className="mt-2 text-4xl font-black text-white">{panel.title}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[120vh] max-w-7xl items-end px-4 pb-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.48em] text-cortex-cyan">
            depth stack
          </p>
          <h2 className="text-5xl font-black leading-[0.92] text-white sm:text-7xl">
            Camadas visuais que acompanham o scroll.
          </h2>
        </div>
      </div>
    </section>
  );
}
