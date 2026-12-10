# Rölanti Oto Servis: website

The website of this piece, in its own git repository. It is shown in public as the studio's work.
A customer of this business should find what they came for and get in touch; a person who runs a
business like this one should open it on their phone and want the same for theirs. `CLAUDE.md` is
this same file.

The whole job is yours: the idea, the design, the stack, the build and the finishing. Below is
what you have. Read what each tool can do, in full, before you start. Then finish the site so that
it impresses.

## What you have

- `../piece.yaml`: the record of the business: brand, identity, facts. `python ../studio.py brief`
  prints it.
- This folder holds nothing but this map: the stack is yours. Node 22 and pnpm are installed
  (Node 22 is under `nvm`; put its folder first on PATH for a command instead of switching
  versions).
- `python ../studio.py media ...`: pictures and video into `../media/`: image generation, stock
  search, cutout, upscale, grade, web copies, clips; each file's origin is recorded. The Higgsfield
  connector, when the session has it: image and video generation, image-to-video.
- `python ../studio.py shelf sheet "<need>" --surface site`: ready parts with previews
  (components, motion mechanisms); `shelf add <id>` takes one.
- `Sablonlar/product_templates/website/src/capabilities/` (from the Ajans root): working code to
  take: WhatsApp lead with a prefilled message, before/after, map and hours, Google reviews,
  analytics, guide search.
- `python Araclar/website_evidence_capture/main.py --action mirror --url <url>` (from the Ajans
  root): a local copy of any live site, with its code.
- A browser (Playwright) to look at any site, and at your own at any width.
- `python ../studio.py show --url <where your site is served>`: records the site at 1440 and 390
  and builds the page the owner opens.
- This repository is on GitHub as `YURDAKULOGLU/rolanti-web` (public), and its `main` branch is what
  `https://yurdakul.net.tr/rolanti/` serves. The showcase builds what is pushed and puts it under that path;
  if a commit does not build it keeps serving the last one that did. Its own check runs a few
  times a day; `python ../studio.py live` asks it to take the newest `main` now (a few minutes).
  It runs `build:preview` (or `build`) from `package.json` with `PREVIEW_BASE_PATH=/rolanti` and
  takes the static site from `dist-preview/` (or `out/`, `dist/`, `build/`); a repository with no
  `package.json` is served as it is. Local links sit under `/rolanti/`. The showcase's
  Content-Security-Policy lets scripts, styles, fonts, images, video and requests come from its own
  origin only (inline scripts and styles work; links out work), and one file can be 25 MiB at most.
  Other branches are not served. Pages are served fresh; other files (styles, scripts, pictures,
  video) are cached by address for four hours, so a changed file shows at once only under a new
  address (a content hash in its name or a query).
- `showcase.json` in the repository root is the site's tile in the showcase's work gallery: `name`,
  `role` and `detail` (a string, or `{"tr": ..., "en": ...}`), `shot` and `logo` (paths in this
  repository), `plate` (`light` or `dark`: the plate behind the logo), and optionally `accent` (a hex
  colour of the brand, used on the piece's page).
- The piece's Reels and ads have a page on the showcase, `https://yurdakul.net.tr/vitrin/rolanti/`, linked from its
  home page. It is filled from this repository: `python ../studio.py live` writes web copies of the
  newest render of every film in `../films/` and of every exported ad set (`../ads/<set>/export/`)
  into `showcase/reels/` and `showcase/ads/`, names them under `reels` and `ads` in `showcase.json`
  and commits them. Nothing is edited on the showcase. The order of the entries in `showcase.json`
  is kept, so the strongest film can be put first; a film with no render and an ad set that was not
  exported are not there.
- `python ../studio.py live`: pushes `main`, asks the showcase to take it, and prints what is on
  GitHub, which commit the showcase took and which commit the address serves.

## Lines that hold

The business is invented, so it uses no real business's name, logo, address, phone, reviews or
customers, and no readable number plate of a real car. When it is shown in public it says that the
business is invented.


Secrets never enter the repository.
