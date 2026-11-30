import { HeroStage } from "./HeroStage";
import { PlacesTour } from "./PlacesTour";
import { AccessModes } from "./AccessModes";
import type { Lang } from "./copy";

/* The React part of the page: hero, the scroll card through the building, and the three ways in.
   Everything after it (numbers, 3D tour, films, specs, order) is plain HTML in pages/. */
export function Home({ lang }: { lang: Lang }) {
  return (
    <>
      <HeroStage lang={lang} />
      <PlacesTour lang={lang} />
      <AccessModes lang={lang} />
    </>
  );
}
