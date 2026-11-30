import { HeroExplode, ConnectedStage } from "./HeroStage";
import { PlacesTour } from "./PlacesTour";
import { AccessModes } from "./AccessModes";
import type { Lang } from "./copy";

/* The React parts of the page. The order on the page is:
   Hero: the panel coming apart in 3D (React + three.js)
   ->  3D tour, every side of the panel, then the exploded view (plain HTML, pages/)
   ->  More: every screen connected, the building tour, the three ways in (React)
   ->  numbers, films, drawing, specs, order (pages/). */
export function Hero({ lang }: { lang: Lang }) {
  return <HeroExplode lang={lang} />;
}

export function More({ lang }: { lang: Lang }) {
  return (
    <>
      <ConnectedStage lang={lang} />
      <PlacesTour lang={lang} />
      <AccessModes lang={lang} />
    </>
  );
}
