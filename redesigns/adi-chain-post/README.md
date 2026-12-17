# ADI Chain launch post: image redesign

- **Post copy:** "If you build on ZKsync-based chains, you build most of the way to ADI Chain."
- **Original image:** [assets/original.webp](assets/original.webp)
- **New image:** [shots/after@2x.png](shots/after@2x.png) (3840x2160, post this one) and [shots/after.png](shots/after.png) (1920x1080)
- **Source:** [tools/build.py](tools/build.py) writes [post.html](post.html). Rebuild with `python3 tools/build.py && node tools/render.js 2 shots/after@2x.png`.
- **Date:** 17 December 2026 (v2: Staff type, less text, original background)

![Before and after](shots/before-after.jpg)

## Why the original felt stiff

1. **It's 9 boxes.** 5 grey layer cards, 3 chips, 1 code window. Same radius, same grey, same stroke. It reads like a slide template, so the eye has nowhere to land.
2. **The image and the post say different things.** The post's hook is ZKsync. The word ZKsync appears 0 times in the image. The headline "Build for institutional use" could sit on any enterprise chain's post. (v3 keeps that headline as the main idea, by choice. ZKsync now shows up in the subtitle and on the middle slab.)
3. **The code window is empty.** Three grey bars under "Quickstart · Deploy the contract". For a developer audience, a fake code block signals there's nothing to show.
4. **The diagram contradicts the copy.** The post says one "Enterprise Layer". The image brackets three cards (Institutions, Compliance, Applications) as "Enterprise Layers", plural.
5. **Anti-slop tells:** radial arcs glowing behind the hero, three icon chips in a row ("EVM-compatible", "Dedicated controls", "Developer resources") that any L2 could claim, and the docs link set at about 20px in the bottom corner.

## What changed (v2)

| | Before | After |
| --- | --- | --- |
| Headline | BUILD FOR INSTITUTIONAL USE. | Kept, same white and orange split, now in Staff XXX Condensed |
| Subtitle | 3 buzzword chips | "The rules institutions follow, built in." Plain words, no jargon, 56px in near-white. |
| Main visual | 5 flat cards in a column, mixed styles | 3 slabs built as one system: same size, same 40px thickness, same edge highlight, same white label in the same spot. Only the colour changes: blue Ethereum, navy ZKsync stack (matches the background), orange Enterprise Layer floating above with dashed drop lines. Callout on the top layer: "Dedicated environment for regulated activity". Premium pass: each face has a soft light-to-shade gradient, a bright 1px front edge and a faint back edge. No blurred cast shadows or glows. |
| Code window | Empty placeholder | Cut |
| Docs link | ~20px text, bottom corner | Orange pill button, white text and an arrow |
| Background | Blue rings from the top-left | One smooth diagonal gradient, brand navy (#0c2080) top-left into near-black (#04060f) |
| Orange | #ff6a13 | #f25a0a everywhere, so white text on it reaches 3.4:1 (large-text minimum is 3:1; the old orange gave 2.9:1) |
| Words on the image | 25 | 23, with 5 on the slabs and 6 in the callout. Smallest text is now 40px (was about 20px). |

## Type: Staff (R-Typography)

| Use | Style |
| --- | --- |
| Headline | Staff XXX Condensed Bold, caps |
| Slab labels, "NEW" tag | Staff XX Condensed Bold, caps |
| Subtitle, docs button | Staff X Condensed Medium and Bold |

Staff is a paid font and isn't in this repo. `post.html` loads it from the installed system fonts, or from `assets/fonts/` with these file names:

- `Staff-XXXCondensed-Bold.woff2` (or `.otf`)
- `Staff-XXCondensed-Bold.woff2`
- `Staff-XCondensed-Medium.woff2`
- `Staff-XCondensed-Bold.woff2`

The current PNGs use the **Staff trial files** ("Staff ... Test", from the foundry's test pack). Two things to know before posting:

- **The trial files cover only A to Z, a to z, 0 to 9, comma and full stop.** The current copy fits inside that set. Any copy change that adds other punctuation needs the licensed files. Drop them into `assets/fonts/` with the names above and rerun `node tools/render.js 2 shots/after@2x.png`.
- **Trial fonts are for testing, not for published work.** Render with the licensed files before this goes live.

Without any Staff files the page falls back to Archivo at matching widths (62%, 72%, 84%). `assets/fonts/` is gitignored, so font files are never committed.

## If you want to push it further

- **Motion version:** a 3-second loop where the orange slab drops onto the ghost outline and lands with a small settle. The post's idea is literally "one piece snaps in". Render `post.html` with a CSS keyframe on the top slab and record it, or rebuild in Figma.
- **Real code instead of no code:** if a dev-focused variant needs a code panel, show the actual diff to point a ZKsync project at ADI Chain (network name, RPC, chain ID from the docs). A 4-line real diff beats any illustration. Don't use placeholder bars.
- **Carousel:** slide 2 can zoom into the Enterprise Layer and list what lives there, which is where Institutions, Compliance and Applications belong.

## Notes

- The ADI logo is lifted from the original image with [tools/extract_logo.py](tools/extract_logo.py), so it's only 204px wide. Swap in the vector logo from the brand kit before posting.
- No claims were added beyond the post copy.
