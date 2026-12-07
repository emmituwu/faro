import { useRef } from "react";
import clsx from "clsx";
import { TiArrowRight } from "react-icons/ti";

import Scene from "./Scene";
import { ISLANDS } from "../scene/islands";

// Tarjeta con una luz que sigue al mouse, como si la alumbrara el faro.
const Lit = ({ className, children }) => {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <article ref={ref} onMouseMove={move} className={clsx("card group", className)}>
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--x) var(--y), rgb(255 200 87 / 0.18), transparent 70%)" }}
      />
    </article>
  );
};

const IslandCard = ({ index, className, big }) => {
  const island = ISLANDS[index];
  return (
    <Lit className={clsx("bg-deep", className)}>
      <Scene island={index} quality={big ? 0.6 : 0.5} className="absolute inset-0" />
      <div className="relative z-10 flex size-full flex-col justify-end bg-gradient-to-t from-night/90 via-night/30 to-transparent p-6 text-paper">
        <div>
          <p className="eyebrow text-lamp">{island.chapter}</p>
          <h3 className={clsx("display mt-2", big ? "text-5xl md:text-7xl" : "text-4xl md:text-5xl")}>{island.name}</h3>
          <p className="mt-3 max-w-72 text-sm leading-relaxed text-paper/80 md:text-base">{island.blurb}</p>
        </div>
      </div>
    </Lit>
  );
};

const Features = () => (
  <section id="islas" className="bg-night pb-24 text-paper">
    <div className="container mx-auto px-5 md:px-10">
      <div className="flex flex-col gap-4 py-28 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-lamp">El mapa</p>
          <h2 className="display mt-3 max-w-xl text-5xl md:text-7xl">
            Cada isla, <i>otra</i> noche
          </h2>
        </div>
        <p className="max-w-sm text-lg leading-relaxed text-paper/70">
          El cielo, el mar y el clima cambian en cada capítulo. Todo lo que ves acá está dibujado con código, en vivo.
        </p>
      </div>

      <IslandCard index={0} big className="mb-6 h-96 w-full md:h-[65vh]" />

      <div className="grid w-full grid-cols-1 gap-6 md:h-[130vh] md:grid-cols-2 md:grid-rows-3">
        <IslandCard index={2} className="h-96 md:row-span-2 md:h-auto" />
        <IslandCard index={1} className="h-80 md:h-auto" />
        <IslandCard index={3} className="h-80 md:h-auto" />

        <Lit className="flex h-72 flex-col justify-between bg-lamp p-6 text-night md:h-auto">
          <h3 className="display max-w-64 text-4xl md:text-5xl">
            Más islas <em className="!text-night">en camino</em>
          </h3>
          <TiArrowRight className="self-end text-6xl transition-transform duration-300 group-hover:translate-x-2" />
        </Lit>

        <Lit className="flex h-72 flex-col justify-between bg-paper p-6 text-night md:h-auto">
          <p className="eyebrow text-ember">Ficha</p>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-night/60">Género</dt>
              <dd className="font-semibold">Exploración tranquila</dd>
            </div>
            <div>
              <dt className="text-night/60">Duración</dt>
              <dd className="font-semibold">Unas 6 horas</dd>
            </div>
            <div>
              <dt className="text-night/60">Jugadores</dt>
              <dd className="font-semibold">1</dd>
            </div>
            <div>
              <dt className="text-night/60">Sale</dt>
              <dd className="font-semibold">Cuando prenda el último faro</dd>
            </div>
          </dl>
        </Lit>
      </div>
    </div>
  </section>
);

export default Features;
