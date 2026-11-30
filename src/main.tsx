import "./styles/index.css";
// the 3D tour (three.js) loads as its own chunk, after the page is up
import("./delta3d.js");
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Home } from "@/components/home/Home";

const el = document.getElementById("home");
if (el) {
  createRoot(el).render(
    <StrictMode>
      <Home lang={el.dataset.lang === "ar" ? "ar" : "en"} />
    </StrictMode>,
  );
}
