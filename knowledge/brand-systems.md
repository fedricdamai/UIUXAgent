# Brand Systems: 12 Reference Cards

Source: the "brands with taste" card series, shared 3 December 2026. Each card boils a brand down to one page: three logo surfaces, a four-colour system with its ratio, a type scale, button styles, a radius ladder, a spacing scale and four "brand DNA" sliders. The images live in [brand-systems/](brand-systems/). The same data, machine-readable, is in [brand-systems.json](brand-systems.json).

**Read with care:** the values are the card author's reading of each brand, not official guidelines. Some fonts are free stand-ins (the Anthropic card says Lora + Poppins). Two contrast ratios on the cards are generous (see below). Use these for direction and proportion, and check a brand's own guidelines before client work.

## Use it in three ways

1. **Brief a new product.** Pick the 1 or 2 cards closest to the product's character, then place the product on the four DNA sliders before choosing any colour or font.
2. **Fix a palette.** Compare the product's colour ratio against the cards. Almost every one runs about 50 / 25 / 15 / 10, with the action colour at 10% or less.
3. **Review.** When a screen feels "off", check it against the ladder rules below: type scale, radius ladder, spacing step, accent share.

## At a glance

| # | Brand | Mood in 3 words (from the card) | Canvas | Ink | Accent (share) | Type pairing | Button radius |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | [Wispr Flow](brand-systems/01-wispr-flow.jpg) | Machine + Muse, Voice Rhythm, Calm Notebook | Warm Ivory `#FCFBF5` | Obsidian `#141413` | Soft Lilac `#E7E1FA` (12%) | Editorial serif + Figtree | 999 (pill) |
| 2 | [Grok Build](brand-systems/02-grok-build.jpg) | Warm Dark, Oklab Borders, 3-Font System | Espresso `#11100C` | Bone `#F5F3EE` | Warm Taupe `#C7B299` (8%) | Gothic + serif + mono | 7 |
| 3 | [Ramp](brand-systems/03-ramp.jpg) | Weight 400, 8% Yellow Rule, Two-Tone Type | Paper `#FDFDFC` | Carbon `#1A1919` | Ramp Yellow `#E4F222` (8%) | TWK Lausanne + mono | 8 |
| 4 | [Mercury](brand-systems/04-mercury.jpg) | Editorial Bank, Atmospheric Dark, Pill Actions | Deep Night `#171721` | Mist `#EDEDF3` | Indigo `#5266EB` (16%), Periwinkle `#9CB4E8` (12%) | Arcadia + Tiempos | 999 |
| 5 | [Lovable](brand-systems/05-lovable.jpg) | Warm Paper, Heart Spectrum, Creator Energy | Warm White `#FCFBF8` | Carbon `#1C1C1C` | Magenta `#FF0178` + Blue `#4B73FF` (gradient) | Camera Plain + Inter | 999 |
| 6 | [Granola](brand-systems/06-granola.jpg) | Gorpcore UI, Calm Notepad, Warm Human | Oat `#F7F7F2` | Charcoal `#292929` | Olive `#B2C248`, Sun `#FEBE29` (10%) | Quadrant + Melange | 999 |
| 7 | [Stripe](brand-systems/07-stripe.jpg) | Diagonal Mesh, API Craft, Crisp Elevation | Ice Gray `#F6F9FC` | Deep Navy `#0A2540` | Blurple `#635BFF`, Cyan `#00D4FF` | Söhne + JetBrains Mono | 999 |
| 8 | [HQ](brand-systems/08-hq.jpg) | Infra Minimal, Spectrum Mark, CLI Native | Obsidian `#0B0B0E` | (white) | Indigo to Violet to Rose gradient | Inter + JetBrains Mono | 8 |
| 9 | [Whop](brand-systems/09-whop.jpg) | Vermilion Accent, High Contrast, Zero Gradients | Stone `#EAE8E3` / white | Charcoal `#141414` | Vermilion `#FA4616` (45%, the loudest) | Acid Grotesk + Inter | 9 |
| 10 | [Notion](brand-systems/10-notion.jpg) | Blank Page, Ink + Paper, Warm Black | Pure `#FFFFFF` | Warm Ink `#37352F` | Notion Blue `#0075DE` (4%) | Inter + serif | 6 |
| 11 | [Linear](brand-systems/11-linear.jpg) | Hairline 1px, Weight 510, Dark Native | Obsidian `#08090A` | Mercury `#F7F8F8` | Indigo `#5E6AD2` (10%) | Inter Var + Berkeley Mono | 7 |
| 12 | [Anthropic](brand-systems/12-anthropic.jpg) | Warm Paper, Editorial Serif, Bookish Calm | Cream `#FAF9F5` | Charcoal `#141413` | Terracotta `#D97757` (10%) | Lora + Poppins | 10 |

