# Diwan Delta

The product site for Diwan Delta, the meeting room door panel, plus the films and the iPhone staff app behind it.

| Folder | What it is |
| --- | --- |
| `src/` | React + TypeScript: the hero (3D panel coming apart), the connected devices, the building tour, access, and the 3D tour script. |
| `src/components/ui/` | Reusable UI components, shadcn style (`container-scroll-animation.tsx` lives here). |
| `pages/` | The rest of the page as HTML, the Arabic text, and the technical drawing generator. |
| `public/media/` | Images, films, fonts and datasheets, served as they are. |
| `film/` | Film and image production: walkthrough films, Higgsfield renders, deck assets, datasheet generator. |
| `mobile/` | The Diwan iPhone staff app, a web app sized for iPhone with sample data. See `mobile/README.md`. |

The main Diwan platform and its showcase live in the separate `imtiyas-os` repo (https://imtiyasos.netlify.app).

## Page order

1. Hero: the panel assembles, then comes apart into six labelled layers as you scroll (React + three.js).
2. The 3D tour: every side of the panel, nine chapters (`pages/` + `src/delta3d.js`).
3. Inside: the exploded rendering and films.
4. Connected: the same room on the panel, phone, iPad, lobby kiosk and admin console.
5. The building tour, then NFC, RFID and face check-in.
6. Numbers, films, drawing, in use, specs, order.

## Stack

Vite, React 18, TypeScript, Tailwind CSS 4, framer-motion, three.js. The project follows the shadcn layout (`components.json`, `@/` alias to `src/`, `cn()` in `src/lib/utils.ts`), so shadcn components can be added with `npx shadcn@latest add <name>` and land in `src/components/ui`.

Why `components/ui` matters: shadcn's CLI and every copied component import from `@/components/ui/...`. Keeping that folder means a component pasted from shadcn or Aceternity works without changing its imports.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173 (English) and /ar.html (Arabic)
npm run build      # production build into dist/
```

Python 3 is needed too: `build.py` makes `index.html` and `ar.html` from `pages/` before Vite runs.

## Deploy on Netlify

1. Netlify, Add new site, Import an existing project, GitHub, pick `theantideather/diwandelta`.
2. Netlify reads `netlify.toml`: build command `npm run build`, publish directory `dist`. Leave both as they are.
3. Deploy. Every push to `main` rebuilds and redeploys on its own.

## Making changes

| To change | Edit |
| --- | --- |
| Home section words (English and Arabic) | `src/components/home/copy.ts` |
| Hero: the panel coming apart into six layers (3D) | `src/heroExplode.js` (layer sizes, how far each travels, label anchors) |
| Hero text, and the connected devices section | `src/components/home/HeroStage.tsx` (`HeroExplode`, `ConnectedStage`) |
| Background (graphite gradient, tints, grid, grain) | `src/components/home/Backdrop.tsx` |
| Device renders (phone, iPad, kiosk, monitor) | `public/media/dev-*.webp`, made by `film/delta/devices.py` from the renders in `film/delta/img6` |
| Building tour: scenes and hotspots | `src/components/home/PlacesTour.tsx` (hotspot positions are in `copy.ts`, in percent of the picture) |
| NFC, RFID and face check-in | `src/components/home/AccessModes.tsx` |
| The rest of the page, English | `pages/index.src.html` |
| The rest of the page, Arabic | the matching line in `pages/make_ar.py` (English on the left, Arabic on the right) |
| Colours, spacing for the rest of the page | `src/styles/delta.css` (colours at the top, in `:root`) |
| 3D model, camera angles, labels | `src/delta3d.js` (the `V` table) and `data-dx` / `data-dy` on each label in `pages/index.src.html` |
| Technical drawing | `pages/drawing.py` |
| Images, films, datasheets | replace the file in `public/media/`, keep the name |

If you change an English sentence in `pages/index.src.html`, `make_ar.py` stops and names the line it can no longer find. Update that line's English side to match.

## What is not in this repo

This repo is public, so these stay out:

- the internal cost estimate and its working files
- the supplier's own photos, spec sheet and drawing
- a competitor reference image
- early datasheets with specs from before the real device was chosen
