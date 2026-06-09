import {
  DepthImageStack,
  DifferentiatedScroll,
  HorizontalGalleryScroll,
  ImmersiveVideoTransition,
  MagneticHoverGrid,
  ScrollLockHint,
  SplitTextScrollReveal,
} from "@/components/lando-effects";

export function LandoEffectsDemo() {
  return (
    <main className="min-h-screen bg-[#0B0F19] text-white">
      <ScrollLockHint />

      <section className="flex min-h-screen items-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs font-black uppercase tracking-[0.5em] text-cortex-cyan">
            extracted animation kit
          </p>
          <h1 className="max-w-5xl text-6xl font-black leading-[0.88] text-white sm:text-8xl">
            Lando-inspired
            <span className="block text-gradient">Star motion.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-xl leading-8 text-cortex-muted">
            Elementos separados para testar: transicao imersiva tipo video, scroll editorial,
            parallax, sticky copy e hint lateral.
          </p>
        </div>
      </section>

      <ImmersiveVideoTransition />

      <SplitTextScrollReveal top="Star" bottom="effect" />

      <DifferentiatedScroll />

      <DepthImageStack />

      <HorizontalGalleryScroll />

      <MagneticHoverGrid />

      <section className="grid min-h-screen place-items-center px-4 text-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.5em] text-cortex-cyan">
            ready to integrate
          </p>
          <h2 className="mt-5 text-5xl font-black text-white sm:text-7xl">
            Agora encaixamos na home.
          </h2>
        </div>
      </section>
    </main>
  );
}
