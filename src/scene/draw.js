// Dibuja una isla de Faro en un canvas 2D: cielo, astro, islas lejanas, mar con olas,
// el faro con su haz girando y el bote de Lía. Todo procedural, sin imágenes.

function random(seed) {
  let s = seed % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

// Lo que no cambia entre cuadros: estrellas, perfiles de islas y gotas.
export function prepare(island) {
  const r = random(island.seed);
  const stars = Array.from({ length: 140 }, () => ({
    x: r(),
    y: r() * 0.9,
    size: r() < 0.9 ? 1 : 2,
    alpha: 0.3 + r() * 0.7,
    speed: 0.5 + r() * 2,
    phase: r() * 6.28,
  }));
  const profile = (n, rough) => {
    const pts = [];
    let v = r();
    for (let i = 0; i <= n; i++) {
      v += (r() - 0.5) * rough;
      v = Math.min(1, Math.max(0, v));
      pts.push(v);
    }
    return pts;
  };
  const drops = Array.from({ length: 160 }, () => ({ x: r(), y: r(), len: 0.5 + r(), speed: 0.6 + r() * 0.6 }));
  return { stars, far: profile(48, 0.35), hill: profile(16, 0.5), drops };
}

const mix = (a, b, k) => a + (b - a) * k;

export function drawScene(ctx, w, h, t, island, cache) {
  const horizon = h * 0.62;
  const unit = Math.min(w, h);

  // Cielo
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  island.sky.forEach((c, i) => sky.addColorStop(i / (island.sky.length - 1), c));
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, horizon + 1);

  if (island.stars) {
    ctx.fillStyle = "#fff";
    for (const s of cache.stars) {
      ctx.globalAlpha = s.alpha * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
      ctx.fillRect(s.x * w, s.y * horizon, s.size, s.size);
    }
    ctx.globalAlpha = 1;
  }

  if (island.aurora) {
    ctx.globalCompositeOperation = "lighter";
    island.aurora.forEach((color, k) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = h * (0.09 - k * 0.02);
      ctx.lineCap = "round";
      ctx.beginPath();
      for (let x = -40; x <= w + 40; x += 16) {
        const y =
          horizon * (0.28 + k * 0.09) +
          Math.sin(x * 0.0035 + t * 0.25 + k * 1.7) * h * 0.06 +
          Math.sin(x * 0.011 - t * 0.4 + k) * h * 0.015;
        x === -40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.globalCompositeOperation = "source-over";
  }

  // Sol o luna
  const body = island.body;
  let bx = 0;
  if (body) {
    bx = body.x * w;
    const by = body.y * horizon;
    const br = unit * body.r;
    const glow = ctx.createRadialGradient(bx, by, br * 0.5, bx, by, br * 7);
    glow.addColorStop(0, body.glow);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, horizon);
    ctx.fillStyle = body.color;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // Islas lejanas
  ctx.fillStyle = island.far;
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  cache.far.forEach((v, i) => {
    const x = (i / (cache.far.length - 1)) * w;
    const lift = Math.max(0, v - 0.45) * h * 0.09;
    ctx.lineTo(x, horizon - lift);
  });
  ctx.lineTo(w, horizon);
  ctx.closePath();
  ctx.fill();

  // Mar
  const sea = ctx.createLinearGradient(0, horizon, 0, h);
  island.sea.forEach((c, i) => sea.addColorStop(i / (island.sea.length - 1), c));
  ctx.fillStyle = sea;
  ctx.fillRect(0, horizon, w, h - horizon);

  // Reflejo del astro
  if (body) {
    ctx.fillStyle = island.glint;
    for (let y = horizon + 2; y < h; y += 4) {
      const depth = (y - horizon) / (h - horizon);
      // Dos ondas con frecuencias distintas para que el reflejo no quede en escalera
      const ripple = Math.abs(Math.sin(y * 0.37 + t * 1.3) * Math.sin(y * 0.11 - t * 0.7));
      if (ripple < 0.15) continue;
      const width = unit * body.r * mix(0.8, 4.5, depth) * ripple;
      const wobble = (Math.sin(t * 1.1 + y * 0.05) + Math.sin(y * 0.9)) * unit * 0.008 * (0.3 + depth);
      ctx.globalAlpha = 0.4 * (1 - depth * 0.75);
      ctx.fillRect(bx - width / 2 + wobble, y, width, 1.5);
    }
    ctx.globalAlpha = 1;
  }

  // Olas: rayitas que aparecen y desaparecen, más grandes cuanto más cerca
  ctx.strokeStyle = island.glint;
  ctx.lineWidth = 1;
  const rows = 26;
  for (let j = 1; j <= rows; j++) {
    const depth = Math.pow(j / rows, 1.7);
    const y = horizon + depth * (h - horizon);
    const step = mix(10, 46, depth);
    ctx.globalAlpha = mix(0.08, 0.22, depth);
    ctx.beginPath();
    for (let x = 0; x < w; x += step) {
      const k = Math.sin(x * 0.013 + j * 2.3 + t * mix(0.6, 1.4, depth)) * Math.sin(x * 0.004 - t * 0.3 + j);
      if (k > 0.45) {
        const yy = y + Math.sin(t * 1.5 + x * 0.02) * depth * 3;
        ctx.moveTo(x, yy);
        ctx.lineTo(x + step * 0.6, yy);
      }
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Isla principal
  const ix = island.focus * w;
  const iw = Math.max(w * 0.26, unit * 0.45);
  const ih = h * 0.08;
  ctx.fillStyle = island.land;
  ctx.beginPath();
  ctx.moveTo(ix - iw / 2, horizon + 2);
  cache.hill.forEach((v, i) => {
    const p = i / (cache.hill.length - 1);
    const dome = Math.sin(p * Math.PI);
    ctx.lineTo(ix - iw / 2 + p * iw, horizon - dome * ih * (0.6 + 0.4 * v));
  });
  ctx.lineTo(ix + iw / 2, horizon + 2);
  ctx.closePath();
  ctx.fill();

  // Faro
  const th = h * 0.17;
  const base = horizon - ih * 0.85;
  const top = base - th;
  const bw = unit * 0.026;
  const tw = unit * 0.017;
  ctx.fillStyle = island.tower;
  ctx.beginPath();
  ctx.moveTo(ix - bw, base);
  ctx.lineTo(ix - tw, top);
  ctx.lineTo(ix + tw, top);
  ctx.lineTo(ix + bw, base);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = island.stripe;
  for (let k = 0; k < 3; k++) ctx.fillRect(ix - bw, top + th * (0.12 + k * 0.3), bw * 2, th * 0.13);
  ctx.restore();
  // Cúpula y linterna
  const lampY = top - unit * 0.016;
  ctx.fillStyle = island.land;
  ctx.fillRect(ix - tw * 1.4, top - unit * 0.004, tw * 2.8, unit * 0.006);
  ctx.beginPath();
  ctx.moveTo(ix - tw * 1.1, lampY - unit * 0.012);
  ctx.lineTo(ix, lampY - unit * 0.03);
  ctx.lineTo(ix + tw * 1.1, lampY - unit * 0.012);
  ctx.fill();

  // Haz que gira: de frente brilla más, de costado se estira hacia un lado
  const turn = t * 0.55;
  const side = Math.sin(turn);
  const facing = Math.max(0, Math.cos(turn));
  ctx.globalCompositeOperation = "lighter";
  const reach = w * 1.1 * Math.abs(side);
  if (reach > 4) {
    const endX = ix + side * reach;
    const spread = h * 0.07;
    const beam = ctx.createLinearGradient(ix, lampY, endX, lampY);
    beam.addColorStop(0, "rgba(255,220,140,0.55)");
    beam.addColorStop(1, "rgba(255,220,140,0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(ix, lampY - 2);
    ctx.lineTo(endX, lampY - spread);
    ctx.lineTo(endX, lampY + spread * 0.6);
    ctx.lineTo(ix, lampY + 2);
    ctx.closePath();
    ctx.fill();
  }
  const halo = ctx.createRadialGradient(ix, lampY, 0, ix, lampY, unit * mix(0.04, 0.16, facing));
  halo.addColorStop(0, "rgba(255,236,180,0.95)");
  halo.addColorStop(0.25, "rgba(255,200,110,0.45)");
  halo.addColorStop(1, "rgba(255,180,90,0)");
  ctx.fillStyle = halo;
  ctx.fillRect(ix - unit * 0.2, lampY - unit * 0.2, unit * 0.4, unit * 0.4);
  // Reflejo del faro en el agua
  ctx.fillStyle = "rgba(255,210,130,0.5)";
  for (let y = horizon + 4; y < horizon + (h - horizon) * 0.6; y += 6) {
    const d = (y - horizon) / (h - horizon);
    ctx.globalAlpha = (0.25 + facing * 0.35) * (1 - d * 1.5);
    const wdt = unit * 0.012 * (1 + d * 3) * (0.5 + 0.5 * Math.sin(t * 2 + y * 0.12));
    ctx.fillRect(ix - wdt / 2, y, wdt, 2);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  // El bote de Lía, con su farolito
  const s = unit * 0.022;
  const boatX = island.boat * w + Math.sin(t * 0.15) * w * 0.015;
  const boatY = horizon + (h - horizon) * 0.42 + Math.sin(t * 1.3) * s * 0.15;
  const tilt = Math.sin(t * 1.1) * 0.05;
  ctx.save();
  ctx.translate(boatX, boatY);
  ctx.rotate(tilt);
  ctx.fillStyle = island.land;
  ctx.beginPath();
  ctx.moveTo(-s * 2.2, 0);
  ctx.quadraticCurveTo(0, s * 1.3, s * 2.2, -s * 0.2);
  ctx.lineTo(-s * 2.2, -s * 0.1);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-s * 0.08, -s * 3.2, s * 0.16, s * 3.2);
  ctx.beginPath();
  ctx.moveTo(s * 0.15, -s * 3);
  ctx.quadraticCurveTo(s * 1.6, -s * 1.6, s * 1.7, -s * 0.5);
  ctx.lineTo(s * 0.15, -s * 0.5);
  ctx.closePath();
  ctx.fill();
  ctx.globalCompositeOperation = "lighter";
  const lantern = ctx.createRadialGradient(-s * 1.5, -s * 0.9, 0, -s * 1.5, -s * 0.9, s * 1.6);
  lantern.addColorStop(0, "rgba(255,220,140,0.9)");
  lantern.addColorStop(1, "rgba(255,180,90,0)");
  ctx.fillStyle = lantern;
  ctx.fillRect(-s * 3.2, -s * 2.6, s * 3.4, s * 3.4);
  ctx.restore();
  ctx.globalCompositeOperation = "source-over";

  if (island.rain) {
    ctx.strokeStyle = "rgba(210,225,235,0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const d of cache.drops) {
      const x = ((d.x + t * 0.05 * d.speed) % 1) * (w + 80) - 40;
      const y = ((d.y + t * 0.9 * d.speed) % 1) * h;
      const len = h * 0.03 * d.len;
      ctx.moveTo(x, y);
      ctx.lineTo(x - len * 0.25, y + len);
    }
    ctx.stroke();
    // Relámpago cada tanto
    const flash = Math.max(0, Math.sin(t * 0.7) + Math.sin(t * 2.9) * 0.6 - 1.45);
    if (flash > 0) {
      ctx.fillStyle = `rgba(230,240,255,${Math.min(0.5, flash * 2)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  // Bruma sobre el horizonte y viñeta
  const mist = ctx.createLinearGradient(0, horizon - h * 0.06, 0, horizon + h * 0.05);
  mist.addColorStop(0, "rgba(255,255,255,0)");
  mist.addColorStop(0.5, "rgba(255,255,255,0.05)");
  mist.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = mist;
  ctx.fillRect(0, horizon - h * 0.06, w, h * 0.11);
  const vignette = ctx.createRadialGradient(w / 2, h / 2, unit * 0.35, w / 2, h / 2, Math.max(w, h) * 0.8);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.45)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, w, h);
}
