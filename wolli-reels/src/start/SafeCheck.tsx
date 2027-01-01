import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";

/* Misst in jedem Bild Texte, Textkaesten und Wolli gegen die Instagram Safe Zone und meldet Ausreisser auf der Konsole. */
const Z = { l: 65, r: 918, t: 269, b: 1440 };
export const SafeCheck: React.FC<{ reel: string; children: React.ReactNode }> = ({ reel, children }) => {
  const frame = useCurrentFrame(), ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current; if (!root) return;
    const warte = delayRender("Safe-Zone-Messung", { timeoutInMilliseconds: 1800000 });
    const messen = () => {
    if (!root.getBoundingClientRect().width) { setTimeout(messen, 5); return; } // Seite hat noch keine Masse
    const base = root.getBoundingClientRect(), f = 1080 / base.width;
    const sichtbar = (e: Element | null) => { let o = 1; while (e && e !== root) { o *= Number(getComputedStyle(e).opacity); e = e.parentElement; } return o > 0.15; };
    const melde = (art: string, name: string, r: DOMRect) => {
      if (r.width < 2 || r.height < 2 || r.width * f > 1070) return; // bildfuellende Ebenen zaehlen nicht
      const x1 = (r.left - base.left) * f, x2 = (r.right - base.left) * f, y1 = (r.top - base.top) * f, y2 = (r.bottom - base.top) * f;
      const aus = [Z.l - x1, x2 - Z.r, Z.t - y1, y2 - Z.b].map(Math.round);
      if (Math.max(...aus) > 0) console.log(`SAFE|${reel}|${frame}|${art}|${name}|${aus.join(",")}`);
    };
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode, p = n.parentElement!; if (!n.textContent?.trim() || !sichtbar(p)) continue;
      // nur die Schrift selbst: die Zeilenhoehe enthaelt viel Luft
      const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(), luft = r.height * 0.14;
      melde("Text", n.textContent.trim(), new DOMRect(r.x, r.y + luft, r.width, r.height - 2 * luft));
      for (let e: Element | null = p, i = 0; e && e !== root && i < 3; e = e.parentElement, i++) if (/^rgb/.test(getComputedStyle(e).backgroundColor) && !/, 0\)$/.test(getComputedStyle(e).backgroundColor)) melde("Kasten", n.textContent.trim(), e.getBoundingClientRect());
    }
    root.querySelectorAll('svg [stroke="#0b0b0b"]').forEach((e) => { if (sichtbar(e)) melde("Wolli", "Koerper", e.getBoundingClientRect()); });
    continueRender(warte);
    };
    messen();
  }, [frame, reel]);
  return <AbsoluteFill ref={ref}>{children}</AbsoluteFill>;
};
