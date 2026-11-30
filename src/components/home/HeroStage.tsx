import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Backdrop } from "./Backdrop";
import { COPY, STATE_COLOR, type Device, type Lang, type RoomState } from "./copy";
import { cn } from "@/lib/utils";

const ORDER: RoomState[] = ["free", "soon", "busy"];
const toAr = (s: string) => s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]);

/* Where each connected device sits on the stage (percent of the stage box) and where its line leaves it. */
const SPOTS: Record<Device, { box: string; w: string; anchor: [number, number] }> = {
  phone: { box: "left-[5%] top-[8%]", w: "w-[14%]", anchor: [190, 230] },
  ipad: { box: "right-[3%] top-[6%]", w: "w-[25%]", anchor: [790, 200] },
  kiosk: { box: "left-[19%] bottom-[2%]", w: "w-[11%]", anchor: [245, 480] },
  console: { box: "right-[16%] bottom-[3%]", w: "w-[21%]", anchor: [700, 480] },
};
const SERVER: [number, number] = [500, 560];
const PANEL: [number, number] = [500, 400];

export function HeroStage({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const rtl = lang === "ar";
  const reduce = useReducedMotion();
  const [state, setState] = useState<RoomState>("free");
  const [playing, setPlaying] = useState(!reduce);
  const [events, setEvents] = useState<{ id: number; s: RoomState; time: string }[]>([{ id: 0, s: "free", time: "09:20" }]);
  const tick = useRef(0);
  const stateRef = useRef(state);
  stateRef.current = state;

  const go = (s: RoomState) => {
    tick.current += 1;
    const mins = 20 + tick.current * 5;
    const time = `${String(9 + Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
    setState(s);
    setEvents((e) => [{ id: tick.current, s, time }, ...e].slice(0, 3));
  };

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => go(ORDER[(ORDER.indexOf(stateRef.current) + 1) % ORDER.length]), 3800);
    return () => window.clearInterval(id);
  }, [playing]);

  /* the panel leans towards the pointer */
  const stage = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0), py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onMove = (e: React.PointerEvent) => {
    if (reduce || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const color = STATE_COLOR[state];
  const num = (s: string) => (rtl ? toAr(s) : s);

  return (
    <section id="top" className="relative isolate overflow-hidden text-[#F7F3EA]">
      <Backdrop />
      <div className="relative mx-auto w-[min(1240px,100%-40px)] pt-12 md:pt-16">
        {/* words */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#D0B26C]/35 bg-[#F7F3EA]/[.04] px-4 py-1.5 text-[14px] font-semibold text-[#E6CF95] backdrop-blur">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D0B26C]" />{t.eyebrow}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease: [0.22, 0.8, 0.2, 1] }}
            className={cn("shimmer mt-6 bg-clip-text pb-2 text-[clamp(64px,12vw,156px)] font-black leading-[.92] text-transparent",
              rtl ? "font-bold leading-[1.15] tracking-normal" : "tracking-[-.045em]")}>
            {t.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25 }}
            className="mx-auto mt-5 max-w-2xl text-[clamp(19px,2vw,25px)] leading-snug text-[#F7F3EA]/80">
            {t.tagline}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#order" className="inline-flex h-12 items-center rounded-full bg-[#D0B26C] px-6 text-[16px] font-bold text-[#1d1a12] transition-colors hover:bg-[#dcc185]">{t.ctaPrimary}</a>
            <a href="#explore" className="inline-flex h-12 items-center rounded-full px-6 text-[16px] font-bold text-[#F7F3EA] ring-1 ring-inset ring-[#F7F3EA]/45 hover:ring-[#F7F3EA]/80">{t.ctaSecondary}</a>
          </motion.div>

          {/* room state switch */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="text-[13px] font-semibold uppercase tracking-[.18em] text-[#F7F3EA]/55 [[dir=rtl]_&]:tracking-normal">{t.stateLabel} · {t.room}</span>
            <div className="flex items-center gap-2">
              <div role="group" aria-label={t.stateLabel} className="relative flex rounded-full bg-black/25 p-1 ring-1 ring-inset ring-[#F7F3EA]/15 backdrop-blur">
                {ORDER.map((s) => (
                  <button key={s} type="button" aria-pressed={state === s} onClick={() => { setPlaying(false); go(s); }}
                    className="relative z-10 flex h-10 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[13.5px] font-semibold sm:gap-2 sm:px-4 sm:text-[15px] text-[#F7F3EA]/75 transition-colors aria-pressed:text-[#1a1110]">
                    {state === s && (
                      <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-[#F7F3EA]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: STATE_COLOR[s] }} />
                    {t.states[s]}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t.paused : t.auto}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/25 ring-1 ring-inset ring-[#F7F3EA]/15 hover:ring-[#F7F3EA]/40">
                {playing ? (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg>
                ) : (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor"><path d="M4 2.5v11l9-5.5z" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* the connected stage */}
        <div ref={stage} onPointerMove={onMove} onPointerLeave={() => { px.set(0); py.set(0); }}
          className="relative mx-auto mt-6 aspect-[1000/600] w-full max-w-[1180px] max-lg:hidden" dir="ltr">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 600" preserveAspectRatio="none" fill="none" aria-hidden="true">
            {[...(Object.keys(SPOTS) as Device[]).map((d) => SPOTS[d].anchor), PANEL].map(([x, y], i) => {
              const d = `M${x} ${y} C${x} ${(y + SERVER[1]) / 2 + 40} ${SERVER[0]} ${SERVER[1] - 90} ${SERVER[0]} ${SERVER[1]}`;
              return (
                <g key={i}>
                  <path d={d} stroke="#D0B26C" strokeOpacity=".22" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                  <motion.path d={d} stroke={color} strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke"
                    strokeDasharray="2 14" animate={reduce ? {} : { strokeDashoffset: [0, -64] }} transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                    style={{ transition: "stroke .8s" }} />
                </g>
              );
            })}
          </svg>

          {/* devices */}
          {(Object.keys(SPOTS) as Device[]).map((d, i) => (
            <motion.figure key={d} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5 + i * 0.12 }}
              className={cn("absolute m-0", SPOTS[d].box, SPOTS[d].w)} dir={rtl ? "rtl" : "ltr"}>
              <Toast text={t.toasts[state][d]} color={color} k={state + d} />
              <DeviceFrame device={d} lang={lang} />
              <figcaption className="mt-2 text-center text-[12.5px] font-semibold text-[#F7F3EA]/60">{t.devices[d]}</figcaption>
            </motion.figure>
          ))}

          {/* the panel */}
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 0.8, 0.2, 1] }}
            className="absolute left-1/2 top-[13%] w-[38%] -translate-x-1/2 [perspective:1200px]">
            <motion.div style={{ rotateX: rx, rotateY: ry }} className="[transform-style:preserve-3d]">
              <Panel state={state} lang={lang} />
            </motion.div>
          </motion.div>

          {/* the server */}
          <div className="absolute left-1/2 top-[93.3%] -translate-x-1/2 -translate-y-1/2" dir={rtl ? "rtl" : "ltr"}>
            <div className="flex items-center gap-3 rounded-2xl bg-[#140708]/80 px-4 py-2.5 ring-1 ring-inset ring-[#D0B26C]/40 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: color }} />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: color }} />
              </span>
              <span className="text-[14px] font-bold">{t.server}</span>
              <span className="text-[13px] text-[#F7F3EA]/60">{t.serverSub}</span>
            </div>
          </div>
        </div>

        {/* phones and tablets: the panel with the devices as a list */}
        <div className="mt-10 lg:hidden">
          <div className="mx-auto max-w-[560px]"><Panel state={state} lang={lang} /></div>
          <ul className="mx-auto mt-6 grid max-w-[560px] grid-cols-2 gap-2.5">
            {(Object.keys(SPOTS) as Device[]).map((d) => (
              <li key={d} className="rounded-2xl bg-black/25 p-3 ring-1 ring-inset ring-[#F7F3EA]/12">
                <span className="block text-[12px] font-semibold text-[#F7F3EA]/55">{t.devices[d]}</span>
                <AnimatePresence mode="wait">
                  <motion.span key={state + d} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
                    className="mt-1 flex items-center gap-2 text-[14px] font-semibold leading-tight">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />{t.toasts[state][d]}
                  </motion.span>
                </AnimatePresence>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-center text-[13px] text-[#F7F3EA]/60">{t.server} · {t.serverSub}</p>
        </div>

        {/* live feed */}
        <div className="mx-auto mt-8 flex max-w-xl items-start gap-4 pb-16 md:pb-24">
          <span className="mt-1 inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D0B26C]/15 px-2.5 py-1 text-[12px] font-bold uppercase tracking-wider text-[#E6CF95] [[dir=rtl]_&]:tracking-normal">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E6CF95]" />{t.feed}
          </span>
          <ol className="m-0 flex-1 list-none space-y-1.5 p-0">
            <AnimatePresence initial={false}>
              {events.map((e, i) => (
                <motion.li key={e.id} layout initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1 - i * 0.3, y: 0 }} exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }} className="flex gap-3 text-[15px]">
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
    <div className="pointer-events-none absolute -top-3 left-1/2 z-10 w-max max-w-[220px] -translate-x-1/2 -translate-y-full">
      <AnimatePresence mode="wait">
        <motion.div key={k} initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-2 rounded-full bg-[#F7F3EA]/95 px-3 py-1.5 text-[12.5px] font-semibold text-[#1a1110]">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />{text}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function DeviceFrame({ device, lang }: { device: Device; lang: Lang }) {
  const src = {
    phone: `/media/v2-ph-confirm-${lang}.webp`,
    ipad: `/media/v2-ipad-${lang}.webp`,
    kiosk: `/media/v2-kiosk-${lang}.webp`,
    console: `/media/v2-console-${lang}.webp`,
  }[device];
  const frame = {
    phone: "rounded-[22%/10%] p-[5%]",
    ipad: "rounded-[5%/7%] p-[3%]",
    kiosk: "rounded-[6%] p-[5%]",
    console: "rounded-[3%/5%] p-[2%]",
  }[device];
  return (
    <div className={cn("bg-[#0e0f0f] ring-1 ring-[#F7F3EA]/15", frame)}>
      <img src={src} alt="" className="block h-auto w-full rounded-[inherit] [border-radius:12px]" draggable={false} loading="lazy" />
      {device === "kiosk" && <div className="mx-auto h-6 w-[14%] bg-[#0e0f0f]" />}
    </div>
  );
}

export function Panel({ state, lang }: { state: RoomState; lang: Lang }) {
  const color = STATE_COLOR[state];
  return (
    <motion.div
      animate={{ boxShadow: `0 0 0 2px ${color}, 0 0 46px 6px ${color}55, 0 40px 80px -20px rgba(0,0,0,.6)` }}
      transition={{ duration: 0.8 }}
      className="relative rounded-[6.5%/9.5%] bg-[#101112] p-[7.6%_7.9%]"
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
