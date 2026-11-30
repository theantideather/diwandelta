import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { COPY, STATE_COLOR, type Lang } from "./copy";
import { cn } from "@/lib/utils";

type Scene = "corridor" | "interior";

/* The scroll card from components/ui, filled with two renderings of a building running Diwan.
   Each light is a hotspot: hover or tap to read the room behind it. */
export function PlacesTour({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const rtl = lang === "ar";
  const [scene, setScene] = useState<Scene>("corridor");
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="places" className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#1a0607_0%,#2a0a0c_35%,#141211_100%)]">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[46%] opacity-40 [background:url('/media/v2-pattern.svg')_0_0/40px_48px] [mask-image:linear-gradient(180deg,#000,transparent)]" />
      <div className="-mb-[5rem] -mt-[6rem] md:-mb-[9rem] md:-mt-[8rem]">
      <ContainerScroll
        titleComponent={
          <div className="px-5 text-[#F7F3EA]">
            <p className="m-0 text-[17px] font-bold text-[#D0B26C]">{t.placesEyebrow}</p>
            <h2 className={cn("mt-3 text-[clamp(38px,6vw,76px)] font-black leading-[1.02]", rtl ? "font-bold leading-[1.25]" : "tracking-[-.035em]")}>{t.placesTitle}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-[clamp(17px,1.6vw,21px)] text-[#F7F3EA]/75">{t.placesBody}</p>
          </div>
        }
      >
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl bg-[#1a1110]" dir="ltr">
          {/* a 16:9 layer: covers the card on laptops, sits on top on phones, so the lights stay on their panels */}
          <div className="relative aspect-video w-full shrink-0 md:absolute md:left-1/2 md:top-0 md:h-full md:w-auto md:min-w-full md:-translate-x-1/2">
          <AnimatePresence initial={false}>
            <motion.img key={scene} src={`/media/home-${scene}.webp`} alt="" draggable={false}
              initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
              className="absolute inset-0 h-full w-full object-cover" />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.35),transparent_22%,transparent_70%,rgba(0,0,0,.45))]" />
          {/* hotspots */}
          {t.hotspots[scene].map((h, i) => {
            const c = STATE_COLOR[h.state];
            const flip = h.x > 60;
            return (
              <div key={scene + i} className="absolute z-10" style={{ left: `${h.x}%`, top: `${h.y}%` }}>
                <button type="button" aria-label={h.title} aria-expanded={open === i}
                  onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(open === i ? null : i)}
                  className="relative -translate-x-1/2 -translate-y-1/2 p-2">
                  <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-50" style={{ background: c }} />
                  <span className="relative block h-4 w-4 rounded-full ring-[3px] ring-white/90" style={{ background: c }} />
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.25 }}
                      dir={rtl ? "rtl" : "ltr"}
                      className={cn("absolute top-3 w-[min(250px,62vw)] max-md:hidden rounded-2xl bg-[#F7F3EA]/95 p-3.5 text-[#141211] backdrop-blur md:p-4", flip ? "right-5" : "left-5")}>
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />
                        <b className="text-[15px]">{h.title}</b>
                      </div>
                      <p className="m-0 mt-1.5 text-[14px] font-semibold text-[#560F12]">{h.line}</p>
                      <p className="m-0 mt-0.5 text-[13px] text-[#5d5650]">{h.sub}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          </div>

          {/* scene switch */}
          <div className="absolute left-3 top-3 z-20 flex rounded-full bg-black/45 p-1 backdrop-blur md:left-4 md:top-4" dir={rtl ? "rtl" : "ltr"}>
            {(["corridor", "interior"] as Scene[]).map((s) => (
              <button key={s} type="button" aria-pressed={scene === s} onClick={() => { setScene(s); setOpen(0); }}
                className="relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-semibold text-white/80 transition-colors aria-pressed:text-[#1a1110] md:px-4 md:text-[14px]">
                {scene === s && <motion.span layoutId="scene-pill" className="absolute inset-0 -z-10 rounded-full bg-[#F7F3EA]" />}
                {t.scenes[s]}
              </button>
            ))}
          </div>

          {/* phones: the rooms as a list under the picture */}
          <ul className="m-0 flex-1 list-none space-y-1 overflow-auto p-2 md:hidden" dir={rtl ? "rtl" : "ltr"}>
            {t.hotspots[scene].map((h, i) => (
              <li key={scene + i}>
                <button type="button" onClick={() => setOpen(i)} aria-pressed={open === i}
                  className="flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-start text-[#F7F3EA] aria-pressed:bg-white/10">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: STATE_COLOR[h.state] }} />
                  <span><b className="block text-[14px]">{h.title}</b><span className="block text-[12.5px] text-[#F7F3EA]/70">{h.line}</span></span>
                </button>
              </li>
            ))}
          </ul>
          <p className="absolute bottom-3 right-4 m-0 text-[11.5px] text-white/60 max-md:hidden" dir={rtl ? "rtl" : "ltr"}>{t.illustrative}</p>
        </div>
      </ContainerScroll>
      </div>
    </section>
  );
}