## What the 12 have in common (the rules to steal)

**Colour**
- **Four colours, one dominates.** Ratios run 45 to 62% canvas, 20 to 30% ink or panel, then two small roles. Notion goes furthest: 62 / 20 / 14 / 4.
- **The action colour is small.** Ramp calls it the "8% Yellow Rule". Notion's blue is 4%. Whop is the one exception: vermilion is the brand, at 45%.
- **Off-white and off-black, never pure.** 10 of 12 use a warm or tinted canvas (`#FCFBF5`, `#FAF9F5`, `#11100C`) instead of `#FFFFFF` or `#000000`. Only Notion makes pure white its canvas (its ink is a warm `#37352F`); Whop keeps white as its smallest share.
- **Primary buttons are often ink, not accent.** Wispr Flow, Lovable, Notion and Anthropic make the main button black and keep the accent for a second button or a highlight.
- **Gradients only when they are the brand.** Lovable's heart and HQ's spectrum mark are gradients; Whop's tag is literally "Zero Gradients". A gradient that isn't the logo is still an AI tell ([anti-slop.md](anti-slop.md)).

**Type**
- **A three-or-four-step scale:** display 52 to 68px, section 24 to 28px, body 14 to 16px, meta 11 to 13px. Nothing in between.
- **Display tracking is negative** (-0.02em for serifs, -0.04 to -0.05em for sans). **Meta tracking is positive** (+0.06 to +0.08em) and that meta line is usually mono and uppercase. This is the one place uppercase earns its keep: one small, consistent label style, not every heading.
- **Body line height 1.45 to 1.60.**
- **Weight sets the voice.** Quiet brands use 400 to 590 for display (Ramp 400, Mercury 420, Linear 590). Loud brands use 700 to 800 (Lovable, Stripe, Whop).
- **Pairings are a sans plus a serif or a mono.** Serif for warmth or editorial voice (Wispr Flow, Granola, Mercury, Anthropic); mono for builders and numbers (Linear, Stripe, HQ, Grok Build).
- **Money and data use tabular figures** (Ramp, Mercury).

**Shape and space**
- **A radius ladder, four steps:** small (4 to 8, tags and code) → control (6 to 14, inputs and buttons) → card (10 to 20) → pill (999). Square-ish buttons (7 to 10px) read as tools (Linear, Grok, Ramp, Whop); pill buttons read as friendly (Wispr, Mercury, Lovable, Granola, Stripe).
- **Spacing is always base 4:** 4, 8, 16, 24, 32, 48. Each brand leans on one step as its rhythm: 24 for dense tools (Linear, Ramp, Notion, Grok, HQ), 32 for calmer products (Wispr, Mercury, Granola, Stripe, Anthropic, Lovable, Whop).

## Contrast check (computed, not copied)

The cards print a ratio on some accents. Measured with the WCAG formula against white text:

| Accent | Card says | Measured, white text | Measured, near-black text | What it means |
| --- | --- | --- | --- | --- |
| Stripe Blurple `#635BFF` | 4.8:1 | 4.7:1 | 3.9:1 | White text passes AA |
| Whop Vermilion `#FA4616` | 4.1:1 | **3.5:1** | 5.2:1 | White text fails for body sizes; fine for large text (3:1) |
| Anthropic Terracotta `#D97757` | 3.4:1 | **3.1:1** | 5.9:1 | Large text or dark text only |
| Lovable Magenta `#FF0178` | | 3.8:1 | 4.8:1 | Dark text, or large white text |
| Ramp Yellow `#E4F222` | | 1.2:1 | 14.9:1 | Always dark text (as the card shows) |
| Granola Olive `#B2C248` | | 2.0:1 | 9.4:1 | Always dark text |
| Notion Blue `#0075DE` | AA | 4.6:1 | 4.0:1 | White text passes, barely |

Lesson: a brand accent is often a *fill*, not a text background for small text. Check before putting 14px white text on it.

## Brand DNA sliders

