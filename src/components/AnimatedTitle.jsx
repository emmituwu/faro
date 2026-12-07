import { gsap } from "gsap";
import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";

gsap.registerPlugin(ScrollTrigger);

// Título que entra palabra por palabra al llegar con el scroll.
// Las palabras entre <i></i> salen en cursiva y en el color del faro.
const AnimatedTitle = ({ title, as = "h2", containerClass }) => {
  const containerRef = useRef(null);
  const Tag = as;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".animated-word", {
        opacity: 1,
        y: 0,
        rotate: 0,
        filter: "blur(0px)",
        ease: "power3.out",
        duration: 0.9,
        stagger: 0.06,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={containerRef} className={clsx("animated-title", containerClass)}>
      {title.split("<br />").map((line, index) => (
        <span key={index} className="flex max-w-full flex-wrap justify-center gap-x-3 md:gap-x-5">
          {line.split(" ").map((word, idx) => (
            <span key={idx} className="animated-word" dangerouslySetInnerHTML={{ __html: word }} />
          ))}
        </span>
      ))}
    </Tag>
  );
};

export default AnimatedTitle;
