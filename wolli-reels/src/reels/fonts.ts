import { continueRender, delayRender, staticFile } from "remotion";

const handle = delayRender("Loading fonts");

const montserrat = new FontFace("Montserrat", `url(${staticFile("fonts/Montserrat.ttf")}) format("truetype")`, {
  weight: "100 900",
  style: "normal",
});

montserrat
  .load()
  .then((font) => document.fonts.add(font))
  .catch((error: unknown) => {
    // Rendering goes on with the system fallback font instead of hanging.
    console.warn("Montserrat could not be loaded", error);
  })
  .finally(() => continueRender(handle));

const quicksandHandle = delayRender("Loading Quicksand");
new FontFace("Quicksand", `url(${staticFile("fonts/Quicksand.ttf")}) format("truetype")`, { weight: "300 700", style: "normal" })
  .load()
  .then((font) => document.fonts.add(font))
  .catch((error: unknown) => console.warn("Quicksand could not be loaded", error))
  .finally(() => continueRender(quicksandHandle));

const openSansHandle = delayRender("Loading Open Sans Italic");
new FontFace("OpenSansItalic", `url(${staticFile("fonts/OpenSansItalic.ttf")}) format("truetype")`, { weight: "300 800", style: "italic" })
  .load()
  .then((font) => document.fonts.add(font))
  .catch((error: unknown) => console.warn("Open Sans Italic could not be loaded", error))
  .finally(() => continueRender(openSansHandle));
