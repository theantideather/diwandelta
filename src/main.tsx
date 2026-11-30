import "./styles/index.css";
// the 3D tour (three.js) loads as its own chunk, after the page is up
import("./delta3d.js");
import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Hero, More } from "@/components/home/Home";
import type { Lang } from "@/components/home/copy";

function mount(id: string, render: (lang: Lang) => ReactNode) {
  const el = document.getElementById(id);
  if (!el) return;
  const lang: Lang = el.dataset.lang === "ar" ? "ar" : "en";
  createRoot(el).render(<StrictMode>{render(lang)}</StrictMode>);
}

mount("home", (lang) => <Hero lang={lang} />);
mount("home-more", (lang) => <More lang={lang} />);
