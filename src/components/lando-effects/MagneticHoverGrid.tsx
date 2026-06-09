import { MouseEvent, useState } from "react";

const items = ["Sites", "Dashboards", "IA", "Automacao"];

export function MagneticHoverGrid() {
  const [hovered, setHovered] = useState<string | null>(null);

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
  };

  return (
    <section className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="mb-5 text-xs font-black uppercase tracking-[0.48em] text-cortex-cyan">
          magnetic cards
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item}
              onMouseMove={handleMove}
              onMouseEnter={() => setHovered(item)}
              onMouseLeave={() => setHovered(null)}
              className="magnetic-card relative min-h-72 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl"
              data-cursor="focus"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" />
              <p className="text-xs font-black uppercase tracking-[0.32em] text-cortex-cyan">
                {hovered === item ? "selected" : "hover"}
              </p>
              <h3 className="mt-24 text-5xl font-black text-white">{item}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
