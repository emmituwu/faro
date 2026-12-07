import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, useState } from "react";
import { TiArrowRight } from "react-icons/ti";

import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";
import Scene from "./Scene";

const prologue = [
  "La noche del quince de marzo se apagaron los cuatro faros del archipiélago al mismo tiempo. Nadie supo explicar por qué.",
  "Lía tenía doce años y un bote prestado. Su abuela, la farera de Brasa, le dejó una lista escrita a mano: aceite, mecha, paciencia.",
  "Desde entonces, cada noche, sale a remar.",
];

const Story = () => {
  const sceneRef = useRef(null);
  const textRef = useRef(null);
  const [open, setOpen] = useState(false);

  // La escena se corre un poco hacia donde está el mouse, como si miraras por una ventana.
  const look = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(sceneRef.current, { x: x * -40, y: y * -24, duration: 0.8, ease: "power3.out" });
  };
  const rest = () => gsap.to(sceneRef.current, { x: 0, y: 0, duration: 0.8, ease: "power3.out" });

  useGSAP(() => {
    if (!open) return;
    gsap.from(textRef.current.children, { opacity: 0, y: 16, duration: 0.6, stagger: 0.15, ease: "power2.out" });
  }, [open]);

  return (
    <section id="historia" className="min-h-dvh w-screen overflow-hidden bg-night pb-28 text-paper">
      <div className="flex flex-col items-center pt-12">
        <p className="eyebrow text-lamp">La historia</p>

        <div className="relative w-full">
          <AnimatedTitle
            title="La última <br /> <i>farera</i>"
            containerClass="pointer-events-none relative z-10 mt-5 text-center text-paper mix-blend-difference md:text-[7rem]"
          />

          <div className="story-goo relative mx-auto -mt-16 h-[60vh] w-[92vw] max-w-5xl md:-mt-24 md:h-[80vh]">
            <div className="story-shape absolute inset-0 overflow-hidden" onMouseMove={look} onMouseLeave={rest}>
              <div ref={sceneRef} className="absolute -inset-10">
                <Scene island={3} quality={0.6} />
              </div>
            </div>
          </div>

          <svg className="invisible absolute size-0" aria-hidden="true">
            <defs>
              {/* Redondea las esquinas del recorte, efecto "goo" */}
              <filter id="goo">
                <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="goo" />
                <feComposite in="SourceGraphic" in2="goo" operator="atop" />
              </filter>
            </defs>
          </svg>
        </div>

        <div className="mt-10 flex w-full max-w-5xl flex-col items-center px-5 md:items-end">
          <div className="max-w-md">
            <p className="text-lg leading-relaxed text-paper/80">
              Un archipiélago a oscuras, un bote chico y una lista escrita por su abuela. Lía no sabe navegar de noche.
              Va a tener que aprender.
            </p>

            <Button
              title={open ? "Cerrar el prólogo" : "Leer el prólogo"}
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="prologo"
              rightIcon={<TiArrowRight className={open ? "rotate-90 transition" : "transition"} />}
              containerClass="mt-6 bg-paper text-night hover:bg-lamp"
            />

            {open && (
              <div id="prologo" ref={textRef} className="mt-8 space-y-4 border-l-2 border-lamp pl-5 text-paper/85">
                {prologue.map((p) => (
                  <p key={p} className="display text-xl font-normal leading-snug">
                    {p}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;
