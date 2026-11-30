import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Backdrop } from "./Backdrop";
import { COPY, STATE_COLOR, type Device, type Lang, type RoomState } from "./copy";
import { cn } from "@/lib/utils";

const toAr = (s: string) => s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

/* ---------------------------------------------------------------------------------------------
   Hero: the panel in 3D. It assembles when the page opens, and as you scroll through the hero
   it comes apart into its six layers, labelled, then closes again before the 3D tour. */
export function HeroExplode({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const rtl = lang === "ar";
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let dead = false;
    import("@/heroExplode.js").then(({ mountExplode }) => {
      if (dead || !host.current) return;
      stop = mountExplode(host.current, { screen: `/media/v2-panel-free-${lang}.webp`, labels: t.layers, rtl });
      if (host.current.classList.contains("no-webgl")) setFallback(true);
    });
    return () => { dead = true; stop?.(); };
  }, [lang]);

  return (
    <section id="top" className="relative h-[190vh] text-[#F7F3EA] max-md:h-[150vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Backdrop />
        <div ref={host} className="absolute inset-0">
          <svg className="x-lines absolute inset-0 h-full w-full" aria-hidden="true" />
          <div className="x-calls absolute inset-0" aria-hidden="true" />
        </div>
        {fallback && (
          <div className="absolute inset-x-0 bottom-[8%] mx-auto w-[min(560px,86%)]"><Panel state="free" lang={lang} /></div>
        )}

        <div className="relative mx-auto w-[min(1240px,100%-40px)] pt-[clamp(28px,6vh,64px)] text-center [opacity:calc(1-var(--open,0)*.5)]">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#EEF1F0]/15 bg-[#EEF1F0]/[.04] px-4 py-1.5 text-[14px] font-semibold text-[#EEF1F0]/80 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-[#14a08f]" />{t.eyebrow}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease: [0.22, 0.8, 0.2, 1] }}
            className={cn("shimmer mt-5 bg-clip-text pb-1 text-[clamp(52px,8.4vw,120px)] font-black leading-[.95] text-transparent",
              rtl ? "font-bold leading-[1.2] tracking-normal" : "tracking-[-.045em]")}>
            {t.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25 }}
            className="mx-auto mt-4 max-w-2xl text-[clamp(18px,1.8vw,23px)] leading-snug text-[#F7F3EA]/75">
            {t.tagline}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="#order" className="inline-flex h-11 items-center rounded-full bg-[#F7F3EA] px-6 text-[15.5px] font-bold text-[#141211] transition-colors hover:bg-white">{t.ctaPrimary}</a>
            <a href="#explore" className="inline-flex h-11 items-center rounded-full px-6 text-[15.5px] font-bold text-[#F7F3EA] ring-1 ring-inset ring-[#F7F3EA]/35 hover:ring-[#F7F3EA]/70">{t.ctaSecondary}</a>
          </motion.div>
        </div>

        <div className="x-hint absolute inset-x-0 bottom-5 flex flex-col items-center gap-2 text-[13px] font-semibold text-[#F7F3EA]/55">
          {t.scrollHint}
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity }} className="block h-6 w-px bg-[#F7F3EA]/40" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------------------------------
   Connected: one room's state shown on every screen at once. */
const ORDER: RoomState[] = ["free", "soon", "busy"];

/* stage is 1000 x 620; box = where each device stands, anchor = where its line leaves it */
const SPOTS: Record<Device, { box: string; anchor: [number, number] }> = {
  kiosk: { box: "left-[1%] bottom-[5%] h-[84%] aspect-[.4]", anchor: [110, 200] },
  phone: { box: "left-[23%] bottom-[6%] h-[46%] aspect-[.56]", anchor: [310, 420] },
  ipad: { box: "right-[6%] bottom-[6%] h-[34%] aspect-[1.5]", anchor: [780, 480] },
  console: { box: "right-[1%] top-[3%] h-[36%] aspect-[1.4]", anchor: [835, 140] },
};
const SERVER: [number, number] = [500, 585];
const PANEL: [number, number] = [500, 250];

