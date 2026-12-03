# Portfolio

Personal game-dev portfolio: a single page (`index.html`) with no frameworks and no dependencies, published on GitHub Pages.

## Add or edit a project (no code needed)

Every folder is a card. **Folder name = card title.**

```
projects/            → "Games" section
  Lanternfall/
    info.json        → texts and links (see below)
    cover.jpg        → still image (.jpg / .png / .webp)
    preview.mp4      → optional animation, plays when the card is selected (.mp4 / .webm, or .gif)
other/               → "Other stuff" section (same structure, image and animation optional)
  Procedural Terrain/
    info.json
```

`info.json` (every field is optional):

```json
{
  "title": "Use this only if the title has characters a folder name can't have, like ':'",
  "date": "2025-08",
  "description": "What it is…",
  "role": "programming, level design",
  "tags": ["Godot", "2D", "48h Game Jam"],
  "links": { "Play": "https://…", "Code": "https://…" }
}
```

- Cards are sorted by `date`, newest first. The date is also shown in the tags line.
- File names inside a folder don't matter, only the extension does.
- Prefer **MP4** over GIF: around 6× lighter, and it resumes where it stopped (a GIF restarts every time).
  Convert a recording with:
  ```
  ffmpeg -i recording.mp4 -t 6 -vf "scale=960:-2" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart preview.mp4
  ffmpeg -i preview.mp4 -frames:v 1 cover.jpg
  ```

## Preview locally

```
node serve.js
```

Then open http://localhost:8000. Every reload rebuilds the project list, so new folders show up with F5.
Double-clicking `index.html` does **not** work: the browser blocks reading `projects.json` from disk.

## Publish

Commit and push to `main`. The GitHub Action (`.github/workflows/pages.yml`) runs `build.js` and deploys the site.
One-time setup: **Settings → Pages → Source → "GitHub Actions"**.

The CV button downloads `cv/cv.pdf`: put the PDF there.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole page: styles, layout and effects |
| `build.js` | Reads `projects/` and `other/`, writes `projects.json` and `other.json` (generated, not committed) |
| `serve.js` | Local preview server, rebuilds the lists on every page load |
| `iss.svg`, `astronaut.svg` | ISS (lightly realistic: gold solar wings, lattice truss, shaded modules) and cartoon astronaut used in the About section |

## What's on the page

- **Background**: faint drifting nebulae, two layers of dust particles following a noise field (a few big blurry ones float over the content), parallax with mouse and scroll, vignette, film grain.
- **Constellations**: particles near the cursor link up and grow longer branches outwards. Moving the mouse fast stirs the dust.
- **Header**: the word in "I make ___ games" types itself. The sentence keeps the height of its longest version, so the page doesn't jump.
- **About**: a small ISS flies in from off-screen every 8–20 s and orbits the section on a diagonal ellipse (behind the text on the far side, in front on the near side). Click near it to eject a tiny astronaut that drifts off the screen.
- **Games**: two balanced columns (each card goes in the shorter one). Hover: the card grows, tilts towards the mouse, gets a white glowing border and plays its animation. On phones the card in the middle of the screen lights up gradually and plays; tablets behave like a computer (tap). A pixel smiley (ported from `agi_face.gdshader`) fills the gap at the bottom of the shorter column and follows the mouse; click it to switch it off/on like a CRT TV.
- **Other stuff**: text is encrypted, only titles are readable. Click a card to decrypt it; click elsewhere to encrypt it again. Long cards are two columns wide. A `> more stuff coming soon_` block fills the gaps.
- **Bottom**: layers of dark sine waves sliding in opposite directions.
- Everything respects the system "reduce motion" setting.

## Tweaking

All knobs are constants at the top of each block in the `<script>` of `index.html`, for example:

| Constant | Effect |
|---|---|
| `COUNT`, `FRONT`, `SPEED`, `NOISE` | Number, speed and curliness of the dust particles |
| `PARALLAX_MOUSE`, `PARALLAX_SCROLL` | Parallax strength |
| `MOUSE_RADIUS`, `MOUSE_FORCE` | Turbulence around the cursor |
| `LINK_RADIUS`, `LINK_DIST`, `BRANCH_*` | Constellations and their branches |
| `WORDS`, `WORD_HOLD`, `WORD_ERASE`, `WORD_TYPE` | Typing words in the header |
| `ORBIT_*`, `HIT` | ISS orbit and click area |
| `TILT`, `SCALE` | Game card tilt on hover |
| `TV_SECONDS` | Smiley CRT switch on/off |
| `DECODE_SECONDS`, `GLYPHS` | Other stuff decryption |
| `LONG`, `FILLER_MIN` | When an Other card becomes wide, smallest filler |
| `WAVES` | Bottom waves (color, height, wavelength, speed/direction) |

Base text size: `html { font-size: 18px; }` at the top of the CSS.

The texts in the About section, the surname and the sample projects are placeholders: replace them with the real ones.
