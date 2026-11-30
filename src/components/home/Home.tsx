import { HeroStage } from "./HeroStage";
import { PlacesTour } from "./PlacesTour";
import { AccessModes } from "./AccessModes";
import type { Lang } from "./copy";

/* The React parts of the page. The order on the page is:
   Hero (React)  ->  3D tour, every side of the panel (plain HTML + three.js, pages/)
   ->  More: the building tour and the three ways in (React)  ->  the rest (pages/). */
export function Hero({ lang }: { lang: Lang }) {
  return <HeroStage lang={lang} />;
}

export function More({ lang }: { lang: Lang }) {
  return (
    <>
      <PlacesTour lang={lang} />
      <AccessModes lang={lang} />
    </>
  );
}