export function ConnectedStage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const rtl = lang === "ar";
  const reduce = useReducedMotion();
  const [state, setState] = useState<RoomState>("free");
  const [playing, setPlaying] = useState(!reduce);
  const [events, setEvents] = useState<{ id: number; s: RoomState; time: string }[]>([{ id: 0, s: "free", time: "09:20" }]);
  const tick = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;
  const inView = useRef(false);
  const root = useRef<HTMLElement>(null);

  const go = (s: RoomState) => {
    tick.current += 1;
    const mins = 20 + tick.current * 5;
    const time = `${String(9 + Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
    setState(s);
    setEvents((e) => [{ id: tick.current, s, time }, ...e].slice(0, 3));
  };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.2 });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => { if (inView.current) go(ORDER[(ORDER.indexOf(stateRef.current) + 1) % ORDER.length]); }, 3800);
    return () => window.clearInterval(id);
  }, [playing]);

  const color = STATE_COLOR[state];
  const num = (s: string) => (rtl ? toAr(s) : s);
  const devices = Object.keys(SPOTS) as Device[];

  return (
    <section ref={root} id="connected" className="relative isolate overflow-hidden py-[clamp(88px,10vw,140px)] text-[#F7F3EA]">
      <Backdrop />
      <div className="relative mx-auto w-[min(1240px,100%-40px)]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="m-0 text-[17px] font-bold text-[#D0B26C]">{t.connectedEyebrow}</p>
          <h2 className={cn("mt-3 text-[clamp(36px,5.2vw,64px)] font-extrabold leading-[1.05]", rtl ? "font-bold leading-[1.25]" : "tracking-[-.03em]")}>{t.connectedTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[clamp(17px,1.5vw,20px)] text-[#F7F3EA]/70">{t.connectedBody}</p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="text-[13px] font-semibold uppercase tracking-[.16em] text-[#F7F3EA]/50 [[dir=rtl]_&]:tracking-normal">{t.stateLabel} · {t.room}</span>
            <div className="flex items-center gap-2">
              <div role="group" aria-label={t.stateLabel} className="relative flex rounded-full bg-black/30 p-1 ring-1 ring-inset ring-[#F7F3EA]/12 backdrop-blur">
                {ORDER.map((s) => (
                  <button key={s} type="button" aria-pressed={state === s} onClick={() => { setPlaying(false); go(s); }}
                    className="relative z-10 flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13.5px] font-semibold text-[#F7F3EA]/75 transition-colors aria-pressed:text-[#141211] sm:gap-2 sm:px-4 sm:text-[15px]">
                    {state === s && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-[#F7F3EA]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATE_COLOR[s] }} />
                    {t.states[s]}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t.paused : t.auto}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/30 ring-1 ring-inset ring-[#F7F3EA]/12 hover:ring-[#F7F3EA]/40">
                {playing ? (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
                ) : (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><path d="M4 2.5v11l9-5.5z" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* laptops: the devices around the panel, wired to the server */}
        <div className="relative mx-auto mt-14 aspect-[1000/620] w-full max-w-[1180px] max-lg:hidden" dir="ltr">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 620" preserveAspectRatio="none" fill="none" aria-hidden="true">
            {[...devices.map((d) => SPOTS[d].anchor), PANEL].map(([x, y], i) => {
              const d = `M${x} ${y} C${x} ${(y + SERVER[1]) / 2 + 30} ${SERVER[0]} ${SERVER[1] - 80} ${SERVER[0]} ${SERVER[1]}`;
              return (
                <g key={i}>
                  <path d={d} stroke="#EEF1F0" strokeOpacity=".12" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  <motion.path d={d} stroke={color} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" strokeDasharray="2 14"
                    animate={reduce ? {} : { strokeDashoffset: [0, -64] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }} style={{ transition: "stroke .8s" }} />
                </g>
              );
            })}
          </svg>

          {devices.map((d) => (
            <figure key={d} className={cn("absolute m-0", SPOTS[d].box)} dir={rtl ? "rtl" : "ltr"}>
              <Toast text={t.toasts[state][d]} color={color} k={state + d} />
              <DeviceShot device={d} lang={lang} className="h-full w-full object-cover" />
              <figcaption className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[12.5px] font-semibold text-[#F7F3EA]/55">{t.devices[d]}</figcaption>
            </figure>
          ))}

          <div className="absolute left-1/2 top-[4%] w-[32%] -translate-x-1/2">
            <Panel state={state} lang={lang} />
            <p className="m-0 mt-3 text-center text-[12.5px] font-semibold text-[#F7F3EA]/55" dir={rtl ? "rtl" : "ltr"}>Diwan Delta · {t.room}</p>
          </div>

          <div className="absolute left-1/2 top-[94.4%] -translate-x-1/2 -translate-y-1/2" dir={rtl ? "rtl" : "ltr"}>
            <div className="flex items-center gap-3 rounded-2xl bg-[#0d1211]/85 px-4 py-2.5 ring-1 ring-inset ring-[#EEF1F0]/20 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: color }} />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: color }} />
              </span>
              <span className="text-[14px] font-bold">{t.server}</span>
              <span className="text-[13px] text-[#F7F3EA]/60">{t.serverSub}</span>
            </div>
          </div>
        </div>

        {/* phones and tablets */}
        <div className="mt-10 lg:hidden">
          <div className="mx-auto max-w-[560px]"><Panel state={state} lang={lang} /></div>
          <ul className="mx-auto mt-6 grid max-w-[560px] list-none grid-cols-2 gap-2.5 p-0">
            {devices.map((d) => (
              <li key={d} className="overflow-hidden rounded-2xl bg-black/25 ring-1 ring-inset ring-[#F7F3EA]/10">
                <div className="flex h-28 items-end justify-center overflow-hidden"><DeviceShot device={d} lang={lang} className="h-full w-auto" /></div>
                <div className="p-3">
                  <span className="block text-[12px] font-semibold text-[#F7F3EA]/55">{t.devices[d]}</span>
                  <AnimatePresence mode="wait">
                    <motion.span key={state + d} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
                      className="mt-1 flex items-center gap-2 text-[14px] font-semibold leading-tight">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />{t.toasts[state][d]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-[13px] text-[#F7F3EA]/60">{t.server} · {t.serverSub}</p>
        </div>

        {/* live feed */}
        <div className="mx-auto mt-12 flex max-w-xl items-start gap-4">
          <span className="mt-1 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#14a08f]/15 px-2.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#7fd6c9] [[dir=rtl]_&]:tracking-normal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7fd6c9]" />{t.feed}
          </span>
          <ol className="m-0 flex-1 list-none space-y-1.5 p-0">
            <AnimatePresence initial={false}>
              {events.map((e, i) => (
                <motion.li key={e.id} layout initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1 - i * 0.3, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="flex gap-3 text-[15px]">
                  <span className="tabular-nums text-[#F7F3EA]/55">{num(e.time)}</span>
                  <span className="h-2 w-2 shrink-0 translate-y-2 rounded-full" style={{ background: STATE_COLOR[e.s] }} />
                  <span>{t.events[e.s]}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Toast({ text, color, k }: { text: string; color: string; k: string }) {
  return (
    <div className="pointer-events-none absolute -top-2 left-1/2 z-10 w-max max-w-[220px] -translate-x-1/2 -translate-y-full">
      <AnimatePresence mode="wait">
        <motion.div key={k} initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}
          className="flex items-center gap-2 rounded-full bg-[#F7F3EA]/95 px-3 py-1.5 text-[12.5px] font-semibold text-[#141211]">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />{text}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* Rendered hardware with the real Diwan screens set into the display.
   The edges fade out so each render sits in the page background. */
function DeviceShot({ device, lang, className }: { device: Device; lang: Lang; className?: string }) {
  const file = { phone: "phone", ipad: "tablet", kiosk: "kiosk", console: "monitor" }[device];
  return (
    <img src={`/media/dev-${file}-${lang}.webp`} alt="" draggable={false} loading="lazy"
      className={cn("block h-full w-auto max-w-none [mask-composite:intersect] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent),linear-gradient(180deg,transparent,#000_8%,#000_88%,transparent)]", className)} />
  );
}

export function Panel({ state, lang }: { state: RoomState; lang: Lang }) {
  const color = STATE_COLOR[state];
  return (
    <motion.div
      animate={{ boxShadow: `0 0 0 2px ${color}, 0 0 36px 2px ${color}44, 0 40px 80px -20px rgba(0,0,0,.6)` }}
      transition={{ duration: 0.8 }}
      className="relative rounded-[6.5%/9.5%] bg-[linear-gradient(160deg,#1c1f20,#0c0d0e)] p-[7.6%_7.9%]"
    >
      <span className="absolute left-1/2 top-[3.2%] h-[1.6%] w-[1.1%] -translate-x-1/2 rounded-full bg-[#1f2a33]" />
      <div className="relative aspect-[1280/800] overflow-hidden rounded-[1.5%] bg-black">
        <AnimatePresence initial={false}>
          <motion.img key={state + lang} src={`/media/v2-panel-${state}-${lang}.webp`} alt="" draggable={false}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}
            className="absolute inset-0 h-full w-full object-cover" />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.08)_0%,transparent_38%)]" />
      </div>
      <span className="absolute bottom-[3.4%] left-1/2 h-[1.6%] w-[1.1%] -translate-x-1/2 rounded-full bg-[#2b2f30]" />
    </motion.div>
  );
}