Each card ends with four sliders. The left and right labels change per brand, which is the point: they name the two or three tensions that define it. Positions below are 0 (left word) to 100 (right word), read off the cards.

| Brand | Slider 1 | Slider 2 | Slider 3 | Slider 4 |
| --- | --- | --- | --- | --- |
| Wispr Flow | **Quiet** 25 Loud | Corporate 92 **Human** | Dark 84 **Light** | Sharp 88 **Fluid** |
| Grok Build | **Quiet** 25 Loud | Playful 90 **Crafted** | **Dark** 12 Light | Cold 75 **Warm Dark** |
| Ramp | **Quiet** 22 Loud | Playful 88 **Institutional** | Dark 86 **Light** | Soft 84 **Clinical** |
| Mercury | **Quiet** 23 Loud | **Editorial** 33 Utilitarian | **Dark** 13 Light | Sharp 72 **Calm** |
| Lovable | Quiet 82 **Energetic** | Cold 78 **Warm** | Dark 75 **Light** | Sharp 88 **Rounded** |
| Granola | **Quiet** 28 Loud | Corporate 93 **Human** | Dark 88 **Light** | Sharp 80 **Soft** |
| Stripe | Quiet 64 **Expressive** | Playful 78 **Institutional** | Dark 74 **Light** | Soft 92 **Precise** |
| HQ | **Quiet** 35 Loud | Playful 86 **Technical** | **Dark** 16 Light | Soft 78 **Sharp** |
| Whop | Quiet 88 **Loud** | Corporate 82 **Street** | Dark 68 **Light** | Soft 78 **Sharp** |
| Notion | **Quiet** 16 Loud | **Minimal** 30 Dense | Dark 92 **Light** | Soft 54 Sharp |
| Linear | **Quiet** 20 Loud | Playful 92 **Engineered** | **Dark** 8 Light | Soft 86 **Sharp** |
| Anthropic | **Quiet** 22 Loud | **Editorial** 17 Techy | Dark 82 **Light** | **Soft** 36 Sharp |

**Pattern:** 10 of 12 sit on the Quiet side. Only Lovable and Whop are loud, and both commit fully (a gradient heart, a 45% vermilion). Loud works when the whole system is loud; a quiet system with one loud element reads as a mistake.

## Template: a brand card for any project

Use this before designing, and put the answers in the project's README or DESIGN.md:

```
Brand:            <name>
Three modes:      <dark> / <brand colour> / <light>      (where the logo has to work)
Colour system:    canvas <hex>  ·  ink <hex>  ·  role 3 <hex>  ·  action <hex>
Ratio:            <~50> · <~25> · <~15> · <≤10>
Type pairing:     <display family> + <body family> (+ <mono>)
Type scale:       display <px/weight/tracking> · section <...> · body <px/lh> · meta <px/tracking>
Buttons:          primary <ink or accent> · secondary · tertiary
Radius ladder:    small <4-8> · control <6-14> · card <10-20> · pill 999 (yes/no)
Spacing rhythm:   base 4, leaning on <24 or 32>
Three tags:       <three words a stranger would use>
DNA sliders:      <Quiet–Loud n> · <x–y n> · <Dark–Light n> · <Soft–Sharp n>
```

### Worked example: Forma (from [the redesign](../redesigns/forma-gym-companion/README.md))

```
Brand:            Forma
Three modes:      near-black / electric violet / volt lime
Colour system:    canvas #0C0A10 · ink #F5F2FF · violet #6D3DF5 · volt #D4FF3A
Ratio:            ~60 · 20 · 12 · 8   (lime only for progress and the one Start button)
Type pairing:     Archivo at 118% width + Onest
Type scale:       display 44-52px/800/-0.02em · section 24/800 · body 15-16/1.5 · meta 13/600
Buttons:          primary violet (lime on the violet session card) · raised · text
Radius ladder:    8 · 14 · 20-24 · 999 for chips
Spacing rhythm:   base 4, leaning on 16 and 24
Three tags:       Pip's Colours · Set Dots · One Big Button
DNA sliders:      Quiet–Loud 70 · Corporate–Playful 75 · Dark–Light 10 · Soft–Sharp 45
```

Compared against the cards, Forma sits nearest **Lovable** (energetic, rounded, a playful product) on a **Linear**-style dark canvas. Like Whop, it commits to loud, so the rule above applies: keep everything around the violet and lime quiet.
