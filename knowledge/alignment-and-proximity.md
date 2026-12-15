# Alignment Anchors and Proximity: Fixing a Product Card

Source: a 22-second reel, "UI isn't dead. Our most viewed reel of 2026 wasn't about AI. It was about aligning body text" (shared 15 December 2026, watched frame by frame). It redesigns one product card (a bike, a price, fine print, a "Shop now" button) in four moves. Recorded below, then turned into checks an agent can run.

## What the reel showed

| Step | Label on screen | Before | After |
| --- | --- | --- | --- |
| 1 | (centre line drawn) | Every line centred: title, subtitle, price, 2 lines of fine print, button | A vertical guide shows nothing shares an edge except the invisible middle |
| 2 | Alignment anchors | Bars mark where each centred line starts: 5 lines, 5 different x positions | Everything left-aligned. One green bar runs down the left edge: one anchor for the eye |
| 3 | Proximity | Equal gaps between title, subtitle, price, fine print and button: no groups | Title and subtitle pulled tight together, bigger gap before the price block |
| 4 | (restructure) | Image on top, text stack, button alone at the bottom | Title and subtitle above the image. Price and button share one bottom row: price left, button right |
| 5 | (cut copy) | "From £2,299 or £191.58/mo at 0% APR for 12 mos" plus a 2-line membership note, "Shop now" | "From £2,299 or £191.58/mo for 12mo at 0% interest", note removed, "Buy" |
| 6 | (dark mode) | Light card | Same card on a dark surface: the structure holds because it no longer relies on colour to group things |

## The two rules

### Alignment anchors
**Rule:** Text that runs more than one line wants a shared left edge. Centred lines each start at a new x, so the eye hunts for the start of every line.
**Look for:** centred paragraphs of 2+ lines, centred headings above left-aligned content, a page hero centred while the body below is left-aligned, list items indented past the heading with no bullets to explain it.
**Fix pattern:** Pick one column and put every heading, intro, list and table on its left edge. Keep centring only for short display text that sits alone (a logo lockup, a 1-line hero tagline).
**Check it:** measure `getClientRects()` left x for every heading, paragraph and list in a section. One section should give one number, plus deliberate offsets for boxed notes and bulleted lists.

### Proximity (see law 15 in [ux-laws.md](ux-laws.md))
**Rule:** Gap size says what belongs together.
**Look for:** the same gap between a title and its subtitle as between the subtitle and the next block, an intro paragraph touching the grid it introduces (0px), a price far from the button that buys it.
**Fix pattern:** Small gap inside a group (title to meta: 4px), larger gap between groups (meta to list: 16px, list to price row: 16px plus a rule), and the price on the same row as its action.

## Card checklist

- [ ] Do all lines inside the card share one left edge?
- [ ] Is the title closer to its subtitle than to anything else?
- [ ] Do the price and the action sit on one row?
- [ ] In a grid, do cards in the same row start on the same y, and do their price rows line up (`margin-top: auto` on the footer)?
- [ ] Can the fine print be cut or moved to the page it applies to?
- [ ] Is the button label 1 or 2 words that say the action ("Buy", "Pesan")?

## Applied: Tarot by Aries, 15 December 2026

- Homepage services intro was 4 centred lines on a 390px phone, ending on "di Jakarta." alone, above a left-aligned list. Now left-aligned on the same 16px edge as the list.
- All section headings, inner-page heroes (crumbs, H1, lead, jump links) and closing CTAs moved from centred to left, inside one 640px column. Measured result: every heading, intro and list starts at x=16 on a 390px phone and x=320 on a 1280px desktop.
- Service lists on /ba-zi and /jasa-tarot-event sat 21px right of their headings with no bullets (a generic `.prose ul` indent overrode them). Fixed.
- /harga package cards: price moved from beside the title (it wrapped to its own line on "Situationship (HTS): Complicated") to a bottom row next to a new "Pesan" button. Each button opens WhatsApp with "Halo Aries, saya mau pesan paket {nama} ({harga})." Before, a visitor had to scroll to the page end and type the package name.
- Same cards: the intro paragraph touched the grid (0px), now 24px. Right-hand cards sat 4px lower than left-hand ones (`li + li` margin); now every row starts on one y and the price rows line up.
