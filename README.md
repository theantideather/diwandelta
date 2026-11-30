# Diwan Delta

The product site for Diwan Delta, the meeting room door panel, plus the films and the iPhone staff app behind it.

| Folder | What it is |
| --- | --- |
| `site/` | The finished website. Netlify publishes this folder as it is. |
| `src/` | The source of the pages. Edit here, then run `python3 build.py`. |
| `film/` | Film and image production: walkthrough films, Higgsfield renders, deck assets, datasheet generator. |
| `mobile/` | The Diwan iPhone staff app, a web app sized for iPhone with sample data. See `mobile/README.md`. |

The main Diwan platform and its showcase live in the separate `imtiyas-os` repo (https://imtiyasos.netlify.app).

## Deploy on Netlify

1. Netlify, Add new site, Import an existing project, GitHub, pick `theantideather/diwandelta`.
2. Leave the build command empty. Publish directory: `site` (already set in `netlify.toml`).
3. Deploy. Every push to `main` redeploys on its own.

## Making changes

| To change | Edit | Then |
| --- | --- | --- |
| English text | `src/index.src.html` | `python3 build.py` |
| Arabic text | the matching line in `src/make_ar.py` (English on the left, Arabic on the right) | `python3 build.py` |
| Colours, spacing, type | `src/delta.css` (colours are at the top, in `:root`) | `python3 build.py` |
| 3D model, camera angles, labels | `src/delta.js` (the `V` table holds each chapter's angle and zoom) and the `data-dx` / `data-dy` on each label in `src/index.src.html` | `python3 build.py` |
| Technical drawing | `src/drawing.py` | `python3 build.py` |
| Images, films, datasheets | replace the file in `site/media/`, keep the name | nothing to build |

If you change an English sentence, `make_ar.py` will stop and name the line it can no longer find. Update that line's English side to match, and the Arabic page stays in step.

Check locally with `cd site && python3 -m http.server 8000`, then open http://localhost:8000. The 3D model needs a web server and does not work from a double-clicked file.

## The 3D tour

The panel is built in three.js (vendored in `src/vendor`, version r160) to the manufacturer's dimensions: 259.4 × 178.4 × 26 mm, screen 217.4 × 136.4 mm. Scrolling moves through nine chapters: front, light ring, profile, back, ports, power, NFC and RFID, camera and microphone, and a closing view in use. On phones the labels turn into a list under each chapter.

## What is not in this repo

This repo is public, so these stay out:

- the internal cost estimate and its working files
- the supplier's own photos, spec sheet and drawing
- a competitor reference image
- early datasheets with specs from before the real device was chosen
