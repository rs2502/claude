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

const openSansHandle = delayRender("Loading Open Sans Italic");
new FontFace("OpenSansItalic", `url(${staticFile("fonts/OpenSansItalic.ttf")}) format("truetype")`, { weight: "300 800", style: "italic" })
  .load()
  .then((font) => document.fonts.add(font))
  .catch((error: unknown) => console.warn("Open Sans Italic could not be loaded", error))
  .finally(() => continueRender(openSansHandle));

const antonHandle = delayRender("Loading Anton");
new FontFace("Anton", `url(${staticFile("fonts/Anton.woff2")}) format("woff2")`)
  .load()
  .then((font) => document.fonts.add(font))
  .catch((error: unknown) => console.warn("Anton could not be loaded", error))
  .finally(() => continueRender(antonHandle));
