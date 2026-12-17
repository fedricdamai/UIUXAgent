# ADI Chain launch post: image redesign

- **Post copy:** "If you build on ZKsync-based chains, you build most of the way to ADI Chain."
- **Original image:** [assets/original.webp](assets/original.webp)
- **New image:** [shots/after@2x.png](shots/after@2x.png) (3840x2160, post this one) and [shots/after.png](shots/after.png) (1920x1080)
- **Source:** [post.html](post.html). Rerender with `node tools/render.js 2 shots/after@2x.png`.
- **Date:** 17 December 2026

![Before and after](shots/before-after.jpg)

## Why the original felt stiff

1. **It's 9 boxes.** 5 grey layer cards, 3 chips, 1 code window. Same radius, same grey, same stroke. It reads like a slide template, so the eye has nowhere to land.
2. **The image and the post say different things.** The post's hook is ZKsync. The word ZKsync appears 0 times in the image. The headline "Build for institutional use" could sit on any enterprise chain's post.
3. **The code window is empty.** Three grey bars under "Quickstart · Deploy the contract". For a developer audience, a fake code block signals there's nothing to show.
4. **The diagram contradicts the copy.** The post says one "Enterprise Layer". The image brackets three cards (Institutions, Compliance, Applications) as "Enterprise Layers", plural.
5. **Anti-slop tells:** radial arcs glowing behind the hero, three icon chips in a row ("EVM-compatible", "Dedicated controls", "Developer resources") that any L2 could claim, and the docs link set at about 20px in the bottom corner.

## What changed

| | Before | After |
| --- | --- | --- |
| Headline | Build for institutional use. (generic) | Build on ZKsync? You already know most of ADI Chain. (the post's hook, in the image) |
| Main visual | 5 flat cards in a column | 3 isometric slabs. Ethereum and ZKsync stack marked "✓ You know this". The orange Enterprise Layer floats above, dashed lines showing where it lands. |
| Story | You read labels | You see it: two layers you have, one piece to add |
| Boxes | 9 | 0 cards. 3 slabs, 1 button |
| Code window | Empty placeholder | Cut. One focal point instead. |
| Chips | 3 buzzword chips | Cut |
| Docs link | ~20px text, bottom corner | 30px orange button, the only filled shape on the left |
| Background | Blue radial arcs | Near-black with a faint isometric grid that matches the slabs |
| Colour | Orange, electric blue, navy, grey | Orange means "new", blue means Ethereum, grey means familiar. Each colour has a job. |
| Type | Condensed ALL CAPS shout | Sentence case at 104px, still condensed. Reads as a sentence, not a sign. |

## If you want to push it further

- **Motion version (best for X):** a 3-second loop where the orange slab drops onto the ghost outline and lands with a small settle. The post's idea is literally "one piece snaps in". Render `post.html` with a CSS keyframe on the top slab and record it, or rebuild in Figma.
- **Real code instead of no code:** if a dev-focused variant needs a code panel, show the actual diff to point a ZKsync project at ADI Chain (network name, RPC, chain ID from the docs). A 4-line real diff beats any illustration. Don't use placeholder bars.
- **Carousel:** slide 2 can zoom into the Enterprise Layer and list what lives there, which is where Institutions, Compliance and Applications belong.

## Notes

- The ADI logo is lifted from the original image with [tools/extract_logo.py](tools/extract_logo.py), so it's only 204px wide. Swap in the vector logo from the brand kit before posting.
- No claims were added beyond the post copy.
