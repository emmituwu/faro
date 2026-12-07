import { useCallback, useEffect, useRef, useState } from "react";

// Sonido de olas generado con Web Audio: ruido marrón filtrado, con el volumen
// subiendo y bajando despacio como el mar. No usa ningún archivo de audio.
function createOcean() {
  const ctx = new AudioContext();
  const seconds = 4;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 600;

  const swell = ctx.createGain();
  swell.gain.value = 0.55;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.12; // una ola cada ~8 segundos
  const depth = ctx.createGain();
  depth.gain.value = 0.4;
  lfo.connect(depth).connect(swell.gain);

  const filterLfo = ctx.createGain();
  filterLfo.gain.value = 350;
  lfo.connect(filterLfo).connect(filter.frequency);

  const master = ctx.createGain();
  master.gain.value = 0;

  noise.connect(filter).connect(swell).connect(master).connect(ctx.destination);
  noise.start();
  lfo.start();

  return { ctx, master };
}

export function useOcean() {
  const [playing, setPlaying] = useState(false);
  const ocean = useRef(null);

  const toggle = useCallback(() => setPlaying((p) => !p), []);

  useEffect(() => {
    if (!playing && !ocean.current) return;
    if (!ocean.current) ocean.current = createOcean();
    const { ctx, master } = ocean.current;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    if (playing) {
      ctx.resume();
      master.gain.linearRampToValueAtTime(0.5, now + 1.5);
    } else {
      master.gain.linearRampToValueAtTime(0, now + 0.6);
    }
  }, [playing]);

  useEffect(() => () => ocean.current?.ctx.close(), []);

  return { playing, toggle };
}
