import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { COPY, type Access, type Lang } from "./copy";
import { Panel } from "./HeroStage";
import { cn } from "@/lib/utils";

const MODES: Access[] = ["nfc", "rfid", "face"];
/* where the readers sit on the panel's lower bezel (percent of the panel box) */
const READER: Record<"nfc" | "rfid", [number, number]> = { nfc: [18.5, 94], rfid: [49, 94] };

export function AccessModes({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Access>("nfc");
  const [phase, setPhase] = useState(0); // 0 approach, 1 reading, 2 done

  useEffect(() => {
    setPhase(reduce ? 2 : 0);
    if (reduce) return;
    const timers = [window.setTimeout(() => setPhase(1), 1100), window.setTimeout(() => setPhase(2), 2300)];
    const loop = window.setInterval(() => {
      setPhase(0);
      timers.push(window.setTimeout(() => setPhase(1), 1100), window.setTimeout(() => setPhase(2), 2300));
    }, 5200);
    return () => { timers.forEach(clearTimeout); clearInterval(loop); };
  }, [mode, reduce]);

  const m = t.access[mode];
  return (
    <section id="access" className="relative isolate overflow-hidden bg-[#141211] py-[clamp(96px,11vw,160px)] text-[#F7F3EA]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_85%_0%,rgba(86,15,18,.55),transparent),radial-gradient(50%_50%_at_0%_100%,rgba(10,120,107,.14),transparent)]" />
      <div className="mx-auto w-[min(1240px,100%-40px)]">
        <div className="max-w-3xl">
          <p className="m-0 text-[17px] font-bold text-[#D0B26C]">{t.accessEyebrow}</p>
          <h2 className={cn("mt-3 text-[clamp(36px,5vw,60px)] font-extrabold leading-[1.05]", lang === "ar" ? "font-bold leading-[1.25]" : "tracking-[-.03em]")}>{t.accessTitle}</h2>
          <p className="mt-4 text-[clamp(18px,1.5vw,21px)] text-[#F7F3EA]/65">{t.accessBody}</p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <div role="tablist" aria-label={t.accessEyebrow} className="flex gap-1 rounded-full bg-[#F7F3EA]/[.06] p-1 ring-1 ring-inset ring-[#F7F3EA]/10">
              {MODES.map((k) => (
                <button key={k} role="tab" type="button" aria-selected={mode === k} onClick={() => setMode(k)}
                  className="relative z-10 flex-1 whitespace-nowrap rounded-full px-2 py-3 text-[13.5px] font-semibold sm:px-4 sm:text-[15px] text-[#F7F3EA]/70 transition-colors aria-selected:text-[#1a1110]">
                  {mode === k && <motion.span layoutId="access-pill" className="absolute inset-0 -z-10 rounded-full bg-[#D0B26C]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  {t.access[k].tab}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={mode} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }} className="mt-8">
                <h3 className={cn("m-0 text-[clamp(26px,2.6vw,34px)] font-bold leading-tight", lang === "en" && "tracking-[-.02em]")}>{m.title}</h3>
                <p className="mt-4 text-[18px] leading-relaxed text-[#F7F3EA]/70">{m.body}</p>
                <ul className="mt-6 flex list-none flex-wrap gap-2 p-0">
                  {m.specs.map((s) => (
                    <li key={s} className="rounded-full px-3.5 py-1.5 text-[14px] text-[#F7F3EA]/85 ring-1 ring-inset ring-[#D0B26C]/35">{s}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#2a1012,#120b0b)] ring-1 ring-inset ring-[#F7F3EA]/10" dir="ltr">
            <AnimatePresence mode="wait">
              {mode === "face" ? (
                <motion.div key="face" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0">
                  <img src="/media/home-face-s.webp" srcSet="/media/home-face-s.webp 1200w, /media/home-face.webp 2200w" sizes="(min-width:1024px) 680px, 100vw"
                    alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
                  <FaceScan phase={phase} />
                </motion.div>
              ) : (
                <motion.div key="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(60%_60%_at_50%_45%,rgba(208,178,108,.12),transparent)]">
                  <div className="relative w-[74%]">
                    <Panel state={phase === 2 ? "busy" : "soon"} lang={lang} />
                    <Waves at={READER[mode]} on={phase === 1} />
                    <Token kind={mode} phase={phase} at={READER[mode]} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {phase === 2 && (
                <motion.div key={mode + "ok"} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
                  className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#F7F3EA] px-4 py-2 text-[14px] font-semibold text-[#1a1110]"
                  dir={lang === "ar" ? "rtl" : "ltr"}>
                  <svg viewBox="0 0 16 16" className="h-4 w-4 text-[#0A786B]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 8.5l3 3 6-7" /></svg>
                  {m.status}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="mt-6 text-[13px] text-[#F7F3EA]/40">{t.illustrative}</p>
      </div>
    </section>
  );
}

function Waves({ at, on }: { at: [number, number]; on: boolean }) {
  return (
    <div className="pointer-events-none absolute" style={{ left: `${at[0]}%`, top: `${at[1]}%` }}>
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="absolute left-0 top-0 block h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#3fd0bd]"
          initial={{ scale: 0.2, opacity: 0 }}
          animate={on ? { scale: [0.2, 2.2], opacity: [0.9, 0] } : { opacity: 0 }}
          transition={on ? { duration: 1.2, delay: i * 0.3, repeat: Infinity, ease: "easeOut" } : { duration: 0.2 }} />
      ))}
    </div>
  );
}

function Token({ kind, phase, at }: { kind: "nfc" | "rfid"; phase: number; at: [number, number] }) {
  /* a staff card for NFC, a proximity fob for RFID; it rises to the reader, waits, then drops away */
  const near = phase >= 1;
  return (
    <motion.div className="pointer-events-none absolute" style={{ left: `${at[0]}%`, top: `${at[1]}%` }}
      initial={false}
      animate={near ? { x: "-50%", y: "-20%", rotate: kind === "nfc" ? -8 : 10, opacity: phase === 2 ? 0.0 : 1 } : { x: "-30%", y: "70%", rotate: kind === "nfc" ? -18 : 24, opacity: 1 }}
      transition={{ duration: phase === 2 ? 0.6 : 0.8, ease: [0.22, 0.8, 0.2, 1] }}>
      {kind === "nfc" ? (
        <div className="relative h-[104px] w-[164px] rounded-[12px] bg-[linear-gradient(135deg,#F7F3EA,#e6dcc6)] p-3 shadow-[0_20px_40px_-10px_rgba(0,0,0,.6)]">
          <div className="h-5 w-7 rounded-[4px] bg-[linear-gradient(135deg,#e2c77f,#a8873d)]" />
          <div className="mt-3 h-2 w-20 rounded bg-[#560F12]/70" />
          <div className="mt-1.5 h-2 w-14 rounded bg-[#141211]/25" />
          <svg className="absolute right-3 top-3 h-5 w-5 text-[#560F12]/70" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 6c2 2 2 6 0 8M10.5 4c3.2 3.4 3.2 8.6 0 12M14 2.5c4.3 4.4 4.3 10.6 0 15" /></svg>
        </div>
      ) : (
        <div className="relative flex h-[96px] w-[64px] flex-col items-center rounded-[30px_30px_22px_22px] bg-[linear-gradient(160deg,#2b2f30,#0e0f10)] pt-3 shadow-[0_20px_40px_-10px_rgba(0,0,0,.6)] ring-1 ring-[#F7F3EA]/15">
          <div className="h-3 w-3 rounded-full ring-2 ring-[#F7F3EA]/30" />
          <div className="mt-4 h-6 w-6 rounded-full bg-[#D0B26C]/80" />
        </div>
      )}
    </motion.div>
  );
}

function FaceScan({ phase }: { phase: number }) {
  /* the panel's screen in the photo spans about x 54-88%, y 24-66% */
  const ok = phase === 2;
  return (
    <div className="pointer-events-none absolute left-[56.5%] top-[25%] h-[36%] w-[33%]">
      {["left-0 top-0 border-l-2 border-t-2 rounded-tl-xl", "right-0 top-0 border-r-2 border-t-2 rounded-tr-xl", "left-0 bottom-0 border-l-2 border-b-2 rounded-bl-xl", "right-0 bottom-0 border-r-2 border-b-2 rounded-br-xl"].map((c) => (
        <motion.span key={c} className={cn("absolute h-7 w-7", c)} animate={{ borderColor: ok ? "#3fd0bd" : "#D0B26C", scale: phase === 1 ? 0.92 : 1 }} transition={{ duration: 0.4 }} />
      ))}
      {phase === 1 && (
        <motion.span className="absolute inset-x-2 h-[2px] rounded bg-[linear-gradient(90deg,transparent,#3fd0bd,transparent)]"
          initial={{ top: "8%" }} animate={{ top: ["8%", "92%", "8%"] }} transition={{ duration: 1.2, ease: "easeInOut" }} />
      )}
    </div>
  );
}
