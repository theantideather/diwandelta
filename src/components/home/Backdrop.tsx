import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* The ground behind the hero and the connected section.
   A graphite base tinted with Diwan's deep green and teal, a quiet wine tint low on one side,
   fine grain, and the Diwan diamond grid in thin lines at very low contrast.
   Calm and technical: no gold glows, no ornaments. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export function Backdrop() {
  const reduce = useReducedMotion();
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spot.current;
    if (!el || reduce) return;
    const move = (e: PointerEvent) => {
      const r = el.parentElement!.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduce]);

  const drift = (x: number[], y: number[], d: number) =>
    reduce ? {} : { animate: { x, y }, transition: { duration: d, repeat: Infinity, repeatType: "mirror" as const, ease: "easeInOut" as const } };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* base: graphite with a green cast, a little lighter at the top */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#17211f_0%,#111816_45%,#0d1211_100%)]" />
      {/* tints, soft and slow: deep green high left, teal right, a little wine low right */}
      <motion.div {...drift([0, 70, -30], [0, 40, 10], 40)} className="absolute -left-[15%] -top-[25%] h-[56rem] w-[56rem] rounded-full bg-[radial-gradient(closest-side,rgba(10,120,107,.28),transparent)] blur-3xl" />
      <motion.div {...drift([0, -60, 20], [0, -30, 20], 46)} className="absolute -right-[18%] top-[10%] h-[48rem] w-[48rem] rounded-full bg-[radial-gradient(closest-side,rgba(24,115,115,.20),transparent)] blur-3xl" />
      <motion.div {...drift([0, 40, -20], [0, -30, 0], 38)} className="absolute -bottom-[30%] right-[5%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(86,15,18,.28),transparent)] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(238,241,240,.06),transparent)]" />
      {/* the Diwan grid, thin lines only, fading out */}
      <div className="absolute inset-0 [background:url('/media/v3-grid.svg')_0_0/40px_48px] [mask-image:radial-gradient(80%_60%_at_50%_30%,#000,transparent)]" />
      {/* soft light under the pointer */}
      <div ref={spot} className="absolute inset-0 [background:radial-gradient(560px_circle_at_var(--mx,50%)_var(--my,30%),rgba(238,241,240,.045),transparent_60%)]" />
      {/* fine grain */}
      <div className="absolute inset-0 opacity-[.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#EEF1F0]/20 to-transparent" />
    </div>
  );
}
