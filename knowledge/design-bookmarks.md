# Design Bookmarks

Source: an X post by [@stopslopai](https://x.com/stopslopai/status/2133116585770401822), shared 16 December 2026. 19 links, posted as "Steal my design bookmarks".

Recommend one only when it fixes a problem found in a review, same rule as [toolkit.md](toolkit.md).

## Safety check (16 December 2026)

This session's network blocks direct visits to these sites and to x.com, so the post itself wasn't opened. Each site was checked through web search, its own indexed pages and third-party listings (Codrops, Awwwards, Product Hunt, Prori, One Page Love).

- **17 of 19 confirmed.** The domain exists and does what the name suggests. No parked domains, no crypto or gambling, no forced downloads found.
- **2 need care.** `neaticons.com` and `toolcraft.sh`: the products are real, but search never tied them to these exact domains. Details below.
- **Nothing here is installed.** This file is links only. Four sites offer an MCP connector (affectUI, Inspicado, Slidshift, Vibrant). Don't connect one without the user's go-ahead.
- **Some cost money.** Free tiers exist on most. Paid parts are listed per site.

## Find a reference

| # | Site | What it is | Price | Use it when |
| --- | --- | --- | --- | --- |
| 2 | [refero.design](https://refero.design) | Searchable library of real app and web screens, tagged by pattern | Freemium | You need to see how 20 real products lay out a pricing page or an empty state |
| 8 | [inspicado.com](https://inspicado.com) | Free library of real app screens and full user flows: 465K screens, 118K flows, 24K creator ads. Has agent skills ([inspicado/skills](https://github.com/inspicado/skills)) and an MCP | Free | Benchmarking a flow (onboarding, checkout) step by step, not just one screen |
| 15 | [vibrant.design](https://vibrant.design) | Curated gallery of sites, sections and launch videos by Manu Arora (Aceternity UI). Can turn a moodboard into a DESIGN.md | Free | Picking an art direction for a landing page |
| 12 | [profiles.gallery](https://profiles.gallery) | About 857 startups' X and LinkedIn banners, logos, launch videos and link previews, shown as they appear | Free | Reviewing a brand's social profile or OG image |
| 17 | [designbookmark.com](https://designbookmark.com) | Directory of about 2,900 design tools and sites in 59 categories | Free | Hunting for a tool category you don't have yet |
| 5 | [readymag.com](https://readymag.com) | No-code builder for editorial sites, portfolios and presentations. Its showcase doubles as inspiration | Freemium | Proof that a layout can break the grid and still read well |

## Components and assets

| # | Site | What it is | Price | Use it when |
| --- | --- | --- | --- | --- |
| 1 | [affectui.com](https://www.affectui.com) | 312 React components, screens and motion effects for AI products. One `.tsx` file each, no dependencies, installs with the shadcn CLI | 75 free (MIT), Pro from $249 one-time | An AI product needs approval cards, permission prompts or agent-status UI |
| 10 | [neaticons.com](https://neaticons.com) | Neaticons icon library: 1,200+ free, 23,000+ Pro icons in 7 styles, Figma plugin | Free set, Pro $109 | Replacing mixed or emoji icons with one consistent set |
| 4 | [whirrls.com](https://www.whirrls.com) | Pack of hand-drawn decorative illustrations and emoji-style graphics | Paid pack | A page feels sterile and needs a human, hand-made touch |
| 7 | [backgrounds.supply](https://backgrounds.supply) | 1,200+ gradient and AI-made backgrounds up to 6K, with the Midjourney prompts | Free and paid, from $29 | Replacing a stock purple gradient (anti-slop tell) with a chosen texture |
| 19 | [sceneries.ai](https://www.sceneries.ai) | Hand-picked, art-directed AI images, each with its exact prompt. Training models on them isn't allowed | Unknown | Moodboards and pitch visuals |
| 11 | [ideogram.ai](https://ideogram.ai) | AI image generator that renders readable text inside images | Freemium | Posters, thumbnails or hero art that need words in the image |

## Tools

| # | Site | What it is | Price | Use it when |
| --- | --- | --- | --- | --- |
| 3 | [dialkit.dev](https://dialkit.dev) | DialKit by Josh Puckett: a floating panel of sliders, color pickers and spring editors to tune UI values live. React, Solid, Svelte, Vue. MIT, [github.com/joshpuckett/dialkit](https://github.com/joshpuckett/dialkit) | Free | Tuning an animation's spring or a shadow by feel instead of guessing numbers |
| 9 | [toolcraft.sh](https://toolcraft.sh) | Likely Toolcraft: an open-source (MIT) starter kit and UI library for building AI design apps | Free | Building an internal design tool |
| 6 | [shotreel.app](https://shotreel.app) | Turns screenshots into looping MP4 or WebM in the browser. Media stays on your machine | 20 free templates at 720p, Pro up to 4K | Showing a redesign as motion in a review deck |
| 13 | [premotio.com](https://premotio.com) | Hundreds of motion presets for posters and clips, exports looping video up to 4K. Awwwards SOTD | Unknown | Animating a finished static design without a video editor |
| 14 | [ascii-magic.com](https://ascii-magic.com) | Turns images and video into color ASCII art in the browser, with animation export | Unknown | A deliberate retro or terminal look |
| 18 | [dotforge.vercel.app](https://dotforge.vercel.app) | DotForge: real-time dither animations (Bayer, halftone, blue noise, ASCII) | Free | Dithered hero art or textures |
| 16 | [slidshift.com](https://slidshift.com) | Library of about 1,180 designed slides in 45 categories. Exports to PowerPoint, Google Slides, Keynote, PDF. Has an MCP for Claude | 135 free slides, Pro $12/month | A client wants slides, not an HTML deck |

## Cautions

- **neaticons.com.** The Neaticons Gumroad store links to `neaticons.pro` as the official site, not `.com`. Buy and download from the Gumroad store or `neaticons.pro` until `.com` is confirmed.
- **toolcraft.sh.** The domain didn't show up in search. A Toolcraft project exists on Peerlist, but nothing linked the two. Open it once in a browser before recommending it.
- **dotforge.vercel.app.** A free Vercel subdomain. Anyone can claim one, so it can disappear or change hands. Fine to use, don't link it from client work.
- **AI image sites (backgrounds.supply, sceneries.ai, ideogram.ai).** Check each site's license before using an image in a paid project. Sceneries forbids model training on its images.
- **Motion tools (Shotreel, premotio, DotForge, ASCII Magic).** Same caution as Vanta and React Bits in [toolkit.md](toolkit.md): motion over buzzword copy is still slop. Check against the motion section of [anti-slop.md](anti-slop.md).
