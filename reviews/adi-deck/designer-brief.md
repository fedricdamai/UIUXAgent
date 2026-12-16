# ADI Corporate Deck 2026: add BUIDL + Anchorage slide

Source deck: `ADI Deck Updated.pdf` (15 slides, 1920 x 1080).
Feedback from Moe and Morefious, 16 Dec:

1. Remove the advisors slide (old 14, "Institutional and academic advisors").
2. Add one separate slide for the two biggest partnerships: **BlackRock BUIDL** and **Anchorage Digital with adiUSD**.

Mockup: `slide-13-mockup.png`. New order: `deck-order.png`.

---

## 1. Running order

| New # | Slide | Change |
| --- | --- | --- |
| 01 to 12 | Unchanged | None |
| **13** | **NEW: BUIDL + Anchorage** | Build from this brief |
| 14 | Leadership (was 13) | Counter `13 / 15` becomes `14 / 15` |
| 15 | Contact (was 15) | None |
| removed | Advisory Council (was 14) | Delete |

The total stays at 15, so no other page counters move.

**Why slot 13:** slide 12 ends on "50+ partnerships". The next slide names the two biggest. It also fixes the background rhythm: after cutting the dark advisors slide, 12, 13 and 15 would all be light. A dark slide 13 puts the alternation back.

---

## 2. Slide 13 layout

Duplicate a **dark** master (slide 7 or 11) so the background, logo and page counter come for free.

```
120px margins left and right, same as every slide
┌──────────────────────────────────────────────────────────┐
│ ADI logo                                       13 / 15   │
│                                                          │
│ INSTITUTIONAL PARTNERSHIPS            (orange eyebrow)   │
│ TOKENIZED TREASURIES AND A BANK-ISSUED DOLLAR.           │
│ BOTH ON ADI CHAIN.                    (white headline)   │
│ ▬▬ orange rule                                           │
│                                                          │
│ ┌──── blue top bar ─────────┐  ┌──── orange top bar ───┐ │
│ │  BlackRock signing photo  │  │ Anchorage signing photo│ │
│ │  820 x 404                │  │ 820 x 404              │ │
│ ├───────────────────────────┤  ├────────────────────────┤ │
│ │ LIVE ON ADI CHAIN · ...   │  │ ANNOUNCED ... · LAUNCH │ │
│ │ BlackRock BUIDL           │  │ Anchorage Digital      │ │
│ │ 3 lines of body           │  │ 3 lines of body        │ │
│ └───────────────────────────┘  └────────────────────────┘ │
│ compliance footnote, small, muted                        │
└──────────────────────────────────────────────────────────┘
```

| Element | Spec (1920 x 1080 frame) |
| --- | --- |
| Eyebrow | Same style as every slide: orange `#F9700E`, bold caps, ~20px, top ~176px |
| Headline | Same heavy caps white as slides 7 and 9, ~58px, 2 lines max |
| Orange rule | 88 x 6px under the headline, as on slides 7, 9 and 14 |
| Cards | 2 columns, 820px each, 40px gutter, top ~394px. Navy card fill as on slides 5 and 9 (`#17244F`) |
| Card top bar | 6px. Blue `#1B49BE` for BUIDL (live), orange for Anchorage (announced). Same live = blue / signed = orange logic as slide 4 |
| Photos | Both exactly 820 x 404, no rounded corners, no border, no drop shadow |
| Status line | ~16px bold caps, 0.06em tracking. Light blue on BUIDL, orange on Anchorage |
| Partner name | ~36px heavy. Product name after it in ~24px muted weight |
| Body | ~20px regular, light grey on navy, key phrase in white bold. 3 lines max |
| Footnote | ~15px muted, bottom-aligned like the disclaimer on slide 7 |

Keep both cards identical in height, crop and text length so the slide reads as a pair.

---

## 3. Copy (final, paste as is)

**Eyebrow:** INSTITUTIONAL PARTNERSHIPS

**Headline:** TOKENIZED TREASURIES AND A BANK-ISSUED DOLLAR. BOTH ON ADI CHAIN.

