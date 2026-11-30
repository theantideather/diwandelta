import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* The burgundy ground of the hero: layered gradient, the Diwan pattern, film grain,
   two slow light pools (gold and green), a gold arch that draws itself in, and a soft
   spotlight that follows the pointer. Everything sits behind the content. */
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .85  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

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
      {/* base: burgundy into near-black, lit from the top */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_-10%,#8a1f26_0%,#5c1016_32%,#3a0a0d_62%,#1a0607_100%)]" />
      {/* light pools */}
      <motion.div {...drift([0, 120, -60], [0, 60, 20], 26)} className="absolute -left-[10%] top-[8%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(closest-side,rgba(208,178,108,.22),transparent)] blur-2xl" />
      <motion.div {...drift([0, -140, 40], [0, -40, 30], 32)} className="absolute -right-[12%] top-[30%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(closest-side,rgba(10,120,107,.20),transparent)] blur-2xl" />
      <motion.div {...drift([0, 80, -40], [0, -60, 0], 22)} className="absolute bottom-[-20%] left-[30%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(194,51,59,.22),transparent)] blur-2xl" />
      {/* the Diwan pattern, fading out towards the bottom */}
      <div className="absolute inset-0 opacity-70 [background:url('/media/v2-pattern.svg')_0_0/40px_48px] [mask-image:radial-gradient(90%_70%_at_50%_20%,#000,transparent)]" />
      {/* the arch, drawn in gold */}
      <svg className="absolute left-1/2 top-[3%] h-[78%] -translate-x-1/2 opacity-[.24] [mask-image:linear-gradient(180deg,#000_45%,transparent_70%)]" viewBox="0 0 600 700" fill="none">
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${60 + i * 60} 700 V${300 + i * 30} C${60 + i * 60} ${120 + i * 50} ${170 + i * 40} ${20 + i * 60} 300 ${20 + i * 60} C${430 - i * 40} ${20 + i * 60} ${540 - i * 60} ${120 + i * 50} ${540 - i * 60} ${300 + i * 30} V700`}
            stroke="#D0B26C"
            strokeWidth={i === 0 ? 1.4 : 0.8}
            initial={reduce ? false : ({ pathLength: 0 } as never)}
            animate={{ pathLength: 1 } as never}
            transition={{ duration: 2.4, delay: 0.2 + i * 0.25, ease: [0.22, 0.8, 0.2, 1] }}
          />
        ))}
      </svg>
      {/* spotlight under the pointer */}
      <div ref={spot} className="absolute inset-0 [background:radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,30%),rgba(247,243,234,.07),transparent_60%)]" />
      {/* film grain */}
      <div className="absolute inset-0 opacity-[.16] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      {/* gold hairline at the foot */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D0B26C]/70 to-transparent" />
    </div>
  );
}
