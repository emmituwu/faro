import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

import AnimatedTitle from "./AnimatedTitle";
import Scene from "./Scene";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  ["4", "islas para recorrer"],
  ["1", "noche, sin guardado de emergencia"],
  ["0", "combates: acá no se pelea"],
];

const About = () => {
  // La ventana del faro se abre hasta llenar la pantalla mientras scrolleás.
  useGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#ventana",
          start: "center center",
          end: "+=900 center",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
        },
      })
      .to("#ventana .window", { width: "100vw", height: "100vh", borderRadius: 0 })
      .to("#ventana .window-text", { opacity: 1, y: 0 }, "-=0.3");
  });

  return (
    <section id="juego" className="min-h-screen w-screen bg-paper">
      <div className="relative mb-8 mt-32 flex flex-col items-center gap-6 px-5">
        <p className="eyebrow text-ember">El juego</p>

        <AnimatedTitle
          title="Cuatro islas, <i>un</i> bote <br /> y toda la noche <i>por</i> delante"
          containerClass="text-center text-night"
        />

        <p className="max-w-xl text-center text-lg leading-relaxed text-night/75">
          Faro es un juego de exploración tranquilo. Remás de isla en isla, juntás aceite para las lámparas y
          descubrís por qué se apagaron todas la misma noche.
        </p>

        <dl className="mt-4 grid w-full max-w-3xl grid-cols-3 gap-4 border-y border-night/15 py-6 text-center">
          {facts.map(([n, label]) => (
            <div key={label}>
              <dt className="display text-4xl md:text-5xl">{n}</dt>
              <dd className="mt-1 text-sm text-night/70">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div id="ventana" className="relative h-dvh w-screen">
        <div className="window absolute left-1/2 top-0 z-20 h-[62vh] w-80 -translate-x-1/2 overflow-hidden rounded-t-full rounded-b-3xl md:w-[28vw]">
          <Scene island={2} quality={0.65} />
          <p className="window-text display absolute inset-x-0 bottom-[12%] translate-y-6 px-6 text-center text-3xl text-paper opacity-0 md:text-5xl">
            Cada faro que prendés <i>trae</i> un barco de vuelta.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