**Card 1**
- Status: LIVE ON ADI CHAIN · 15 DEC 2026
- Name: **BlackRock BUIDL** tokenized by Securitize
- Body: BlackRock's USD Institutional Digital Liquidity Fund, holding **cash, US Treasury bills and repos**. Anchor project of the BlackRock and ADI Foundation MoU signed in December 2025.

**Card 2**
- Status: ANNOUNCED 9 DEC 2026 · LAUNCH EARLY 2027
- Name: **Anchorage Digital** adiUSD
- Body: A US dollar stablecoin **issued by Anchorage Digital Bank under OCC supervision** and designed to meet the GENIUS Act. ADI Foundation leads distribution and liquidity.

**Footnote:** ADI provides the infrastructure. BlackRock, Securitize and Anchorage Digital Bank issue and manage the regulated products. BUIDL is available only to qualified investors in permitted jurisdictions through Securitize Markets, LLC.

Do not call adiUSD "live". It launches in early 2027. The footnote repeats the "ADI provides the infrastructure" line from slides 3 and 11, so compliance reads the same across the deck.

---

## 4. Photos

**BlackRock / BUIDL signing.** Two seated signers, five standing, ADI and BlackRock logos on the screen behind.
- The web copies are too small: 770px wide on TechPlugged and stretched sideways on Arageek. Do not use either in the final.
- Get the original from ADI comms, or the Business Wire release image (credit: AETOSWire). You need at least 1640px wide for a sharp 820px slot.
- A low-res reference copy is in `mockup/assets/buidl-signing.jpg` for placement only.

**Anchorage Digital / adiUSD signing.** No public press photo found. A social post mentions a signing ceremony with the ADI Foundation team, so ADI comms should have it. Ask for the original file.

**Crop rules, both photos:**
1. 820 x 404 slot, about 2:1. Crop from the top, never the bottom: keep the pens, papers and table edge, since that is what makes it a signing.
2. Line up the seated signers' eyes at the same height in both photos.
3. Keep both logos on the backdrop visible if you can.
4. Match the grade: same exposure and white balance. The BlackRock photo is warm white, so warm the other one to match or cool both slightly to sit on navy.
5. No vignettes, overlays or gradient fades on the photos. Slide 10 uses a clean photo, so this one should too.

**If the Anchorage photo is not available today:** do not use stock. Fill the slot with a navy panel and an ADI × Anchorage Digital logo lockup, white logos, centred. Swap in the photo when it arrives.

---

## 5. Knock-on edits elsewhere

| Slide | Fix |
| --- | --- |
| 12 | BlackRock sits under "Announced collaboration", but BUIDL is now live. Move **BlackRock** to "Production deployment" and add **Anchorage Digital** to "Announced collaboration". |
| 14 (was 13) | Andrey Lazorenko's bio has a pasted URL in it: "projects worldwid**https://www.linkedin.com/in/herman-stohniiev-996802a8/**". Change it to "projects worldwide." Also check his LinkedIn icon. That URL is Herman's profile, so his link may point to the wrong person. |
| 14 (was 13) | Update the page counter to `14 / 15`. |
| 04 | "READ MORE?" has a stray question mark. Make it "READ MORE". |
| 08 | Missing space after the full stop: "blockchain.It is" should be "blockchain. It is". |

---

## 6. Confirm before sending

- In the voice note Morefious says "removing that one slide, like the leaders", but the text message says "advisors". This brief removes **advisors (old 14)** and keeps leadership. Check with Morefious.
- Dates: most coverage dates the Anchorage announcement 9 Dec 2026, and The Paypers dates it 14 Dec. Use 9 Dec unless ADI says otherwise.

---

## Sources

- BUIDL launch, Business Wire via StockTitan, 15 Dec 2026: https://www.stocktitan.net/news/SECZ/adi-foundation-announces-launch-of-black-rock-s-buidl-on-adi-y9sf8qfkokzk.html
- BUIDL launch, TechPlugged (photo): https://techplugged.com/blackrock-buidl-live-adi-chain-abu-dhabi/
- adiUSD, Blockonomi, 9 Dec 2026: https://blockonomi.com/anchorage-digital-to-issue-adiusd-stablecoin-on-adi-chain/
- adiUSD, The Paypers: https://thepaypers.com/crypto-web3-and-cbdc/news/anchorage-digital-and-adi-foundation-to-bring-adiusd-to-adi-chain
