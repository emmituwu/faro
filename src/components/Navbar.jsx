import clsx from "clsx";
import gsap from "gsap";
import { useWindowScroll } from "react-use";
import { useEffect, useRef, useState } from "react";

import Button from "./Button";
import { useOcean } from "../scene/ocean";

const navItems = [
  { label: "Islas", href: "#islas" },
  { label: "Historia", href: "#historia" },
  { label: "Lista de espera", href: "#espera" },
];

export const Logo = ({ className }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M12 28h8l-1.6-16h-4.8z" fill="currentColor" />
    <path d="M13.2 18h5.6M12.8 23h6.4" stroke="#e07a5f" strokeWidth="1.6" />
    <rect x="12.5" y="8" width="7" height="4" rx="1" fill="#ffc857" />
    <path d="M11.5 8 16 4l4.5 4z" fill="currentColor" />
    <path d="M21 10 30 6v8z M11 10 2 6v8z" fill="#ffc857" opacity=".45" />
  </svg>
);

const NavBar = () => {
  const navRef = useRef(null);
  const { playing, toggle } = useOcean();

  const { y: scrollY } = useWindowScroll();
  const [isVisible, setIsVisible] = useState(true);
  const lastY = useRef(0);

  // Se esconde al bajar y vuelve al subir. Arriba de todo no tiene fondo.
  useEffect(() => {
    const nav = navRef.current;
    if (scrollY === 0) {
      setIsVisible(true);
      nav.classList.remove("floating-nav");
    } else {
      setIsVisible(scrollY < lastY.current);
      nav.classList.add("floating-nav");
    }
    lastY.current = scrollY;
  }, [scrollY]);

  useEffect(() => {
    gsap.to(navRef.current, { y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0, duration: 0.25 });
  }, [isVisible]);

  return (
    <div ref={navRef} className="fixed inset-x-0 top-4 z-50 h-16 transition-[background-color,border-color] duration-500 sm:inset-x-6">
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4" aria-label="Principal">
          <a href="#inicio" className="flex items-center gap-2 text-paper">
            <Logo className="size-8" />
            <span className="display text-2xl">Faro</span>
          </a>

          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="nav-link">
                  {item.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? "Apagar el sonido del mar" : "Escuchar el mar"}
              title={playing ? "Apagar el sonido del mar" : "Escuchar el mar"}
              className="ml-8 flex h-8 cursor-pointer items-center gap-0.5 px-1"
            >
              {[0, 1, 2, 3].map((bar) => (
                <span
                  key={bar}
                  className={clsx("wave-bar", { active: playing })}
                  style={{ animationDelay: `${bar * 0.15}s` }}
                />
              ))}
            </button>

            <Button href="#espera" title="Avisame" containerClass="ml-6 hidden bg-paper text-night hover:bg-lamp sm:inline-flex" />
          </div>
        </nav>
      </header>
    </div>
  );
};

export default NavBar;
