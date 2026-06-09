import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type ImmersiveVideoTransitionProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  mediaUrl?: string;
};

export function ImmersiveVideoTransition({
  eyebrow = "star moment",
  title = "A percepcao muda antes do primeiro olhar.",
  subtitle = "Uma cena criada para transformar beleza em presenca.",
  mediaUrl,
}: ImmersiveVideoTransitionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const radius = useTransform(scrollYProgress, [0, 0.4, 0.78], [42, 28, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.45, 0.78], [0.72, 0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 0.45, 0.78], [120, 20, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.3, 0.65], [0.72, 0.42, 0.18]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.18, 0.42], [1, 1, 0]);
  const revealOpacity = useTransform(scrollYProgress, [0.58, 0.82], [0, 1]);
  const revealY = useTransform(scrollYProgress, [0.58, 0.82], [42, 0]);
  const isVideo = mediaUrl ? /\.(mp4|webm|ogg)$/i.test(mediaUrl) : false;

  return (
    <section ref={sectionRef} className="relative h-[260vh] bg-star-black">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-4">
        <motion.div
          className="relative h-[82vh] w-full max-w-7xl overflow-hidden border border-star-gold/20 bg-star-charcoal shadow-[0_60px_160px_rgba(0,0,0,0.65)]"
          style={{ borderRadius: radius, scale, y }}
          data-cursor="focus"
        >
          {mediaUrl && isVideo ? (
            <video
              className="h-full w-full object-cover"
              src={mediaUrl}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : mediaUrl ? (
            <img className="h-full w-full object-cover" src={mediaUrl} alt="" />
          ) : (
            <div className="relative h-full w-full overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(212,175,55,0.32),transparent_30%),radial-gradient(circle_at_70%_62%,rgba(122,0,8,0.46),transparent_38%),linear-gradient(135deg,#000,#260006_52%,#090707)]" />
              <div className="star-lipstick absolute left-1/2 top-1/2" />
              <div className="absolute left-[10%] top-[14%] h-32 w-60 rounded-[2rem] border border-star-gold/20 bg-white/[0.04] backdrop-blur-xl" />
              <div className="absolute right-[12%] top-[22%] h-44 w-72 rounded-[2rem] border border-star-gold/20 bg-black/35 backdrop-blur-xl" />
              <div className="absolute bottom-[14%] left-[16%] h-48 w-[44rem] rounded-[2rem] border border-star-gold/15 bg-star-wine/25 backdrop-blur-xl" />
              <div className="absolute bottom-[20%] right-[18%] h-24 w-24 rounded-full bg-star-gold/25 blur-2xl" />
            </div>
          )}

          <motion.div
            className="absolute inset-0 bg-star-black"
            style={{ opacity: overlayOpacity }}
          />

          <motion.div
            className="absolute left-6 top-6 max-w-xl sm:left-10 sm:top-10"
            style={{ opacity: copyOpacity }}
          >
            <p className="mb-4 text-xs font-black uppercase tracking-[0.48em] text-star-gold">
              {eyebrow}
            </p>
            <h2 className="font-display text-4xl font-semibold leading-[0.95] text-star-white sm:text-6xl">
              {title}
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-stone-300 sm:text-lg">
              {subtitle}
            </p>
          </motion.div>

          <motion.div
            className="absolute inset-x-6 bottom-8 mx-auto max-w-4xl text-center sm:bottom-12"
            style={{ opacity: revealOpacity, y: revealY }}
          >
            <p className="text-xs font-black uppercase tracking-[0.45em] text-star-gold">
              STAR BY ORTEGA
            </p>
            <h3 className="mt-4 font-display text-5xl font-semibold leading-none text-star-white sm:text-7xl">
              Beleza que
              <span className="block text-gradient">deixa marca.</span>
            </h3>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
