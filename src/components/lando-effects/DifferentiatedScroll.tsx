import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type ScrollItem = {
  label: string;
  title: string;
  description: string;
};

const defaultItems: ScrollItem[] = [
  {
    label: "01 / Website",
    title: "Presenca que parece premium.",
    description: "Hero forte, composicao editorial, imagens grandes e CTAs claros.",
  },
  {
    label: "02 / Sistema",
    title: "Operacao que parece produto.",
    description: "Cards, agenda, dashboard e financeiro em uma experiencia fluida.",
  },
  {
    label: "03 / IA",
    title: "Automacao sem cara de ferramenta barata.",
    description: "Fluxos inteligentes com interface limpa, escura e sofisticada.",
  },
];

export function DifferentiatedScroll({ items = defaultItems }: { items?: ScrollItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const railY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={sectionRef} className="relative border-y border-star-gold/10 bg-star-black">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-24 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:px-8">
        <div className="top-28 h-fit lg:sticky">
          <p className="mb-5 text-xs font-black uppercase tracking-[0.48em] text-star-gold">
            ritual star
          </p>
          <h2 className="font-display text-5xl font-semibold leading-[0.92] text-white sm:text-7xl">
            Beleza com
            <span className="block text-gradient">presenca.</span>
          </h2>
        </div>

        <motion.div style={{ y: railY }} className="space-y-5">
          {items.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 64 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group grid min-h-[360px] overflow-hidden border border-star-gold/15 bg-white/[0.04] backdrop-blur-xl md:grid-cols-[0.75fr_1.25fr]"
              data-cursor="focus"
            >
              <div className="relative min-h-72 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(212,175,55,0.24),transparent_32%),radial-gradient(circle_at_70%_70%,rgba(122,0,8,0.48),transparent_32%),linear-gradient(135deg,#100e0e,#000)] transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-8 border border-star-gold/15 bg-white/[0.04]" />
                <div className="absolute bottom-8 left-8 right-8 h-16 bg-black/35" />
              </div>
              <div className="flex flex-col justify-end p-7 sm:p-9">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-star-gold">
                  {item.label}
                </p>
                <h3 className="mt-5 font-display text-4xl leading-none text-white sm:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-lg text-lg leading-8 text-cortex-muted">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
