# Vinz — Social Media Graphic Designer

A championship-luxury portfolio for Vinz, themed after the M8 World Championship broadcast look. Obsidian pattern, champagne-gold metal, and a restrained crimson accent carry the design. The gallery uses published Behance projects stored in `public/designs/`. Dark M8 backgrounds live in `public/m8/`. Championship frames, the flame mark, and the crimson slash are drawn in CSS and SVG so no white-edged JPEG frames are placed on the dark layout.

The brand wordmark and editorial headings use Maltiner Display from `public/fonts/MaltinerDisplay.woff`. That face has no uppercase `I`, so visible Maltiner text maps `I` to lowercase `l`. Screen readers still hear the real wording through accessible text. Keep `text-transform: none` on Maltiner headings and the wordmark so the lowercase `l` is not forced back to `L`.

## Add custom fonts

Typography is centralized in `src/styles/fonts.css`. Put font files in `public/fonts/`.

### Eixample Villa (`--font-primary`)

Used for navigation, descriptions, captions, labels, buttons, and supporting text. Regular and Bold are wired:

- `public/fonts/EixampleVilla-Regular.ttf` (weight 400)
- `public/fonts/EixampleVilla-Bold.ttf` (weight 700)

Light and Medium can be added later by dropping the files into `public/fonts/` and adding matching `@font-face` rules in `src/styles/fonts.css`. If a file uses another name or format (`.woff2`, `.woff`, `.otf`), edit only the matching `src` line. Do not point `@font-face` at files that are not in `public/fonts/`.

### Maltiner Display (`--font-brand`)

Already wired to `public/fonts/MaltinerDisplay.woff`. Used for the `VlNZ` wordmark and for hero, section, project card, and modal headings. Render those headings with `MaltinerText` so missing glyphs stay readable.

### Custom Editorial (`--font-editorial`)

Used for contact values and for fallback characters that Maltiner Display cannot draw, such as years. Cormorant Garamond remains the fallback until the custom face is added.

1. Place the file in `public/fonts/`, for example `CustomEditorial-Regular.woff2`.
2. Uncomment the Custom Editorial `@font-face` slot in `src/styles/fonts.css`.
3. Update the filename and `format()` if needed. Add an italic file the same way if the face includes one.

## Edit projects, artwork, and contact details

All replaceable content lives in one file:

`src/data/portfolio.ts`

### Projects

In `portfolio.work.projects`, each entry includes:

- `name`
- `category` (must match one of the four gallery filters)
- `year`
- `tools`
- `description`
- `objective`
- `behanceUrl`
- `cover` and `images`, pointing at files in `public/designs/`

Keep at least one project in each category so every filter still returns a design. Add new artwork as `.webp` files in `public/designs/` and reference them with `/designs/filename.webp`.

### Contact links

The Contact section lists Vinz’s live profiles in `portfolio.contact.links`:

- **Behance** — `https://www.behance.net/v1nzgraphics`
- **YouTube** — `https://youtube.com/@vinzgraphics`
- **Facebook** — `https://facebook.com/vinzgraphics`

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
