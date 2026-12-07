import { useEffect, useLayoutEffect, useRef } from "react";
import clsx from "clsx";
import { ISLANDS } from "../scene/islands";
import { drawScene, prepare } from "../scene/draw";

const caches = new Map();
const cacheFor = (island) => {
  if (!caches.has(island.id)) caches.set(island.id, prepare(island));
  return caches.get(island.id);
};

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Un canvas que dibuja una isla. Solo anima mientras se ve en pantalla.
const Scene = ({ island = 0, quality = 0.8, className, label }) => {
  const canvasRef = useRef(null);
  const islandRef = useRef(ISLANDS[island]);
  const drawRef = useRef(() => {});

  // Al cambiar de isla se redibuja en el mismo cuadro, así no se ve la anterior.
  useLayoutEffect(() => {
    islandRef.current = ISLANDS[island];
    drawRef.current();
  }, [island]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const start = performance.now() - 4000;
    let frame = 0;
    let visible = false;

    const draw = () => {
      const t = reducedMotion() ? 4 : (performance.now() - start) / 1000;
      const current = islandRef.current;
      drawScene(ctx, canvas.width, canvas.height, t, current, cacheFor(current));
    };
    drawRef.current = draw;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      draw();
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };
    const play = () => {
      if (!frame && visible && !reducedMotion()) frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      visible ? play() : stop();
    });
    seen.observe(canvas);

    return () => {
      stop();
      sizes.disconnect();
      seen.disconnect();
    };
  }, [quality]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={label ?? ISLANDS[island].name}
      className={clsx("block size-full", className)}
    />
  );
};

export default Scene;
