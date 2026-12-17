"""Write post.html. Run: python3 tools/build.py && node tools/render.js 2 shots/after@2x.png

Every slab shares one recipe (size, thickness, lighting, edges, label), so the
graphic reads as one system. Only the colour set changes per layer.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Slab geometry (SVG units, SVG placed at x=900). 2:1 isometric.
CX, A, T = 350, 280, 36          # centre x, half-width, thickness
H = A // 2

# name, centre y, colours: top-left light, top-right shade, left side, right side, label colour
LAYERS = [
    ("eth", "Ethereum",          850, ("#3d6bff", "#1e46e0", "#1a3cc4", "#10288f"), "#ffffff"),
    ("zk",  "ADI Chain",         660, ("#3a4a8a", "#1f2a5c", "#1b2652", "#111a3a"), "#ffffff"),
    ("ent", "Enterprise Layer",  318, ("#ff8a3d", "#e9540a", "#cf4a07", "#9c3704"), "#ffffff"),
]


def pts(*p):
    return " ".join(f"{x},{y}" for x, y in p)


def rhombus(cy, inset=0):
    a, h = A - inset, H - inset / 2
    return pts((CX - a, cy), (CX, cy - h), (CX + a, cy), (CX, cy + h))


def slab(key, label, cy, cols, label_fill):
    light, shade, left, right = cols
    L, Tp, R, B = (CX - A, cy), (CX, cy - H), (CX + A, cy), (CX, cy + H)
    return f'''
    <defs>
      <linearGradient id="{key}-top" x1="{L[0]}" y1="{Tp[1]}" x2="{R[0]}" y2="{B[1]}" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="{light}"/><stop offset="1" stop-color="{shade}"/>
      </linearGradient>
      <linearGradient id="{key}-l" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="{left}"/><stop offset="1" stop-color="{right}"/>
      </linearGradient>
    </defs>
    <g>
      <polygon points="{pts(L, B, (CX, cy + H + T), (CX - A, cy + T))}" fill="url(#{key}-l)"/>
      <polygon points="{pts(B, R, (CX + A, cy + T), (CX, cy + H + T))}" fill="{right}"/>
      <polygon points="{pts(L, Tp, R, B)}" fill="url(#{key}-top)"/>
      <polyline points="{pts(L, Tp, R)}" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1"/>
      <polyline points="{pts(L, B, R)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.25"/>
      <polyline points="{pts((CX - A, cy + T), (CX, cy + H + T), (CX + A, cy + T))}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1"/>
      <g transform="translate({CX},{cy}) matrix(1,0.5,-1,0.5,0,0) rotate(-90)">
        <text class="xx" x="0" y="{H - 18}" font-size="40" letter-spacing="1.5" fill="{label_fill}" text-anchor="middle">{label}</text>
      </g>
    </g>'''


def cast_shadow(on_cy, opacity, blur, key):
    """Soft shadow of the slab above, falling on the top face of the slab at on_cy."""
    return f'''
    <clipPath id="clip-{key}"><polygon points="{rhombus(on_cy)}"/></clipPath>
    <g clip-path="url(#clip-{key})">
      <polygon points="{rhombus(on_cy + 18, 40)}" fill="#000" opacity="{opacity}" filter="url(#{blur})"/>
    </g>'''


eth, zk, ent = LAYERS

# Each layer's role, in the words a bank or fund would use.
ROLES = [
    (ent[2], "Compliance", ["Where institutions host", "regulated activity"], "#ff8a3d", "#f25a0a"),
    (zk[2],  "Execution",  ["ZKsync stack, Layer 2"], "#ffffff", "#8f9bbd"),
    (eth[2], "Settlement", ["Ethereum, Layer 1"],     "#ffffff", "#8f9bbd"),
]
callouts = "".join(f'''
  <line x1="{CX + A + 16}" y1="{cy}" x2="{CX + A + 62}" y2="{cy}" stroke="{line}" stroke-width="1.25"/>
  <circle cx="{CX + A + 16}" cy="{cy}" r="3.5" fill="{line}"/>
  <text class="x" x="{CX + A + 80}" y="{cy - 6}" font-size="42" font-weight="700" fill="{title_fill}">{title}</text>
  ''' + "".join(f'<text class="x" x="{CX + A + 80}" y="{cy + 34 + 38 * i}" font-size="32" font-weight="500" fill="#c3cbe0">{line_text}</text>' for i, line_text in enumerate(sub)) for cy, title, sub, title_fill, line in ROLES)
eth_cy, zk_cy, ent_cy = eth[2], zk[2], ent[2]

svg = f'''<svg class="stack" viewBox="0 0 1020 1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="b14" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="b28" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="28"/></filter>
    <filter id="b40" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="40"/></filter>
  </defs>

  <!-- ground shadow under the whole stack -->
  <ellipse cx="{CX}" cy="{eth_cy + H + T + 10}" rx="{A * 0.85:.0f}" ry="36" fill="#000" opacity=".35" filter="url(#b40)"/>
{slab(eth[0], eth[1], eth_cy, eth[3], eth[4])}
{slab(zk[0], zk[1], zk_cy, zk[3], zk[4])}

  <!-- drop guides from the floating layer to where it lands -->
  <g stroke="#f25a0a" stroke-width="1.25" stroke-dasharray="2 7" stroke-linecap="round" opacity=".9">
    <line x1="{CX - A}" y1="{ent_cy + T + 6}" x2="{CX - A}" y2="{zk_cy - 4}"/>
    <line x1="{CX + A}" y1="{ent_cy + T + 6}" x2="{CX + A}" y2="{zk_cy - 4}"/>
  </g>
{slab(ent[0], ent[1], ent_cy, ent[3], ent[4])}

{callouts}
</svg>'''

html = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>ADI Chain post, redesign</title>
<!-- Generated by tools/build.py. Edit that, not this. -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<!-- Stand-in only: Archivo at matching widths, used until Staff is installed or dropped in assets/fonts/. -->
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=block" rel="stylesheet">
<style>
  /* Brand type: Staff (R-Typography). XXX Condensed headline, XX Condensed labels, X Condensed short lines. */
  @font-face {{ font-family: "Staff XXX"; font-weight: 700;
    src: local("Staff XXX Condensed Bold"), url("assets/fonts/Staff-XXXCondensed-Bold.woff2") format("woff2"), url("assets/fonts/Staff-XXXCondensed-Bold.otf") format("opentype"); }}
  @font-face {{ font-family: "Staff XX"; font-weight: 700;
    src: local("Staff XX Condensed Bold"), url("assets/fonts/Staff-XXCondensed-Bold.woff2") format("woff2"), url("assets/fonts/Staff-XXCondensed-Bold.otf") format("opentype"); }}
  @font-face {{ font-family: "Staff X"; font-weight: 500;
    src: local("Staff X Condensed Medium"), url("assets/fonts/Staff-XCondensed-Medium.woff2") format("woff2"), url("assets/fonts/Staff-XCondensed-Medium.otf") format("opentype"); }}
  @font-face {{ font-family: "Staff X"; font-weight: 700;
    src: local("Staff X Condensed Bold"), url("assets/fonts/Staff-XCondensed-Bold.woff2") format("woff2"), url("assets/fonts/Staff-XCondensed-Bold.otf") format("opentype"); }}

  :root {{ --text: #f4f6fb; --muted: #9ba6c4; --orange: #f25a0a; }}
  .xxx {{ font-family: "Staff XXX", "Archivo", sans-serif; font-stretch: 62%; font-weight: 700; text-transform: uppercase; }}
  .xx  {{ font-family: "Staff XX",  "Archivo", sans-serif; font-stretch: 72%; font-weight: 700; text-transform: uppercase; }}
  .x   {{ font-family: "Staff X",   "Archivo", sans-serif; font-stretch: 84%; }}

  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{ width: 1920px; height: 1080px; overflow: hidden; }}
  body {{
    color: var(--text); position: relative;
    /* One smooth diagonal: brand navy top-left into near-black bottom-right. */
    background: linear-gradient(118deg, #0c2080 0%, #081758 22%, #060f38 46%, #050a1f 70%, #04060f 100%);
  }}

  .copy {{ position: absolute; left: 136px; top: 120px; width: 780px; height: 840px; display: flex; flex-direction: column; }}
  .logo {{ width: 184px; height: auto; display: block; }}

  h1 {{ white-space: nowrap; margin-top: 178px; font-size: 148px; line-height: .9; }}
  h1 em {{ font-style: normal; color: var(--orange); display: block; }}

  .sub {{ margin-top: 44px; font-size: 50px; line-height: 1.15; color: #dfe4f2; font-weight: 500; }}
  .sub b {{ color: var(--text); font-weight: 500; }}

  .cta {{ margin-top: auto; display: inline-flex; align-self: flex-start; align-items: center; gap: 16px;
          height: 88px; padding: 0 40px; border-radius: 44px; background: var(--orange); color: #fff;
          font-weight: 700; font-size: 40px; letter-spacing: .01em;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.28), 0 10px 24px -14px rgba(0,0,0,.6); }}

  svg.stack {{ position: absolute; left: 850px; top: 0; width: 1020px; height: 1080px; overflow: visible; }}
</style>
</head>
<body>
  <div class="copy">
    <img class="logo" src="assets/adi-logo.png" alt="ADI">
    <h1 class="xxx">Build for<em>institutional use.</em></h1>
    <p class="sub x">Compliance controls for regulated institutions.</p>
    <div class="cta x">docs.adi.foundation</div>
  </div>

  {svg}
</body>
</html>
'''

(ROOT / "post.html").write_text(html)
print("wrote", ROOT / "post.html")
