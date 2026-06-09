import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const defaultItems = [
  "Matte",
  "Velvet",
  "Gloss",
  "Nude",
  "Premium",
  "Golden Drop",
];

export function HorizontalGalleryScroll({ items = defaultItems }: { items?: string[] }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-58%"]);
  const scale = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0.92, 1, 1, 0.94]);

  return (
    <section ref={ref} className="relative h-[320vh] bg-star-black">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute left-6 top-8 z-10 sm:left-10">
          <p className="text-xs font-black uppercase tracking-[0.48em] text-star-gold">
            collection reel
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[0.9] text-white sm:text-7xl">
            Colecoes em movimento
            <span className="block text-gradient">como campanha.</span>
          </h2>
        </div>

        <motion.div className="flex gap-5 pl-[7vw] pt-40" style={{ x, scale }}>
          {items.map((item, index) => (
            <article
              key={item}
              className="relative h-[58vh] w-[74vw] shrink-0 overflow-hidden border border-star-gold/15 bg-white/[0.045] p-6 backdrop-blur-xl sm:w-[46vw] lg:w-[34vw]"
              data-cursor="focus"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.25),transparent_34%),radial-gradient(circle_at_70%_70%,rgba(122,0,8,0.45),transparent_34%),linear-gradient(135deg,#100e0e,#000)]" />
              <div className="absolute inset-8 border border-star-gold/15 bg-black/25" />
              <div className="absolute left-8 right-8 top-10 h-24 border border-star-gold/10 bg-white/[0.05]" />
              <div className="absolute bottom-8 left-8 right-8">
                <p className="text-xs font-black uppercase tracking-[0.3em] text-star-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-5xl text-white">{item}</h3>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
