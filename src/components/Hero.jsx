import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { TiArrowRight } from "react-icons/ti";

import Button from "./Button";
import Scene from "./Scene";
import { ISLANDS } from "../scene/islands";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [current, setCurrent] = useState(1);
  const [incoming, setIncoming] = useState(null);
  const growRef = useRef(null);
  const miniRef = useRef(null);

  const shown = incoming ?? current;
  const upcoming = (shown + 1) % ISLANDS.length;

  const travel = () => {
    if (incoming === null) setIncoming(upcoming);
  };

  // La ventanita del centro crece hasta ocupar toda la pantalla con la isla nueva.
  useGSAP(
    () => {
      if (incoming === null) return;
      gsap.fromTo(
        growRef.current,
        { width: "14rem", height: "14rem", borderRadius: "999px 999px 24px 24px" },
        {
          width: "100%",
          height: "100%",
          borderRadius: 0,
          duration: 1.1,
          ease: "power3.inOut",
          onComplete: () => {
            setCurrent(incoming);
            setIncoming(null);
          },
        }
      );
      gsap.from(miniRef.current, { scale: 0, duration: 1.2, ease: "power3.inOut" });
    },
    { dependencies: [incoming] }
  );

  // Al bajar, el marco se recorta en diagonal y deja ver el papel de abajo.
  useGSAP(() => {
    gsap.set("#hero-frame", {
      clipPath: "polygon(10% 0%, 88% 0%, 96% 86%, 2% 100%)",
      borderRadius: "0 0 32% 8%",
    });
    gsap.from("#hero-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0 0 0 0",
      ease: "power1.inOut",
      scrollTrigger: { trigger: "#hero-frame", start: "center center", end: "bottom center", scrub: true },
    });
    gsap.from(".hero-in", { y: 40, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.2 });
  });

  return (
    <section id="inicio" className="relative h-dvh w-screen overflow-hidden">
      <div id="hero-frame" className="relative z-10 h-dvh w-screen overflow-hidden bg-night">
        <Scene island={current} quality={0.7} className="absolute inset-0" />

        {incoming !== null && (
          <div ref={growRef} className="absolute-center z-20 overflow-hidden">
            <Scene island={incoming} quality={0.7} />
          </div>
        )}

        <button
          type="button"
          onClick={travel}
          aria-label={`Viajar a ${ISLANDS[upcoming].name}`}
          className="group absolute-center z-30 size-56 cursor-pointer"
        >
          <span
            ref={miniRef}
            className="window-clip block size-full origin-center scale-50 overflow-hidden opacity-0 shadow-2xl ring-1 ring-white/20 transition duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 [@media(hover:none)]:scale-75 [@media(hover:none)]:opacity-100"
          >
            <Scene island={upcoming} quality={0.6} label="" />
            <span className="absolute inset-x-0 bottom-3 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-paper">
              {ISLANDS[upcoming].name} →
            </span>
          </span>
        </button>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[25] h-1/2 bg-gradient-to-b from-night/70 to-transparent" />

        <div className="absolute inset-0 z-40 flex flex-col justify-between px-5 pb-8 pt-28 sm:px-10 pointer-events-none">
          <div className="max-w-sm text-paper">
            <p className="hero-in eyebrow text-lamp">Un juego sobre encender el mar</p>
            <p className="hero-in mt-4 text-lg leading-relaxed text-paper/85">
              Sos Lía, la última farera. Navegá entre cuatro islas y volvé a prender cada faro antes de que amanezca.
            </p>
            <Button
              href="#espera"
              title="Sumarme a la lista"
              rightIcon={<TiArrowRight className="text-base" />}
              containerClass="hero-in pointer-events-auto mt-6 bg-lamp text-night hover:bg-paper"
            />
          </div>

          <div className="flex items-end justify-between gap-6">
            <h1 className="hero-in hero-heading text-paper">
              Far<i>o</i>
            </h1>
            <p className="hero-in hidden text-right text-paper sm:block" aria-live="polite">
              <span className="eyebrow block text-paper/60">{ISLANDS[shown].chapter}</span>
              <span className="display mt-1 block text-2xl">{ISLANDS[shown].name}</span>
            </p>
          </div>
        </div>
      </div>

      <p className="display absolute bottom-8 right-5 text-4xl text-night sm:right-10 md:text-6xl" aria-hidden="true">
        mar <i className="!text-ember">adentro</i>
      </p>
    </section>
  );
};

export default Hero;
