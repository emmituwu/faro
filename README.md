# Faro · landing de un juego imaginario

Landing para **Faro**, un juego indie que inventé: sos Lía, la última farera, y tenés que volver a prender los
faros de un archipiélago en una sola noche. El juego no existe; el sitio es un proyecto para practicar
animaciones con scroll.

**Lo distinto:** no usa ni una imagen ni un video. Las cuatro islas (el cielo, el mar, el faro que gira, la lluvia,
el aurora) se dibujan en vivo con Canvas 2D, y el sonido del mar se genera con Web Audio.

## Qué tiene

- **Portada:** la ventanita del centro te lleva a la isla siguiente creciendo hasta ocupar toda la pantalla. Al
  bajar, el marco se recorta en diagonal.
- **Ventana del faro:** se abre con el scroll hasta llenar la pantalla (ScrollTrigger con pin y scrub).
- **Islas:** tarjetas con su escena en vivo y una luz que sigue al mouse.
- **Historia:** la escena se mueve con el mouse, como si miraras por una ventana, y el prólogo se abre en el lugar.
- **Lista de espera:** formulario con validación y mensajes accesibles. No manda datos a ningún lado.
- **Sonido del mar:** ruido marrón filtrado que sube y baja como las olas, sin archivos de audio.
- Las escenas solo se animan cuando están en pantalla, y con "reducir movimiento" quedan quietas.

## Cómo lo hice

Empezó como el tutorial [Award Winning Website](https://github.com/adrianhajdin/award-winning-website) de
[JavaScript Mastery](https://www.youtube.com/@javascriptmastery/videos), que replica el sitio de Zentry. Después
lo convertí en un proyecto propio:

- **Del tutorial quedan** las técnicas de GSAP: el recorte del hero con el scroll, la imagen que se expande
  fijada, los títulos que entran palabra por palabra, la nav que se esconde al bajar y el filtro SVG "goo".
- **Es mío** todo lo demás: el concepto del juego y los textos, el diseño (colores, tipografías, formas de
  ventana de faro), las escenas en canvas (`src/scene/draw.js`), el sonido (`src/scene/ocean.js`), la transición
  entre islas, el formulario y la accesibilidad.
- Saqué todos los videos, imágenes, fuentes y audios de Zentry.

## Tecnologías

React 19, Vite, Tailwind CSS 4, GSAP (ScrollTrigger), Canvas 2D y Web Audio. Tipografías Fraunces y Manrope
(Fontsource).

## Cómo correrlo

```bash
npm install
npm run dev
```

La página queda en http://localhost:5173.
