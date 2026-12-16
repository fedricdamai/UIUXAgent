# Design Toolkit: Sites, Libraries and Claude Skills

Sources: four shorts shared 26 November 2026. Two are versions of the same "5 websites every vibe coder should know" video. One covers GitHub libraries ("GitHub is your new design asset library"). One covers "3 Claude Skills That Make Your Websites Look Like a Pro Designed Them".

Recommend a tool only when it fixes a problem found in a review. Each entry says what it's for.

## Claude skills and tools

The video's claim: describe a site ("a landing page for my coffee shop"), get "Fresh coffee, every morning." in under an hour, with these five installed.

| Name | Type | What it does | Where |
| --- | --- | --- | --- |
| Emil Kowalski's design skills | Skill | Motion and polish from a designer and engineer (Vercel, Linear background in the video). The small details, a polished feel, smooth animations. Main skill: `emil-design-eng`. | [github.com/emilkowalski/skills](https://github.com/emilkowalski/skills), [emilkowal.ski](https://emilkowal.ski) |
| Impeccable | Skill | Gives Claude real design vocabulary: layout, type, color, polish. Flags AI-design tells. Commands like `/audit`, `/critique`, `/polish`, `/distill`, `/typeset`. Built by Paul Bakaus on top of Anthropic's frontend-design skill. | [github.com/pbakaus/impeccable](https://github.com/pbakaus/impeccable), [impeccable.style](https://impeccable.style) |
| Taste | Skill | Studied 247 real sites (One Page Love, Awwwards). Picks an art direction, pulls open-archive photos, then checks the result in a real browser. | [github.com/Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| Figma MCP | MCP | Reads Figma designs and turns them into code. | [Figma remote MCP setup](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation), [github.com/figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| Playwright | Tool | Lets Claude test its own work: page loads, buttons click, layout looks right. | [playwright.dev](https://playwright.dev), [github.com/microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) |

Unslop (the skill the UNSLOP video sends to commenters) isn't linked in the video. The closest public match is [heydamir/unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky. It covers the same tells (purple gradients, glows, emoji labels, uneven spacing, generated hero visuals via Higgsfield and similar tools). It may not be the exact file the creator sends.

Notes from checking the sources: the skill counts and anti-pattern counts for Emil's repo and Impeccable differ between listings. Several unrelated skills are also called "taste". The one matching the video (247 sites, art direction, real-browser check) is Leonxlnx's.

## Websites

| Name | URL | Use it for |
| --- | --- | --- |
| Watermelon UI | [ui.watermelon.sh](https://ui.watermelon.sh) | Open-source, copy-paste components and full landing pages. Built on shadcn and Tailwind. |
| Manus | [manus.im](https://manus.im) | AI agent that builds full sites in one click, back end included. The video also showed it running an SEO tracker. |
| Realtime Colors | [realtimecolors.com](https://www.realtimecolors.com) | Test a color palette and font pairing on a real-looking site before you commit. |
| React Spring | [react-spring.dev](https://www.react-spring.dev), [GitHub](https://github.com/pmndrs/react-spring) | Physics-based animation library for React. Natural, fluid motion. |
| Godly | [godly.website](https://godly.website) | Live gallery of the best-designed sites on the internet, shown as video so you see the motion. Use it to pick an art direction. |

The video's caption said "godly.design" in one version and something else in the other. The real site is godly.website.

More sites (references, icons, backgrounds, motion tools) are in [design-bookmarks.md](design-bookmarks.md).

## GitHub libraries (free, open source)

| Name | Repo | What it is | Use it for |
| --- | --- | --- | --- |
| Lenis | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | Smooth scroll library by darkroom.engineering | Velocity-based smooth scrolling. Drop it in. The video claims "probably 90% of Awwwards" sites use it. Unverified. |
| GSAP | [greensock/GSAP](https://github.com/greensock/GSAP), [gsap.com](https://gsap.com) | GreenSock Animation Platform | The animation library pros have used for years. Now owned by Webflow, and every premium plugin (ScrollTrigger, SplitText, MorphSVG...) is free, with no license needed. Scroll, text, SVG and UI interactions. |
| Vanta.js | [tengbao/vanta](https://github.com/tengbao/vanta), [vantajs.com](https://www.vantajs.com) | Three.js and WebGL animated backgrounds | 3D animated hero backgrounds (waves, halo, birds, net) in about five lines of code. |
| React Bits | [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits), [reactbits.dev](https://reactbits.dev) | 130+ animated React components | Copy-paste text effects, backgrounds and animations (e.g. Shiny Text). |

**Review caution:** These make slop faster too. A Vanta background behind buzzword copy is still slop. Check each animation against [anti-slop.md](anti-slop.md) (motion section) and the Doherty threshold in [ux-laws.md](ux-laws.md).

## Installed in this repo

The skills above now live in `.claude/skills/`, so any Claude Code session opened in this repo can use them. See the skills table in [CLAUDE.md](../CLAUDE.md) for which one to use when. Versions, licenses and how to update them are in [.claude/skills/SOURCES.md](../.claude/skills/SOURCES.md).

Figma MCP and Playwright are tools, not skills, so they aren't vendored. To add Figma MCP to Claude Code:

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Cloud sessions already have Chromium and Playwright installed.

## The 10-skill design list (learned 3 December 2026)

Source: an X post ([@GaoShanZkk](https://x.com/GaoShanZkk/status/2128040860269076676)) claiming these 10 design skills have "over 640,000 stars combined". Checked against GitHub search on 3 December 2026: **643,330 stars**, and every per-repo count in the post was within 3% of today's figure. The links in the post were cut off; the full repos are below.

| # | Skill | Repo | Stars (3 Dec 2026) | License | What it's for | In this repo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hallmark | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) | 65,507 | MIT | Anti-AI-slop design for new pages; ships `sloplint` (a checker for slop tells) and optional comps via Together AI | Installed: `hallmark` |
| 2 | UI/UX Pro Max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 157,761 | MIT | A searchable design database: styles, palettes, font pairings, UX rules, per tech stack. `scripts/search.py "<product>" --design-system` prints a full recommended system | Installed: `ui-ux-pro-max` |
| 3 | Taste Skill | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 124,833 | MIT | Art direction, real photos, 3D product renders, browser-checked builds | Installed earlier: `design-taste-frontend` (already the latest skill folder) |
| 4 | Scroll World | [oso95/scroll-world](https://github.com/oso95/scroll-world) | 11,379 | MIT | Scroll-scrubbed "fly through a 3D world" landing pages. **Costs money:** renders video through Higgsfield and Monid (pay per clip) | Installed: `scroll-world` (its tool pre-approval line removed) |
| 5 | Jakub's Skills | [jakubkrehel/skills](https://github.com/jakubkrehel/skills) | 13,340 | MIT | Interface detail: typography, layout, color, motion, accessibility, copy, polish, plus review and stress-test tools | Installed 14 of 16 (below) |
| 6 | Frontend Slides | [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | 33,582 | MIT | Animated HTML presentations, PPTX conversion, PDF export | Installed: `frontend-slides` |
| 7 | Diagram Design | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) | 78,048 | MIT | Editorial-quality HTML/SVG diagrams: flowcharts, sequences, state machines, architecture | Installed: `diagram-design` |
| 8 | Archify | [tt-a1i/archify](https://github.com/tt-a1i/archify) | 102,656 | Apache 2.0 | Interactive diagrams of ideas, plans and codebases; PR explainers | Not installed: 25 MB and overlaps with Diagram Design. Install when a review needs codebase architecture diagrams |
| 9 | AI Website Cloner | [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) | 40,408 | MIT | Rebuild a live page as working local code: content, assets, responsive layout, interactions | Installed: `clone-website` (the skill only, not the Next.js starter) |
| 10 | Google Stitch Skills | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | 15,816 | Apache 2.0 | Google's skills for the Stitch design tool: generate designs, extract DESIGN.md, design systems, React/shadcn builds | Not installed: needs the Stitch MCP server, which isn't connected |

Jakub's skills installed: `better-ui`, `better-typography`, `better-layout`, `better-colors`, `better-motion`, `better-writing`, `better-accessibility`, `better-interface` (a whole-screen review), `interface-review` (reviews a diff for UI regressions), `explain-interface` (how a site or effect was built), `break` (stress-test a component), `variant` (build options to pick from), `state-machine` (render every state), `build-design` (code from Figma or an image). Left out: `afk` (works on its own while you're away) and `upskill` (proposes hooks and automations for the project); both act beyond a review and need the user's go-ahead first.

### When to reach for which

| Job | First choice | Also good |
| --- | --- | --- |
| Review an existing screen | `better-interface` or `impeccable critique` | `unslop` audit, the checklists in this folder |
| Pick a style, palette and fonts for a product | `ui-ux-pro-max` (search) | Taste type library, `visual-styles.md` |
| Build a new landing page that doesn't look AI-made | `hallmark` or `design-taste-frontend` | `scroll-world` only when the client wants a 3D scroll film and has paid video credits |
| Fix one layer (type, color, spacing, copy, motion, accessibility) | the matching `better-*` skill | Emil's motion skills for animation |
| Copy a live site before redesigning it (like Forma) | `clone-website` | the manual copy + polish-layer method in `redesigns/forma-gym-companion` |
| Present a review | `frontend-slides` | the Slides artifact type |
| Diagram a user flow or system | `diagram-design` | Archify (not installed) |
