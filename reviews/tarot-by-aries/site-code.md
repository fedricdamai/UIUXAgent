# Kode situs tarotbyaries.com

Snapshot repo fedricdamai/tarotbyaries-site (branch main, commit 3a08b41), 2026-12-18. Halaman lain (ba-zi, harga, tarot-cinta, dll.) dibuat otomatis oleh tools/pages.py, jadi yang dimasukin cuma sumbernya. Cara build: `python3 -I tools/pages.py site tools/nav.html && python3 -I tools/stamp.py`.

## Daftar file

- `README.md`
- `CLAUDE.md`
- `tools/pages.py`
- `tools/nav.html`
- `tools/stamp.py`
- `tools/expire.py`
- `.github/workflows/expire-instagram.yml`
- `site/index.html`
- `site/404.html`
- `site/style.css`
- `site/base.css`
- `site/tokens.css`
- `site/fonts.css`
- `site/sw.js`
- `site/manifest.webmanifest`
- `site/_headers`
- `site/robots.txt`
- `site/sitemap.xml`
- `site/llms.txt`

## `README.md`

````markdown
# tarotbyaries-site

The website for Tarot by Aries, live at https://tarotbyaries.com.

## How it deploys

Cloudflare Pages watches the `main` branch. Every push to `main` goes live in about a minute.

Cloudflare Pages settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | (empty) |
| Build output directory | `site` |

## What is where

- `site/index.html`: the page
- `site/style.css`, `tokens.css`, `base.css`, `fonts.css`: styles
- `site/img/`: logos and event photos
- `site/og-image.jpg`: the picture shown when the link is shared
- `site/_headers`: keeps the `.pages.dev` address out of Google
- `site/robots.txt`, `site/sitemap.xml`: for search engines
- `site/sw.js`: offline cache. Change the version in `CACHE` when CSS changes.

To add a new page, also add its address to `site/sitemap.xml`.
````

## `CLAUDE.md`

````markdown
# tarotbyaries-site

Static website for Tarot by Aries, live at https://tarotbyaries.com. Files live in `site/`. Cloudflare Pages deploys every push to `main` in about a minute.

## SEO comes first

The owner's standing rule: good SEO is the priority, and every change must say what it does to SEO.

For every change, before or with the commit, tell the user:

- **SEO impact:** positive, neutral or negative, in one line, with the reason.
- If negative or risky: say so plainly first, give a safer alternative, and wait for the user's go-ahead before pushing.

Treat these as SEO risks that need a warning before pushing:

- Changing or removing a page's URL. Add a 301 in `site/_redirects` from the old URL to the new one.
- Changing the `<title>`, H1 or meta description of a page that already ranks. Check Search Console first.
- Removing text, headings or internal links.
- Adding `noindex`, editing `robots.txt`, `_headers` or the canonical link.
- Adding heavy images, fonts or scripts. Keep images in WebP under 100 KB, give every `img` a width, height and alt text, and lazy-load anything below the fold.
- Changing the schema.org JSON-LD in the page head. It must stay valid JSON.
- Hiding text, keyword stuffing, copied or mass AI-written content, or bought links: never do these.

## AEO and AI agents come with SEO

The site should be easy for AI answer engines (ChatGPT, Claude, Perplexity, Google AI Overviews) to quote, and easy for AI agents browsing on a user's behalf to act on.

- Keep `site/llms.txt` in sync with the site: services, how to book, key links. Update it whenever a service, link or page changes.
- Answers first: a question as a heading, then a first sentence that answers it on its own. Add new Q&A to the page AND to the `FAQPage` JSON-LD with the same words.
- Every action link has a name that says what it does. Short visible labels like "Whatsapp" get an `aria-label` that starts with the visible word, e.g. `Whatsapp: booking baca tarot dengan Aries`.
- Content must be in the HTML, not drawn by JavaScript. Agents and crawlers read the raw page.
- Don't block AI search or user-triggered agents in `robots.txt`, `_headers` or Cloudflare's AI crawl settings.
- No prices on the site, anywhere: pages, structured data, llms.txt or WhatsApp pre-filled text. The owner decided this on 16 Dec 2026. Where a price would go, link "Klik di Sini untuk Cek Harga" to the Drive pricelist (`DRIVE` in `tools/pages.py`). Names, durations and result times stay. Every other catalog and portfolio stays a page on the site, not a Drive link.
- Each change also gets an AEO impact line next to the SEO one.

## Checklist for a new page

- One target search per page, in the title (keyword first, then `| Tarot by Aries`), the H1 and the URL.
- Meta description in Indonesian, under 155 characters.
- Canonical link to its own `https://tarotbyaries.com/...` URL.
- Link to it from the homepage, and link back to the homepage.
- Add it to `site/sitemap.xml` with today's date as `lastmod`.
- End with the WhatsApp button, with a pre-filled first line that names the page (used for tracking).

## Layout rules

- One left edge. Headings, intros, lists, tables and CTAs share the 640px reading column. Do not centre text that runs 2+ lines. Only the homepage hero (logo, H1, 1-line tagline) and the footer stay centred.
- Gap size shows grouping: tight inside a group, wider between groups. An intro never touches the grid it introduces.
- On a card, the price sits on the same row as the button that buys it, and that button pre-fills the WhatsApp message with the item name.
- Full notes and the measuring method: `knowledge/alignment-and-proximity.md` in the UIUXAgent repo.

## Instagram posts with an end date

The "Terbaru dari Instagram" cards under the homepage event photos each carry `data-until="YYYY-MM-DD"`. On the day after that date (Jakarta time) a small inline script hides them, and the GitHub job `.github/workflows/expire-instagram.yml` runs `tools/expire.py` every night at 00:05 WIB to delete them from the code, along with their `img/ig-*.webp` images. To add one: save the cover as a 640x800 webp in `site/img/ig-<topic>.webp`, copy an existing `<li data-until=...>` line, and use our own card, never Instagram's embed script (it slows the page).

## Inner pages are generated

`/harga`, `/ba-zi`, `/tentang-aries` and `/jasa-tarot-event` come from `tools/pages.py`, with the shared navbar in `tools/nav.html`. Change packages, durations and page text there, not in the HTML, then run:

`python3 -I tools/pages.py site tools/nav.html && python3 -I tools/stamp.py`

Check `git diff` before committing: only the lines you meant to change should move. Keep `site/llms.txt` and the homepage FAQ in step with any service change.

## Before every commit that touches CSS

Run `python3 tools/stamp.py`. It adds a content hash to every stylesheet URL (`/style.css?v=...` and the `@import`s inside it). Browsers and the service worker cache CSS, and without a new version tag returning visitors get new HTML with an old stylesheet, which breaks the layout (the navbar showed as a bullet list once).

## Facts

- Write in Indonesian. Never invent prices, reviews, client names or numbers. Ask the user.
- No em-dashes in anything written for the user or on the site.
- After pushing, check that https://tarotbyaries.com shows the change.
- Strategy and roadmap: https://claude.ai/artifact/43dn377oQEt9Kx8NNLQwJj
````

## `tools/pages.py`

````python
# Builds harga.html, ba-zi.html, tentang-aries.html, jasa-tarot-event.html and ramalan-shio-2027.html (Dec 2026 pricelists).
# Run from the repo root: python3 -I tools/pages.py site tools/nav.html && python3 -I tools/stamp.py
import sys, json, urllib.parse
OUT=sys.argv[1]; NAV=open(sys.argv[2],encoding='utf-8').read()
SITE='https://tarotbyaries.com'
def wa(t): return 'https://wa.me/628982489010?text='+urllib.parse.quote(t)
DRIVE='https://drive.google.com/drive/folders/1-YWCnnAaaZpwC-bwHr7j6_1Nku-ycYYP?usp=sharing'
def cek(cls='btn btn--ghost cek'): return f'<a class="{cls}" href="{DRIVE}" target="_blank" rel="noopener">Klik di Sini untuk Cek Harga</a>'
def rp(n): return 'Rp '+f'{n:,}'.replace(',','.')
ORG={"@type":"Organization","@id":SITE+"/#org","name":"Tarot by Aries","url":SITE+"/"}
def shell(slug,title,desc,cur,crumb,h1,lead,body,graph,watext,dock_a=('Harga','/harga'),extra_hero=''):
    url=f'{SITE}/{slug}'; W=wa(watext)
    nav=NAV.replace('{WA}',W)
    for k in ['HOME','HARGA','BAZI','TENTANG','EVENT','SHIO']: nav=nav.replace('{CUR_'+k+'}',' aria-current="page"' if k==cur else '')
    graph=[{"@type":"WebPage","@id":url+"#webpage","url":url,"name":title,"description":desc,"inLanguage":"id-ID","isPartOf":{"@id":SITE+"/#website"},"about":{"@id":SITE+"/#org"},"dateModified":"2026-12-15"},
           {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Beranda","item":SITE+"/"},{"@type":"ListItem","position":2,"name":crumb,"item":url}]},ORG]+graph
    ld=json.dumps({"@context":"https://schema.org","@graph":graph},ensure_ascii=False,indent=2)
    return f'''<!doctype html>
<html lang="id" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#6B0000">
<meta name="color-scheme" content="light">
<meta property="og:site_name" content="Tarot by Aries">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="id_ID">
<meta property="og:image" content="{SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}/og-image.jpg">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="icon" href="/icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
<a class="skip" href="#main">Lewati ke isi</a>

{nav.strip()}

<main id="main">
  <section class="page-hero container">
    <ol class="crumbs" aria-label="Breadcrumb"><li><a href="/">Beranda</a></li><li aria-current="page">{crumb}</li></ol>
    <h1>{h1}</h1>
    <p class="lead">{lead}</p>{extra_hero}
  </section>
{body}
  <section class="sec sec--band cta">
    <div class="container">
      <h2>Siap booking?</h2>
      <p>Chat Aries di WhatsApp. Boleh konsultasi dulu soal paket yang cocok sebelum memilih.</p>
      <div class="actions"><a class="btn btn--primary" href="{W}">Chat WhatsApp Aries</a><a class="btn btn--ghost" href="/#tanya-jawab">Tanya jawab</a></div>
    </div>
  </section>
</main>
<nav class="dock" aria-label="Aksi cepat"><a class="btn btn--ghost" href="{dock_a[1]}">{dock_a[0]}</a><a class="btn btn--primary" href="{W}" aria-label="Whatsapp: booking dengan Aries">Whatsapp</a></nav>

<footer class="colophon">
  <div class="container colophon__grid">
    <a class="brand" href="/"><img class="logo" src="/img/logo-tarot-by-aries.webp" width="44" height="44" alt="">Tarot by Aries</a>
    <div>
      <div class="colophon__links">
        <a href="/harga">Harga</a>
        <a href="/ba-zi">Ba Zi</a>
        <a href="/tentang-aries">Tentang Aries</a>
        <a href="https://www.instagram.com/tarotbyaries/" aria-label="Instagram @tarotbyaries">Instagram</a>
      </div>
      <p>@tarotbyaries | Chinese Astrologer</p>
      <p>WhatsApp +62 898-2489-010 · Online se-Indonesia, tatap muka di Jakarta</p>
    </div>
  </div>
</footer>
<script>document.documentElement.classList.replace("no-js","js");if("serviceWorker"in navigator&&location.protocol==="https:"){{addEventListener("load",function(){{navigator.serviceWorker.register("/sw.js").catch(function(){{}})}})}}</script>
</body>
</html>
'''
def sec(id_,h2,inner,band=False):
    return f'''  <section class="sec{' sec--band' if band else ''}" id="{id_}" aria-labelledby="h-{id_}">
    <div class="container">
      <h2 id="h-{id_}">{h2}</h2>
      <div class="prose">
{inner}
      </div>
    </div>
  </section>
'''
def table(caption,head,rows,numcols):
    th=''.join(f'<th scope="col"{" class=\"num\"" if i in numcols else ""}>{h}</th>' for i,h in enumerate(head))
    trs=''
    for r in rows:
        tds=f'<th scope="row">{r[0]}</th>'+''.join(f'<td{" class=\"num\"" if i+1 in numcols else ""}>{c}</td>' for i,c in enumerate(r[1:]))
        trs+=f'          <tr>{tds}</tr>\n'
    return f'''        <div class="tablewrap"><table class="price">
          <caption>{caption}</caption>
          <thead><tr>{th}</tr></thead>
          <tbody>
{trs}          </tbody>
        </table></div>'''

# ---------------- HARGA ----------------

def cek(cls='btn btn--ghost cek'): return f'<a class="{cls}" href="{DRIVE}" target="_blank" rel="noopener">Klik di Sini untuk Cek Harga</a>'
pk=[('Love: Single','3 pertanyaan',268000,['Apakah saya akan bertemu seseorang dalam waktu dekat?','Kapan saya bisa bertemu orang ini?','Bagaimana proses saya bertemu orang ini?']),
    ('Love: Taken','3 pertanyaan',268000,['Bagaimana kondisi hubungan kamu dan pasangan?','Apakah ada orang ketiga dalam hubungan ini?','Apa yang perlu dilepaskan dari hubungan ini?']),
    ('Career: Paket A','3 pertanyaan',268000,['Apakah saya akan dapat pekerjaan dalam waktu dekat?','Bidang pekerjaan apa yang cocok, A atau B?','Apakah karier impian saya bisa terwujud?']),
    ('Career: Paket B','3 pertanyaan',268000,['Apakah pekerjaan saya sekarang sudah cocok?','Bagaimana potensi karier di kantor dan posisi ini?','Konflik apa yang bisa menghambat karier saya?']),
    ('Career: Paket C','3 pertanyaan + bonus',268000,['Apakah saya lebih cocok bekerja atau berbisnis?','Apa hambatan saya saat bekerja?','Apa hambatan saya jika berbisnis?','Bonus: bidang pekerjaan atau bisnis yang cocok']),
    ('Situationship (HTS): Complicated','7 pertanyaan',489000,['Bagaimana kondisi hubungan kamu dan si dia?','Apakah ada orang ketiga?','Apa potensi konflik ke depannya?','Apakah hubungan ini akan lebih serius?','Apa yang perlu dipertahankan, dan apa yang perlu dilepas?']),
    ('Love: Single','6 pertanyaan',529000,['Kapan dan bagaimana saya bertemu seseorang?','Bagaimana karakter orang ini?','Apakah orang baru atau sudah pernah kenal?','Bagaimana potensi hubungan dengan orang ini?']),
    ('Love: Mantan','7 pertanyaan',529000,['Bagaimana perasaan mantan terhadap hubungan kita, dan terhadap aku sekarang?','Apakah ada potensi balikan?','Apakah ada potensi orang ketiga?','Apa yang perlu aku lakukan, dan faktor luar apa yang berpengaruh?']),
    ('Love: Taken','7 pertanyaan',529000,['Kondisi hubungan, orang ketiga, apa yang dilepas dan dipertahankan','Apakah hubungan ini worth diperjuangkan?','Apakah akan sampai ke jenjang lebih serius?','Potensi konflik ke depannya'])]
pkgs='\n'.join(f'''        <li class="pkg"><h3>{n}</h3><p class="pkg__meta">{q} · urgent, hasil maks. 3&nbsp;hari&nbsp;kerja</p><ul>{''.join(f"<li>{x}</li>" for x in qs)}</ul><div class="pkg__foot">{cek('pkg__cek')}<a class="btn btn--primary pkg__btn" href="{wa(f'Halo kak, aku mau pesan paket {n} ({q}).')}" aria-label="Pesan paket {n} lewat WhatsApp">Pesan</a></div></li>''' for n,q,p,qs in pk)
harga_body = sec('kecepatan','Pilih kecepatan hasil',
  '        <div class="bzsesi">\n          <p class="bzsesi__cap">Untuk reading lewat chat dan voice note</p>\n          <ul class="bzsesi__opts">\n'+'\n'.join(f'            <li><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><span><b>{t}</b><span class="bzpt__d">{d}</span></span></li>' for h,t,d in [('常','Reguler','Hasil maksimal 14 hari kerja.'),('急','Urgent','Hasil maksimal 3 hari kerja.'),('即','Instant','Hasil langsung, atau maksimal 24 jam kerja.')])+'\n          </ul>\n          '+cek()+'\n        </div>'+'''
        <p class="note">Hari kerja Tarot by Aries: Senin, Rabu, Kamis dan Jumat. Selasa, Sabtu dan Minggu hanya menerima booking antrean. Deposit instant tidak bisa dikembalikan, tapi bisa disimpan dan dipakai kapan saja.</p>''') \
+ f'''  <section class="sec sec--band" id="paket" aria-labelledby="h-paket">
    <div class="container">
      <h2 id="h-paket">Paket tarot per topik</h2>
      <div class="prose">
        <p>Paket berisi pertanyaan yang sudah disusun untuk satu topik. Semua paket berstatus urgent, hasilnya lewat WhatsApp chat. Lihat juga panduan <a href="/tarot-cinta">tarot cinta</a> dan <a href="/tarot-karier">tarot karier</a>.</p>
        <ul class="pkgs">
{pkgs}
        </ul>
        <p class="note">Bisa tambah pertanyaan atau minta hasil dalam bentuk PDF. Mau dijadikan instant? Infokan ke admin.</p>
      </div>
    </div>
  </section>
''' \
+ sec('per-pertanyaan','Tarot per pertanyaan',
  '        <h3>Short reading</h3>\n        <p>Untuk pertanyaan validasi, ya atau tidak, dengan sedikit penjelasan. Tanpa sesi diskusi.</p>\n'+
  '        <ul><li>1 kartu</li><li>2 kartu</li><li>3-5 kartu</li></ul>'+
  '\n        <p>Semakin banyak kartu yang dibuka, semakin detail hasilnya.</p>\n        <h3>Long reading lewat chat atau voice note</h3>\n'+
  '''
        <ul>
          <li><b>Interactive:</b> setelah hasil keluar, kamu bisa diskusi dan bertanya ke Aries tanpa batas waktu. Tidak ada biaya tambahan, kecuali perlu membuka set kartu baru, dan itu selalu dengan persetujuanmu.</li>
          <li><b>Non-interactive:</b> hasil tanpa sesi diskusi. Bisa upgrade ke interactive setelah hasil keluar.</li>
        </ul>
        <p>'''+cek()+'''</p>''') \
+ sec('sesi-langsung','Voice call, video call dan tatap muka',
  table('Pertanyaan tidak terbatas selama durasi sesi',['Sesi','Durasi'],[
    ['Tarot lewat voice call','Per 10 menit'],
    ['Tarot lewat video call','Per 30 menit'],
    ['All in lewat video call: Ba Zi, tarot, aura, spiritual vision','Per 30 menit'],
    ['Tarot tatap muka','Per 30 menit'],
    ['All in tatap muka: Ba Zi, tarot, aura, spiritual vision','Per 30 menit']],[1])+'\n        <p>'+cek()+'</p>'+'''
        <ul class="note">
          <li><b>Bisa ditambah:</b> voice call kelipatan 10 menit, video call dan tatap muka kelipatan 30 menit. Harga dihitung per blok waktu.</li>
          <li>Hasil tidak bisa ditanyakan atau dikonfirmasi di luar sesi.</li>
          <li>Tatap muka hanya di tempat umum seperti kafe, tidak di rumah pribadi. Harga untuk 1 orang. <a href="/tarot-jakarta">Info sesi tatap muka di Jakarta</a>.</li>
          <li>Gratis transport untuk area Pluit, Jakarta Utara. Di luar Pluit, biaya transport mengikuti tarif GrabCar atau GoCar pulang pergi dari Pluit.</li>
          <li>Biaya booking tempat serta makanan dan minuman selama sesi ditanggung klien.</li>
        </ul>''',band=True) \
+ sec('ba-zi','Ba Zi','''        <p>Ba Zi reading by Aries selalu paket all in: Ba Zi, tarot, baca aura dan spiritual vision, sudah termasuk catatan kias yang ditulis tangan.</p>
'''+table('Paket all in',['Sesi','Durasi'],[['Video call','Per 30 menit'],['Tatap muka','Per 30 menit']],[1])+'\n        <p>'+cek()+'</p>'+'''
        <p><a href="/ba-zi">Lihat apa saja yang dibahas di sesi Ba Zi</a></p>''') \
+ sec('aura','Baca aura dan buka aura','''        <ul>
          <li><b>Baca aura:</b> mulai seikhlasnya, tanpa minimal. Mau hasil lebih cepat? Ada paket lain sesuai durasi.</li>
          <li><b>Buka aura:</b> mulai seikhlasnya. Wajib baca aura dulu.</li>
        </ul>
        <p>Dari hasil baca aura, Aries bisa menyarankan apakah aura perlu dibuka, dan paket terapi apa yang sesuai. Buka aura bukan ilmu hitam, boleh untuk semua agama, dan tanpa efek samping. Karena itu hasilnya juga tidak instan. <a href="/buka-aura">Selengkapnya soal baca dan buka aura</a>.</p>''',band=True) \
+ sec('lainnya','Layanan lain','''        <p>Harga layanan berikut lewat WhatsApp:</p>
        <ul>
          <li>Fengshui analysis</li>
          <li>Beauty fengshui</li>
          <li>Past life reading</li>
          <li>Spiritual gift reading</li>
          <li>Konsultasi tanggal dan bulan baik (Tong Shu)</li>
        </ul>
        <p>Ada juga promo tarot seikhlasnya lewat <a href="https://wa.me/message/D5Y35VQM54VCG1">WhatsApp Team Aries</a>.</p>''')
offers=[("Short reading 1 kartu, reguler",15000),("Long reading interactive, reguler",52000),("Paket Love Single 3 pertanyaan",268000),("Paket Career A",268000),("Paket Situationship Complicated",489000),("Paket Love Mantan 7 pertanyaan",529000),("Tarot voice call 10 menit",185000),("Tarot video call 30 menit",480000),("Tarot tatap muka 30 menit",500000),("Ba Zi all in video call 30 menit",650000),("Ba Zi all in tatap muka 30 menit",850000)]
harga_graph=[{"@type":"OfferCatalog","name":"Daftar harga Tarot by Aries","url":SITE+"/harga","itemListElement":[{"@type":"Offer","name":n,"price":str(p),"priceCurrency":"IDR","seller":{"@id":SITE+"/#org"},"areaServed":{"@type":"Country","name":"Indonesia"}} for n,p in offers]}]
jump='''
    <ul class="jump"><li><a href="#paket">Paket topik</a></li><li><a href="#per-pertanyaan">Per pertanyaan</a></li><li><a href="#sesi-langsung">Call dan tatap muka</a></li><li><a href="#ba-zi">Ba Zi</a></li><li><a href="#aura">Aura</a></li></ul>
    <p class="updated">'''+cek('btn btn--primary cek')+'''</p>'''
open(OUT+'/harga.html','w',encoding='utf-8').write(shell('harga','Harga Baca Tarot Online, Ba Zi dan Buka Aura | Tarot by Aries',
 'Layanan Tarot by Aries: paket tarot cinta dan karier, tarot per pertanyaan, voice call, video call, tatap muka dan Ba Zi, lengkap dengan durasinya.',
 'HARGA','Harga','Harga Baca Tarot, Ba Zi, Baca Aura &amp; Buka Aura','Dari Tarot Reading, sampai Buka Aura, dari masalah percintaan sampai yang rumit sekalipun! Online se-Indonesia, maupun tatap muka dan ketemuan di Jakarta.',
 harga_body,[],'Halo kak, aku dari website tarotbyaries.com. Mau booking tarot/bazi/baca/buka aura, boleh dibantu pilih paketnya?',dock_a=('Paket','#paket'),extra_hero=jump))

# ---------------- BA ZI ----------------
bazi_points=[('性','Karakter','Bakat alami dan kharisma.',0),('冲','Kias ciong','Mitigasi risiko, solusi benturan energi dan langkah menetralisir.',1),('财','Aktivasi rezeki','Memicu bintang kemakmuran dan memilih sumber profit.',1),('业','Pekerjaan','Bidang pekerjaan yang paling cocok.',0),('方','Arah dan warna','Warna dan arah keberuntungan, elemen pendukung dan feng shui.',0),('肖','Shio pendukung','Shio yang mendukung kamu.',0),('缘','Jodoh','Navigasi jodoh, pernikahan dan harmoni hubungan.',0),('运','Timeline','Kapan periode emas karier, keuangan dan asmara.',0)]
bz_pts='        <ul class="bzpts">\n'+'\n'.join(f'          <li class="bzpt{" bzpt--focus" if fo else ""}"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><span class="bzpt__txt"><b>{n}</b>'+(' <span class="bzpt__tag">Fokus utama</span>' if fo else '')+f'<span class="bzpt__d">{d}</span></span></li>' for h,n,d,fo in bazi_points)+'\n        </ul>'
bazi_faq=[("Apa itu Ba Zi?","Ba Zi (八字, delapan karakter) adalah astrologi Tionghoa yang membaca peta kelahiran dari tahun, bulan, tanggal dan jam lahir seseorang."),
          ("Apa bedanya Ba Zi dan shio?","Shio hanya melihat tahun lahir. Ba Zi membaca empat pilar sekaligus, yaitu tahun, bulan, hari dan jam lahir, sehingga hasilnya lebih personal."),
          ("Apa yang perlu disiapkan untuk sesi Ba Zi?","Tanggal, bulan, tahun dan jam lahir kamu. Semakin tepat jam lahirnya, semakin akurat bacaannya."),
          ("Berapa harga Ba Zi reading di Tarot by Aries?","Harga ada di <a href=\""+DRIVE+"\" target=\"_blank\" rel=\"noopener\">pricelist Tarot by Aries</a>. Sesinya per 30 menit lewat video call atau tatap muka di Jakarta, dan bisa ditambah kelipatan 30 menit. Sesi sudah termasuk tarot, baca aura, spiritual vision dan catatan kias tulisan tangan."),
          ("Apakah Ba Zi bisa online?","Bisa, lewat video call dari mana pun di Indonesia. Catatan kias dikirim sebagai hasil scan tulisan tangan.")]
# Ba Zi interactive: shio check, four pillars
CNY_DATES="01300217020601260214020401240211013102190208012702150205012502130202012202100129021702060127021402030124021201310218020801280215020501250213020201210209013002170206012702150203012302110131021802070128021602050125021302020220020901290217020601270215020401230210013102190207012802160205012402120201012202090129021802070126021402030123021001310219020801280216020501250212020101220210012902170206012602130203"
bz_cek='''        <p>Isi tanggal lahirmu untuk melihat shio, elemen dan status shio kamu di tahun Kambing Api 2027.</p>
        <form class="bzcek" id="bzcek" novalidate>
          <label for="bz-tgl">Tanggal lahir</label>
          <div class="bzcek__row"><input type="date" id="bz-tgl" min="1930-01-01" max="2030-12-31" required><button class="btn btn--primary" type="submit">Cek shio</button></div>
        </form>
        <div class="bzres" id="bzres" aria-live="polite" hidden></div>
        <noscript><p>Fitur ini butuh JavaScript. Lihat daftar lengkap di <a href="/ramalan-shio-2027">ramalan shio 2027</a>.</p></noscript>
<script>
(function(){
  var D="'''+CNY_DATES+'''",S=["Tikus","Kerbau","Macan","Kelinci","Naga","Ular","Kuda","Kambing","Monyet","Ayam","Anjing","Babi"],
  E=["Kayu","Kayu","Api","Api","Tanah","Tanah","Logam","Logam","Air","Air"],
  V={Tikus:"Hoki",Macan:"Hoki",Naga:"Hoki",Kuda:"Hoki",Monyet:"Hoki",Anjing:"Hoki",Kelinci:"Hati-hati",Ayam:"Hati-hati",Ular:"Hati-hati",Babi:"Hati-hati",Kerbau:"Ciong",Kambing:"Ciong"},
  T={"Hoki":"ok","Hati-hati":"mix","Ciong":"warn"},
  W="https://wa.me/628982489010?text=";
  var f=document.getElementById("bzcek"),r=document.getElementById("bzres");
  f.addEventListener("submit",function(e){e.preventDefault();var v=document.getElementById("bz-tgl").value;if(!v)return;
    var p=v.split("-"),y=+p[0],md=p[1]+p[2];if(y<1930||y>2030)return;
    var i=(y-1930)*4,c=D.substr(i,4),sy=md<c?y-1:y,s=S[(sy-4)%12],el=E[(sy-4)%10],st=V[s];
    var near=(p[1]==="01"||p[1]==="02");
    var msg="Halo kak, aku Shio "+s+" "+el+" (lahir "+v.split("-").reverse().join("-")+"). Mau Ba Zi reading.";
    r.innerHTML="<p class='bzres__big'>Shio <b>"+s+" "+el+"</b></p><p><span class='shio__tag shio__tag--"+T[st]+"'>"+st+"</span> di tahun Kambing Api 2027. <a href='/ramalan-shio-2027#shio-"+s.toLowerCase()+"'>Baca ramalan Shio "+s+" 2027</a></p>"+
      (near?"<p class='note'>Kamu lahir di Januari atau Februari. Shio di atas dihitung dari Imlek. Dalam Ba Zi, tahun dihitung dari Li Chun (sekitar 4 Februari), jadi hasilnya bisa berbeda. Aries mengeceknya di sesi.</p>":"")+
      "<p>Shio hanya membaca tahun lahir. Ba Zi membaca tahun, bulan, hari dan jam lahirmu.</p><p><a class='btn btn--primary' href='"+W+encodeURIComponent(msg)+"'>Booking Ba Zi untuk chart lengkap</a></p>";
    r.hidden=false;});
})();
</script>'''
pilar=[("年","Tahun","Akar keluarga, leluhur dan lingkungan sosialmu."),("月","Bulan","Orang tua, karier dan masa muda."),("日","Hari","Dirimu sendiri (Day Master) dan pasangan."),("時","Jam","Anak, cita-cita dan masa tua.")]
bz_pilar='        <p>Ba Zi berarti delapan karakter: empat pilar, masing-masing berisi dua karakter. Tap tiap pilar untuk melihat apa yang dibacanya.</p>\n        <div class="pilar">\n'+'\n'.join(f'          <details class="pilar__i"><summary><span class="pilar__han" lang="zh" aria-hidden="true">{h}</span><span class="pilar__n">Pilar {n}</span></summary><p>{d}</p></details>' for h,n,d in pilar)+'\n        </div>\n        <p>Karena itu jam lahir penting. Tanpa jam lahir, satu pilar hilang dan bacaannya kurang lengkap.</p>\n        <h3>Contoh chart Ba Zi dari sesi Aries</h3>\n        <figure class="chart"><a href="/img/contoh-chart-bazi.webp" target="_blank" rel="noopener"><picture><source media="(max-width: 40rem)" srcset="/img/contoh-chart-bazi-m.webp" width="794" height="636"><img src="/img/contoh-chart-bazi.webp" width="1200" height="636" alt="Contoh chart Ba Zi: empat pilar jam, hari, bulan dan tahun terlihat jelas, bagian hasil lainnya diblur" loading="lazy" decoding="async"></picture></a><figcaption>Selain empat pilar, chart kamu juga memuat arah hoki dan arah yang perlu dihindari, Noble People (gui ren), Peach Blossom, Life Star, Gua feng shui dan Qi Men Destiny Palace. Bagian itu diblur di contoh ini, dan dijelaskan Aries di sesi.</figcaption></figure>'
bazi_body = sec('dibahas','Yang dibahas dalam sesi Ba Zi',bz_pts+'\n        <p class="bzpts__go"><a class="btn btn--primary" href="#harga">Lihat Harga Ba Zi Reading</a></p>\n        <p>Bacaan Ba Zi by Aries berlapis dan dalam. Fokusnya aktivasi rezeki dan mitigasi risiko lewat bintang Ba Zi pribadimu, bukan sekadar ramalan umum.</p>\n        <p>Mau gambaran umum dulu? Baca <a href="/ramalan-shio-2027">ramalan shio 2027</a> untuk 12 shio di tahun Kambing Api.</p>') \
+ sec('sesi','Seperti apa sesi Ba&nbsp;Zi dengan Aries?',
 '        <p>Kreator <b>@yudistardhana</b> mencoba dibaca Ba Zi untuk pertama kali. Tonton sesinya bersama Aries, dari chart kelahiran di layar sampai penjelasan shio Kambing Kayu miliknya.</p>\n'
 '        <figure class="vid"><video controls playsinline preload="none" width="720" height="1280" poster="/img/sesi-bazi-yudistardhana-poster.webp" aria-label="Sesi Ba Zi Aries bersama kreator yudistardhana"><source src="/video/sesi-bazi-yudistardhana.mp4" type="video/mp4"></video><figcaption>Video oleh @yudistardhana</figcaption></figure>',band=True) \
+ sec('harga','Sesi Ba Zi reading','''        <div class="bzsesi">
          <p class="bzsesi__cap">Paket all in, satu sesi</p>
          <ul class="bzsesi__opts">
            <li><span class="bzpt__han" lang="zh" aria-hidden="true">视</span><span><b>Video call</b><span class="bzpt__d">Per 30 menit. Online dari kota mana pun.</span></span></li>
            <li><span class="bzpt__han" lang="zh" aria-hidden="true">面</span><span><b>Tatap muka di Jakarta</b><span class="bzpt__d">Per 30 menit. Di tempat umum seperti kafe.</span></span></li>
          </ul>
          <p class="bzsesi__inc">Sudah termasuk</p>
          <ul class="chips"><li>Ba Zi</li><li>Tarot</li><li>Baca Aura</li><li>Spiritual Vision</li><li>Catatan kias tulisan tangan</li></ul>
          <p>'''+cek()+'''</p>
        </div>
        <ul class="note">
          <li><b>Bisa ditambah</b> kelipatan 30 menit. Harga dihitung per blok waktu.</li>
          <li>Pertanyaan tidak terbatas selama durasi sesi. Hasil tidak bisa dikonfirmasi di luar sesi.</li>
          <li>Tatap muka hanya di tempat umum seperti kafe, tidak di rumah pribadi. Gratis transport untuk area Pluit, Jakarta Utara; di luar Pluit mengikuti tarif GrabCar atau GoCar pulang pergi.</li>
          <li>Biaya booking tempat serta makanan dan minuman ditanggung klien. Harga untuk 1 orang.</li>
        </ul>
        <p><a href="/harga">Lihat semua harga</a></p>''') \
+ sec('kias','Catatan kias, ditulis tangan untuk chart kamu','''        <p>Setiap sesi Ba Zi termasuk catatan kias yang ditulis tangan sesuai hasil bacaan. Kias bukan hanya donasi, ada banyak jenisnya. Catatan menjelaskan:</p>
        <ul>
          <li>Jenis kias yang perlu dilakukan</li>
          <li>Atas nama siapa</li>
          <li>Frekuensinya: per hari, minggu, bulan atau tahun, dan berapa kali</li>
          <li>Jam dan detail lainnya</li>
        </ul>
        <figure class="kias__fig"><img src="/img/contoh-catatan-kias.webp" width="583" height="992" loading="lazy" decoding="async" alt="Contoh catatan kias Ba Zi tulisan tangan Aries: daftar donasi dengan frekuensi per hari, bulan dan tahun, kias untuk bisnis dan nama pendukung. Detail sengaja diburamkan."><figcaption>Contoh catatan kias. Detail sengaja diburamkan, isi catatan berbeda untuk setiap orang.</figcaption></figure>
        <p class="note">Video call: kamu mendapat hasil scan catatan tulisan tangan. Tatap muka: kertas catatan aslinya bisa dibawa pulang.</p>''',band=True) \
+ sec('cek-shio','Cek shio dan elemenmu',bz_cek) \
+ sec('empat-pilar','Empat pilar Ba Zi',bz_pilar,band=True) \
+ sec('tanya-jawab-ba-zi','Tanya jawab seputar Ba Zi','        <ul class="svc faq faq--acc">\n'+'\n'.join(f'          <li><details><summary><h3>{q}</h3></summary><p>{a}</p></details></li>' for q,a in bazi_faq)+'\n        </ul>')
bazi_graph=[{"@type":"VideoObject","name":"Pertama kali dibaca Ba Zi: sesi @yudistardhana bersama Aries","description":"Kreator yudistardhana mencoba dibaca Ba Zi untuk pertama kali bersama Aries dari Tarot by Aries.","thumbnailUrl":SITE+"/img/sesi-bazi-yudistardhana-poster.webp","contentUrl":SITE+"/video/sesi-bazi-yudistardhana.mp4","uploadDate":"2026-12-16","duration":"PT1M19S","inLanguage":"id-ID","embedUrl":SITE+"/ba-zi#sesi"},
            {"@type":"Service","name":"Ba Zi Reading (Astrologi Tionghoa)","serviceType":"Chinese astrology","provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"Country","name":"Indonesia"},"url":SITE+"/ba-zi"},
            {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in bazi_faq]}]
open(OUT+'/ba-zi.html','w',encoding='utf-8').write(shell('ba-zi','Baca Ba Zi Online, Astrologi Tionghoa | Tarot by Aries',
 'Ba Zi Reading by Aries, Chinese astrologer bersertifikat: mitigasi risiko, aktivasi rezeki, jodoh dan karier. Online dan tatap muka di Jakarta.',
 'BAZI','Ba Zi','Baca Ba Zi online, astrologi Tionghoa <span lang="zh">八字</span>','Ba Zi membaca peta kelahiranmu dari tahun, bulan, tanggal dan jam lahir. Aries fokus pada mitigasi risiko dan aktivasi rezeki.',
 bazi_body,bazi_graph,'Halo kak, aku dari website tarotbyaries.com. Mau booking tarot/bazi/baca/buka aura, boleh dibantu pilih paketnya?'))

# ---------------- TENTANG ----------------
certs=[('Chinese Astrology Diploma, with Distinction','Centre of Excellence','1 Desember 2024','150 jam CPD'),
       ('Energy Psychology &amp; Holistic Healing','Metanoia','Agustus 2024','Online training'),
       ('Healing the Inner Child','Metanoia','Agustus 2024','Program 5 minggu'),
       ('Magic in the Middle Ages','Universitat de Barcelona lewat Coursera','9 Agustus 2024','Kursus online')]
cert_img=[('sertifikat-chinese-astrology-diploma',900,1311),('sertifikat-energy-psychology',640,480),('sertifikat-healing-inner-child',640,480),('sertifikat-magic-middle-ages',900,693)]
tentang_cara=[('法','Metode terpadu','Tradisi metafisika Tionghoa digabung dengan pendekatan konsultasi psikologis.'),
              ('解','Fokus ke solusi','Setiap bacaan berakhir di langkah mitigasi yang bisa langsung kamu jalankan.'),
              ('言','Bahasa yang menenangkan','Public speaker. Hasil dijelaskan dengan diksi yang jelas, supaya mudah dicerna tanpa keresahan berlebih.'),
              ('密','Privasi dijaga','Data dan isi konsultasi klien dirahasiakan.')]
tentang_faq=[("Siapa Aries dari Tarot by Aries?","Aries adalah Certified Chinese Astrologer dan Tarot Reader yang praktik sejak 2015, dengan spesialisasi spiritualisme dalam metafisika Tionghoa. Aries membaca Tarot, Ba Zi dan aura, lalu memberi langkah yang bisa langsung dijalankan."),
             ("Apa sertifikasi Aries?","Aries meraih Chinese Astrology Diploma with Distinction dari Centre of Excellence (150 jam CPD), plus pelatihan Energy Psychology dan Healing the Inner Child dari Metanoia."),
             ("Siapa saja klien Aries?","Klien Aries datang dari banyak latar: mahasiswa, influencer, sampai pebisnis. Aries juga membuka tarot booth untuk event dan brand."),
             ("Apakah sesi dengan Aries bisa online?","Bisa. Sesi online lewat video call atau voice call dari kota mana pun, atau tatap muka di Jakarta. Ada sesi interaktif dua arah dan instant reading untuk kebutuhan cepat.")]
tentang_body = sec('cara','Cara Aries membaca','        <ul class="bzpts">\n'+'\n'.join(f'          <li class="bzpt"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><div><b>{t}</b><span class="bzpt__d">{d}</span></div></li>' for h,t,d in tentang_cara)+'\n        </ul>\n        <p>Kliennya datang dari banyak latar: mahasiswa, influencer, sampai pebisnis. Sesinya bisa <b>interaktif dua arah</b>, atau <b>instant reading</b> untuk kebutuhan cepat.</p>\n        <p>Mulai dari <a href="/ba-zi">Ba Zi reading</a> atau lihat <a href="/harga">pilihan paket</a>.</p>') \
+ sec('sertifikasi','Sertifikasi','        <ul class="certs">\n'+'\n'.join(f'          <li><a href="/img/{f}.webp" target="_blank" rel="noopener"><img src="/img/{f}.webp" width="{w}" height="{h}" loading="lazy" decoding="async" alt="Sertifikat {c} dari {i}, {d}"></a><b>{c}</b><span>{i} · {d}'+(f' · {n}' if n else '')+'</span></li>' for (c,i,d,n),(f,w,h) in zip(certs,cert_img))+'\n        </ul>',band=True) \
+ sec('media','Di media dan event','''        <ul>
          <li><a href="https://jurnalpost.com/tarot-by-aries-kombinasi-psikologi-dan-public-speaking-dalam-dunia-tarot/63578">Jurnal Post: Tarot by Aries, Kombinasi Psikologi dan Public Speaking dalam Dunia Tarot</a></li>
          <li><a href="https://www.metrotvnews.com/read/kBVCMD2P-svarna-kartini-2026-sukses-digelar-soroti-kekuatan-dan-perjalanan-perempuan-modern">Metro TV News: Svarna Kartini 2026 Sukses Digelar</a></li>
          <li><a href="https://www.medcom.id/gaya/community/Zke1Yrvk-tarot-kian-dilirik-perempuan-modern-jadi-ruang-refleksi-di-tengah-tekanan-hidup">Medcom.id: Tarot Kian Dilirik Perempuan Modern</a></li>
        </ul>
        <p>Aries juga membuka tarot booth untuk event dan brand seperti Metro TV, Plaza Senayan, Tuku Coffee, Jakarta X Beauty, Azarine dan Realco. <a href="/jasa-tarot-event">Lihat jasa tarot event</a>.</p>''') \
+ sec('tanya-jawab-aries','Tanya jawab tentang Aries','        <ul class="svc faq faq--acc">\n'+'\n'.join(f'          <li><details><summary><h3>{q}</h3></summary><p>{a}</p></details></li>' for q,a in tentang_faq)+'\n        </ul>',band=True)
person={"@type":"Person","@id":SITE+"/#aries","name":"Aries","jobTitle":"Tarot reader dan Chinese astrologer","worksFor":{"@id":SITE+"/#org"},"url":SITE+"/tentang-aries","knowsAbout":["Tarot","Ba Zi","Astrologi Tionghoa","Feng shui","Energy psychology"],"sameAs":["https://www.instagram.com/tarotbyaries/"],
        "hasCredential":[{"@type":"EducationalOccupationalCredential","name":c.replace('&amp;','&'),"credentialCategory":"certificate","recognizedBy":{"@type":"Organization","name":i}} for c,i,d,n in certs]}
open(OUT+'/tentang-aries.html','w',encoding='utf-8').write(shell('tentang-aries','Tentang Aries, Tarot Reader dan Chinese Astrologer | Tarot by Aries',
 'Aries, Certified Chinese Astrologer dan Tarot Reader sejak 2015. Diploma Chinese Astrology with Distinction, diliput Metro TV News dan Medcom.',
 'TENTANG','Tentang Aries','Tentang Aries','Certified Chinese Astrologer dan Tarot Reader sejak 2015. Aries membaca Tarot dan Ba Zi untuk mahasiswa, influencer sampai pebisnis, lalu memberi langkah yang bisa langsung dijalankan.',
 tentang_body,[person,{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in tentang_faq]}],'Halo kak, aku dari website tarotbyaries.com. Mau booking tarot/bazi/baca/buka aura, boleh dibantu pilih paketnya?'))
print('ok')

# ---------------- EVENT ----------------
idx=open(OUT+'/index.html',encoding='utf-8').read()
wall=idx[idx.index('<ul class="wall">'):idx.index('</ul>',idx.index('<ul class="wall">'))+5]
strip=idx[idx.index('<ul class="strip"'):idx.index('</ul>',idx.index('<ul class="strip"'))+5].replace('class="strip" id="strip" tabindex="0" aria-label="Foto event, geser ke samping"','class="strip strip--grid" aria-label="Foto event"')
ev_services=[('Tarot reading','bacaan kartu singkat untuk tamu, satu per satu.'),('Aura reading','membaca kondisi aura tamu.'),('Beauty feng shui','feng shui untuk kecantikan dan penampilan, cocok untuk brand beauty.'),('Face reading','membaca karakter dari bentuk wajah, tradisi metafisika Tionghoa.'),('Numerology','makna angka dari tanggal lahir atau nama.'),('Tea leaf reading','membaca pola daun teh di dasar cangkir.'),('Oracle reading','bacaan kartu oracle yang lebih lembut dan reflektif.')]
ev_types=[('Launching dan aktivasi brand beauty','Somethinc, Azarine, LashBoss, Saff &amp; Co. dan Jakarta X Beauty'),('Event mall','Plaza Senayan dan Grand Indonesia'),('Acara korporat dan otomotif','BMW, Mercedes-Benz, DBS, Indosat dan Bisnis Indonesia'),('Media','Metro TV dan YouTube'),('F&amp;B, hotel dan properti','Tuku Coffee, Fore Coffee, Haidilao, Hotel Mulia Senayan dan Realco')]
ev_recap=[('https://www.instagram.com/reel/DbCzYVSTpld/','recap-metro-tv.webp','Tarot by Aries di Metro TV','Liputan Metro TV tentang Festival Svarna Kartini, tempat Tarot by Aries hadir'),
          ('https://www.instagram.com/reel/Dg9NAfdTMuY/','recap-youtube.webp','The Tarot Room untuk YouTube Creator&#8217;s Collective','Tamu tertawa saat dibaca di booth Tarot by Aries, acara YouTube Creator&#8217;s Collective'),
          ('https://www.instagram.com/reel/DFU7tjiyMHh/','recap-bmw.webp','Tarot dan tea reading untuk BMW Tunas','Booth tarot dan tea reading Tarot by Aries di perayaan Imlek BMW Tunas'),
          ('https://www.instagram.com/reel/DGciPMqyla-/','recap-mercedes-benz.webp','Fortune reading Cap Go Meh di Mercedes-Benz Bintaro','Aries membaca untuk tamu di festival Cap Go Meh Mercedes-Benz Bintaro'),
          ('https://www.instagram.com/reel/DV1AricEwcB/','recap-dbs.webp','Face reading untuk DBS Spring Festival','Aries memberi sesi face reading untuk klien DBS di DBS Spring Festival'),
          ('https://www.instagram.com/reel/DcaiGVFzbn7/','recap-indosat.webp','Tarot booth untuk Indosat x JKTGO','Aries menunjukkan kartu tarot ke tamu di booth Indosat x JKTGO'),
          ('https://www.instagram.com/reel/DJjcnzMywNv/','recap-fore-coffee.webp','Coffee aura reading di Fore Experience','Aries membawakan coffee aura reading untuk tamu di acara Fore Experience, Fore Coffee'),
          ('https://www.instagram.com/reel/DU45FAnk3-Y/','recap-plaza-senayan.webp','Fortune reading Imlek di Plaza Senayan','Aries membaca tarot untuk pengunjung di event Imlek Plaza Senayan')]
ev_faq=[("Berapa tamu yang bisa dibaca dalam satu event?","Tidak dibatasi. Rate dihitung per durasi, jadi selama booth buka, semua tamu yang antre bisa dibaca."),
        ("Apa saja yang sudah termasuk dalam rate?","Dekorasi meja, kartu tarot, 1 tarot reader dan 1 asisten."),
        ("Bisa untuk event di luar Jakarta?","Bisa. Tarot by Aries sudah mengisi event di Bodetabek, luar kota dan Bali. Gratis biaya transport hanya untuk area Jakarta."),
        ("Bisa membaca dalam bahasa Inggris?","Bisa. Cocok untuk acara perusahaan asing, hotel dan tamu ekspat."),
        ("Kapan sebaiknya booking?","Paling lambat 3 minggu sebelum acara, supaya tanggalnya aman."),
        ("Berapa harga jasa tarot untuk event?","Rate card event dikirim lewat WhatsApp. Sertakan tanggal, lokasi, durasi dan perkiraan jumlah tamu supaya penawarannya tepat."),
        ("Layanan apa saja yang tersedia?","Tarot reading, aura reading, beauty feng shui, face reading, numerology, tea leaf reading dan oracle reading."),
        ("Apakah menerima partnership atau barter?","Ya, termasuk barter branding sebagian atau penuh sesuai nilai. Ajukan lewat proposal di WhatsApp.")]
EVWA='Halo kak, aku dari website (halaman event). Mau minta rate card event. Tanggal: , lokasi: , durasi: , jumlah tamu: '
recap_cards='\n'.join(f'          <li><a class="ig__card" href="{u}" target="_blank" rel="noopener"><img src="/img/{im}" width="640" height="800" alt="{alt}" loading="lazy" decoding="async"><span class="ig__t">{t}</span><span class="ig__more">Tonton di Instagram</span></a></li>' for u,im,t,alt in ev_recap)
def paras(a): return ''.join(f'<p>{x.strip()}.</p>' for x in a.rstrip('.').split('. '))
types_li='\n'.join(f'          <li><b>{n}:</b> {d}.</li>' for n,d in ev_types)
svc_li='\n'.join(f'          <li>{n}</li>' for n,d in ev_services)
ev_body = sec('acara','Pengisi acara tarot untuk brand, mall dan korporat',
 '        <p>Tamu berhenti, duduk, dan pulang membawa cerita. Itu alasan brand mengundang Tarot by Aries ke acara mereka.</p>\n        <ul class="evlist">\n'+types_li+'\n        </ul>') \
+ sec('booth','Cara kerja tarot booth',
 '        <p>Rate dihitung <b>per durasi, bukan per tamu.</b> Selama booth buka, jumlah tamu yang dibaca tidak dibatasi.</p>\n'
 '        <p>Rate sudah termasuk <b>dekorasi meja, kartu tarot, 1 tarot reader dan 1 asisten.</b></p>\n'
 '        <h3>Layanan yang bisa dipilih untuk booth</h3>\n        <ul class="evlist">\n'+svc_li+'\n        </ul>',band=True) \
+ sec('wilayah','Jakarta, luar kota sampai Bali, dalam bahasa Inggris juga',
 '        <p>Tarot by Aries sudah mengisi event di Jakarta, Bodetabek, luar kota dan Bali.</p>\n'
 '        <p><b>Gratis biaya transport untuk area Jakarta.</b></p>\n'
 '        <p>Bacaan bisa dalam <b>bahasa Indonesia atau bahasa Inggris</b>, cocok untuk acara perusahaan asing dan tamu ekspat.</p>') \
+ f'''  <section class="sec sec--band" id="foto" aria-labelledby="h-foto">
    <div class="container">
      <h2 id="h-foto">Recap event</h2>
      <div class="ig">
        <ul class="ig__list">
{recap_cards}
        </ul>
        <p class="ig__all"><a href="https://www.instagram.com/tarotbyaries/" target="_blank" rel="noopener">Lihat semua recap event di Instagram @tarotbyaries</a></p>
      </div>
      <h3 class="ev__h3">Foto event sebelumnya</h3>
      <div class="strip-wrap">
        {strip}
      </div>
    </div>
  </section>
  <section class="sec" id="brand" aria-labelledby="h-brand">
    <div class="container">
      <h2 id="h-brand">Brand yang pernah bekerja sama</h2>
      {wall}
    </div>
  </section>
''' \
+ sec('booking','Cara booking jasa tarot event',
 '        <ol class="steps">\n          <li><b>Chat WhatsApp</b> dengan tanggal, lokasi, durasi dan perkiraan jumlah tamu.</li>\n'
 '          <li><b>Terima rate card</b> dan pilih layanan untuk booth. Mau lihat dulu? Buka <a href="/event-portfolio-tarot-by-aries.pdf" target="_blank" rel="noopener">Event Portfolio (PDF, 2,5 MB)</a>.</li>\n'
 '          <li><b>Kunci tanggal.</b> Booking paling lambat 3 minggu sebelum acara.</li>\n        </ol>\n'
 '        <p>Masih cari konsep? Baca <a href="/ide-acara-gathering">8 ide acara gathering kantor dan event brand</a>.</p>',band=True) \
+ sec('tanya-jawab-event','Tanya jawab jasa tarot event','        <ul class="svc faq">\n'+'\n'.join(f'          <li><h3>{q}</h3>{paras(a)}</li>' for q,a in ev_faq)+'\n        </ul>')
AREA=[{"@type":"City","name":"Jakarta"},{"@type":"AdministrativeArea","name":"Bodetabek"},{"@type":"AdministrativeArea","name":"Bali"}]
ev_graph=[{"@type":"Service","name":"Jasa Tarot untuk Event","serviceType":"Tarot booth dan pengisi acara tarot","provider":{"@id":SITE+"/#org"},"areaServed":AREA,"availableLanguage":["id","en"],"url":SITE+"/jasa-tarot-event","hasOfferCatalog":{"@type":"OfferCatalog","name":"Layanan booth event","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":n}} for n,d in ev_services]}},
          {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in ev_faq]},
          {"@type":"ItemList","name":"Recap event Tarot by Aries","itemListElement":[{"@type":"ListItem","position":i+1,"url":u,"name":t.replace('&#8217;','’')} for i,(u,im,t,alt) in enumerate(ev_recap)]}]
ev_hero=('\n    <p class="lead lead--2">Pernah hadir untuk <b>Metro TV, YouTube, Indosat, BMW, Mercedes-Benz, DBS, Plaza Senayan dan Tuku Coffee.</b></p>'
 '\n    <div class="actions"><a class="btn btn--primary" href="'+wa(EVWA)+'">Minta rate card event</a><a class="btn btn--ghost" href="/event-portfolio-tarot-by-aries.pdf" target="_blank" rel="noopener">Event Portfolio (PDF)</a></div>'
 '\n    <p class="hero__sub"><a href="#foto">Lihat recap event</a></p>')
open(OUT+'/jasa-tarot-event.html','w',encoding='utf-8').write(shell('jasa-tarot-event','Jasa Tarot Event Jakarta: Tarot Booth &amp; Pengisi Acara',
 'Tarot booth dan pengisi acara tarot untuk event brand, mall dan korporat di Jakarta, Bodetabek dan Bali. Rate per durasi, tamu tidak dibatasi.',
 'EVENT','Jasa Tarot Event','Jasa Tarot untuk Event di Jakarta','Tarot booth dan pengisi acara tarot untuk event brand, mall dan korporat.',
 ev_body,ev_graph,EVWA,dock_a=('Recap event','#foto'),extra_hero=ev_hero))
print('event ok')

# ---------------- RAMALAN SHIO 2027 ----------------
# Owner approved the text 16 Dec 2026. Owner asked not to name the source on the page.
SHWA='Halo kak, aku dari website (halaman Ramalan Shio 2027). Mau booking Ba Zi reading.'
shio=[
 ('tikus','Tikus','鼠','Air','1948, 1960, 1972, 1984, 1996, 2008, 2020','Hoki',[
  ('Umum','Jauh lebih baik dari dua tahun terakhir. Jaga emosi dan hindari cinta segitiga, rezeki akan ikut. Investasi di luar kota atau luar negeri mulai berbuah di akhir tahun.'),
  ('Karier','Cerah. Ada peluang tugas ke luar negeri atau naik ke posisi senior. Mau pindah kerja? Sekarang waktunya, asal tetap low profile.'),
  ('Keuangan','Baik. Sebar investasi. Hati-hati di bulan ke-4, ke-10 dan ke-12.'),
  ('Cinta','Banyak yang suka, sedikit yang cocok. Tahun yang sangat baik untuk menikah.'),
  ('Kesehatan','Sering sakit ringan. Awal tahun jaga pernapasan, akhir tahun jaga pencernaan.')]),
 ('kerbau','Kerbau','牛','Tanah','1949, 1961, 1973, 1985, 1997, 2009, 2021','Ciong',[
  ('Umum','Kerbau ciong dengan Tai Sui. Kesehatan keluarga, terutama yang lebih tua, jadi perhatian utama. Jaga ucapan: konflik kecil bisa sampai ke ranah hukum. Usaha patungan rawan pecah kongsi.'),
  ('Karier','Kurang memuaskan, membaik di pertengahan tahun. Ada persaingan diam-diam soal jabatan. Bertahan, jangan resign, dan jangan investasi ke luar negeri.'),
  ('Keuangan','Naik turun. Rezeki tak terduga datang, tapi sulit ditahan. Hindari utang.'),
  ('Cinta','Membingungkan, ada krisis di bulan ke-3. Cinta baru bisa datang di paruh kedua tahun.'),
  ('Kesehatan','Jaga pola makan. Bulan ke-6, 9 dan 12 rawan infeksi.'),
  ('Tai Sui','Semua kelahiran Kerbau dianjurkan kias Tai Sui.')]),
 ('macan','Macan','虎','Kayu','1950, 1962, 1974, 1986, 1998, 2010, 2022','Hoki',[
  ('Umum','Tahun penuh rezeki setelah beberapa tahun lesu. Wanita Macan lebih beruntung dari pria. Pengusaha bertemu penolong (gui ren) yang membereskan masalah lama.'),
  ('Karier','Sangat stabil. Atasan baru yang baik, ada tanda promosi dan naik gaji. Kompak dengan rekan, jangan bertindak semaunya.'),
  ('Keuangan','Penghasilan kuat, tapi perlu hemat supaya bisa menabung. Rezeki tak terduga di bulan ke-1, 5 dan 9.'),
  ('Cinta','Samar, seperti bunga dalam kabut. Putuskan dengan kepala dingin. Yang sudah serius, pertimbangkan menikah.'),
  ('Kesehatan','Baik, hanya lelah karena kerja. Sempatkan olahraga.')]),
 ('kelinci','Kelinci','兔','Kayu','1951, 1963, 1975, 1987, 1999, 2011, 2023','Hati-hati',[
  ('Umum','Suka dan duka bercampur. Sifat impulsif dan keras kepala bisa berujung urusan hukum. Jangan jadi penjamin dan jangan cari untung cepat lewat jalan pintas.'),
  ('Karier','Labil, terutama semester pertama. Kerja sama rawan pecah kongsi, dan waspada restrukturisasi kantor. Sedikit bicara, banyak kerja.'),
  ('Keuangan','Biasa saja. Hindari spekulasi.'),
  ('Cinta','Perasaan kuat, sering bertengkar. Terbuka dan jujur, kalau tidak bisa berpisah.'),
  ('Kesehatan','Stres kerja tinggi. Banyak istirahat dan jaga kebersihan makanan.')]),
 ('naga','Naga','龍','Tanah','1952, 1964, 1976, 1988, 2000, 2012, 2024','Hoki',[
  ('Umum','Bintang baik kuat. Rezeki tetap dan tak terduga lancar, pengusaha maju pesat dengan bantuan penolong. Pria yang sudah menikah jauhi perselingkuhan, karena bisa merusak rezeki tahun ini.'),
  ('Karier','Awal tahun bagus, pertengahan tahun banyak hambatan. Tekun dan konsisten, ada tanda promosi.'),
  ('Keuangan','Rata-rata. Bulan ke-4 jangan ikut rumor dan spekulasi besar.'),
  ('Cinta','Kelahiran 2000 cocok menikah. Kelahiran 1988 tahun baik untuk punya anak.'),
  ('Kesehatan','Kurangi makanan berlemak. Rentan insomnia dan stres.'),
  ('Tai Sui','Semua kelahiran Naga dianjurkan kias Tai Sui.')]),
 ('ular','Ular','蛇','Api','1953, 1965, 1977, 1989, 2001, 2013, 2025','Hati-hati',[
  ('Umum','Banyak rintangan. Waspada orang yang menjatuhkan, jaga emosi dan ucapan. Mau ganti bidang usaha? Tunggu sampai setelah pertengahan tahun.'),
  ('Karier','Tidak mulus. Atasan menekan dan rekan bersaing ketat, membaik di semester kedua. Jangan resign karena emosi dan jangan main saham.'),
  ('Keuangan','Jangan investasi di awal tahun. Setelah bulan ke-5 boleh disebar. Akhir tahun hemat.'),
  ('Cinta','Jangan terpaku pada masa lalu, itu menutup peluang baru.'),
  ('Kesehatan','Baik. Bulan ke-4 dan ke-5 jaga kebersihan makanan.')]),
 ('kuda','Kuda','馬','Api','1954, 1966, 1978, 1990, 2002, 2014, 2026','Hoki',[
  ('Umum','Kuda dan Kambing membentuk Liu He (enam harmoni), jadi tahun ini umumnya baik. Wanita Kuda lebih beruntung. Rezeki tak terduga bagus setelah Dong Zhi. Yang sudah serius, siapkan pernikahan dan rumah.'),
  ('Karier','Banyak ide bisnis, sebagian kurang realistis. Atasan kritis, jadi tetap tenang dan fokus ke usaha yang ada.'),
  ('Keuangan','Labil di awal tahun, membaik di akhir tahun.'),
  ('Cinta','Lebih banyak duka. Pertengahan tahun bisa muncul orang ketiga.'),
  ('Kesehatan','Waspada keracunan makanan. Bulan ke-9 rawan infeksi mata, telinga, hidung atau mulut.')]),
 ('kambing','Kambing','羊','Tanah','1955, 1967, 1979, 1991, 2003, 2015','Ciong',[
  ('Umum','Tahun shio sendiri (ben ming nian), jadi Kambing ciong dengan Tai Sui. Banyak gosip dan perselisihan, jangan jadi penjamin. Di luar negeri, jangan menyetir di jalan asing dan hindari olahraga berisiko.'),
  ('Karier','Kurang ideal. Banyak yang iri dan ada risiko PHK. Bertahan dan kerja lebih keras.'),
  ('Keuangan','Buruk. Hindari investasi dan kencangkan anggaran.'),
  ('Cinta','Kabar baiknya, asmara berwarna. Pertengahan tahun bisa muncul keinginan menikah.'),
  ('Kesehatan','Bulan ke-9 jaga pernapasan. Lansia segera periksa kalau sakit.'),
  ('Tai Sui','Semua kelahiran Kambing dianjurkan kias Tai Sui.')]),
 ('monyet','Monyet','猴','Logam','1956, 1968, 1980, 1992, 2004, 2016','Hoki',[
  ('Umum','Tahun yang lancar, tapi pria lebih beruntung dari wanita. Pengusaha menanjak dengan bantuan penolong, di dalam maupun luar negeri. Waspada penipuan dan jangan serakah.'),
  ('Karier','Atasan menghargai ide kamu dan memberi tanggung jawab penting. Akhir tahun jangan gegabah.'),
  ('Keuangan','Baik, terutama properti. Jangan sembarangan meminjamkan uang.'),
  ('Cinta','Awal tahun bisa bertemu orang istimewa. Yang sudah serius bisa menikah.'),
  ('Kesehatan','Sering sakit ringan. Hati-hati heatstroke dan aktivitas di air.')]),
 ('ayam','Ayam','雞','Logam','1957, 1969, 1981, 1993, 2005, 2017','Hati-hati',[
  ('Umum','Peluangnya 50:50, dan ketelitian bisa membalik keadaan. Penolong sedikit, jadi andalkan diri sendiri. Hindari judi, taruhan dan spekulasi.'),
  ('Karier','Naik turun, waspada risiko PHK. Titik balik datang di akhir tahun, jadi jangan pindah kerja.'),
  ('Keuangan','Buruk, terutama setelah bulan ke-7. Tunda saham dan properti.'),
  ('Cinta','Cinta lama bisa muncul lagi di pertengahan tahun, tapi lebih banyak duka.'),
  ('Kesehatan','Mudah sakit, tapi tidak serius. Tetap olahraga dan tidur cukup.')]),
 ('anjing','Anjing','狗','Tanah','1958, 1970, 1982, 1994, 2006, 2018','Hoki',[
  ('Umum','Lancar dan membaik, sudah terasa sejak Desember 2026. Pengusaha dapat banyak penolong. Mau pindah kerja? Ini waktunya, asal siap dengan tekanan di tempat baru.'),
  ('Karier','Stabil dengan hambatan kecil. Sabar dan jangan terburu-buru. Hindari asmara dengan rekan kerja.'),
  ('Keuangan','Baik, ada rezeki tak terduga. Hati-hati di pertengahan tahun.'),
  ('Cinta','Agak kacau. Tegas, dan jauhi perselingkuhan.'),
  ('Kesehatan','Rentan insomnia dan sakit kepala. Cek kesehatan rutin.'),
  ('Tai Sui','Semua kelahiran Anjing dianjurkan kias Tai Sui.')]),
 ('babi','Babi','豬','Air','1959, 1971, 1983, 1995, 2007, 2019','Hati-hati',[
  ('Umum','Kurang ideal, bintang buruk banyak. Pemegang saham rawan konflik internal sampai ke pengadilan. Ada risiko kecelakaan lalu lintas, jadi jangan ngebut.'),
  ('Karier','Tidak mulus, ada perubahan orang di kantor. Membaik di semester kedua.'),
  ('Keuangan','Jangan investasi di awal tahun. Akhir tahun hemat.'),
  ('Cinta','Emosi naik turun. Jangan terpaku pada masa lalu.'),
  ('Kesehatan','Bulan ke-4 dan ke-5 jaga kebersihan makanan.')]),
]
focus={'tikus':'Karier, menikah','kerbau':'Kesehatan keluarga','macan':'Rezeki, promosi','kelinci':'Hindari konflik','naga':'Usaha, rezeki','ular':'Kerja, ucapan','kuda':'Rezeki akhir tahun','kambing':'Keuangan, gosip','monyet':'Kerja, properti','ayam':'Hindari spekulasi','anjing':'Pindah kerja, rezeki','babi':'Konflik, jalan raya'}
note={}
tone={'Hoki':'ok','Hati-hati':'mix','Ciong':'warn'}
order=['tikus','macan','naga','kuda','monyet','anjing','kelinci','ayam','ular','babi','kerbau','kambing']
S={s[0]:s for s in shio}
import re as _re
ITAL=['ben ming nian','gui ren','Liu He','Dong Zhi','low profile','heatstroke','Ding Wei']
ITAL.append('Tai Sui')
BOLD=['rezeki tak terduga','Rezeki tak terduga','pindah kerja','risiko PHK','tanda promosi','jangan jadi penjamin','jangan resign','jangan main saham','Hindari spekulasi','Hindari utang','Hindari investasi','hindari investasi','Jangan investasi di awal tahun','pecah kongsi','urusan hukum','ranah hukum','pengadilan','perselingkuhan','orang ketiga','cinta segitiga','Kelahiran 2000','Kelahiran 1988','kecelakaan lalu lintas','keracunan makanan','penipuan','Hindari judi, taruhan dan spekulasi','penolong','properti','kias Tai Sui']
def fmt(v):
    m=_re.match(r'([^.,:?]+?[.,])\s',v)
    lead=m.group(1) if m and len(m.group(1).split())<=3 else ''
    body=v[len(lead):]
    for t in BOLD: body=body.replace(t,f'<b>{t}</b>')
    body=_re.sub(r'[Bb]ulan ke-\d+(?:(?:, | dan )(?:ke-)?\d+)*',lambda x:f'<b>{x.group(0)}</b>',body)
    v=(f'<b>{lead}</b>' if lead else '')+body
    v=v.replace('<b>Hindari <b>judi','<b>Hindari judi')
    for t in ITAL: v=v.replace(t,f'<i>{t}</i>')
    return v
def shio_card(slug,name,han,el,years,verdict,rows):
    dl=''.join(f'<dt>{k}</dt><dd>{fmt(v)}</dd>' for k,v in rows)
    w=wa(f'Halo kak, aku Shio {name}. Mau Ba Zi reading untuk 2027.')
    return f'''        <article class="shio" id="shio-{slug}" aria-labelledby="h-shio-{slug}">
          <header class="shio__head"><span class="seal seal--shio" lang="zh" aria-hidden="true">{han}</span><div><h3 id="h-shio-{slug}">Ramalan Shio {name} 2027</h3><p class="shio__meta">Lahir {years} · Elemen {el}</p></div><span class="shio__tag shio__tag--{tone[verdict]}">{verdict}</span></header>
          <dl class="shio__dl">{dl}</dl>
          <p class="shio__cta">Ini ramalan umum untuk semua Shio {name}. Untuk tanggal lahirmu sendiri, <a href="{w}">booking Ba Zi dengan Aries</a>.</p>{'<p class="shio__cta">Penasaran seperti apa sesinya? Tonton <a href="/ba-zi#sesi">sesi Ba Zi kreator @yudistardhana</a>, yang juga Shio Kambing.</p>' if slug=='kambing' else ''}
        </article>'''
shio_faq=[("Kapan Imlek 2027?","Sabtu, 6 Februari 2027. Hari itu tahun Kuda berganti menjadi tahun Kambing Api."),
 ("Saya lahir bulan Januari atau awal Februari, shio saya apa?","Shio mengikuti tahun baru Imlek, bukan 1 Januari. Kalau kamu lahir sebelum Imlek di tahun kelahiranmu, shio kamu adalah shio tahun sebelumnya. Dalam Ba Zi, pergantian tahun dihitung dari Li Chun, sekitar 4 Februari."),
 ("Shio apa yang ciong (chiong) di 2027?","Kerbau dan Kambing (tahun shio sendiri) ciong dengan Tai Sui, jadi paling perlu berhati-hati. Semua kelahiran Kambing, Kerbau, Naga dan Anjing dianjurkan kias Tai Sui. Untuk shio lain, anjuran ini berlaku bagi yang lahir di bulan lunar ke-3, 6, 9 dan 12."),
 ("Shio apa yang paling hoki dan beruntung di 2027?","Tikus, Macan, Naga, Kuda, Monyet dan Anjing. Kelinci, Ayam, Ular dan Babi perlu berhati-hati. Kerbau dan Kambing ciong dengan Tai Sui."),
 ("Bagaimana cara kias Tai Sui dan menetralkan ciong?","Pendekatan Ba Zi Tarot by Aries fokus ke akar masalah, bukan hanya gejalanya. Dari chart Ba Zi kamu, Aries menyusun remedy yang bisa langsung dijalankan: donasi yang ditargetkan dan langkah spesifik yang disesuaikan dengan kebutuhanmu."),
 ("Apa bedanya ramalan shio dengan Ba Zi?","Ramalan shio berlaku umum untuk semua orang dengan shio yang sama, sekitar 1 dari 12 orang. Ba Zi membaca tahun, bulan, tanggal dan jam lahir kamu sendiri, jadi hasilnya pribadi dan lebih detail.")]
summary=table('Gambaran umum 12 shio di tahun Kambing Api',['Shio','2027','Paling terasa di'],
  [[f'<a href="#shio-{k}">{S[k][1]}</a>',note.get(k,S[k][5]),focus[k]] for k in order],[])
shio_body = sec('ringkasan','Shio hoki, hati-hati dan ciong di 2027',summary+'\n        <p class="note">Klik nama shio untuk langsung ke ramalannya.</p>') \
+ '''  <section class="sec" id="ramalan" aria-labelledby="h-ramalan">
    <div class="container">
      <h2 id="h-ramalan">Ramalan lengkap 12 shio 2027</h2>
      <p class="shios__intro">Tiap shio dibahas dari lima sisi: umum, karier, keuangan, cinta dan kesehatan. Bulan yang disebut adalah <b>bulan kalender lunar</b>, bukan Januari sampai Desember.</p>
      <div class="shios">
'''+'\n'.join(shio_card(*s) for s in shio)+'''
      </div>
    </div>
  </section>
''' \
+ sec('tanya-jawab-shio','Tanya jawab seputar shio 2027','        <ul class="svc faq">\n'+'\n'.join(f'          <li><h3>{q}</h3>'+''.join(f'<p>{x.strip()}.</p>' for x in a.rstrip('.').split('. '))+'</li>' for q,a in shio_faq)+'\n        </ul>',band=True) \
+ sec('ba-zi-pribadi','Mau tahu nasibmu di 2027 secara pribadi?','        <p>Ramalan shio berlaku sama untuk semua orang dengan shio yang sama. <a href="/ba-zi">Ba Zi reading</a> membaca jam, tanggal, bulan dan tahun lahirmu sendiri.</p>\n        <p>Fokusnya ke <b>akar masalah</b>, dengan remedy yang bisa langsung dijalankan: <b>donasi yang ditargetkan</b> dan <b>langkah spesifik</b> sesuai kebutuhanmu.</p>\n        <p>Sesinya lewat video call atau tatap muka di Jakarta.</p>\n        <h3>Testimoni kias Ba Zi</h3>\n        <ul class="testi"><li><img src="/img/testimoni-kias-bazi-1.webp" width="800" height="1001" loading="lazy" decoding="async" alt="Testimoni Ba Zi Reading with Aries. Klien: Aries, selama saya berbuat amal atas arahan kamu, ada perubahan dan ada peningkatan. Klien ingin konsultasi lagi untuk tahun 2027. Aries: yang kias Ba Zi ya? Actionable remedy?"></li><li><img src="/img/testimoni-kias-bazi-2.webp" width="800" height="1001" loading="lazy" decoding="async" alt="Testimoni Ba Zi Reading with Aries. Klien: tanggal 1 Desember suami saya diberi kelancaran negosiasi dengan nasabah, nasabahnya join dengan premi tinggi, dan di awal bulan suami saya sudah capai target."></li></ul>\n        <p class="note">Hasil tiap orang berbeda, tergantung chart Ba Zi dan langkah yang dijalankan.</p>\n        <div class="actions"><a class="btn btn--primary" href="'+wa(SHWA)+'">Booking Ba Zi lewat WhatsApp</a>'+cek()+'</div>')
shio_graph=[{"@type":"Article","headline":"Ramalan Shio 2027, Tahun Kambing Api","inLanguage":"id-ID","datePublished":"2026-12-16","dateModified":"2026-12-16","author":{"@id":SITE+"/#org"},"publisher":{"@id":SITE+"/#org"},"mainEntityOfPage":{"@id":SITE+"/ramalan-shio-2027#webpage"},"about":[{"@type":"Thing","name":"Shio"},{"@type":"Thing","name":"Tahun Baru Imlek 2027"}]},
            {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in shio_faq]}]
shio_hero='''
    <p class="lead lead--2">Shio paling hoki dan beruntung: <b>Tikus, Macan, Naga, Kuda, Monyet dan Anjing</b>. <b>Kerbau dan Kambing</b> ciong dengan Tai Sui, jadi perlu paling berhati-hati.</p>
    <ul class="jump" aria-label="Pilih shio">'''+''.join(f'<li><a href="#shio-{s[0]}">{s[1]}</a></li>' for s in shio)+'</ul>'
open(OUT+'/ramalan-shio-2027.html','w',encoding='utf-8').write(shell('ramalan-shio-2027','Ramalan Shio 2027 Kambing Api untuk 12 Shio | Tarot by Aries',
 'Ramalan 12 shio di tahun Kambing Api 2027: cinta, karier, keuangan dan kesehatan, plus tahun lahir tiap shio. Dirangkum Tarot by Aries.',
 'SHIO','Ramalan Shio 2027','Ramalan Shio 2027, Tahun Kambing Api',
 'Imlek 2027 jatuh pada Sabtu, 6 Februari, dan membuka tahun Kambing Api (丁未, <i>Ding Wei</i>).',
 shio_body,shio_graph,SHWA,dock_a=('Ba Zi','/ba-zi'),extra_hero=shio_hero))
print('shio ok')

# ---------------- IDE ACARA GATHERING (event ideas article) ----------------
IG={u.split('/reel/')[1].strip('/'):(u,im,t) for u,im,t,alt in ev_recap}
def rc(k,label): u,im,t=IG[k]; return f'<a href="{u}" target="_blank" rel="noopener">{label}</a>'
ide=[('gathering-kantor','Ide acara gathering kantor: tarot booth di sela acara',
  ['Taruh tarot booth di area istirahat atau setelah sesi utama. Karyawan bergantian duduk, dibaca sebentar, lalu kembali ke acara dengan bahan obrolan baru.',
   'Rate Tarot by Aries dihitung <b>per durasi, bukan per tamu</b>, jadi semua karyawan bisa ikut tanpa biaya tambahan per orang.'],None),
 ('family-day','Ide acara family day: bacaan ringan untuk keluarga karyawan',
  ['Family day butuh kegiatan yang bisa diikuti orang tua dan pasangan karyawan. Numerology dari tanggal lahir atau aura reading cocok untuk itu: singkat, ringan, dan bisa dibaca bergantian satu keluarga.'],None),
 ('imlek','Ide acara Imlek dan Cap Go Meh untuk kantor, showroom dan bank',
  ['Imlek adalah momen paling pas untuk fortune reading. Tamu datang dengan pertanyaan soal tahun yang baru, dan booth jadi tempat paling ramai di acara.',
   'Tarot by Aries sudah mengisi '+rc('DV1AricEwcB','DBS Spring Festival')+', perayaan Imlek '+rc('DFU7tjiyMHh','BMW Tunas')+', Cap Go Meh '+rc('DGciPMqyla-','Mercedes-Benz Bintaro')+' dan event Imlek '+rc('DU45FAnk3-Y','Plaza Senayan')+'.'],'DV1AricEwcB'),
 ('vip','Ide acara appreciation night untuk klien VIP',
  ['Klien prioritas sudah sering dapat hadiah barang. Sesi pribadi lebih diingat. Di '+rc('DV1AricEwcB','DBS Spring Festival')+', Aries memberi sesi <b>face reading</b> untuk klien DBS.'],None),
 ('launching','Ide acara launching produk dan aktivasi brand',
  ['Booth yang membuat orang antre memberi alasan tamu datang dan tinggal lebih lama di area brand. Di '+rc('DJjcnzMywNv','Fore Experience')+', Aries membawakan <b>coffee aura reading</b>. Brand beauty seperti Somethinc, Azarine dan LashBoss juga sudah mengundang Tarot by Aries untuk aktivasi mereka.'],'DJjcnzMywNv'),
 ('mall','Ide acara event mall dan bazar',
  ['Mall butuh atraksi yang membuat pengunjung berhenti. Tarot booth sudah hadir di Plaza Senayan dan Grand Indonesia.'],'DU45FAnk3-Y'),
 ('kartini','Ide acara Hari Kartini dan women’s day',
  ['Acara bertema perempuan cocok dengan sesi refleksi lewat tarot. Tarot by Aries hadir di Festival Svarna Kartini, yang diliput '+rc('DbCzYVSTpld','Metro TV')+'.'],'DbCzYVSTpld'),
 ('komunitas','Ide acara komunitas dan creator gathering',
  ['Creator dan komunitas suka pengalaman yang bisa dibagikan. Di '+rc('Dg9NAfdTMuY','YouTube Creator’s Collective')+', Tarot by Aries membuka The Tarot Room untuk tamu acara. Kartu dari '+rc('DcaiGVFzbn7','Indosat x JKTGO')+' juga jadi konten yang dibagikan tamu.'],'Dg9NAfdTMuY')]
LAY={'gathering-kantor':'Tarot reading atau numerology. Satu sesi singkat per karyawan, jadi antrean cepat jalan.',
 'family-day':'Numerology dan aura reading. Ringan untuk semua umur dan tidak butuh pertanyaan pribadi.',
 'imlek':'Face reading, tea leaf reading dan tarot. Paling dicari tamu di bulan Imlek.',
 'vip':'Face reading atau tarot reading, satu klien satu sesi.',
 'launching':'Aura reading untuk brand F&amp;B, beauty feng shui untuk brand kecantikan.',
 'mall':'Tarot reading dan oracle reading. Sesi pendek supaya pengunjung terus bergantian.',
 'kartini':'Tarot reading dan oracle reading yang lebih reflektif.',
 'komunitas':'Tarot reading dan aura reading, mudah direkam dan dibagikan.'}
def ide_sec(slug,h,ps,img):
    ps=ps+['<b>Layanan yang pas:</b> '+LAY[slug]]
    fig=''
    if img:
        u,im,t=IG[img]
        fig=f'\n        <a class="ide__fig" href="{u}" target="_blank" rel="noopener"><img src="/img/{im}" width="640" height="800" alt="{t}" loading="lazy" decoding="async"><span>{t}. Tonton di Instagram</span></a>'
    return f'''      <article class="ide" id="{slug}" aria-labelledby="h-{slug}">
        <h2 id="h-{slug}">{h}</h2>
'''+'\n'.join(f'        <p>{p}</p>' for p in ps)+fig+'\n      </article>\n'
ide_faq=[("Apa ide acara gathering kantor yang unik?","Tarot booth. Karyawan dibaca bergantian di sela acara, dan rate dihitung per durasi, jadi semua bisa ikut tanpa biaya per orang."),
 ("Apa ide acara family day yang bisa diikuti semua umur?","Numerology dari tanggal lahir atau aura reading. Sesinya singkat dan bisa dibaca bergantian satu keluarga."),
 ("Apa ide acara launching produk supaya tamu antre?","Booth pengalaman seperti coffee aura reading di Fore Experience atau beauty feng shui untuk brand kecantikan."),
 ("Apa ide acara Imlek untuk kantor atau showroom?","Fortune reading dengan tarot, face reading atau tea reading. Tarot by Aries sudah mengisi acara Imlek DBS, BMW Tunas, Mercedes-Benz Bintaro dan Plaza Senayan."),
 ("Apakah tarot booth bisa dalam bahasa Inggris?","Bisa. Cocok untuk acara perusahaan asing dan tamu ekspat."),
 ("Bagaimana cara booking tarot booth untuk acara?","Chat WhatsApp dengan tanggal, lokasi, durasi dan perkiraan jumlah tamu. Booking paling lambat 3 minggu sebelum acara.")]
IDWA='Halo kak, aku dari website (halaman ide acara). Mau tanya tarot booth untuk acara. Tanggal: , lokasi: , durasi: , jumlah tamu: '
ide_body=sec('daftar','8 ide acara dengan tarot booth','        <ol class="steps">\n'+'\n'.join(f'          <li><a href="#{s}">{h.split(":")[0]}</a></li>' for s,h,p,i in ide)+'\n        </ol>') \
 + '  <section class="sec" id="ide">\n    <div class="container">\n'+''.join(ide_sec(*x) for x in ide)+'    </div>\n  </section>\n' \
 + sec('kenapa','Kenapa tarot booth cocok untuk acara','''        <ul class="evlist">
          <li><b>Rate per durasi.</b> Jumlah tamu yang dibaca tidak dibatasi.</li>
          <li><b>Sudah termasuk</b> dekorasi meja, kartu tarot, 1 tarot reader dan 1 asisten.</li>
          <li><b>Bahasa Indonesia atau Inggris.</b></li>
          <li><b>Jakarta, Bodetabek, luar kota dan Bali.</b> Gratis transport untuk area Jakarta.</li>
        </ul>
        <p>Detail layanan, recap event dan logo brand ada di halaman <a href="/jasa-tarot-event">jasa tarot event</a>.</p>''',band=True) \
 + sec('tanya-jawab-ide','Tanya jawab ide acara','        <ul class="svc faq">\n'+'\n'.join(f'          <li><h3>{q}</h3>{paras(a)}</li>' for q,a in ide_faq)+'\n        </ul>')
ide_graph=[{"@type":"Article","headline":"8 Ide Acara Gathering Kantor yang Unik untuk HR dan Brand","inLanguage":"id-ID","datePublished":"2026-12-16","dateModified":"2026-12-16","author":{"@id":SITE+"/#org"},"publisher":{"@id":SITE+"/#org"},"mainEntityOfPage":{"@id":SITE+"/ide-acara-gathering#webpage"}},
           {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in ide_faq]},
           {"@type":"ItemList","name":"8 ide acara dengan tarot booth","itemListElement":[{"@type":"ListItem","position":i+1,"name":h.split(':')[0],"url":SITE+"/ide-acara-gathering#"+s} for i,(s,h,p,im) in enumerate(ide)]}]
ide_hero='\n    <p class="lead lead--2">Semua ide di bawah memakai <b>tarot booth</b>, dan sebagian besar sudah dijalankan Tarot by Aries untuk brand seperti DBS, BMW, Mercedes-Benz, Fore Coffee dan Plaza Senayan.</p>'
open(OUT+'/ide-acara-gathering.html','w',encoding='utf-8').write(shell('ide-acara-gathering','8 Ide Acara Gathering Kantor yang Unik untuk HR dan Brand',
 'Ide acara gathering kantor, family day, Imlek, launching produk dan event mall dengan tarot booth. Lengkap dengan contoh dari DBS, BMW dan Fore Coffee.',
 'EVENT','Ide Acara Gathering','8 Ide Acara Gathering Kantor yang Unik',
 'Cari hiburan yang membuat tamu antre? Ini 8 ide acara, dari gathering kantor sampai launching produk.',
 ide_body,ide_graph,IDWA,dock_a=('Jasa event','/jasa-tarot-event'),extra_hero=ide_hero))
print('ide ok')

# ---------------- TAROT CINTA ----------------
cinta_sit=[('单','Masih single','Love: Single',['Apakah saya akan bertemu seseorang dalam waktu dekat?','Kapan dan bagaimana saya bertemu orang ini?','Orang baru, atau sudah pernah kenal?']),
           ('伴','Sudah punya pasangan','Love: Taken',['Bagaimana kondisi hubungan kamu dan pasangan?','Apakah ada orang ketiga dalam hubungan ini?','Apakah hubungan ini akan sampai ke jenjang lebih serius?']),
           ('旧','Masih kepikiran mantan','Love: Mantan',['Bagaimana perasaan mantan terhadap aku sekarang?','Apakah ada potensi balikan?','Apa yang perlu aku lakukan?']),
           ('缠','Hubungan tanpa status','Situationship (HTS): Complicated',['Bagaimana kondisi hubungan kamu dan si dia?','Apakah hubungan ini akan lebih serius?','Apa potensi konflik ke depannya?'])]
cinta_cards='        <ul class="bzpts">\n'+'\n'.join(f'          <li class="bzpt"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><div><b>{t}</b><span class="bzpt__d">{p if "Paket" in p else "Paket "+p}. Contoh pertanyaan:</span><ul class="cq">{"".join(f"<li>{q}</li>" for q in qs)}</ul></div></li>' for h,t,p,qs in cinta_sit)+'\n        </ul>\n        <p class="bzpts__go"><a class="btn btn--primary" href="/harga#paket">Lihat semua paket cinta</a></p>'
cinta_faq=[("Apakah tarot bisa melihat jodoh?","Tarot membaca energi dan kecenderungan dari situasimu sekarang, misalnya kapan peluang bertemu seseorang terbuka dan bagaimana prosesnya. Hasilnya arah dan langkah, bukan kepastian. Untuk melihat pola jodoh dari tanggal lahir, Aries memakai Ba Zi."),
           ("Bisa baca tarot cinta online?","Bisa. Lewat chat dan voice note, voice call, atau video call dari kota mana pun. Kalau di Jakarta, bisa juga tatap muka di tempat umum seperti kafe."),
           ("Berapa lama hasil tarot cinta keluar?","Lewat chat: reguler maksimal 14 hari kerja, urgent maksimal 3 hari kerja, atau instant. Semua paket cinta berstatus urgent. Lewat voice call, video call atau tatap muka, hasilnya langsung di sesi."),
           ("Apakah tarot bisa membaca perasaan mantan atau gebetan?","Bisa dibaca dari sisi energi hubungan kalian, termasuk peluang balikan dan apa yang perlu kamu lakukan. Ada paket khusus Love: Mantan dan Situationship (HTS) untuk ini."),
           ("Apakah ceritaku dijaga kerahasiaannya?","Ya. Data dan isi konsultasi klien dirahasiakan.")]
cinta_body = sec('situasi','Pilih yang paling mirip situasimu',cinta_cards) \
+ sec('cara','Cara baca tarot cinta dengan Aries','''        <ul class="bzsesi__opts">
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">信</span><div><b>Chat dan voice note</b><span class="bzpt__d">Pilih paket atau per pertanyaan. Hasil reguler, urgent atau instant.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">话</span><div><b>Voice call</b><span class="bzpt__d">Per 10 menit, bisa ditambah. Tanya sepuasnya selama sesi.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">视</span><div><b>Video call</b><span class="bzpt__d">Per 30 menit, bisa ditambah. Online dari kota mana pun.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">面</span><div><b>Tatap muka di Jakarta</b><span class="bzpt__d">Per 30 menit, di tempat umum seperti kafe.</span></div></li>
        </ul>
        <div class="actions">'''+cek('btn btn--primary cek')+'''</div>''',band=True) \
+ sec('ba-zi-jodoh','Mau lihat pola jodoh dari tanggal lahirmu?','''        <p>Tarot menjawab pertanyaan soal situasimu sekarang. <a href="/ba-zi">Ba Zi Reading</a> membaca jam, tanggal, bulan dan tahun lahirmu, termasuk navigasi jodoh, pernikahan dan harmoni hubungan.</p>
        <p>Sesi Ba Zi sudah termasuk Tarot, Baca Aura dan Spiritual Vision.</p>''') \
+ sec('tanya-jawab-tarot-cinta','Tanya jawab tarot cinta','        <ul class="svc faq faq--acc">\n'+'\n'.join(f'          <li><details><summary><h3>{q}</h3></summary><p>{a}</p></details></li>' for q,a in cinta_faq)+'\n        </ul>',band=True)
cinta_graph=[{"@type":"Service","name":"Tarot Cinta","serviceType":"Tarot reading","provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"Country","name":"Indonesia"},"url":SITE+"/tarot-cinta"},
             {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in cinta_faq]}]
open(OUT+'/tarot-cinta.html','w',encoding='utf-8').write(shell('tarot-cinta','Tarot Cinta Online: Jodoh, Mantan dan Hubungan | Tarot by Aries',
 'Baca tarot cinta online dengan Aries: jodoh untuk yang single, hubungan, mantan dan HTS. Lewat chat, voice call, video call atau tatap muka di Jakarta.',
 'CINTA','Tarot Cinta','Tarot Cinta','Single, punya pasangan, kepikiran mantan atau terjebak HTS? Aries membaca tarot cintamu, lalu memberi langkah yang bisa langsung kamu jalankan. Online dari kota mana pun, atau tatap muka di Jakarta.',
 cinta_body,cinta_graph,'Halo kak, aku dari website tarotbyaries.com. Mau booking tarot cinta, boleh dibantu pilih paketnya?'))
print('cinta ok')

# ---------------- TAROT KARIER ----------------
def sit_cards(items,btn):
    return '        <ul class="bzpts">\n'+'\n'.join(f'          <li class="bzpt"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><div><b>{t}</b><span class="bzpt__d">{p if "Paket" in p else "Paket "+p}. Contoh pertanyaan:</span><ul class="cq">{"".join(f"<li>{q}</li>" for q in qs)}</ul></div></li>' for h,t,p,qs in items)+'\n        </ul>\n        <p class="bzpts__go"><a class="btn btn--primary" href="/harga#paket">'+btn+'</a></p>'
SESI_OPTS='''        <ul class="bzsesi__opts">
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">信</span><div><b>Chat dan voice note</b><span class="bzpt__d">Pilih paket atau per pertanyaan. Hasil reguler, urgent atau instant.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">话</span><div><b>Voice call</b><span class="bzpt__d">Per 10 menit, bisa ditambah. Tanya sepuasnya selama sesi.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">视</span><div><b>Video call</b><span class="bzpt__d">Per 30 menit, bisa ditambah. Online dari kota mana pun.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">面</span><div><b>Tatap muka di Jakarta</b><span class="bzpt__d">Per 30 menit, di tempat umum seperti kafe.</span></div></li>
        </ul>
        <div class="actions">'''+cek('btn btn--primary cek')+'</div>'
def faq_sec(id_,h,faq,band=False): return sec(id_,h,'        <ul class="svc faq faq--acc">\n'+'\n'.join(f'          <li><details><summary><h3>{q}</h3></summary><p>{a}</p></details></li>' for q,a in faq)+'\n        </ul>',band=band)
def faq_ld(faq): return {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]}
karier_sit=[('求','Sedang cari kerja','Career: Paket A',['Apakah saya akan dapat pekerjaan dalam waktu dekat?','Bidang pekerjaan apa yang cocok, A atau B?','Apakah karier impian saya bisa terwujud?']),
            ('职','Sudah bekerja','Career: Paket B',['Apakah pekerjaan saya sekarang sudah cocok?','Bagaimana potensi karier di kantor dan posisi ini?','Konflik apa yang bisa menghambat karier saya?']),
            ('商','Bingung kerja atau bisnis','Career: Paket C',['Apakah saya lebih cocok bekerja atau berbisnis?','Apa hambatan saya saat bekerja, dan jika berbisnis?','Bonus: bidang pekerjaan atau bisnis yang cocok'])]
karier_faq=[("Apakah tarot bisa membantu memilih pekerjaan?","Bisa. Tarot membaca energi dari pilihan yang sedang kamu timbang, misalnya bidang A atau B, lalu menunjukkan kecenderungan dan hambatannya. Keputusan tetap di tanganmu, dengan langkah yang lebih jelas."),
            ("Bisa tanya soal resign atau pindah kerja?","Bisa. Pertanyaan soal potensi di kantor sekarang dan konflik yang menghambat karier ada di Career: Paket B. Pertanyaan bebas juga bisa lewat tarot per pertanyaan atau sesi call."),
            ("Lebih cocok kerja atau bisnis, bisa dibaca?","Bisa, lewat Career: Paket C. Isinya membandingkan hambatan saat bekerja dan saat berbisnis, plus bonus bidang yang cocok."),
            ("Apa bedanya tarot karier dan Ba Zi untuk karier?","Tarot menjawab situasimu sekarang. Ba Zi membaca tanggal lahirmu untuk bidang pekerjaan paling cocok dan timeline periode emas karier dan keuangan."),
            ("Bisa baca tarot karier online?","Bisa. Lewat chat dan voice note, voice call, atau video call dari kota mana pun. Di Jakarta, bisa juga tatap muka.")]
karier_body = sec('situasi','Pilih yang paling mirip situasimu',sit_cards(karier_sit,'Lihat semua paket karier')) \
+ sec('cara','Cara baca tarot karier dengan Aries',SESI_OPTS,band=True) \
+ sec('ba-zi-karier','Mau tahu periode emas kariermu?','''        <p><a href="/ba-zi">Ba Zi Reading</a> membaca jam, tanggal, bulan dan tahun lahirmu: bidang pekerjaan paling cocok, aktivasi rezeki, dan timeline periode emas karier dan keuangan.</p>
        <p>Sesi Ba Zi sudah termasuk Tarot, Baca Aura dan Spiritual Vision.</p>''') \
+ faq_sec('tanya-jawab-tarot-karier','Tanya jawab tarot karier',karier_faq,band=True)
open(OUT+'/tarot-karier.html','w',encoding='utf-8').write(shell('tarot-karier','Tarot Karier Online: Kerja, Resign atau Bisnis | Tarot by Aries',
 'Baca tarot karier online dengan Aries: cari kerja, potensi di kantor sekarang, atau pilih kerja dan bisnis. Lewat chat, call atau tatap muka di Jakarta.',
 'KARIER','Tarot Karier','Tarot Karier','Cari kerja, ragu di kantor sekarang, atau bingung kerja atau bisnis? Aries membaca tarot kariermu, lalu memberi langkah yang bisa langsung kamu jalankan. Online dari kota mana pun, atau tatap muka di Jakarta.',
 karier_body,[{"@type":"Service","name":"Tarot Karier","serviceType":"Tarot reading","provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"Country","name":"Indonesia"},"url":SITE+"/tarot-karier"},faq_ld(karier_faq)],
 'Halo kak, aku dari website tarotbyaries.com. Mau booking tarot karier, boleh dibantu pilih paketnya?'))
print('karier ok')

# ---------------- BUKA AURA ----------------
aura_faq=[("Apa bedanya baca aura dan buka aura?","Baca aura melihat kondisi auramu sekarang. Dari hasilnya, Aries bisa menyarankan apakah aura perlu dibuka, dan paket terapi apa yang sesuai. Buka aura adalah terapinya, dan wajib baca aura dulu."),
          ("Berapa biaya baca aura dan buka aura?","Keduanya mulai seikhlasnya, tanpa minimal. Untuk baca aura, ada paket lain sesuai durasi kalau mau hasil lebih cepat. Detail ada di pricelist."),
          ("Apakah buka aura termasuk ilmu hitam?","Bukan. Buka aura bukan ilmu hitam dan boleh untuk semua agama."),
          ("Apakah buka aura ada efek sampingnya?","Tidak ada efek samping. Karena itu juga, hasilnya tidak instan."),
          ("Apakah baca aura bisa online?","Bisa. Sesi Tarot by Aries bisa diikuti online dari seluruh Indonesia. Baca aura juga sudah termasuk dalam sesi Ba Zi Reading.")]
aura_steps=[('看','Baca aura dulu','Mulai seikhlasnya, tanpa minimal. Mau hasil lebih cepat? Ada paket lain sesuai durasi.'),
            ('议','Saran dari Aries','Dari hasil baca aura, Aries menyarankan apakah aura perlu dibuka, dan paket terapi apa yang sesuai.'),
            ('开','Buka aura','Mulai seikhlasnya. Bukan ilmu hitam, boleh untuk semua agama, dan tanpa efek samping. Karena itu hasilnya tidak instan.')]
aura_body = sec('alur','Alurnya: baca dulu, baru buka','        <ol class="bzpts bzpts--steps">\n'+'\n'.join(f'          <li class="bzpt"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><div><b>{t}</b><span class="bzpt__d">{d}</span></div></li>' for h,t,d in aura_steps)+'\n        </ol>\n        <div class="actions">'+cek('btn btn--primary cek')+'</div>') \
+ sec('ba-zi-aura','Baca aura sekaligus Ba Zi','''        <p>Sesi <a href="/ba-zi">Ba Zi Reading</a> sudah termasuk Tarot, Baca Aura dan Spiritual Vision dalam satu sesi, lewat video call atau tatap muka di Jakarta.</p>
        <p>Mau tanya soal cinta atau kerja? Lihat juga <a href="/tarot-cinta">Tarot cinta</a> dan <a href="/tarot-karier">Tarot karier</a>.</p>''',band=True) \
+ faq_sec('tanya-jawab-buka-aura','Tanya jawab baca dan buka aura',aura_faq)
open(OUT+'/buka-aura.html','w',encoding='utf-8').write(shell('buka-aura','Baca Aura dan Buka Aura, Mulai Seikhlasnya | Tarot by Aries',
 'Baca aura dan buka aura dengan Aries, mulai seikhlasnya. Bukan ilmu hitam, boleh untuk semua agama, tanpa efek samping. Wajib baca aura dulu.',
 'AURA','Baca dan Buka Aura','Baca Aura dan Buka Aura','Baca aura melihat kondisi auramu sekarang. Dari situ, Aries menyarankan apakah aura perlu dibuka. Keduanya mulai seikhlasnya, tanpa minimal.',
 aura_body,[{"@type":"Service","name":"Baca Aura dan Buka Aura","serviceType":"Aura reading","provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"Country","name":"Indonesia"},"url":SITE+"/buka-aura"},faq_ld(aura_faq)],
 'Halo kak, aku dari website tarotbyaries.com. Mau booking baca/buka aura, boleh dibantu?'))
print('aura ok')

# ---------------- TAROT JAKARTA ----------------
jkt_faq=[("Di mana bisa baca tarot tatap muka di Jakarta?","Dengan Aries, sesi tatap muka diadakan di tempat umum di Jakarta, seperti kafe. Booking lewat WhatsApp, lalu jadwal dan tempatnya disepakati bersama."),
         ("Apakah Aries bisa datang ke rumah?","Tidak. Sesi tatap muka hanya di tempat umum seperti kafe, tidak di rumah pribadi."),
         ("Apakah ada biaya transport?","Gratis transport untuk area Pluit, Jakarta Utara. Di luar Pluit, biaya transport mengikuti tarif GrabCar atau GoCar pulang pergi dari Pluit. Biaya booking tempat serta makanan dan minuman ditanggung klien."),
         ("Berapa lama sesi tatap muka?","Per 30 menit, dan bisa ditambah kelipatan 30 menit. Pertanyaan tidak terbatas selama durasi sesi."),
         ("Bisa Ba Zi tatap muka di Jakarta?","Bisa. Sesi Ba Zi tatap muka sudah termasuk Tarot, Baca Aura dan Spiritual Vision. Kertas catatan kias tulisan tangan aslinya bisa kamu bawa pulang.")]
jkt_opts='''        <ul class="bzsesi__opts">
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">牌</span><div><b>Tarot tatap muka</b><span class="bzpt__d">Per 30 menit, bisa ditambah. Tanya soal cinta, karier atau uang sepuasnya selama sesi.</span></div></li>
          <li><span class="bzpt__han" lang="zh" aria-hidden="true">八</span><div><b>Ba Zi all in tatap muka</b><span class="bzpt__d">Per 30 menit, bisa ditambah. Ba Zi, Tarot, Baca Aura dan Spiritual Vision, plus catatan kias asli yang bisa dibawa pulang.</span></div></li>
        </ul>
        <div class="actions">'''+cek('btn btn--primary cek')+'</div>'
jkt_body = sec('sesi','Sesi tatap muka dengan Aries di Jakarta',jkt_opts) \
+ sec('tempat','Tempat dan transport','''        <ul>
          <li><b>Di tempat umum</b> seperti kafe, tidak di rumah pribadi.</li>
          <li><b>Gratis transport</b> untuk area Pluit, Jakarta Utara.</li>
          <li>Di luar Pluit, transport mengikuti tarif GrabCar atau GoCar pulang pergi dari Pluit.</li>
          <li>Biaya booking tempat serta makanan dan minuman ditanggung klien. Harga untuk 1 orang.</li>
        </ul>''',band=True) \
+ sec('booking','Cara booking','''        <ol>
          <li>Chat Aries di WhatsApp.</li>
          <li>Pilih layanan dan durasi. Belum yakin? Admin bantu pilihkan.</li>
          <li>Sepakati jadwal dan tempat di Jakarta.</li>
          <li>Datang, lalu tanya sepuasnya selama sesi.</li>
        </ol>''') \
+ sec('event','Tarot untuk event di Jakarta','''        <p>Aries juga membuka tarot booth untuk event brand, mall dan kantor, termasuk di Plaza Senayan dan Grand Indonesia. Lihat <a href="/jasa-tarot-event">jasa tarot event</a> dan <a href="/ide-acara-gathering">ide acara gathering</a>.</p>''',band=True) \
+ sec('online','Tidak di Jakarta? Sesi online juga bisa','''        <p>Dari kota mana pun, sesi bisa lewat chat, voice call atau video call. Mulai dari <a href="/tarot-cinta">Tarot cinta</a>, <a href="/tarot-karier">Tarot karier</a>, <a href="/ba-zi">Ba Zi Reading</a> atau <a href="/buka-aura">Baca dan Buka Aura</a>.</p>''') \
+ faq_sec('tanya-jawab-tarot-jakarta','Tanya jawab tarot di Jakarta',jkt_faq,band=True)
open(OUT+'/tarot-jakarta.html','w',encoding='utf-8').write(shell('tarot-jakarta','Tarot Jakarta: Baca Tarot dan Ba Zi Tatap Muka | Tarot by Aries',
 'Baca tarot dan Ba Zi tatap muka di Jakarta dengan Aries, Chinese astrologer sejak 2015. Di kafe, per 30 menit, gratis transport area Pluit.',
 'JAKARTA','Tarot Jakarta','Baca Tarot Tatap Muka di Jakarta','Ketemu langsung dengan Aries, Certified Chinese Astrologer dan Tarot Reader sejak 2015. Sesinya di tempat umum seperti kafe, per 30 menit, dan bisa ditambah.',
 jkt_body,[{"@type":"Service","name":"Baca Tarot Tatap Muka di Jakarta","serviceType":"Tarot reading","provider":{"@id":SITE+"/#org"},"areaServed":{"@type":"City","name":"Jakarta"},"url":SITE+"/tarot-jakarta"},faq_ld(jkt_faq)],
 'Halo kak, aku dari website tarotbyaries.com. Mau booking tarot tatap muka di Jakarta, boleh dibantu pilih paketnya?'))
print('jakarta ok')

# ---------------- CAPS: service and package names start with a capital (all site pages) ----------------
import glob as _g, re
_PH=['coffee aura reading','tarot reader','chinese astrologer','tarot booth','tea leaf reading','beauty feng shui','spiritual vision','short reading','long reading','tarot reading','aura reading','face reading','tea reading','oracle reading','fortune reading','baca aura','buka aura','ba zi','numerology','tarot']
_RX=re.compile(r'(?<![\w\-/.@])('+'|'.join('['+p[0]+p[0].upper()+']'+re.escape(p[1:]) for p in _PH)+r')(?![\w\-/])')
def _cap(s): return _RX.sub(lambda m:' '.join(w[:1].upper()+w[1:] for w in m.group(1).split(' ')),s).replace('Ba Zi reading','Ba Zi Reading')
def _cap_old(s): return _RX.sub(lambda m:' '.join(w[:1].upper()+w[1:] for w in m.group(1).split(' ')),s)
def _attr(tag): return re.sub(r'\b(alt|content|aria-label|title)="([^"]*)"',lambda m:f'{m.group(1)}="{_cap(m.group(2))}"',tag)
def caps_html(h):
    out=[];skip=False
    for part in re.split(r'(<[^>]+>)',h):
        if part.startswith('<'):
            low=part.lower()
            if low.startswith('<script') and 'ld+json' not in low or low.startswith('<style'): skip=True
            elif low.startswith('</script') or low.startswith('</style'): skip=False
            out.append(part if low.startswith(('<script','<link')) else _attr(part))
        else: out.append(part if skip else _cap(part))
    return ''.join(out)
for _f in _g.glob(OUT+'/*.html'):
    _h=open(_f,encoding='utf-8').read(); _n=caps_html(_h)
    if _n!=_h: open(_f,'w',encoding='utf-8').write(_n)
print('caps ok')
````

## `tools/nav.html`

````html
<header>
  <nav class="nav container" aria-label="Utama">
    <a class="brand" href="/"><img class="logo" src="/img/logo-tarot-by-aries.webp" width="44" height="44" alt="">Tarot by Aries</a>
    <ul class="navlinks">
      <li><a href="/#layanan"{CUR_HOME}>Layanan</a></li>
      <li><a href="/harga"{CUR_HARGA}>Harga</a></li>
      <li><a href="/ba-zi"{CUR_BAZI}>Ba Zi</a></li>
      <li data-until="2028-01-25"><a href="/ramalan-shio-2027"{CUR_SHIO}>Shio 2027</a></li>
      <li><a href="/jasa-tarot-event"{CUR_EVENT}>Event</a></li>
      <li><a href="/tentang-aries"{CUR_TENTANG}>Tentang</a></li>
    </ul>
    <a class="btn btn--ghost nav__cta" href="{WA}" aria-label="Whatsapp: booking baca tarot dengan Aries">Whatsapp</a>
  </nav>
</header>
````

## `tools/stamp.py`

````python
"""Stamp CSS URLs with a content hash so browsers never use a stale stylesheet.

Run before every commit that touches CSS:  python3 tools/stamp.py
"""
import hashlib, pathlib, re

SITE = pathlib.Path(__file__).resolve().parent.parent / "site"

def h(path):
    return hashlib.md5(path.read_bytes()).hexdigest()[:8]

style = SITE / "style.css"
css = style.read_text(encoding="utf-8")
for name in ("tokens.css", "fonts.css", "base.css"):
    css = re.sub(r'@import url\("\./' + re.escape(name) + r'(\?v=[0-9a-f]+)?"\);',
                 f'@import url("./{name}?v={h(SITE / name)}");', css)
style.write_text(css, encoding="utf-8")

v = h(style)
for page in SITE.glob("*.html"):
    text = page.read_text(encoding="utf-8")
    new = re.sub(r'href="(\./|/)style\.css(\?v=[0-9a-f]+)?"', f'href="/style.css?v={v}"', text)
    if new != text:
        page.write_text(new, encoding="utf-8")
        print("stamped", page.name)
print("style.css version", v)
````

## `tools/expire.py`

````python
# Removes anything marked data-until (Instagram cards, the Shio 2027 nav link and homepage line)
# once that date has passed (Jakarta time), in site/*.html and the tools/nav.html template,
# drops the whole "Terbaru dari Instagram" block when it is empty,
# and deletes ig-*.webp images no page uses any more.
# Run from the repo root: python3 -I tools/expire.py site
import re, sys, os, glob, datetime
root = sys.argv[1] if len(sys.argv) > 1 else 'site'
today = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=7)).date().isoformat()
changed = False
nav = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'nav.html')
for p in glob.glob(os.path.join(root, '*.html')) + ([nav] if os.path.exists(nav) else []):
    s = open(p, encoding='utf-8').read()
    n = re.sub(r'[ \t]*<(li|p)(?: class="[^"]*")? data-until="(\d{4}-\d{2}-\d{2})">.*?</\1>\n',
               lambda m: '' if m.group(2) < today else m.group(0), s, flags=re.S)
    if '<div class="ig" data-ig>' in n and not re.search(r'<ul class="ig__list">\s*<li', n):
        n = re.sub(r'[ \t]*<!-- ig:.*?<!-- /ig -->\n', '', n, flags=re.S)
    if n != s:
        open(p, 'w', encoding='utf-8').write(n); changed = True; print('updated', p)
used = ''.join(open(p, encoding='utf-8').read() for p in glob.glob(os.path.join(root, '*.html')))
for img in glob.glob(os.path.join(root, 'img', 'ig-*.webp')):
    if os.path.basename(img) not in used:
        os.remove(img); changed = True; print('removed', img)
print('changed' if changed else 'nothing expired', today)
````

## `.github/workflows/expire-instagram.yml`

````yaml
# Every day at 00:05 Jakarta time, remove Instagram cards past their end date.
# The push makes Cloudflare Pages redeploy the site.
name: Remove expired Instagram posts
on:
  schedule:
    - cron: "5 17 * * *"
  workflow_dispatch:
permissions:
  contents: write
jobs:
  expire:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: python3 -I tools/expire.py site
      - run: |
          if [ -n "$(git status --porcelain)" ]; then
            git config user.name "github-actions[bot]"
            git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
            git add -A
            git commit -m "Remove expired Instagram posts"
            git push
          fi
````

## `site/index.html`

````html
<!doctype html>
<html lang="id" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Jasa Baca Tarot Online se-Indonesia | Tarot by Aries</title>
<meta name="description" content="Baca Tarot, Ba Zi dan Buka Aura bersama Aries, Chinese Astrologer. Konsultasi online dari seluruh Indonesia. Cek pricelist dan booking lewat WhatsApp.">
<link rel="canonical" href="https://tarotbyaries.com/">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#6B0000">
<meta name="color-scheme" content="light">
<meta property="og:site_name" content="Tarot by Aries">
<meta property="og:title" content="Jasa Baca Tarot Online se-Indonesia | Tarot by Aries">
<meta property="og:description" content="Premium Tarot Reading dan spiritual services bersama Aries, Chinese Astrologer. Konsultasi online dari seluruh Indonesia.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://tarotbyaries.com/">
<meta property="og:locale" content="id_ID">
<meta property="og:image" content="https://tarotbyaries.com/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Tarot by Aries, baca Tarot dan Ba Zi online se-Indonesia">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Jasa Baca Tarot Online se-Indonesia | Tarot by Aries">
<meta name="twitter:description" content="Premium Tarot Reading dan spiritual services bersama Aries, Chinese Astrologer. Konsultasi online dari seluruh Indonesia.">
<meta name="twitter:image" content="https://tarotbyaries.com/og-image.jpg">
<link rel="manifest" href="./manifest.webmanifest">
<link rel="icon" href="./icons/icon-192.png" type="image/png">
<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Tarot by Aries">
<link rel="stylesheet" href="/style.css?v=a108bc0b">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://tarotbyaries.com/#website",
      "url": "https://tarotbyaries.com/",
      "name": "Tarot by Aries",
      "inLanguage": "id-ID",
      "publisher": {
        "@id": "https://tarotbyaries.com/#org"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://tarotbyaries.com/#webpage",
      "url": "https://tarotbyaries.com/",
      "name": "Jasa Baca Tarot Online se-Indonesia | Tarot by Aries",
      "inLanguage": "id-ID",
      "isPartOf": {
        "@id": "https://tarotbyaries.com/#website"
      },
      "about": {
        "@id": "https://tarotbyaries.com/#org"
      },
      "dateModified": "2026-12-15",
      "potentialAction": {
        "@type": "CommunicateAction",
        "name": "Booking lewat WhatsApp",
        "target": "https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://tarotbyaries.com/#org",
      "name": "Tarot by Aries",
      "url": "https://tarotbyaries.com/",
      "logo": "https://tarotbyaries.com/icons/icon-512.png",
      "image": "https://tarotbyaries.com/og-image.jpg",
      "description": "Premium Tarot Reading dan spiritual services bersama Aries, Chinese Astrologer. Konsultasi online dari seluruh Indonesia.",
      "areaServed": {
        "@type": "Country",
        "name": "Indonesia"
      },
      "sameAs": [
        "https://www.instagram.com/tarotbyaries/"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+62-898-2489-010",
        "contactType": "customer service",
        "areaServed": "ID",
        "availableLanguage": [
          "Indonesian"
        ],
        "url": "https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F"
      },
      "founder": {
        "@id": "https://tarotbyaries.com/#aries"
      },
      "subjectOf": [
        {
          "@type": "CreativeWork",
          "url": "https://jurnalpost.com/tarot-by-aries-kombinasi-psikologi-dan-public-speaking-dalam-dunia-tarot/63578",
          "publisher": {
            "@type": "Organization",
            "name": "Jurnal Post"
          },
          "name": "Tarot by Aries: Kombinasi Psikologi dan Public Speaking dalam Dunia Tarot"
        },
        {
          "@type": "CreativeWork",
          "url": "https://www.metrotvnews.com/read/kBVCMD2P-svarna-kartini-2026-sukses-digelar-soroti-kekuatan-dan-perjalanan-perempuan-modern",
          "publisher": {
            "@type": "Organization",
            "name": "Metro TV News"
          },
          "name": "Svarna Kartini 2026 Sukses Digelar, Soroti Kekuatan dan Perjalanan Perempuan Modern"
        },
        {
          "@type": "CreativeWork",
          "url": "https://www.medcom.id/gaya/community/Zke1Yrvk-tarot-kian-dilirik-perempuan-modern-jadi-ruang-refleksi-di-tengah-tekanan-hidup",
          "publisher": {
            "@type": "Organization",
            "name": "Medcom.id"
          },
          "name": "Tarot Kian Dilirik Perempuan Modern, Jadi Ruang Refleksi di Tengah Tekanan Hidup"
        }
      ]
    },
    {
      "@type": "Person",
      "@id": "https://tarotbyaries.com/#aries",
      "name": "Aries",
      "jobTitle": "Tarot Reader dan Chinese Astrologer",
      "worksFor": {
        "@id": "https://tarotbyaries.com/#org"
      },
      "knowsAbout": [
        "Tarot",
        "Ba Zi",
        "Astrologi Tionghoa",
        "Shio"
      ],
      "sameAs": [
        "https://www.instagram.com/tarotbyaries/"
      ]
    },
    {
      "@type": "Service",
      "name": "Baca Tarot Online",
      "serviceType": "Tarot Reading",
      "provider": {
        "@id": "https://tarotbyaries.com/#org"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Indonesia"
      },
      "url": "https://tarotbyaries.com/#layanan",
      "offers": {
        "@type": "Offer",
        "url": "https://tarotbyaries.com/harga",
        "availability": "https://schema.org/InStock",
        "areaServed": {
          "@type": "Country",
          "name": "Indonesia"
        }
      }
    },
    {
      "@type": "Service",
      "name": "Ba Zi (Chinese Astrology)",
      "serviceType": "Chinese astrology",
      "provider": {
        "@id": "https://tarotbyaries.com/#org"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Indonesia"
      },
      "url": "https://tarotbyaries.com/#layanan",
      "offers": {
        "@type": "Offer",
        "url": "https://tarotbyaries.com/harga",
        "availability": "https://schema.org/InStock",
        "areaServed": {
          "@type": "Country",
          "name": "Indonesia"
        }
      }
    },
    {
      "@type": "Service",
      "name": "Buka Aura",
      "serviceType": "Spiritual service",
      "provider": {
        "@id": "https://tarotbyaries.com/#org"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Indonesia"
      },
      "url": "https://tarotbyaries.com/#layanan",
      "offers": {
        "@type": "Offer",
        "url": "https://tarotbyaries.com/harga",
        "availability": "https://schema.org/InStock",
        "areaServed": {
          "@type": "Country",
          "name": "Indonesia"
        }
      }
    },
    {
      "@type": "Service",
      "name": "Tarot untuk Event dan Brand",
      "serviceType": "Event entertainment",
      "provider": {
        "@id": "https://tarotbyaries.com/#org"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Indonesia"
      },
      "url": "https://tarotbyaries.com/#layanan",
      "offers": {
        "@type": "Offer",
        "url": "https://tarotbyaries.com/harga",
        "availability": "https://schema.org/InStock",
        "areaServed": {
          "@type": "Country",
          "name": "Indonesia"
        }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://tarotbyaries.com/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Apa itu Tarot by Aries?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tarot by Aries adalah layanan baca Tarot, Ba Zi dan Buka Aura oleh Aries, seorang Tarot Reader dan Chinese Astrologer. Sesinya online, jadi bisa diikuti dari seluruh Indonesia."
          }
        },
        {
          "@type": "Question",
          "name": "Apakah bisa baca Tarot online dari luar Jakarta?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bisa. Semua layanan tersedia online lewat chat, voice note, voice call atau video call. Sesi tatap muka juga tersedia di Jakarta, di tempat umum seperti kafe."
          }
        },
        {
          "@type": "Question",
          "name": "Bagaimana cara booking baca Tarot dengan Aries?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chat WhatsApp Aries di +62 898-2489-010, minta pricelist, pilih layanan, lalu atur jadwal sesi online."
          }
        },
        {
          "@type": "Question",
          "name": "Berapa harga baca Tarot di Tarot by Aries?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Harga lengkap ada di pricelist Tarot by Aries: https://drive.google.com/drive/folders/1-YWCnnAaaZpwC-bwHr7j6_1Nku-ycYYP?usp=sharing . Daftar layanan dan durasinya ada di https://tarotbyaries.com/harga"
          }
        },
        {
          "@type": "Question",
          "name": "Apakah Tarot by Aries bisa diundang ke event?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bisa. Aries membuka Tarot Booth untuk event dan aktivasi brand, misalnya di Metro TV, Plaza Senayan, Tuku Coffee dan Jakarta X Beauty. Portfolio lengkapnya ada di tarotbyaries.com/jasa-tarot-event."
          }
        },
        {
          "@type": "Question",
          "name": "Apa itu Ba Zi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ba Zi (八字) adalah astrologi Tionghoa yang membaca peta kelahiran dari tahun, bulan, tanggal dan jam lahir seseorang."
          }
        }
      ]
    }
  ]
}
</script>
<script>
/* Always open at the top: no remembered scroll, no jump to an old #anchor. */
(function () {
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
})();
</script>
</head>
<body>
<a class="skip" href="#main">Lewati ke isi</a>

<header>
  <nav class="nav container" aria-label="Utama">
    <a class="brand" href="/"><img class="logo" src="/img/logo-tarot-by-aries.webp" width="44" height="44" alt="">Tarot by Aries</a>
    <ul class="navlinks">
      <li><a href="/#layanan">Layanan</a></li>
      <li><a href="/harga">Harga</a></li>
      <li><a href="/ba-zi">Ba Zi</a></li>
      <li data-until="2028-01-25"><a href="/ramalan-shio-2027">Shio 2027</a></li>
      <li><a href="/jasa-tarot-event">Event</a></li>
      <li><a href="/tentang-aries">Tentang</a></li>
    </ul>
    <a class="btn btn--ghost nav__cta" href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F" aria-label="Whatsapp: booking baca Tarot dengan Aries">Whatsapp</a>
  </nav>
</header>

<main id="main">
  <section class="hero container" aria-labelledby="top">
    <div class="fx" id="fx" aria-hidden="true"></div>
    <div class="kal" id="kal" hidden>
      <span class="kal__seal" lang="zh" aria-hidden="true" id="kal-seal"></span><span class="kal__txt"><span class="kal__l1" id="kal-l1"></span><span class="kal__l2" id="kal-l2"></span></span>
    </div>
<script>
(function(){
  try{
    var k=document.getElementById("kal"),now=new Date();
    var p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(now).split("-");
    var Y=+p[0],M=+p[1],D=+p[2],today=new Date(Date.UTC(Y,M-1,D,12));
    var o={};new Intl.DateTimeFormat("en-u-ca-chinese",{timeZone:"UTC",month:"numeric",day:"numeric"}).formatToParts(today).forEach(function(x){o[x.type]=x.value});
    var lm=parseInt(o.month,10),ld=+o.day,leap=/bis/i.test(o.month||"");if(!lm||!ld)return;
    var MN=["","正月","二月","三月","四月","五月","六月","七月","八月","九月","十月","冬月","腊月"],N="一二三四五六七八九十";
    var dn=ld===10?"初十":ld===20?"二十":ld===30?"三十":(ld<11?"初":ld<20?"十":ld<30?"廿":"三")+N[(ld-1)%10];
    var S="甲乙丙丁戊己庚辛壬癸",B="子丑寅卯辰巳午未申酉戌亥",
        SH=["Tikus","Kerbau","Macan","Kelinci","Naga","Ular","Kuda","Kambing","Monyet","Ayam","Anjing","Babi"],
        EL=["Kayu","Kayu","Api","Api","Tanah","Tanah","Logam","Logam","Air","Air"],
        HARI=["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],
        BLN=["","Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
    var di=((Math.round((today-Date.UTC(2000,0,1,12))/864e5)+54)%60+60)%60,ds=di%10,db=di%12;
    document.getElementById("kal-seal").textContent=B[db];
    document.getElementById("kal-l1").textContent=HARI[today.getUTCDay()]+", "+D+" "+BLN[M]+" "+Y+" \u00b7 BE "+(Y+543);
    document.getElementById("kal-l2").innerHTML="<span lang=\"zh\">"+(leap?"闰":"")+MN[lm]+dn+" "+S[ds]+B[db]+"\u65e5</span>, hari "+SH[db]+" "+EL[ds]+"<br>Ciong hari ini: Shio <b>"+SH[(db+6)%12]+"</b>";
    k.hidden=false;
  }catch(e){}
})();
</script>
    <img class="hero__logo" src="./img/logo-tarot-by-aries.webp" width="136" height="136" alt="Logo Tarot by Aries: naga dan sinar dalam lingkaran">
    <h1 id="top"><span class="h1-kicker">Jasa Baca Tarot &amp; Ba Zi Online</span> Tarot by Aries<span class="seal" lang="zh" aria-label="馬, Kuda">馬</span></h1>
    <p class="lead">Premium Tarot Reading and Spiritual Services. Chinese Astrologer.</p>
    <div class="mode" role="tablist" aria-label="Kebutuhan kamu">
      <button role="tab" id="t-read" aria-controls="p-read" aria-selected="true">Consultation</button>
      <button role="tab" id="t-event" aria-controls="p-event" aria-selected="false" tabindex="-1">Event &amp; brand</button>
    </div>
    <div class="panel" role="tabpanel" id="p-read" aria-labelledby="t-read">
      <a class="act act--wa" href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/></svg><span class="act__txt"><span class="act__t"><b>Whatsapp</b> Aries</span><span class="act__s">Bazi-Tarot-Baca &amp; Buka Aura</span></span></a>
      <div class="act act--pl act--split"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/></svg><span class="act__txt"><span class="act__t"><b>Pricelist</b> Aries</span><span class="act__s">Tarot-Baca &amp; Buka Aura</span><span class="act__links"><a href="/harga#paket">Pilihan paket</a><a href="https://drive.google.com/drive/folders/1-YWCnnAaaZpwC-bwHr7j6_1Nku-ycYYP?usp=sharing" target="_blank" rel="noopener">Katalog (G Drive)</a></span></span></div>
      <a class="act act--pl" href="/ba-zi"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/></svg><span class="act__txt"><span class="act__t"><b>Pricelist Ba Zi</b> with Aries <span class="tag" lang="zh">八字</span></span><span class="act__s">Ba Zi Katalog</span></span></a>
      <a class="act act--team" href="https://wa.me/message/D5Y35VQM54VCG1"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/></svg><span class="act__txt"><span class="act__t"><b>Whatsapp</b> Team Aries</span><span class="act__s">Promo Tarot Seikhlasnya and Spiritual Services</span></span></a>
    </div>
    <div class="panel" role="tabpanel" id="p-event" aria-labelledby="t-event">
      <a class="act act--wa" href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20%28halaman%20event%29.%20Mau%20minta%20rate%20card%20event.%20Tanggal%3A%20%2C%20lokasi%3A%20%2C%20durasi%3A%20%2C%20jumlah%20tamu%3A%20"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z"/></svg><span class="act__txt"><span class="act__t"><b>Whatsapp</b> Event &amp; Collaboration</span><span class="act__s">Event-Collab-Partnership Inquiries</span></span></a>
      <a class="act act--pl" href="/jasa-tarot-event"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/></svg><span class="act__txt"><span class="act__t"><b>Event Portfolio</b> and Collaborations</span><span class="act__s">Layanan, brand dan foto event</span></span></a>
      <a class="act act--team" href="#photos"><svg class="act__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg><span class="act__txt"><span class="act__t">See our <b>past events</b> &amp; brands</span><span class="act__s">Events and brands we’ve worked with</span></span></a>
    </div>
    <p class="kabar" data-until="2028-01-25"><a href="/ramalan-shio-2027"><span class="seal seal--kabar" lang="zh" aria-hidden="true">未</span><span><b>Ramalan Shio 2027</b> sudah ada. Cek shio kamu</span></a></p>
  </section>
  <div class="bazi" tabindex="0" role="region" aria-label="Enam puluh pasangan Ba Zi, 天干地支">
    <div class="bazi__track"><span lang="zh">甲子 乙丑 丙寅 丁卯 戊辰 己巳 庚午 辛未 壬申 癸酉 甲戌 乙亥 丙子 丁丑 戊寅 己卯 庚辰 辛巳 壬午 癸未 甲申 乙酉 丙戌 丁亥 戊子 己丑 庚寅 辛卯 壬辰 癸巳 甲午 乙未 丙申 丁酉 戊戌 己亥 庚子 辛丑 壬寅 癸卯 甲辰 乙巳 丙午 丁未 戊申 己酉 庚戌 辛亥 壬子 癸丑 甲寅 乙卯 丙辰 丁巳 戊午 己未 庚申 辛酉 壬戌 癸亥</span><span lang="zh" aria-hidden="true">甲子 乙丑 丙寅 丁卯 戊辰 己巳 庚午 辛未 壬申 癸酉 甲戌 乙亥 丙子 丁丑 戊寅 己卯 庚辰 辛巳 壬午 癸未 甲申 乙酉 丙戌 丁亥 戊子 己丑 庚寅 辛卯 壬辰 癸巳 甲午 乙未 丙申 丁酉 戊戌 己亥 庚子 辛丑 壬寅 癸卯 甲辰 乙巳 丙午 丁未 戊申 己酉 庚戌 辛亥 壬子 癸丑 甲寅 乙卯 丙辰 丁巳 戊午 己未 庚申 辛酉 壬戌 癸亥</span></div>
  </div>

  <section class="reveal sec" aria-labelledby="h-svc" id="layanan">
    <div class="container">
      <h2 id="h-svc">Layanan baca Tarot online</h2>
      <p class="svc__intro">Bawa pertanyaanmu soal cinta, kerja atau uang. Aries, Chinese Astrologer sejak 2015, membacanya dengan Tarot dan Ba Zi, lalu memberi langkah yang bisa langsung kamu jalankan. Online dari kota mana pun, atau <a href="/tarot-jakarta">tatap muka di Jakarta</a>.</p>
      <ul class="svc">
        <li><h3>Baca Tarot cinta, karier dan keuangan</h3><p>Untuk pertanyaan soal cinta, karier, keuangan atau keputusan yang sedang kamu timbang. Lihat <a href="/tarot-cinta">Tarot cinta</a> dan <a href="/tarot-karier">Tarot karier</a>.</p></li>
        <li><h3><a href="/ba-zi">Ba Zi, astrologi Tionghoa</a> <span lang="zh">八字</span></h3><p>Membaca peta kelahiran Tionghoa dari tanggal dan jam lahir kamu, dengan fokus mitigasi risiko dan aktivasi rezeki.</p></li>
        <li><h3>Baca dan Buka Aura</h3><p>Baca Aura mulai seikhlasnya, tanpa minimal. Buka Aura juga mulai seikhlasnya, dan wajib Baca Aura dulu. <a href="/buka-aura">Selengkapnya</a>.</p></li>
        <li><h3>Tarot untuk event dan brand</h3><p>Tarot Booth untuk event dan aktivasi brand, seperti di Metro TV, Plaza Senayan dan Tuku Coffee.</p></li>
      </ul>
      <h3 class="svc__how">Cara booking baca Tarot online</h3>
      <ol class="steps">
        <li>Chat Aries di <a href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F">WhatsApp</a>.</li>
        <li>Pilih layanan dari <a href="/harga">daftar harga</a>.</li>
        <li>Atur jadwal sesi online kamu.</li>
      </ol>
    </div>
  </section>

  <section class="reveal sec" aria-labelledby="h-faq" id="tanya-jawab">
    <div class="container">
      <h2 id="h-faq">Tanya jawab seputar baca Tarot online</h2>
      <ul class="svc faq">
        <li><h3>Apa itu Tarot by Aries?</h3><p>Tarot by Aries adalah layanan baca Tarot, Ba Zi dan Buka Aura oleh Aries, seorang Tarot Reader dan Chinese Astrologer. Sesinya online, jadi bisa diikuti dari seluruh Indonesia.</p></li>
        <li><h3>Apakah bisa baca Tarot online dari luar Jakarta?</h3><p>Bisa. Semua layanan tersedia online lewat chat, voice note, voice call atau video call. Sesi tatap muka juga tersedia di Jakarta, di tempat umum seperti kafe.</p></li>
        <li><h3>Bagaimana cara booking baca Tarot dengan Aries?</h3><p>Chat <a href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F">WhatsApp Aries di +62 898-2489-010</a>, minta pricelist, pilih layanan, lalu atur jadwal sesi online.</p></li>
        <li><h3>Berapa harga baca Tarot di Tarot by Aries?</h3><p>Harga lengkap ada di pricelist Tarot by Aries. <a href="https://drive.google.com/drive/folders/1-YWCnnAaaZpwC-bwHr7j6_1Nku-ycYYP?usp=sharing" target="_blank" rel="noopener">Klik di sini untuk cek harga</a>, atau lihat daftar layanan dan durasinya di <a href="/harga">halaman harga</a>.</p></li>
        <li><h3>Apakah Tarot by Aries bisa diundang ke event?</h3><p>Bisa. Aries membuka Tarot Booth untuk event dan aktivasi brand, misalnya di Metro TV, Plaza Senayan, Tuku Coffee dan Jakarta X Beauty. <a href="/jasa-tarot-event">Portfolio event lengkap</a> ada di halaman jasa Tarot event. Cari konsep acara? Lihat <a href="/ide-acara-gathering">8 ide acara gathering kantor</a>.</p></li>
        <li><h3>Apa itu Ba Zi?</h3><p>Ba Zi (八字) adalah astrologi Tionghoa yang membaca peta kelahiran dari tahun, bulan, tanggal dan jam lahir seseorang.</p></li>
      </ul>
    </div>
  </section>

  <section class="reveal sec sec--band sec--event" aria-labelledby="h-event" id="events">
    <div class="container">
      <span class="seal seal--sm" lang="zh" aria-hidden="true">合作</span>
      <h2 id="h-event">Jasa Tarot untuk event dan brand</h2>
      
      <ul class="rows">
        <li><a class="row" href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20%28halaman%20event%29.%20Mau%20minta%20rate%20card%20event.%20Tanggal%3A%20%2C%20lokasi%3A%20%2C%20durasi%3A%20%2C%20jumlah%20tamu%3A%20"><span class="row__title">Event-Collab-Partnership <b>Whatsapp</b></span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
        <li><a class="row" href="/jasa-tarot-event"><span class="row__title"><b>Event Portfolio</b> and Collaborations</span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
      </ul>
    </div>
  </section>

  <section class="reveal sec" aria-labelledby="h-brands">
    <div class="container">
      <h2 id="h-brands">Brand yang pernah bekerja sama</h2>
      <ul class="wall">
        <li><img src="./img/metro-tv.webp" width="150" height="35" alt="Metro TV" loading="lazy"></li>
        <li><img src="./img/youtube.webp" width="240" height="99" alt="YouTube" loading="lazy"></li>
        <li><img src="./img/bisnis-indonesia.webp" width="360" height="69" alt="Bisnis Indonesia" loading="lazy"></li>
        <li><img src="./img/bmw.webp" width="121" height="120" alt="BMW" loading="lazy"></li>
        <li><img src="./img/mercedes-benz.webp" width="208" height="120" alt="Mercedes-Benz" loading="lazy"></li>
        <li><img src="./img/dbs.webp" width="360" height="108" alt="DBS" loading="lazy"></li>
        <li><img src="./img/grand-indonesia.webp" width="360" height="33" alt="Grand Indonesia" loading="lazy"></li>
        <li><img src="./img/plaza-senayan.webp" width="141" height="120" alt="Plaza Senayan" loading="lazy"></li>
        <li><img src="./img/hotel-mulia.webp" width="257" height="120" alt="Hotel Mulia Senayan Jakarta" loading="lazy"></li>
        <li><img src="./img/haidilao.webp" width="360" height="110" alt="Haidilao Hot Pot" loading="lazy"></li>
        <li><img src="./img/somethinc.webp" width="250" height="120" alt="Somethinc" loading="lazy"></li>
        <li><img src="./img/saff-co.webp" width="131" height="120" alt="Saff &amp; Co." loading="lazy"></li>
        <li><img src="./img/enfagrow.webp" width="196" height="120" alt="Enfagrow A+ Pro" loading="lazy"></li>
        <li><img src="./img/lashboss.webp" width="160" height="63" alt="LashBoss" loading="lazy"></li>
        <li><img src="./img/tuku-coffee.webp" width="160" height="160" alt="Tuku Coffee" loading="lazy"></li>
        <li class="wall-note">and many more</li>
      </ul>
    </div>
  </section>

  <div class="bazi bazi--rev" tabindex="0" role="region" aria-label="Dua belas shio dan lima unsur">
    <div class="bazi__track"><span lang="zh">子鼠 丑牛 寅虎 卯兔 辰龍 巳蛇 午馬 未羊 申猴 酉雞 戌狗 亥豬 木 火 土 金 水</span><span lang="zh" aria-hidden="true">子鼠 丑牛 寅虎 卯兔 辰龍 巳蛇 午馬 未羊 申猴 酉雞 戌狗 亥豬 木 火 土 金 水</span></div>
  </div>

  <section class="reveal sec sec--band" aria-labelledby="h-press">
    <div class="container sec__grid">
      <h2 id="h-press">Tarot by Aries di media</h2>
      <ul class="rows">
        <li><a class="row" href="https://jurnalpost.com/tarot-by-aries-kombinasi-psikologi-dan-public-speaking-dalam-dunia-tarot/63578"><span><span class="row__src">Jurnal Post</span><span class="row__title">Tarot by Aries: Kombinasi Psikologi dan Public Speaking dalam Dunia Tarot</span></span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
        <li><a class="row" href="https://www.metrotvnews.com/read/kBVCMD2P-svarna-kartini-2026-sukses-digelar-soroti-kekuatan-dan-perjalanan-perempuan-modern"><span><span class="row__src">Metro TV News</span><span class="row__title">Svarna Kartini 2026 Sukses Digelar, Soroti Kekuatan dan Perjalanan Perempuan Modern</span></span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
        <li><a class="row" href="https://www.medcom.id/gaya/community/Zke1Yrvk-tarot-kian-dilirik-perempuan-modern-jadi-ruang-refleksi-di-tengah-tekanan-hidup"><span><span class="row__src">Medcom.id</span><span class="row__title">Tarot Kian Dilirik Perempuan Modern, Jadi Ruang Refleksi di Tengah Tekanan Hidup</span></span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
        <li><a class="row" href="https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MDU2Mzc4OTE4MDkzODgy?story_media_id=3575553190550629028&amp;igsh=YnZwOXQ0aHlkOWU3"><span><span class="row__src">Bisnis Indonesia</span><span class="row__title">Sekali Ramal, Pundi Pun Tebal</span></span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
      </ul>
    </div>
  </section>

  <section class="notice" aria-labelledby="h-disc">
    <div class="container sec__grid">
      <h2 id="h-disc">DISCLAIMER</h2>
      <ul class="rows">
        <li><a class="row" href="https://www.instagram.com/p/DUpp87Yk3Gp/?utm_source=ig_web_copy_link&amp;igsh=MzRlODBiNWFlZA=="><span class="row__title">Plagiarism Notice: Beware of Unauthorized Duplication</span><span class="row__go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a></li>
      </ul>
    </div>
  </section>

  <section class="reveal sec" aria-labelledby="h-photos" id="photos">
    <div class="container">
      <h2 id="h-photos">Event Tarot sebelumnya</h2>
      <div class="strip-wrap">
        <ul class="strip" id="strip" tabindex="0" aria-label="Foto event, geser ke samping">
          <li><figure class="shot"><img src="./img/event-jakarta-x-beauty.webp" width="640" height="800" alt="Tarot by Aries di event Jakarta X Beauty" loading="lazy"><figcaption>Jakarta X Beauty</figcaption></figure></li>
          <li><figure class="shot"><img src="./img/event-metro-tv.webp" width="640" height="800" alt="Tarot by Aries di event Metro TV" loading="lazy"><figcaption>Metro TV</figcaption></figure></li>
          <li><figure class="shot"><img src="./img/event-azarine.webp" width="640" height="800" alt="Tarot by Aries di event Azarine Beauty" loading="lazy"><figcaption>Azarine Beauty</figcaption></figure></li>
          <li><figure class="shot"><img src="./img/event-tuku-coffee.webp" width="640" height="800" alt="Tarot by Aries di event Tuku Coffee" loading="lazy"><figcaption>Tuku Coffee</figcaption></figure></li>
          <li><figure class="shot"><img src="./img/event-plaza-senayan.webp" width="640" height="800" alt="Tarot by Aries di event Plaza Senayan" loading="lazy"><figcaption>Plaza Senayan</figcaption></figure></li>
          <li><figure class="shot"><img src="./img/event-realco.webp" width="640" height="800" alt="Tarot by Aries di event Realco" loading="lazy"><figcaption>Realco</figcaption></figure></li>
        </ul>
        <div class="strip-nav" id="strip-nav" hidden>
          <button class="round" type="button" id="prev" aria-label="Foto sebelumnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button>
          <button class="round" type="button" id="next" aria-label="Foto berikutnya"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
        </div>
      </div>
      <!-- ig: posts with data-until disappear after that date (Jakarta time). tools/expire.py deletes them from the code daily. -->
      <div class="ig" data-ig>
        <h3 class="ig__h">Terbaru dari Instagram</h3>
        <ul class="ig__list">
          <li data-until="2027-02-15"><a class="ig__card" href="https://www.instagram.com/p/DgcMQ3Ek_5e/" target="_blank" rel="noopener"><img src="./img/ig-ramalan-imlek-2027.webp" width="640" height="800" alt="Papan ramalan 12 shio tahun 2027 di sebuah kelenteng di Singapura" loading="lazy"><span class="ig__t">Ramalan Imlek 2027: siapkan tahun Kambing Api dengan Ba Zi</span><span class="ig__more">Lihat di Instagram</span></a></li>
          <li data-until="2027-02-15"><a class="ig__card" href="https://www.instagram.com/p/Dg946m9Tbwh/" target="_blank" rel="noopener"><img src="./img/ig-shio-rezeki-2027.webp" width="640" height="800" alt="Aries membahas shio yang kebanjiran rezeki di 2027" loading="lazy"><span class="ig__t">Shio dikejar rezeki 2027. Shio kamu bukan?</span><span class="ig__more">Lihat di Instagram</span></a></li>
        </ul>
      </div>
      <script>(()=>{const t=new Date(Date.now()+7*36e5).toISOString().slice(0,10);document.querySelectorAll('[data-until]').forEach(e=>{if(e.dataset.until<t)e.remove()});const b=document.querySelector('[data-ig]');if(b&&!b.querySelector('li'))b.remove()})();</script>
      <!-- /ig -->
    </div>
  </section>

</main>
<nav class="dock" aria-label="Aksi cepat"><a class="btn btn--ghost" id="dock-a" href="/harga">Pricelist</a><a class="btn btn--primary" id="dock-b" href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F">Whatsapp</a></nav>

<footer class="colophon">
  <div class="container colophon__grid">
    <a class="brand" href="#"><img class="logo" src="./img/logo-tarot-by-aries.webp" width="44" height="44" alt="">Tarot by Aries</a>
    <div>
      <div class="colophon__links">
        <a href="https://www.instagram.com/tarotbyaries/" aria-label="Instagram @tarotbyaries">Instagram</a>
        <a href="https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F" aria-label="Whatsapp +62 898-2489-010">Whatsapp</a>
      </div>
      <p>@tarotbyaries | Chinese Astrologer</p>
      <p>WhatsApp +62 898-2489-010 · Konsultasi online se-Indonesia</p>
    </div>
  </div>
</footer>

<script>
document.documentElement.classList.replace("no-js","js");
(function () {
  function top() { if (!location.hash) window.scrollTo(0, 0); }
  top();
  window.addEventListener("load", top);
  window.addEventListener("pageshow", function (e) { if (e.persisted) top(); });
})();
(function () {
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -10% 0px" }) : null;
  document.querySelectorAll(".reveal").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
})();
(function () {
  var strip = document.getElementById("strip"), nav = document.getElementById("strip-nav"),
      prev = document.getElementById("prev"), next = document.getElementById("next");
  function step() { var li = strip.querySelector("li"); return li ? li.getBoundingClientRect().width + 24 : 280; }
  function sync() {
    var over = strip.scrollWidth > strip.clientWidth + 4;
    nav.hidden = !over;
    prev.disabled = strip.scrollLeft <= 2;
    next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
  }
  prev.addEventListener("click", function () { strip.scrollBy({ left: -step(), behavior: "smooth" }); });
  next.addEventListener("click", function () { strip.scrollBy({ left: step(), behavior: "smooth" }); });
  strip.addEventListener("scroll", sync, { passive: true });
  window.addEventListener("resize", sync);
  strip.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); strip.scrollBy({ left: step(), behavior: "smooth" }); }
    if (e.key === "ArrowLeft") { e.preventDefault(); strip.scrollBy({ left: -step(), behavior: "smooth" }); }
  });
  sync();
  document.querySelectorAll(".bazi").forEach(function(bz){bz.addEventListener("click",function(){bz.classList.toggle("is-paused");});});
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", function () { try { navigator.serviceWorker.register("./sw.js").catch(function () {}); } catch (e) {} });
  }
})();

(function () {
  var tabs=[].slice.call(document.querySelectorAll('.mode [role="tab"]'));
  var dockA=document.getElementById('dock-a'), dockB=document.getElementById('dock-b');
  var dock={read:[['Pricelist','/harga'],['Whatsapp','https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20tarotbyaries.com.%20Mau%20booking%20tarot/bazi/baca/buka%20aura%2C%20boleh%20dibantu%20pilih%20paketnya%3F']],event:[['Portfolio','/jasa-tarot-event'],['Whatsapp Event','https://wa.me/628982489010?text=Halo%20kak%2C%20aku%20dari%20website%20%28halaman%20event%29.%20Mau%20minta%20rate%20card%20event.%20Tanggal%3A%20%2C%20lokasi%3A%20%2C%20durasi%3A%20%2C%20jumlah%20tamu%3A%20']]};
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
    var d=dock[t.id==='t-read'?'read':'event'];dockA.textContent=d[0][0];dockA.href=d[0][1];dockB.textContent=d[1][0];dockB.href=d[1][1];}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();var x=tabs[(i+n+tabs.length)%tabs.length];x.focus();sel(x);}});});
  sel(tabs[0]);
})();
</script>
<script>
(function () {
  var fx = document.getElementById("fx"), pick = document.getElementById("fxpick");
  if (!fx) return;
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function r(a, b) { return a + (b - a) * rnd(); }
  function f(n) { return n.toFixed(2); }
  function st(o) { var s = ""; for (var k in o) s += k + ":" + o[k] + ";"; return s; }

  var HORSE_BODY = '<g fill="currentColor"><path d="M30 34 C30 26 40 25 50 27 C58 28 64 27 70 26 C74 20 80 13 88 9 C92 7 96 8 99 11 L108 20 C110 22 109 25 106 25 L99 23 C96 26 92 30 90 34 C89 42 84 46 76 46 C66 47 56 46 46 47 C36 47 30 42 30 34 Z"/><path d="M92 10 L94 3 L97 9 Z"/><path d="M89 9 L84 7 L83 12 L78 12 L77 17 L72 18 L71 25 L76 26 Z" fill="var(--color-ink)"/><path d="M32 32 C22 27 14 31 6 25 C10 33 16 37 24 37 C18 39 12 43 6 42 C16 47 26 43 32 39 Z"/><circle cx="99" cy="15" r="1.1" fill="var(--color-paper-2)"/></g>';
  var LEGS_A = '<path d="M80 42 L95 49 L103 57"/><path d="M75 44 L85 56 L83 65"/><path d="M38 42 L25 51 L13 55"/><path d="M45 44 L40 56 L33 64"/>';
  var LEGS_B = '<path d="M80 42 L89 52 L82 59"/><path d="M75 44 L72 56 L77 64"/><path d="M40 42 L51 54 L58 61"/><path d="M45 44 L47 56 L53 63"/>';
  function horse(g) {
    var leg = function (cls, d) { return '<g class="fxa ' + cls + '" style="--dur:' + g + 's" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round">' + d + '</g>'; };
    return '<svg viewBox="0 0 120 70"><g class="fxa fx-bob" style="--dur:' + f(g / 2) + 's;transform-box:fill-box;transform-origin:50% 60%">' + HORSE_BODY + leg("fx-la", LEGS_A) + leg("fx-lb", LEGS_B) + '</g></svg>';
  }
  var EMB = {
    sun: '<circle cx="20" cy="32" r="6" fill="var(--color-accent)"/><g stroke="var(--color-accent)" stroke-width="1.6" stroke-linecap="round"><path d="M20 20v4M20 40v4M8 32h4M28 32h4M11.5 23.5l2.8 2.8M25.7 37.7l2.8 2.8M28.5 23.5l-2.8 2.8M14.3 37.7l-2.8 2.8"/></g>',
    moon: '<path d="M24 22 A10 10 0 1 0 24 42 A8 8 0 1 1 24 22 Z" fill="var(--color-accent)"/>',
    star: '<path d="M20 20 L22.6 28.4 L31.4 28.4 L24.3 33.6 L27 42 L20 36.8 L13 42 L15.7 33.6 L8.6 28.4 L17.4 28.4 Z" fill="var(--color-accent)"/>',
    eye: '<path d="M8 32 C13 25 27 25 32 32 C27 39 13 39 8 32 Z" fill="none" stroke="var(--color-accent)" stroke-width="1.6"/><circle cx="20" cy="32" r="3.6" fill="var(--color-accent)"/>'
  };
  function card(e) {
    var front = '<svg class="fx-face" viewBox="0 0 40 64"><rect x="1" y="1" width="38" height="62" rx="4" fill="var(--color-paper-2)" stroke="var(--color-ink)" stroke-width="1.6"/><rect x="4.5" y="4.5" width="31" height="55" rx="2" fill="none" stroke="var(--color-accent)" stroke-width="0.8"/>' + EMB[e] + '<path d="M12 52h16" stroke="var(--color-ink)" stroke-width="1.2" stroke-linecap="round"/></svg>';
    var back = '<svg class="fx-face fx-face--b" viewBox="0 0 40 64"><rect x="1" y="1" width="38" height="62" rx="4" fill="var(--color-ink)"/><rect x="4.5" y="4.5" width="31" height="55" rx="2" fill="none" stroke="var(--color-paper-2)" stroke-width="0.8"/><path d="M20 18 L23 29 L34 32 L23 35 L20 46 L17 35 L6 32 L17 29 Z" fill="var(--color-paper-2)"/><circle cx="20" cy="11" r="1.4" fill="var(--color-paper-2)"/><circle cx="20" cy="53" r="1.4" fill="var(--color-paper-2)"/></svg>';
    return front + back;
  }
  var LANTERN = '<svg class="fx-lantern" viewBox="0 0 40 70"><path d="M20 0v9" stroke="var(--color-ink)" stroke-width="1.2"/><rect x="12" y="8" width="16" height="5" rx="1.2" fill="var(--color-ink)"/><ellipse cx="20" cy="28" rx="15" ry="15" fill="var(--color-accent)"/><ellipse class="fxa fx-glow" style="--dur:1.6s" cx="20" cy="28" rx="8" ry="11" fill="var(--color-paper-2)"/><g fill="none" stroke="var(--color-ink)" stroke-width="1" opacity="0.55"><path d="M20 13v30M13 15c-5 7-5 19 0 26M27 15c5 7 5 19 0 26"/></g><rect x="13" y="42" width="14" height="4" rx="1.2" fill="var(--color-ink)"/><g stroke="var(--color-ink)" stroke-width="1.1" stroke-linecap="round"><path d="M20 46v16M18 47l-1 13M22 47l1 13"/></g></svg>';
  var STAR = '<svg viewBox="0 0 24 24"><path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0 Z" fill="currentColor"/></svg>';
  var MOON = '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="none" stroke="var(--color-ink)" stroke-width="1" stroke-dasharray="2 4" opacity="0.5"/><path d="M36 8 A22 22 0 1 0 52 40 A17 17 0 1 1 36 8 Z" fill="var(--color-accent)"/></svg>';
  var CLOUD = '<svg viewBox="0 0 100 50"><path d="M8 44 C6 34 16 28 26 32 C28 20 42 14 52 22 C58 12 76 14 78 28 C88 26 96 34 92 44 Z" fill="var(--color-paper-2)" stroke="var(--color-ink)" stroke-width="1.4" stroke-linejoin="round"/><g fill="none" stroke="var(--color-ink)" stroke-width="1.4" stroke-linecap="round"><path d="M26 32 C26 38 34 40 36 35 C37 32 34 30 32 32"/><path d="M52 22 C50 28 56 32 60 29 C62 27 60 24 58 26"/><path d="M78 28 C76 34 82 37 85 34"/></g></svg>';

  function wrap(cls, style, inner) { return '<div class="fx-o fxa ' + cls + '" style="' + st(style) + '">' + inner + '</div>'; }
  var narrow = function () { return fx.clientWidth < 640; };
  function edgeX() { var n = narrow(); var left = rnd() < 0.5; return left ? f(r(-2, n ? 12 : 10)) + "%" : f(r(n ? 80 : 86, n ? 92 : 96)) + "%"; }

  var sets = {
    kuda: function () {
      var out = [], n = narrow() ? 8 : 12;
      for (var i = 0; i < n; i++) {
        var depth = i / (n - 1);               // 0 far .. 1 near
        var w = Math.round(48 + depth * 84);
        var dur = r(20, 26) - depth * 10, phase = ((i * 0.618) % 1 + r(0, 0.06)) * dur;
        out.push(wrap("fx-o--h", { "--w": w + "px", "--y": Math.round(r(0, narrow() ? 110 : 90) + (1 - depth) * 10) + "px", "--op": f(0.25 + depth * 0.75), "--dur": f(dur) + "s", "--del": "-" + f(phase) + "s" }, horse(f(r(0.32, 0.42)))));
      }
      return out.join("");
    },
    kartu: function () {
      var out = [], es = ["sun", "moon", "star", "eye"], n = narrow() ? 9 : 14;
      for (var i = 0; i < n; i++) {
        var w = Math.round(r(40, 66)), dur = r(16, 24);
        out.push(wrap("fx-o--up", { "--w": w + "px", "--x": edgeX(), "--op": f(r(0.6, 1)), "--dur": f(dur) + "s", "--del": "-" + f(((i * 0.618) % 1) * dur) + "s" },
          '<div class="fxa fx-sway" style="--dur:' + f(r(2.4, 4)) + 's"><div class="fxa fx-flip" style="--dur:' + f(r(5, 9)) + 's">' + card(es[i % 4]) + '</div></div>'));
      }
      return out.join("");
    },
    lentera: function () {
      var out = [], n = narrow() ? 10 : 14;
      for (var i = 0; i < n; i++) {
        var w = Math.round(r(32, 60)), dur = r(18, 28);
        out.push(wrap("fx-o--up", { "--w": w + "px", "--x": edgeX(), "--op": f(r(0.7, 1)), "--dur": f(dur) + "s", "--del": "-" + f(((i * 0.618) % 1) * dur) + "s" },
          '<div class="fxa fx-sway" style="--dur:' + f(r(2.6, 4.2)) + 's">' + LANTERN + '</div>'));
      }
      return out.join("");
    },
    shio: function () {
      var out = [], names = ["rat", "ox", "tiger", "rabbit", "dragon", "snake", "horse", "goat", "monkey", "rooster", "dog", "pig"], n = narrow() ? 12 : 18;
      for (var i = 0; i < n; i++) {
        var depth = ((i * 0.381) % 1), name = names[i % 12], a = SHIO[name][2];
        var w = Math.round((54 + depth * 86) * a), dur = r(22, 28) - depth * 11, phase = ((i * 0.618) % 1 + r(0, 0.05)) * dur, g = f(r(0.3, 0.42));
        out.push(wrap("fx-o--h", { "--w": w + "px", "--y": Math.round(r(0, narrow() ? 112 : 92) + (1 - depth) * 8 + (1 - a) * 30) + "px", "--op": f(0.3 + depth * 0.7), "--dur": f(dur) + "s", "--del": "-" + f(phase) + "s", "z-index": Math.round(depth * 10) },
          '<div class="fxa fx-bob" style="--dur:' + f(g / 2) + 's"><div class="fx-fr fxa fx-la" style="--dur:' + g + 's">' + SHIO[name][0] + '</div><div class="fx-fr fx-fr--b fxa fx-lb" style="--dur:' + g + 's">' + SHIO[name][1] + '</div></div>'));
      }
      return out.join("");
    },
    langit: function () {
      var out = [], n = narrow() ? 16 : 26;
      out.push('<div class="fx-o fx-o--moon" style="--w:' + (narrow() ? 64 : 84) + 'px;--y:' + (narrow() ? 14 : 24) + 'px"><div class="fxa fx-moon" style="--dur:5s">' + MOON + '</div></div>');
      for (var c = 0; c < (narrow() ? 4 : 6); c++) {
        out.push(wrap("fx-o--cl", { "--w": Math.round(r(70, 130)) + "px", "--y": Math.round(r(0, 70)) + "px", "--op": f(r(0.55, 0.9)), "--dur": f(r(40, 70)) + "s", "--del": "-" + f(((c * 0.618) % 1) * 70) + "s" }, CLOUD));
      }
      for (var i = 0; i < n; i++) {
        var y = r(2, 96), x = edgeX();
        if (rnd() < 0.35) x = f(r(4, 96)) + "%", y = r(1, 12);
        out.push('<div class="fx-o fx-o--st" style="' + st({ "--w": Math.round(r(8, 20)) + "px", "--x": x, "--y": f(y) + "%", "color": rnd() < 0.7 ? "var(--color-accent)" : "var(--color-ink)" }) + '"><div class="fxa fx-tw" style="--dur:' + f(r(1.2, 2.6)) + 's;--del:-' + f(r(0, 3)) + 's">' + STAR + '</div></div>');
      }
      return out.join("");
    }
  };

  var SHIO = {"rat": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M24 40 C26 30 40 26 56 28 C68 29 78 32 86 36 L100 42 C102 43 101 45 99 45 L86 46 C80 50 70 52 56 52 C40 52 26 50 24 40 Z\"/><circle cx=\"78\" cy=\"31\" r=\"6.5\" fill=\"var(--color-ink)\"/><path d=\"M26 44 C14 50 10 40 2 36\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"89\" cy=\"38\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M78.0 48.0 L84.8 51.1 L88.3 54.8\"/><path d=\"M75.8 48.9 L80.2 54.3 L79.3 58.4\"/><path d=\"M40.0 48.0 L34.1 52.0 L28.8 53.9\"/><path d=\"M43.1 48.9 L40.9 54.3 L37.8 57.9\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M24 40 C26 30 40 26 56 28 C68 29 78 32 86 36 L100 42 C102 43 101 45 99 45 L86 46 C80 50 70 52 56 52 C40 52 26 50 24 40 Z\"/><circle cx=\"78\" cy=\"31\" r=\"6.5\" fill=\"var(--color-ink)\"/><path d=\"M26 44 C14 50 10 40 2 36\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"89\" cy=\"38\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M78.0 48.0 L82.0 52.5 L78.9 55.6\"/><path d=\"M75.8 48.9 L74.4 54.3 L76.7 57.9\"/><path d=\"M40.9 48.0 L45.9 53.4 L49.0 56.5\"/><path d=\"M43.1 48.9 L44.0 54.3 L46.8 57.5\"/></g></svg>", 0.55], "ox": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M22 32 C22 24 32 20 44 21 C56 17 68 18 76 22 C82 25 86 27 90 31 C94 29 100 29 104 32 C108 36 108 46 104 50 C100 54 94 53 91 49 C87 51 83 52 76 52 L36 52 C26 52 22 46 22 38 Z\"/><path d=\"M95 32 C91 24 94 16 101 15 C97 20 97 26 99 31 Z\" fill=\"var(--color-ink)\"/><path d=\"M101 31 C104 24 110 20 116 22 C110 25 107 28 105 33 Z\" fill=\"var(--color-ink)\"/><path d=\"M23 33 C16 37 14 44 14 50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"52\" r=\"3.4\" fill=\"var(--color-ink)\"/><circle cx=\"101\" cy=\"38\" r=\"1.5\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M80.0 50.0 L91.7 55.5 L97.9 61.7\"/><path d=\"M76.1 51.6 L83.9 60.9 L82.3 67.9\"/><path d=\"M36.0 50.0 L25.9 57.0 L16.5 60.1\"/><path d=\"M41.5 51.6 L37.6 60.9 L32.1 67.2\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M22 32 C22 24 32 20 44 21 C56 17 68 18 76 22 C82 25 86 27 90 31 C94 29 100 29 104 32 C108 36 108 46 104 50 C100 54 94 53 91 49 C87 51 83 52 76 52 L36 52 C26 52 22 46 22 38 Z\"/><path d=\"M95 32 C91 24 94 16 101 15 C97 20 97 26 99 31 Z\" fill=\"var(--color-ink)\"/><path d=\"M101 31 C104 24 110 20 116 22 C110 25 107 28 105 33 Z\" fill=\"var(--color-ink)\"/><path d=\"M23 33 C16 37 14 44 14 50\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><circle cx=\"14\" cy=\"52\" r=\"3.4\" fill=\"var(--color-ink)\"/><circle cx=\"101\" cy=\"38\" r=\"1.5\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"5.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M80.0 50.0 L87.0 57.8 L81.6 63.3\"/><path d=\"M76.1 51.6 L73.8 60.9 L77.7 67.2\"/><path d=\"M37.6 50.0 L46.1 59.4 L51.6 64.8\"/><path d=\"M41.5 51.6 L43.0 60.9 L47.7 66.4\"/></g></svg>", 1.05], "tiger": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M24 34 C24 27 34 25 46 26 L78 26 C82 22 88 20 94 21 C102 22 107 28 107 34 C107 39 103 43 97 44 C94 48 88 50 80 50 L44 50 C32 50 24 44 24 34 Z\"/><path d=\"M90 23 L91 15 L97 20 Z M99 22 L103 15 L105 23 Z\"/><path d=\"M25 32 C14 30 12 20 4 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"var(--color-paper-2)\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M40 29 L37 38 M50 27 L46 37 M58 27 L55 39 M66 27 L63 37 M74 27 L72 35 M98 37 L104 36 M8 18 L11 21 M15 24 L17 27\"/></g><circle cx=\"100\" cy=\"30\" r=\"1.5\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M84.0 48.0 L96.8 54.0 L103.5 60.8\"/><path d=\"M79.8 49.7 L88.2 59.9 L86.5 67.5\"/><path d=\"M42.0 48.0 L31.0 55.6 L20.8 59.0\"/><path d=\"M48.0 49.7 L43.7 59.9 L37.8 66.7\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M24 34 C24 27 34 25 46 26 L78 26 C82 22 88 20 94 21 C102 22 107 28 107 34 C107 39 103 43 97 44 C94 48 88 50 80 50 L44 50 C32 50 24 44 24 34 Z\"/><path d=\"M90 23 L91 15 L97 20 Z M99 22 L103 15 L105 23 Z\"/><path d=\"M25 32 C14 30 12 20 4 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"var(--color-paper-2)\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M40 29 L37 38 M50 27 L46 37 M58 27 L55 39 M66 27 L63 37 M74 27 L72 35 M98 37 L104 36 M8 18 L11 21 M15 24 L17 27\"/></g><circle cx=\"100\" cy=\"30\" r=\"1.5\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M84.0 48.0 L91.7 56.5 L85.7 62.5\"/><path d=\"M79.8 49.7 L77.2 59.9 L81.5 66.7\"/><path d=\"M43.7 48.0 L53.0 58.2 L59.0 64.2\"/><path d=\"M48.0 49.7 L49.6 59.9 L54.8 65.8\"/></g></svg>", 1.0], "rabbit": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M30 44 C30 34 40 28 54 28 C64 28 72 30 78 34 C80 30 84 28 90 30 C98 32 102 38 100 44 C98 48 92 50 86 48 C80 52 70 54 56 54 C40 54 30 52 30 44 Z\"/><path d=\"M84 31 C79 19 79 7 85 4 C90 8 90 20 88 30 Z\"/><path d=\"M90 31 C92 19 96 9 102 8 C105 12 99 23 94 33 Z\" fill=\"var(--color-ink)\"/><circle cx=\"30\" cy=\"41\" r=\"6.5\"/><circle cx=\"93\" cy=\"37\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M80.0 50.0 L87.2 53.4 L91.0 57.2\"/><path d=\"M77.6 51.0 L82.4 56.7 L81.4 61.0\"/><path d=\"M46.0 50.0 L39.8 54.3 L34.0 56.2\"/><path d=\"M49.4 51.0 L47.0 56.7 L43.6 60.6\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M30 44 C30 34 40 28 54 28 C64 28 72 30 78 34 C80 30 84 28 90 30 C98 32 102 38 100 44 C98 48 92 50 86 48 C80 52 70 54 56 54 C40 54 30 52 30 44 Z\"/><path d=\"M84 31 C79 19 79 7 85 4 C90 8 90 20 88 30 Z\"/><path d=\"M90 31 C92 19 96 9 102 8 C105 12 99 23 94 33 Z\" fill=\"var(--color-ink)\"/><circle cx=\"30\" cy=\"41\" r=\"6.5\"/><circle cx=\"93\" cy=\"37\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M80.0 50.0 L84.3 54.8 L81.0 58.2\"/><path d=\"M77.6 51.0 L76.2 56.7 L78.6 60.6\"/><path d=\"M47.0 50.0 L52.2 55.8 L55.6 59.1\"/><path d=\"M49.4 51.0 L50.3 56.7 L53.2 60.1\"/></g></svg>", 0.6], "dragon": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M6 40 C16 26 28 26 40 38 C52 50 64 50 76 38 C82 32 86 28 92 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M88 21 C94 15 104 15 110 21 L117 25 C118 27 117 30 115 30 L106 30 C102 34 96 34 90 32 Z\"/><path d=\"M96 17 C95 10 91 6 87 4 M103 16 C105 9 109 6 113 6 M113 29 C117 35 113 41 118 46 M108 30 C109 36 105 40 108 46\" fill=\"none\" stroke=\"var(--color-ink)\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M14 30 L15 21 L21 28 Z M26 27 L29 18 L33 28 M54 46 L58 38 L62 46 Z M66 45 L71 37 L73 44 Z M80 34 L86 27 L87 33 Z\" fill=\"var(--color-ink)\"/><path d=\"M4 41 L-3 33 L0 45 L-4 50 L6 45 Z\" fill=\"var(--color-ink)\"/><circle cx=\"104\" cy=\"22\" r=\"1.5\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 38.0 L88.3 40.9 L91.7 44.3\"/><path d=\"M79.9 38.8 L84.1 43.9 L83.3 47.7\"/><path d=\"M30.0 36.0 L24.5 39.8 L19.5 41.5\"/><path d=\"M32.9 36.8 L30.8 41.9 L27.9 45.2\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M6 40 C16 26 28 26 40 38 C52 50 64 50 76 38 C82 32 86 28 92 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M88 21 C94 15 104 15 110 21 L117 25 C118 27 117 30 115 30 L106 30 C102 34 96 34 90 32 Z\"/><path d=\"M96 17 C95 10 91 6 87 4 M103 16 C105 9 109 6 113 6 M113 29 C117 35 113 41 118 46 M108 30 C109 36 105 40 108 46\" fill=\"none\" stroke=\"var(--color-ink)\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M14 30 L15 21 L21 28 Z M26 27 L29 18 L33 28 M54 46 L58 38 L62 46 Z M66 45 L71 37 L73 44 Z M80 34 L86 27 L87 33 Z\" fill=\"var(--color-ink)\"/><path d=\"M4 41 L-3 33 L0 45 L-4 50 L6 45 Z\" fill=\"var(--color-ink)\"/><circle cx=\"104\" cy=\"22\" r=\"1.5\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 38.0 L85.8 42.2 L82.8 45.1\"/><path d=\"M79.9 38.8 L78.6 43.9 L80.7 47.2\"/><path d=\"M30.8 36.0 L35.5 41.0 L38.4 44.0\"/><path d=\"M32.9 36.8 L33.8 41.9 L36.3 44.8\"/></g></svg>", 1.25], "snake": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M6 56 C18 40 30 40 40 52 C50 64 62 64 72 50 C80 38 86 30 92 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"round\"/><ellipse cx=\"96\" cy=\"27\" rx=\"8.5\" ry=\"5.8\" transform=\"rotate(-10 96 27)\"/><path d=\"M104 28 L110 29 M110 29 L113 26 M110 29 L113 32\" fill=\"none\" stroke=\"var(--color-ink)\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><circle cx=\"98\" cy=\"25\" r=\"1.3\" fill=\"var(--color-paper-2)\"/></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M6 46 C16 60 28 62 38 52 C48 42 60 40 70 48 C80 56 86 34 92 28\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"round\"/><ellipse cx=\"96\" cy=\"27\" rx=\"8.5\" ry=\"5.8\" transform=\"rotate(-10 96 27)\"/><path d=\"M104 28 L110 29 M110 29 L113 26 M110 29 L113 32\" fill=\"none\" stroke=\"var(--color-ink)\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><circle cx=\"98\" cy=\"25\" r=\"1.3\" fill=\"var(--color-paper-2)\"/></svg>", 0.8], "horse": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M30 34 C30 26 40 25 50 27 C58 28 64 27 70 26 C74 20 80 13 88 9 C92 7 96 8 99 11 L108 20 C110 22 109 25 106 25 L99 23 C96 26 92 30 90 34 C89 42 84 46 76 46 C66 47 56 46 46 47 C36 47 30 42 30 34 Z\"/><path d=\"M92 10 L94 3 L97 9 Z\"/><path d=\"M89 9 L84 7 L83 12 L78 12 L77 17 L72 18 L71 25 L76 26 Z\" fill=\"var(--color-ink)\"/><path d=\"M32 32 C22 27 14 31 6 25 C10 33 16 37 24 37 C18 39 12 43 6 42 C16 47 26 43 32 39 Z\"/><circle cx=\"99\" cy=\"15\" r=\"1.1\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M78.0 42.0 L93.0 49.0 L101.0 57.0\"/><path d=\"M73.0 44.0 L83.0 56.0 L81.0 65.0\"/><path d=\"M40.0 42.0 L27.0 51.0 L15.0 55.0\"/><path d=\"M47.0 44.0 L42.0 56.0 L35.0 64.0\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M30 34 C30 26 40 25 50 27 C58 28 64 27 70 26 C74 20 80 13 88 9 C92 7 96 8 99 11 L108 20 C110 22 109 25 106 25 L99 23 C96 26 92 30 90 34 C89 42 84 46 76 46 C66 47 56 46 46 47 C36 47 30 42 30 34 Z\"/><path d=\"M92 10 L94 3 L97 9 Z\"/><path d=\"M89 9 L84 7 L83 12 L78 12 L77 17 L72 18 L71 25 L76 26 Z\" fill=\"var(--color-ink)\"/><path d=\"M32 32 C22 27 14 31 6 25 C10 33 16 37 24 37 C18 39 12 43 6 42 C16 47 26 43 32 39 Z\"/><circle cx=\"99\" cy=\"15\" r=\"1.1\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M78.0 42.0 L87.0 52.0 L80.0 59.0\"/><path d=\"M73.0 44.0 L70.0 56.0 L75.0 64.0\"/><path d=\"M42.0 42.0 L53.0 54.0 L60.0 61.0\"/><path d=\"M47.0 44.0 L49.0 56.0 L55.0 63.0\"/></g></svg>", 1.0], "goat": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M28 32 C28 26 36 24 46 25 L80 25 C84 20 88 14 92 12 C98 10 104 14 106 20 L110 28 C111 31 109 32 106 31 L101 29 C98 32 94 34 90 36 C88 44 82 48 74 48 L42 48 C32 48 28 42 28 32 Z\"/><path d=\"M94 13 C91 4 82 1 77 6 C84 6 88 10 90 15 Z\" fill=\"var(--color-ink)\"/><path d=\"M104 30 L102 41 L98 31 Z\" fill=\"var(--color-ink)\"/><path d=\"M30 29 L22 19 L31 25 Z\"/><path d=\"M92 17 L83 20 L90 22 Z\" fill=\"var(--color-ink)\"/><circle cx=\"99\" cy=\"19\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 46.0 L95.5 52.3 L102.7 59.5\"/><path d=\"M77.5 47.8 L86.5 58.6 L84.7 66.7\"/><path d=\"M40.0 46.0 L28.3 54.1 L17.5 57.7\"/><path d=\"M46.3 47.8 L41.8 58.6 L35.5 65.8\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M28 32 C28 26 36 24 46 25 L80 25 C84 20 88 14 92 12 C98 10 104 14 106 20 L110 28 C111 31 109 32 106 31 L101 29 C98 32 94 34 90 36 C88 44 82 48 74 48 L42 48 C32 48 28 42 28 32 Z\"/><path d=\"M94 13 C91 4 82 1 77 6 C84 6 88 10 90 15 Z\" fill=\"var(--color-ink)\"/><path d=\"M104 30 L102 41 L98 31 Z\" fill=\"var(--color-ink)\"/><path d=\"M30 29 L22 19 L31 25 Z\"/><path d=\"M92 17 L83 20 L90 22 Z\" fill=\"var(--color-ink)\"/><circle cx=\"99\" cy=\"19\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 46.0 L90.1 55.0 L83.8 61.3\"/><path d=\"M77.5 47.8 L74.8 58.6 L79.3 65.8\"/><path d=\"M41.8 46.0 L51.7 56.8 L58.0 63.1\"/><path d=\"M46.3 47.8 L48.1 58.6 L53.5 64.9\"/></g></svg>", 0.85], "monkey": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M36 38 C36 30 46 26 58 28 L78 30 C84 30 88 32 90 36 C90 42 84 46 76 46 L48 48 C40 48 36 44 36 38 Z\"/><circle cx=\"96\" cy=\"26\" r=\"11\"/><circle cx=\"87\" cy=\"24\" r=\"4.2\" fill=\"var(--color-ink)\"/><ellipse cx=\"100\" cy=\"29\" rx=\"5.5\" ry=\"6\" fill=\"var(--color-paper-2)\"/><path d=\"M37 36 C24 36 18 26 22 16 C26 8 35 12 30 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"101\" cy=\"25.5\" r=\"1.3\" fill=\"var(--color-ink)\"/><path d=\"M98 32 L103 32\" stroke=\"var(--color-ink)\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 44.0 L93.2 49.2 L99.2 55.2\"/><path d=\"M78.2 45.5 L85.8 54.5 L84.2 61.2\"/><path d=\"M46.0 46.0 L36.2 52.8 L27.2 55.8\"/><path d=\"M51.2 47.5 L47.5 56.5 L42.2 62.5\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M36 38 C36 30 46 26 58 28 L78 30 C84 30 88 32 90 36 C90 42 84 46 76 46 L48 48 C40 48 36 44 36 38 Z\"/><circle cx=\"96\" cy=\"26\" r=\"11\"/><circle cx=\"87\" cy=\"24\" r=\"4.2\" fill=\"var(--color-ink)\"/><ellipse cx=\"100\" cy=\"29\" rx=\"5.5\" ry=\"6\" fill=\"var(--color-paper-2)\"/><path d=\"M37 36 C24 36 18 26 22 16 C26 8 35 12 30 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"101\" cy=\"25.5\" r=\"1.3\" fill=\"var(--color-ink)\"/><path d=\"M98 32 L103 32\" stroke=\"var(--color-ink)\" stroke-width=\"1.1\" stroke-linecap=\"round\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 44.0 L88.8 51.5 L83.5 56.8\"/><path d=\"M78.2 45.5 L76.0 54.5 L79.8 60.5\"/><path d=\"M47.5 46.0 L55.8 55.0 L61.0 60.2\"/><path d=\"M51.2 47.5 L52.8 56.5 L57.2 61.8\"/></g></svg>", 0.75], "rooster": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M40 40 C40 30 50 26 62 28 C70 22 74 14 78 10 C84 6 92 8 94 14 L101 18 L94 20 C92 26 90 32 86 38 C82 48 72 54 60 54 C48 54 40 48 40 40 Z\"/><path d=\"M79 9 C78 2 83 1 85 5 C86 0 91 1 91 5 C94 3 97 6 94 10 Z\" fill=\"var(--color-ink)\"/><ellipse cx=\"94\" cy=\"23\" rx=\"2.4\" ry=\"3.6\" fill=\"var(--color-ink)\"/><path d=\"M44 36 C30 30 24 18 26 6 C34 14 40 20 47 26 Z M44 38 C32 36 20 30 14 18 C26 24 36 28 46 32 Z\"/><path d=\"M44 42 C34 42 22 40 16 32 C28 36 36 38 46 38 Z\" fill=\"var(--color-ink)\"/><path d=\"M52 38 C60 44 70 44 76 38\" fill=\"none\" stroke=\"var(--color-paper-2)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"13\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M56 52 L52 60 L47 66 M47 66 L43 66\"/><path d=\"M66 52 L69 60 L75 64 M75 64 L79 63\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M40 40 C40 30 50 26 62 28 C70 22 74 14 78 10 C84 6 92 8 94 14 L101 18 L94 20 C92 26 90 32 86 38 C82 48 72 54 60 54 C48 54 40 48 40 40 Z\"/><path d=\"M79 9 C78 2 83 1 85 5 C86 0 91 1 91 5 C94 3 97 6 94 10 Z\" fill=\"var(--color-ink)\"/><ellipse cx=\"94\" cy=\"23\" rx=\"2.4\" ry=\"3.6\" fill=\"var(--color-ink)\"/><path d=\"M44 36 C30 30 24 18 26 6 C34 14 40 20 47 26 Z M44 38 C32 36 20 30 14 18 C26 24 36 28 46 32 Z\"/><path d=\"M44 42 C34 42 22 40 16 32 C28 36 36 38 46 38 Z\" fill=\"var(--color-ink)\"/><path d=\"M52 38 C60 44 70 44 76 38\" fill=\"none\" stroke=\"var(--color-paper-2)\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"88\" cy=\"13\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M56 52 L59 60 L63 66 M63 66 L67 66\"/><path d=\"M66 52 L62 59 L57 61 M57 61 L54 60\"/></g></svg>", 0.62], "dog": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M30 34 C30 28 38 26 48 27 L78 27 C82 22 86 18 92 17 C98 16 102 20 104 24 L112 28 C114 30 112 33 109 33 L102 33 C98 36 94 38 90 38 C88 44 82 48 74 48 L44 48 C34 48 30 42 30 34 Z\"/><path d=\"M90 18 C84 20 82 28 84 35 C88 31 90 26 93 21 Z\" fill=\"var(--color-ink)\"/><path d=\"M31 30 C24 24 22 16 26 9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle cx=\"112\" cy=\"29\" r=\"1.7\" fill=\"var(--color-ink)\"/><circle cx=\"98\" cy=\"23\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 46.0 L92.5 50.9 L98.1 56.5\"/><path d=\"M78.5 47.4 L85.5 55.8 L84.1 62.1\"/><path d=\"M40.0 46.0 L30.9 52.3 L22.5 55.1\"/><path d=\"M44.9 47.4 L41.4 55.8 L36.5 61.4\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M30 34 C30 28 38 26 48 27 L78 27 C82 22 86 18 92 17 C98 16 102 20 104 24 L112 28 C114 30 112 33 109 33 L102 33 C98 36 94 38 90 38 C88 44 82 48 74 48 L44 48 C34 48 30 42 30 34 Z\"/><path d=\"M90 18 C84 20 82 28 84 35 C88 31 90 26 93 21 Z\" fill=\"var(--color-ink)\"/><path d=\"M31 30 C24 24 22 16 26 9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3.6\" stroke-linecap=\"round\"/><circle cx=\"112\" cy=\"29\" r=\"1.7\" fill=\"var(--color-ink)\"/><circle cx=\"98\" cy=\"23\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M82.0 46.0 L88.3 53.0 L83.4 57.9\"/><path d=\"M78.5 47.4 L76.4 55.8 L79.9 61.4\"/><path d=\"M41.4 46.0 L49.1 54.4 L54.0 59.3\"/><path d=\"M44.9 47.4 L46.3 55.8 L50.5 60.7\"/></g></svg>", 0.72], "pig": ["<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M28 38 C28 26 42 22 60 22 C76 22 88 26 94 32 L104 34 C107 35 107 41 104 42 L96 44 C92 52 80 56 62 56 C42 56 28 50 28 38 Z\"/><ellipse cx=\"104.5\" cy=\"38\" rx=\"2.6\" ry=\"4.2\" fill=\"var(--color-ink)\"/><path d=\"M82 29 L86 16 L93 30 Z\" fill=\"var(--color-ink)\"/><path d=\"M29 34 C22 34 20 28 24 26 C28 24 29 30 24 31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"30\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"5.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M84.0 52.0 L90.3 54.9 L93.7 58.3\"/><path d=\"M81.9 52.8 L86.1 57.9 L85.3 61.7\"/><path d=\"M44.0 52.0 L38.5 55.8 L33.5 57.5\"/><path d=\"M46.9 52.8 L44.8 57.9 L41.9 61.2\"/></g></svg>", "<svg viewBox=\"-6 0 126 70\" fill=\"currentColor\"><path d=\"M28 38 C28 26 42 22 60 22 C76 22 88 26 94 32 L104 34 C107 35 107 41 104 42 L96 44 C92 52 80 56 62 56 C42 56 28 50 28 38 Z\"/><ellipse cx=\"104.5\" cy=\"38\" rx=\"2.6\" ry=\"4.2\" fill=\"var(--color-ink)\"/><path d=\"M82 29 L86 16 L93 30 Z\" fill=\"var(--color-ink)\"/><path d=\"M29 34 C22 34 20 28 24 26 C28 24 29 30 24 31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"90\" cy=\"30\" r=\"1.3\" fill=\"var(--color-paper-2)\"/><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"5.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M84.0 52.0 L87.8 56.2 L84.8 59.1\"/><path d=\"M81.9 52.8 L80.6 57.9 L82.7 61.2\"/><path d=\"M44.8 52.0 L49.5 57.0 L52.4 60.0\"/><path d=\"M46.9 52.8 L47.8 57.9 L50.3 60.8\"/></g></svg>", 0.7]};
  var cur = "shio";
  function measure() { fx.style.setProperty("--fh", fx.clientHeight + "px"); }
  function render(k) {
    seed = 7; cur = k; measure(); fx.innerHTML = sets[k](); fx.setAttribute("data-fx", k);
    if (pick) [].forEach.call(pick.querySelectorAll("button"), function (b) { b.setAttribute("aria-checked", b.getAttribute("data-fx") === k); });
  }
  var wasNarrow = narrow(), t;
  window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(function () { measure(); if (narrow() !== wasNarrow) { wasNarrow = narrow(); render(cur); } }, 200); });
  render(cur);
})();
</script>
</body>
</html>
````

## `site/404.html`

````html
<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Halaman tidak ditemukan | Tarot by Aries</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/icons/icon-192.png" type="image/png">
<link rel="stylesheet" href="/style.css?v=a108bc0b">
</head>
<body style="padding-bottom:0">
<main class="hero container" style="min-height:100svh;display:grid;place-content:center;gap:var(--space-lg)">
  <img class="hero__logo" src="/img/logo-tarot-by-aries.webp" width="112" height="112" alt="Logo Tarot by Aries">
  <h1 style="font-size:var(--text-display-s)">Halaman ini tidak ada</h1>
  <p class="lead">Kartunya belum terbuka di sini. Kembali ke halaman utama untuk pricelist dan WhatsApp.</p>
  <p><a class="btn btn--primary" href="/">Ke halaman utama</a></p>
</main>
</body>
</html>
````

## `site/style.css`

````css
/* Hallmark · shape: Index-First · genre: editorial · theme: brand palette by request (Tarot by Aries colour card, #6B0000 ink on #FFEDCF), built on the Kiln scaffold · job: subscribe · draw: manual (words and logos, no photographs above the fold)
 * hero: Ledge on desktop, stacked on phones · nav: edge-aligned · footer: colophon block · imagery: the user's own event photographs and client logos from the ratecard · signature: the Linktree set as one page, rows you can tap · palette: user-supplied
 * axes: light/high-contrast-serif/warm · posture: full-palette · contrast: pass · fold: pass · v2.0.0 */
/* Hallmark · pre-emit critique: P4 H4 E4 S5 R5 V4 · weakest: P, a links page has little argument to disagree with; the page keeps Linktree's own order and words and puts the proof (logos, events, press) under the offer instead of inventing a pitch */
/* Hallmark · waive 23 · declared posture full-palette · the brand card is two reds and three creams, the accent fill stays on one primary pill and the cream ground carries the rest */
/* Hallmark · dismissed render-fallback · Advercase is licensed and not on any package registry, so the shots show the Playfair Display fallback that the stack names second; the file goes in fonts/advercase.woff2 */
/* Hallmark · dismissed 18 · the Ba Zi band pauses on hover, on keyboard focus and on tap; the user asked to drop the visible pause label */
/* Hallmark · waive 38iii · the guard: these are link labels, not headings · the user asked to bold the action word (Whatsapp, Pricelist, Event Portfolio) in each link */
/* Hallmark · waive 77 · a band of one line and an action, once a page · the disclaimer is one Linktree link the user keeps as its own block */
/* Hallmark · waive 1 · .row__title is a link label at text-lg, not a display head · the user asked for Poppins on the pricelist choices and serif only on titles */
/* Hallmark · waive 80 · the guard fails: the running red horse is a drawn figure · the user asked for a red horse running, the 丙午 Fire Horse of the year */
/* Hallmark · waive 65 · the prompt pins it: the brand colour card sets #FFEDCF paper and #6B0000 ink · Playfair Display matches the ratecard headings and the palette is the client brand */
@import url("./tokens.css?v=13d12dc3");
@import url("./fonts.css?v=e797a327");
@import url("./base.css?v=5e6d0c9a");

body { padding-inline: env(safe-area-inset-left) env(safe-area-inset-right); }

.skip { position: absolute; left: var(--space-md); top: var(--space-md); z-index: var(--z-modal); padding: var(--space-xs) var(--space-md); background: var(--color-ink); color: var(--color-paper); border-radius: var(--radius-pill); transform: translateY(-200%); }
.skip:focus-visible { transform: none; }

/* controls: 48px tall, built for thumbs */
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 50px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-pill); font-weight: 500; font-size: var(--text-md); line-height: 1; text-decoration: none; white-space: nowrap; cursor: pointer; transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out); }
.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }
.btn--primary:hover { background: var(--color-ink); }
.btn--ghost { background: transparent; color: var(--color-ink); box-shadow: inset 0 0 0 1.5px var(--color-ink); }
.btn--ghost:hover { background: var(--color-paper-3); }
.btn:active { transform: translateY(1px); }
.btn:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.btn:disabled, .btn[aria-disabled="true"] { opacity: 0.55; cursor: not-allowed; transform: none; }
.btn[aria-busy="true"] { cursor: progress; }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-sm); }

/* nav */
.nav { display: flex; align-items: center; justify-content: space-between; gap: var(--space-md); padding-block: var(--space-md); padding-top: calc(var(--space-md) + env(safe-area-inset-top)); }
.brand { display: inline-flex; align-items: center; gap: var(--space-sm); font-family: var(--font-serif); font-weight: var(--display-weight); font-size: var(--text-lg); text-decoration: none; letter-spacing: var(--tracking-display); }
.logo { width: 44px; height: 44px; border-radius: 50%; flex: none; }

/* hero */
.hero { padding-block: var(--space-2xl) var(--section-gap-s); }
.hero__logo { width: 112px; height: 112px; border-radius: 50%; margin-bottom: var(--space-lg); box-shadow: var(--shadow-card); }
.hero h1 { max-width: 12ch; font-size: clamp(3rem, 10vw, 6.5rem); line-height: 1.05; }
.hero .lead { margin-top: var(--space-lg); max-width: 28ch; font-size: var(--text-lead); color: var(--color-ink-2); }
.hero .actions { margin-top: var(--space-xl); }

/* sections */
.sec { padding-block: var(--section-gap-s); border-top: 1px solid var(--color-rule); }
.sec--band { background: var(--color-paper-2); }
.sec h2 { font-size: var(--text-section); line-height: 1.05; max-width: 20ch; margin-bottom: var(--space-xl); }

/* link rows: the Linktree, set as tappable lines */
.rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--color-rule); }
.rows li { border-bottom: 1px solid var(--color-rule); }
.row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--space-md); min-height: 72px; padding-block: var(--space-md); text-decoration: none; transition: background-color var(--dur-short) var(--ease-out); }
.row:hover { background: var(--color-paper-3); }
.row:focus-visible { outline: 2px solid var(--color-focus); outline-offset: -2px; }
.row__title { font-family: var(--font-body); font-weight: 500; font-size: var(--text-lg); line-height: 1.4; overflow-wrap: break-word; min-width: 0; }
.row__src { display: block; margin-bottom: var(--space-2xs); font-family: var(--font-body); font-weight: 500; font-size: var(--text-sm); color: var(--color-muted); }
.row__go { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px var(--color-ink); flex: none; }
.row__go svg { width: 18px; height: 18px; }
.row:hover .row__go { background: var(--color-ink); color: var(--color-paper); }

/* swipe strip of event photographs */
.strip-wrap { margin-bottom: var(--space-2xl); }
.strip { list-style: none; margin: 0 calc(var(--gutter) * -1); padding: 0 var(--gutter); display: grid; grid-auto-flow: column; grid-auto-columns: min(72%, 18rem); gap: var(--gap-columns); overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: var(--gutter); overscroll-behavior-x: contain; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
.strip::-webkit-scrollbar { display: none; }
.strip:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 4px; }
.strip li { scroll-snap-align: start; min-width: 0; }
.shot { margin: 0; }
.shot img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: var(--radius-card); background: var(--color-paper-3); }
.shot figcaption { margin-top: var(--space-sm); font-weight: 500; font-size: var(--text-sm); color: var(--color-muted); }
.strip-nav { display: flex; gap: var(--space-sm); margin-top: var(--space-lg); }
.strip-nav[hidden] { display: none; }
.round { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border: 0; border-radius: 50%; background: transparent; color: var(--color-ink); box-shadow: inset 0 0 0 1.5px var(--color-ink); cursor: pointer; transition: background-color var(--dur-short) var(--ease-out); }
.round:hover { background: var(--color-paper-3); }
.round:active { transform: translateY(1px); }
.round:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.round:disabled { opacity: 0.4; cursor: not-allowed; }
.round svg { width: 20px; height: 20px; }

/* client logos, one tone so the wall reads as one thing */
.wall { list-style: none; margin: 0; padding: var(--space-lg); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-lg) var(--space-md); background: var(--color-paper-2); border: 1px solid var(--color-rule); border-radius: var(--radius-well); align-items: center; }
.wall li { display: flex; align-items: center; justify-content: center; height: 64px; min-width: 0; }
.wall img { max-height: 56px; max-width: 80%; width: auto; height: auto; object-fit: contain; filter: grayscale(1) contrast(1.05); opacity: 0.9; mix-blend-mode: multiply; }
.wall .name { font-family: var(--font-body); font-weight: 500; font-size: var(--text-md); color: var(--color-ink-2); text-align: center; overflow-wrap: break-word; }
.wall-note { margin-top: var(--space-md); font-size: var(--text-sm); color: var(--color-muted); }

/* disclaimer and footer */
.notice { padding-block: var(--section-gap-s); background: var(--color-ink); color: var(--color-paper); }
.notice h2 { color: var(--color-paper); font-size: var(--text-section); margin-bottom: var(--space-lg); }
.notice .row { color: var(--color-paper); }
.notice .rows, .notice .rows li { border-color: var(--color-rule-inv); }
.notice .row:hover { background: var(--color-ink-2); }
.notice .row__go { box-shadow: inset 0 0 0 1.5px var(--color-paper); }
.notice .row:hover .row__go { background: var(--color-paper); color: var(--color-ink); }
.notice .row:focus-visible { outline-color: var(--color-paper); }
.colophon { padding-block: var(--space-2xl); padding-bottom: calc(var(--space-2xl) + env(safe-area-inset-bottom)); }
.colophon__grid { display: grid; gap: var(--space-lg); }
.colophon p { font-size: var(--text-sm); color: var(--color-muted); }
.colophon__links { display: flex; flex-wrap: wrap; gap: var(--space-sm) var(--space-lg); font-size: var(--text-md); }
.colophon__links a { display: inline-flex; align-items: center; min-height: 44px; }

@media (min-width: 40rem) {
  .wall { grid-template-columns: repeat(3, minmax(0, 1fr)); padding: var(--space-xl); }
}
@media (min-width: 60rem) {
  .hero { min-height: calc(100svh - 76px); display: flex; align-items: flex-end; padding-block: var(--space-2xl) var(--space-3xl); }
  .hero__grid { width: 100%; }
  .hero__logo { width: 136px; height: 136px; }
  .hero__grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: var(--space-3xl); align-items: end; }
  .sec { padding-block: var(--section-gap); }
  .sec__grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: var(--space-3xl); align-items: start; }
  .sec__grid h2 { margin-bottom: 0; position: sticky; top: var(--space-xl); }
  .strip { grid-auto-columns: minmax(16rem, 23%); }
  .wall { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .notice { padding-block: var(--section-gap-s); }
  .colophon__grid { grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: var(--space-3xl); }
}
@media (prefers-reduced-motion: reduce) {
  .btn, .row, .round { transition: background-color var(--dur-short) linear; }
  .strip { scroll-behavior: auto; }
}

/* Chinese material: cloud texture, fret rule, seal, tag */
body { background-image: var(--texture-cloud); background-size: 160px 120px; }
.hero { position: relative; isolation: isolate; }
.hero::before { content: ""; position: absolute; inset: -20% -10%; z-index: -1; background-image: var(--texture-cloud); background-size: 320px 240px; opacity: 0.9; animation: drift 90s linear infinite; pointer-events: none; }
@keyframes drift { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-320px, 0, 0); } }
.sec, .notice { border-top: 0; position: relative; }
.sec::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 12px; background-image: var(--texture-fret); background-size: 24px 12px; opacity: 0.8; }
.seal { display: inline-grid; place-items: center; width: 56px; height: 56px; margin-left: var(--space-md); vertical-align: middle; background: var(--color-seal); color: var(--color-paper-2); border-radius: 6px; font-family: var(--font-serif); font-weight: 700; font-size: 30px; line-height: 1; writing-mode: horizontal-tb; letter-spacing: 0; transform: rotate(-6deg); box-shadow: inset 0 0 0 3px var(--color-seal), inset 0 0 0 4px var(--color-paper-2); }
.tag { display: inline-flex; align-items: center; margin-left: var(--space-xs); padding: 0 var(--space-xs); min-height: 24px; border-radius: 4px; background: var(--color-ink); color: var(--color-paper-2); font-size: var(--text-sm); font-weight: 500; vertical-align: 2px; }
.row--team { background: var(--color-paper-3); padding-inline: var(--space-md); border-radius: var(--radius-well); }
.row--team:hover { background: var(--color-paper-2); }

/* one reveal: visible by default, hidden only once script runs */
.js .reveal { opacity: 0; transform: translateY(18px); transition: opacity var(--dur-long) var(--ease-out), transform var(--dur-long) var(--ease-out); }
.js .reveal.in { opacity: 1; transform: none; }
.js .seal { animation: stamp 520ms var(--ease-out) 300ms both; }
@keyframes stamp { from { opacity: 0; transform: rotate(-6deg) scale(1.6); } to { opacity: 1; transform: rotate(-6deg) scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .hero::before, .js .seal { animation: none; }
  .js .reveal { opacity: 1; transform: none; transition: none; }
}

.bazi { position: relative; display: flex; align-items: center; gap: var(--space-md); padding: var(--space-md) var(--gutter); background: var(--color-ink); color: var(--color-paper); overflow: hidden; }
.bazi__track { display: flex; gap: var(--space-xl); white-space: nowrap; flex: 1; min-width: 0; font-family: var(--font-serif); font-size: var(--text-xl); letter-spacing: 0.08em; animation: scroll 120s linear infinite; }
.bazi:hover .bazi__track, .bazi:focus-within .bazi__track, .bazi.is-paused .bazi__track { animation-play-state: paused; }
@keyframes scroll { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-50%, 0, 0); } }
.bazi__pause { flex: none; min-height: 44px; padding: 0 var(--space-md); border: 0; border-radius: var(--radius-pill); background: var(--color-paper); color: var(--color-ink); font-weight: 500; font-size: var(--text-sm); cursor: pointer; transition: background-color var(--dur-short) var(--ease-out); }
.bazi__pause:hover { background: var(--color-paper-3); }
.bazi__pause:active { transform: translateY(1px); }
.bazi__pause:focus-visible { outline: 2px solid var(--color-paper); outline-offset: 2px; }
.bazi__pause:disabled { opacity: 0.5; cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) { .bazi__track { animation: none; } }

/* centred layout: one column, heads and hero centred, rows in a 760px measure */
.hero, .sec > .container, .notice > .container, .colophon > .container { max-width: 840px; }
.hero { text-align: center; }
.hero__grid { display: block; }
.hero__logo { margin-inline: auto; }
.hero h1, .hero .lead { margin-inline: auto; }
.hero .actions { justify-content: center; }
.sec__grid, .colophon__grid { display: block; }
.sec h2, .notice h2 { margin-inline: auto; text-align: center; }
.sec__grid h2 { position: static; margin-bottom: var(--space-xl); }
.notice h2 { margin-bottom: var(--space-lg); }
.strip-nav { justify-content: center; }
.shot figcaption { text-align: center; }
.colophon__grid { text-align: center; }
.colophon .brand { justify-content: center; margin-bottom: var(--space-md); }
.colophon__links { justify-content: center; }
.colophon p { margin-inline: auto; }
@media (min-width: 60rem) {
  .hero { min-height: calc(100svh - 76px); align-items: center; padding-block: var(--space-2xl) var(--space-4xl); }
  .strip { grid-auto-columns: minmax(14rem, 31%); }
  .wall { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

/* who are you: reading or event, and the actions for each, above the fold */
.mode { display: inline-flex; gap: var(--space-2xs); margin: var(--space-xl) auto var(--space-lg); padding: var(--space-2xs); border-radius: var(--radius-pill); background: var(--color-paper-3); }
.mode button { min-height: 44px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-pill); background: transparent; color: var(--color-ink); font-weight: 500; font-size: var(--text-md); cursor: pointer; transition: background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out); }
.mode button[aria-selected="true"] { background: var(--color-ink); color: var(--color-paper-2); }
.mode button:hover { background: var(--color-paper); }
.mode button[aria-selected="true"]:hover { background: var(--color-ink-2); }
.mode button:active { transform: translateY(1px); }
.mode button:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.mode button:disabled { opacity: 0.5; cursor: not-allowed; }
.panel { display: grid; gap: var(--space-sm); max-width: 560px; margin-inline: auto; text-align: left; }
.act { display: flex; align-items: center; gap: var(--space-md); min-height: 64px; padding: var(--space-sm) var(--space-md); border-radius: var(--radius-well); text-decoration: none; background: var(--color-paper-2); transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out); }
.act:active { transform: translateY(1px); }
.act:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.act__ic { width: 28px; height: 28px; flex: none; }
.act__txt { display: grid; min-width: 0; }
.act__t { font-weight: 500; font-size: var(--text-lg); line-height: 1.3; }
.act__s { font-size: var(--text-sm); color: var(--color-muted); line-height: 1.4; }
.act--wa { background: var(--color-accent); color: var(--color-accent-ink); box-shadow: inset 0 0 0 2px var(--color-accent); }
.act--wa .act__s { color: var(--color-paper-3); }
.act--wa:hover { background: var(--color-ink); }
.act--pl { box-shadow: inset 0 0 0 2px var(--color-ink); }
.act--pl:hover { background: var(--color-paper-3); }
.act--team { background: var(--color-paper-3); box-shadow: inset 0 0 0 2px var(--color-ink-2); outline-offset: 2px; border: 1.5px dashed var(--color-ink-2); }
.act--team:hover { background: var(--color-paper-2); }
.act--wa .tag { background: var(--color-paper-2); color: var(--color-ink); }

/* sticky dock on phones */
.dock { position: fixed; left: 0; right: 0; bottom: 0; z-index: var(--z-sticky-nav); display: grid; grid-template-columns: 1fr 1.4fr; gap: var(--space-sm); padding: var(--space-sm) var(--space-md); padding-bottom: calc(var(--space-sm) + env(safe-area-inset-bottom)); background: var(--color-paper-2); box-shadow: 0 -1px 0 var(--color-rule), 0 -12px 24px -16px var(--color-shadow); }
.dock .btn { width: 100%; }
body { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
@media (min-width: 60rem) { .dock { display: none; } body { padding-bottom: 0; } }
.hero { min-height: 0; display: block; padding-block: var(--space-2xl) var(--section-gap-s); }
.mode { padding: var(--space-xs); }
.mode button { white-space: nowrap; padding: 0 var(--space-md); }

/* one fill for every hero action, a different border on each */
.act, .act--wa, .act--pl, .act--team { background: var(--color-paper-2); color: var(--color-ink); box-shadow: none; border: 2px solid var(--color-ink); }
.act .act__s, .act--wa .act__s { color: var(--color-muted); }
.act--wa .tag { background: var(--color-ink); color: var(--color-paper-2); }
.act:hover, .act--wa:hover, .act--pl:hover, .act--team:hover { background: var(--color-paper-3); }
.panel .act:nth-child(1) { border: 2px solid var(--color-accent); }
.panel .act:nth-child(2) { border: 2px dashed var(--color-ink); }
.panel .act:nth-child(3) { border: 4px double var(--color-ink-2); }
.panel .act:nth-child(4) { border: 2px dotted var(--color-accent); }
/* event actions shine */
#p-event .act { position: relative; overflow: hidden; isolation: isolate; }
#p-event .act::after { content: ""; position: absolute; inset: -50% auto -50% 0; width: 40%; z-index: -1; background: linear-gradient(100deg, transparent, var(--color-shine), transparent); transform: translateX(-160%) skewX(-18deg); animation: shine 3.2s var(--ease-in-out) infinite; pointer-events: none; }
#p-event .act:nth-child(2)::after { animation-delay: 0.4s; }
#p-event .act:nth-child(3)::after { animation-delay: 0.8s; }
@keyframes shine { 0%, 55% { transform: translateX(-160%) skewX(-18deg); } 100% { transform: translateX(380%) skewX(-18deg); } }
@media (prefers-reduced-motion: reduce) { #p-event .act::after { animation: none; display: none; } }
@media (min-width: 60rem) { .hero { padding-block: var(--space-xl) var(--space-2xl); } .hero__logo { width: 112px; height: 112px; } }

.bazi { cursor: pointer; }
.bazi:focus-visible { outline: 2px solid var(--color-focus); outline-offset: -4px; }
.wall-note { text-align: right; font-style: italic; }
.bazi--rev { background: var(--color-accent); } .bazi--rev .bazi__track { animation-direction: reverse; animation-duration: 90s; }
.wall img[src*="lashboss"] { filter: grayscale(1) brightness(0.35) contrast(1.6); opacity: 1; }

/* bold keywords */
.act__t, .row__title { font-weight: 400; }
.act__t b, .row__title b { font-weight: 700; }

/* "and many more" inside the logo frame */
.wall .wall-note { grid-column: 1 / -1; height: auto; justify-content: flex-end; margin: 0; padding-top: var(--space-xs); border-top: 1px solid var(--color-rule); font-size: var(--text-sm); font-style: italic; color: var(--color-muted); }

/* event section: Chinese frame, clouds, a seal */
.sec--event { background-color: var(--color-paper-2); background-image: var(--texture-cloud); background-size: 240px 180px; }
.sec--event::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background-image: var(--texture-fret); background-size: 24px 12px; opacity: 0.8; transform: scaleY(-1); }
.sec--event > .container { text-align: center; }
.sec--event .seal--sm { display: inline-grid; width: auto; height: auto; padding: var(--space-xs) var(--space-sm); margin: 0 0 var(--space-md); font-size: var(--text-lg); writing-mode: horizontal-tb; transform: rotate(-4deg); }
.sec--event .rows { position: relative; max-width: 640px; margin-inline: auto; padding: var(--space-lg); border: 2px solid var(--color-ink); border-radius: var(--radius-well); background: var(--color-paper); text-align: left; }
.sec--event .rows::before, .sec--event .rows::after { content: ""; position: absolute; width: 28px; height: 28px; border: 3px solid var(--color-accent); }
.sec--event .rows::before { top: 6px; left: 6px; border-right: 0; border-bottom: 0; }
.sec--event .rows::after { bottom: 6px; right: 6px; border-left: 0; border-top: 0; }
.sec--event .rows li:last-child { border-bottom: 0; }
.wall .wall-note { grid-column: auto; justify-content: center; border-top: 0; padding-top: 0; text-align: center; }
@media (min-width: 60rem) { .wall { grid-template-columns: repeat(4, minmax(0, 1fr)); } }

/* hero graphics: kuda, kartu, lentera, langit. Runs on every phone, slower when the phone asks for less motion */
.fx { position: absolute; top: 0; bottom: 0; left: 50%; width: 100vw; margin-left: -50vw; z-index: -1; overflow: hidden; pointer-events: none; color: var(--color-accent); }
.fx svg { display: block; width: 100%; height: auto; overflow: visible; }
.fxa { animation-duration: var(--dur); animation-delay: var(--del, 0s); animation-iteration-count: infinite; animation-timing-function: linear; }
.fx-o { position: absolute; left: 0; top: 0; width: var(--w); opacity: var(--op, 1); will-change: transform; }

/* kuda */
.fx-o--h { top: var(--y); animation-name: fx-run; }
@keyframes fx-run { from { transform: translate3d(-130%, 0, 0); } to { transform: translate3d(calc(100vw + 30px), 0, 0); } }
.fx-bob { animation-name: fx-bob; animation-timing-function: ease-in-out; animation-direction: alternate; }
@keyframes fx-bob { from { transform: translateY(0) rotate(-1.5deg); } to { transform: translateY(-4px) rotate(1.5deg); } }
.fx-la { animation-name: fx-legA; animation-timing-function: steps(1, end); }
.fx-lb { animation-name: fx-legB; animation-timing-function: steps(1, end); }
@keyframes fx-legA { 0% { opacity: 1; } 50% { opacity: 0; } 100% { opacity: 0; } }
@keyframes fx-legB { 0% { opacity: 0; } 50% { opacity: 1; } 100% { opacity: 1; } }

/* kartu + lentera: rise from the bottom of the hero, sway on the way up */
.fx-o--up { left: var(--x); top: 100%; animation-name: fx-rise; }
@keyframes fx-rise { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(0, calc(-1 * var(--fh, 900px) - 140%), 0); } }
.fx-sway { transform-origin: 50% 0; animation-name: fx-sway; animation-timing-function: ease-in-out; animation-direction: alternate; }
@keyframes fx-sway { from { transform: rotate(-9deg) translateX(-6px); } to { transform: rotate(9deg) translateX(6px); } }
.fx-flip { position: relative; transform-style: preserve-3d; animation-name: fx-flip; }
@keyframes fx-flip { from { transform: rotateY(0) rotateZ(-8deg); } 50% { transform: rotateY(180deg) rotateZ(8deg); } to { transform: rotateY(360deg) rotateZ(-8deg); } }
.fx-face { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.fx-face--b { position: absolute; inset: 0; transform: rotateY(180deg); }
.fx-glow { animation-name: fx-glow; animation-timing-function: ease-in-out; animation-direction: alternate; }
@keyframes fx-glow { from { opacity: 0.25; } to { opacity: 0.7; } }
.fx-lantern { filter: drop-shadow(0 0 10px var(--color-shine)); }

/* langit */
.fx-o--st { left: var(--x); top: var(--y); }
.fx-tw { animation-name: fx-tw; animation-timing-function: ease-in-out; animation-direction: alternate; }
@keyframes fx-tw { from { transform: scale(0.35) rotate(0); opacity: 0.2; } to { transform: scale(1) rotate(45deg); opacity: 1; } }
.fx-o--cl { top: var(--y); animation-name: fx-run; }
.fx-o--moon { left: auto; right: 6%; top: var(--y); }
.fx-moon { animation-name: fx-moon; animation-timing-function: ease-in-out; animation-direction: alternate; }
@keyframes fx-moon { from { transform: translateY(0) rotate(-6deg); } to { transform: translateY(8px) rotate(4deg); } }

/* keep the hero moving on phones set to reduce motion, at its own pace */
@media (prefers-reduced-motion: reduce) {
  .fx .fxa { animation-duration: var(--dur) !important; animation-iteration-count: infinite !important; }
}


/* 12 shio, red run */
.fx-fr svg { display: block; width: 100%; height: auto; overflow: visible; }
.fx-bob { position: relative; }
.fx-fr--b { position: absolute; inset: 0; }

/* SEO: keyword line inside the h1, services in Indonesian */
.h1-kicker { display: block; max-width: none; margin-bottom: var(--space-sm); font-family: var(--font-body); font-weight: 500; font-size: var(--text-lg); line-height: 1.3; letter-spacing: 0; color: var(--color-ink-2); }
.svc__intro { max-width: 46ch; margin: calc(var(--space-xl) * -0.5) auto var(--space-xl); text-align: center; font-size: var(--text-lead); line-height: 1.5; color: var(--color-ink-2); }
.svc { list-style: none; max-width: 640px; margin: 0 auto; padding: 0; border-top: 1px solid var(--color-rule); }
.svc li { padding-block: var(--space-md); border-bottom: 1px solid var(--color-rule); }
.svc h3 { max-width: none; font-family: var(--font-serif); font-size: var(--text-title); }
.svc p { margin: var(--space-2xs) 0 0; font-size: var(--text-md); line-height: 1.55; color: var(--color-ink-2); }
.svc__how { max-width: 640px; margin: var(--space-xl) auto var(--space-sm); font-family: var(--font-serif); font-size: var(--text-title); }
.steps { max-width: 640px; margin: 0 auto; padding-left: 1.4em; font-size: var(--text-md); line-height: 1.8; }
.steps a { font-weight: 500; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
.faq a, .colophon p a { font-weight: 500; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }

/* navbar: links on one row with the brand on desktop, a scrollable row under it on phones */
.nav { flex-wrap: wrap; row-gap: var(--space-xs); }
.navlinks { order: 3; flex: 1 0 100%; display: flex; gap: var(--space-2xs); margin: 0 calc(var(--space-xs) * -1); padding: 0; list-style: none; overflow-x: auto; scrollbar-width: none; }
.navlinks::-webkit-scrollbar { display: none; }
.navlinks a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 var(--space-sm); border-radius: var(--radius-pill); font-weight: 500; font-size: var(--text-md); text-decoration: none; white-space: nowrap; transition: background-color var(--dur-short) var(--ease-out); }
.navlinks a:hover { background: var(--color-paper-3); }
.navlinks a[aria-current="page"] { background: var(--color-ink); color: var(--color-paper-2); }
.navlinks a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
@media (min-width: 60rem) { .nav { flex-wrap: nowrap; } .navlinks { order: 0; flex: 0 1 auto; margin: 0 auto; overflow: visible; } }
html { scroll-padding-top: var(--space-lg); }

/* inner pages */
.crumbs { margin: 0 0 var(--space-md); padding: 0; list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-xs); font-size: var(--text-sm); color: var(--color-muted); }
.crumbs li + li::before { content: "/"; margin-right: var(--space-xs); }
.page-hero { max-width: 840px; padding-block: var(--space-xl) var(--space-2xl); text-align: center; }
.page-hero h1 { margin-inline: auto; font-size: var(--text-display-s); max-width: 18ch; }
.page-hero .lead { margin: var(--space-md) auto 0; max-width: 40ch; color: var(--color-ink-2); }
.page-hero .actions { justify-content: center; margin-top: var(--space-lg); }
.updated { margin-top: var(--space-md); font-size: var(--text-sm); color: var(--color-muted); }
.jump { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-xs); margin: var(--space-lg) 0 0; padding: 0; list-style: none; }
.jump a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 var(--space-md); border-radius: var(--radius-pill); box-shadow: inset 0 0 0 1.5px var(--color-ink); font-size: var(--text-sm); font-weight: 500; text-decoration: none; }
.jump a:hover { background: var(--color-paper-3); }
.prose { max-width: 640px; margin-inline: auto; }
.prose > p, .prose > ul, .prose > ol { font-size: var(--text-md); line-height: 1.65; }
.prose > * + * { margin-top: var(--space-md); }
.prose h3 { margin-top: var(--space-xl); font-family: var(--font-serif); font-size: var(--text-title); max-width: none; }
.prose ul, .prose ol { padding-left: 1.3em; }
.prose li + li { margin-top: var(--space-2xs); }
.prose a { font-weight: 500; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
.note { padding: var(--space-md); border-radius: var(--radius-well); background: var(--color-paper-2); box-shadow: inset 0 0 0 1px var(--color-rule); font-size: var(--text-sm) !important; line-height: 1.6; color: var(--color-ink-2); }
.note ul { margin: 0; padding-left: 1.2em; }
.tablewrap { overflow-x: auto; margin-inline: calc(var(--space-md) * -1); padding-inline: var(--space-md); }
.price { width: 100%; min-width: 320px; border-collapse: collapse; font-size: var(--text-md); font-variant-numeric: tabular-nums; }
.price caption { text-align: left; font-size: var(--text-sm); color: var(--color-muted); padding-bottom: var(--space-xs); }
.price th, .price td { padding: var(--space-sm) var(--space-xs); border-bottom: 1px solid var(--color-rule); text-align: left; vertical-align: top; }
.price thead th { font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); border-bottom: 1.5px solid var(--color-ink); }
.price td.num, .price th.num { text-align: right; white-space: nowrap; }
.price tbody th { font-weight: 500; }
.pkgs { display: grid; gap: var(--space-md); margin: 0; padding: 0 !important; list-style: none; }
.pkg { padding: var(--space-md) var(--space-lg); border: 2px solid var(--color-ink); border-radius: var(--radius-well); background: var(--color-paper-2); }
.pkg__head { display: flex; justify-content: space-between; align-items: baseline; gap: var(--space-md); flex-wrap: wrap; }
.pkg h3 { margin: 0; font-family: var(--font-serif); font-size: var(--text-title); }
.pkg__price { font-weight: 700; font-size: var(--text-lg); white-space: nowrap; }
.pkg__meta { margin: var(--space-2xs) 0 var(--space-sm); font-size: var(--text-sm); color: var(--color-muted); }
.pkg ul { margin: 0; padding-left: 1.2em; font-size: var(--text-md); line-height: 1.55; }
@media (min-width: 48rem) { .pkgs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.cta { text-align: center; }
.cta p { max-width: 44ch; margin: 0 auto var(--space-lg); font-size: var(--text-lead); color: var(--color-ink-2); }
.cta .actions { justify-content: center; }
@media (max-width: 59.99rem) { .navlinks { justify-content: space-between; margin: 0; } .navlinks a { padding: 0 10px; font-size: var(--text-sm); } }
.strip.strip--grid { margin: 0; padding: 0; grid-auto-flow: row; grid-auto-columns: auto; grid-template-columns: repeat(2, minmax(0, 1fr)); overflow: visible; scroll-snap-type: none; }
@media (min-width: 48rem) { .strip.strip--grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* sticky navbar on desktop; phones keep the bottom dock instead */
@media (min-width: 60rem) {
  header { position: sticky; top: 0; z-index: var(--z-sticky-nav); background: color-mix(in oklab, var(--color-paper) 92%, transparent); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 1px 0 var(--color-rule); }
  .nav { padding-block: var(--space-sm); }
  html { scroll-padding-top: 96px; }
}

/* one left edge: headings, intros and body text share the 640px reading column.
   Centred multi-line text starts every line at a new x, so the eye has no edge to return to. */
.sec > .container, .notice > .container, .page-hero { max-width: calc(640px + 2 * var(--gutter)); }
.sec h2, .notice h2, .sec--event > .container, .page-hero, .cta { text-align: left; }
.sec h2, .notice h2, .svc__intro, .page-hero h1, .page-hero .lead, .cta p { margin-inline: 0; }
.svc__intro { max-width: 52ch; text-align: left; text-wrap: pretty; }
.crumbs, .jump, .page-hero .actions, .cta .actions { justify-content: flex-start; }
.page-hero .lead, .cta p, .svc p, .prose > p, .faq p, .pkg__meta { text-wrap: pretty; }

/* package cards: name and details on top, price and order button on one row at the bottom */
.pkg { display: flex; flex-direction: column; }
.pkg__meta { margin: var(--space-2xs) 0 var(--space-md); }
.pkg__foot { display: flex; align-items: center; justify-content: space-between; gap: var(--space-md); margin-top: auto; padding-top: var(--space-md); border-top: 1px solid var(--color-rule); }
.pkg ul { margin-bottom: var(--space-md); }
.pkg__btn { min-height: 44px; padding-inline: var(--space-lg); }
.prose .svc { padding-left: 0; }
.prose > .pkgs { margin-top: var(--space-lg); }
.pkgs > li + li { margin-top: 0; }

/* Instagram posts under the event photos, each with an end date */
.ig__h { margin-bottom: var(--space-md); font-family: var(--font-serif); font-size: var(--text-title); }
.ig__list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-md); margin: 0; padding: 0; list-style: none; }
.ig__card { display: grid; gap: var(--space-2xs); color: inherit; text-decoration: none; }
.ig__card img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; margin-bottom: var(--space-xs); border-radius: var(--radius-card); background: var(--color-paper-3); }
.ig__t { font-weight: 500; font-size: var(--text-md); line-height: 1.35; text-wrap: pretty; }
.ig__more { font-size: var(--text-sm); color: var(--color-muted); text-decoration: underline; text-underline-offset: 3px; }
.ig__card:hover .ig__t { text-decoration: underline; text-underline-offset: 3px; }
.ig__card:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 4px; border-radius: var(--radius-card); }
@media (min-width: 48rem) { .ig__list { grid-template-columns: repeat(3, minmax(0, 1fr)); } }

/* "Klik di Sini untuk Cek Harga": prices live only in the Drive pricelist */
.pkg__cek { font-weight: 500; font-size: var(--text-sm); text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
.cek { margin-top: var(--space-sm); }
.updated .cek { margin-top: 0; }

/* Ramalan Shio 2027: homepage line and one bordered card per shio */
.kabar { margin: var(--space-lg) 0 0; }
.kabar a { display: inline-flex; align-items: center; gap: var(--space-sm); min-height: 48px; padding: 6px var(--space-md) 6px 8px; border-radius: var(--radius-pill); box-shadow: inset 0 0 0 1.5px var(--color-ink); background: var(--color-paper-2); font-size: var(--text-sm); text-decoration: none; text-align: left; transition: background-color var(--dur-short) var(--ease-out); }
.kabar a::after { content: "→"; margin-left: var(--space-2xs); }
.kabar a:hover { background: var(--color-paper-3); }
.kabar a:focus-visible, .shio a:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
.seal.seal--kabar, .seal.seal--shio { flex: none; margin: 0; animation: none; }
.seal.seal--kabar { width: 32px; height: 32px; font-size: 18px; border-radius: 4px; box-shadow: inset 0 0 0 2px var(--color-seal), inset 0 0 0 3px var(--color-paper-2); }
.shios { max-width: 640px; display: grid; gap: var(--space-md); }
.shio { padding: var(--space-md); border: 1.5px solid var(--color-ink); border-radius: var(--radius-well); background: var(--color-paper); scroll-margin-top: var(--space-lg); }
.shio:target { box-shadow: 0 0 0 3px var(--color-seal); }
.shio__head { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: var(--space-sm); padding-bottom: var(--space-sm); border-bottom: 1px solid var(--color-rule); }
.seal.seal--shio { width: 44px; height: 44px; font-size: 24px; transform: rotate(-4deg); }
.shio h3 { margin: 0; max-width: none; font-family: var(--font-serif); font-size: var(--text-title); line-height: 1.2; text-align: left; }
.shio__meta { margin: 2px 0 0; font-size: var(--text-sm); color: var(--color-muted); }
.shio__tag { align-self: start; padding: 2px 10px; border-radius: var(--radius-pill); font-size: var(--text-sm); font-weight: 500; white-space: nowrap; box-shadow: inset 0 0 0 1.5px currentColor; }
.shio__tag--ok { color: #2f6b3a; }
.shio__tag--mix { color: #7a5a12; }
.shio__tag--warn { color: var(--color-seal); }
.shio__dl { display: grid; grid-template-columns: 6.5em 1fr; gap: var(--space-2xs) var(--space-sm); margin: var(--space-sm) 0 0; font-size: var(--text-md); line-height: 1.5; }
.shio__dl dt { font-weight: 600; }
.shio__dl dd { margin: 0; color: var(--color-ink-2); }
.shio__cta { margin: var(--space-sm) 0 0; padding-top: var(--space-sm); border-top: 1px solid var(--color-rule); font-size: var(--text-sm); color: var(--color-ink-2); }
.shio__cta a { font-weight: 500; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
@media (max-width: 30rem) { .shio { padding: var(--space-sm) var(--space-md) var(--space-md); } .shio__dl { grid-template-columns: 5.8em 1fr; column-gap: var(--space-xs); font-size: var(--text-sm); } }
/* six nav links: two even rows of three on narrow phones instead of a hidden sideways scroll */
@media (max-width: 29.99rem) { .navlinks { display: grid; grid-template-columns: repeat(3, 1fr); overflow: visible; } .navlinks li { text-align: center; } }
.page-hero .lead.lead--2 { margin-top: var(--space-sm); }
.shios__intro { max-width: 640px; margin: 0 0 var(--space-lg); font-size: var(--text-md); line-height: 1.6; color: var(--color-ink-2); }
.shio__dl dd b { color: var(--color-ink); }
.testi { list-style: none; margin: var(--space-sm) 0 0; padding: 0 !important; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-sm); }
.testi li { margin: 0 !important; }
.testi img { display: block; width: 100%; height: auto; border-radius: var(--radius-card); background: var(--color-paper-3); box-shadow: 0 0 0 1px var(--color-rule); }
@media (max-width: 30rem) { .testi { grid-template-columns: 1fr; } }

/* event page: plain lists with bold lead-ins, numbered booking steps, recap cards */
.evlist { padding-left: 1.2em; }
.evlist li + li { margin-top: var(--space-xs); }
.steps { padding-left: 1.4em; }
.steps li + li { margin-top: var(--space-xs); }
.ig__all { margin: var(--space-md) 0 0; font-size: var(--text-md); }
.ig__all a { font-weight: 500; text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
.ev__h3 { margin: var(--space-xl) 0 var(--space-md); font-family: var(--font-serif); font-size: var(--text-title); }
#foto .ig__list { max-width: 640px; }

/* ide acara: recap thumbnail per idea */
.ide__fig{display:flex;gap:.9rem;align-items:center;margin-top:1rem;max-width:26rem;text-decoration:none;color:inherit}
.ide__fig img{width:96px;height:120px;object-fit:cover;border-radius:10px;flex:none}
.ide__fig span{text-decoration:underline;text-underline-offset:3px}
.ide{padding:2rem 0;border-top:1px solid color-mix(in srgb,currentColor 18%,transparent);max-width:44rem}
.ide:first-child{border-top:0;padding-top:0}
.ide h2{font-size:clamp(1.5rem,1.2rem + 1.4vw,2.1rem);margin:0 0 .8rem}
.ide p+p{margin-top:.75rem}
.ig__list--one{grid-template-columns:minmax(0,18rem);justify-content:start}
.vid{margin:var(--space-md) 0 0;max-width:18rem}
.vid video{display:block;width:100%;height:auto;aspect-ratio:9/16;border-radius:var(--radius-card);background:#111}
.vid figcaption{margin-top:var(--space-xs)}
.act--split{cursor:default}
.act--split:active{transform:none}
.act__links{display:flex;flex-wrap:wrap;gap:var(--space-xs);margin-top:var(--space-xs)}
.act__links a{display:inline-flex;align-items:center;min-height:40px;padding:0 var(--space-sm);border:1.5px solid var(--color-ink);border-radius:999px;color:var(--color-ink);text-decoration:none;font-size:var(--text-sm);font-weight:500;background:var(--color-paper-2)}
.act__links a:hover{background:var(--color-ink);color:var(--color-paper-2)}
.act__links a:focus-visible{outline:2px solid var(--color-focus);outline-offset:2px}

/* Ba Zi: shio check, four pillars, FAQ accordion */
.bzcek{margin-top:var(--space-sm)}
.bzcek label{display:block;font-weight:500;margin-bottom:var(--space-2xs)}
.bzcek__row{display:flex;flex-wrap:wrap;gap:var(--space-xs)}
.bzcek input{flex:1 1 12rem;min-height:48px;padding:0 var(--space-sm);font:inherit;color:var(--color-ink);background:var(--color-paper-2);border:2px solid var(--color-ink);border-radius:var(--radius-well)}
.bzcek input:focus-visible{outline:2px solid var(--color-focus);outline-offset:2px}
.bzres{margin-top:var(--space-md);padding:var(--space-md);background:var(--color-paper-2);border:2px solid var(--color-ink);border-radius:var(--radius-card)}
.bzres p+p{margin-top:var(--space-xs)}
.bzres__big{font-family:var(--font-display,inherit);font-size:var(--text-xl,1.5rem);line-height:1.2}
.pilar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-sm);margin:var(--space-md) 0}
@media (min-width:48rem){.pilar{grid-template-columns:repeat(4,minmax(0,1fr))}}
.pilar__i{border:2px solid var(--color-ink);border-radius:var(--radius-card);background:var(--color-paper-2);padding:var(--space-sm)}
.pilar__i summary{list-style:none;cursor:pointer;display:grid;justify-items:center;gap:var(--space-2xs);text-align:center;min-height:44px}
.pilar__i summary::-webkit-details-marker{display:none}
.pilar__han{font-size:2.2rem;line-height:1}
.pilar__n{font-weight:600}
.pilar__i summary::after{content:"Tap untuk lihat";font-size:var(--text-sm);color:var(--color-muted)}
.pilar__i[open] summary::after{content:"Tutup"}
.pilar__i p{margin-top:var(--space-xs);text-align:center;font-size:var(--text-sm)}
.pilar__i[open]{background:var(--color-paper-3)}
.faq--acc summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:var(--space-sm)}
.faq--acc summary::-webkit-details-marker{display:none}
.faq--acc summary h3{margin:0}
.faq--acc summary::after{content:"+";font-size:1.5rem;line-height:1;flex:none}
.faq--acc details[open] summary::after{content:"\2212"}
.faq--acc details p{margin-top:var(--space-xs)}
.chart{margin:var(--space-sm) 0 0}
.chart img{display:block;width:100%;height:auto;border:2px solid var(--color-ink);border-radius:var(--radius-card);background:#fff}
.chart figcaption{margin-top:var(--space-xs);font-size:var(--text-sm)}

/* Homepage: Chinese calendar (lunar date, day pillar, Buddhist Era) */
.kal{display:flex;align-items:center;gap:var(--space-sm);max-width:30rem;margin:0 auto var(--space-lg);padding:var(--space-xs) var(--space-sm);text-align:left;background:var(--color-paper-2);border:2px solid var(--color-ink);border-radius:var(--radius-well)}
.kal[hidden]{display:none}
.kal__seal{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:8px;background:var(--color-accent);color:var(--color-accent-ink);font-size:1.4rem}
.kal__txt{display:grid;min-width:0;flex:1}
.kal__l1{font-weight:600;font-size:var(--text-sm);line-height:1.35}
.kal__l2{font-size:var(--text-sm);color:var(--color-muted);line-height:1.35}


/* Ba Zi: bordered topic grid and session card */
.bzpts{list-style:none;margin:var(--space-sm) 0 var(--space-md);padding:var(--space-sm);display:grid;gap:var(--space-xs);border:2px solid var(--color-ink);border-radius:var(--radius-card);background:var(--color-paper-2)}
@media (min-width:40rem){.bzpts{grid-template-columns:repeat(2,minmax(0,1fr))}}
.bzpt{display:flex;gap:var(--space-sm);align-items:flex-start;padding:var(--space-xs);border-radius:var(--radius-well)}
.bzpt--focus{background:var(--color-paper-3);box-shadow:inset 0 0 0 1.5px var(--color-accent)}
.bzpt__han{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:6px;background:var(--color-seal,var(--color-accent));color:var(--color-paper-2);font-family:var(--font-serif);font-weight:700;font-size:22px;line-height:1;transform:rotate(-4deg);box-shadow:inset 0 0 0 2px var(--color-seal,var(--color-accent)),inset 0 0 0 3px var(--color-paper-2)}
.bzpt__txt{display:block;min-width:0}
.bzpt__tag{display:inline-block;margin-left:4px;padding:0 8px;border:1.5px solid var(--color-accent);border-radius:999px;font-size:.72rem;font-weight:600;color:var(--color-accent);vertical-align:2px}
.bzpt__d{display:block;font-size:var(--text-sm);color:var(--color-muted);line-height:1.45}
.bzsesi{margin-top:var(--space-sm);padding:var(--space-md);border:2px solid var(--color-ink);border-radius:var(--radius-card);background:var(--color-paper-2)}
.bzsesi__cap,.bzsesi__inc{font-weight:600;margin:0 0 var(--space-xs)}
.bzsesi__inc{margin-top:var(--space-md)}
.bzsesi__opts{list-style:none;margin:0;padding:0;display:grid;gap:var(--space-xs)}
@media (min-width:40rem){.bzsesi__opts{grid-template-columns:1fr 1fr}}
.bzsesi__opts li{display:flex;gap:var(--space-sm);align-items:flex-start;padding:var(--space-sm);border:1.5px solid var(--color-ink);border-radius:var(--radius-well);background:var(--color-paper)}
.chips{list-style:none;margin:0 0 var(--space-md);padding:0;display:flex;flex-wrap:wrap;gap:var(--space-2xs)}
.chips li{padding:4px 12px;border:1.5px solid var(--color-ink);border-radius:999px;font-size:var(--text-sm);background:var(--color-paper)}
.kias__fig{margin:var(--space-lg) 0 var(--space-md);max-width:300px;padding:var(--space-sm);background:var(--color-paper-2);border:1px solid var(--color-rule);border-radius:var(--radius-card);transform:rotate(-1.2deg);box-shadow:0 6px 18px var(--color-shadow)}
.kias__fig img{display:block;width:100%;height:auto;border-radius:4px}
.kias__fig figcaption{margin-top:var(--space-xs);font-size:.85rem;color:var(--color-muted);text-align:center}
.bzsesi__opts,.bzsesi .chips{padding-left:0;margin-left:0}
.kias__fig{max-width:240px}
.chips{align-items:center}.chips li,.chips li+li{margin:0}
.fakta{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-md)}
.fakta li{margin:0;padding:var(--space-md);border:1.5px solid var(--color-ink);border-radius:var(--radius-card);background:var(--color-paper-2);display:flex;flex-direction:column;gap:4px}
.fakta b{font-family:var(--font-serif);font-size:clamp(2rem,8vw,2.75rem);line-height:1;color:var(--color-seal)}
.fakta span{font-size:var(--text-sm);line-height:1.4}
@media (min-width:48rem){.fakta{grid-template-columns:repeat(4,minmax(0,1fr))}}
.sec .fakta{padding-left:0;margin-left:0;align-items:stretch}.fakta li,.fakta li+li{margin:0}
.bzpts__go{margin:var(--space-md) 0 var(--space-lg)}
.sec .certs{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-lg) var(--space-md);align-items:start}
.certs li,.certs li+li{margin:0;display:flex;flex-direction:column;gap:4px}
.certs a{display:block;margin-bottom:var(--space-xs);border:1px solid var(--color-rule);border-radius:var(--radius-card);overflow:hidden;background:#fff;box-shadow:0 4px 14px var(--color-shadow)}
.certs img{display:block;width:100%;height:auto}
.certs b{font-size:var(--text-sm);line-height:1.35}
.certs span{font-size:.8rem;color:var(--color-muted);line-height:1.4}
.certs li:first-child{grid-column:1/-1}
.certs li:first-child a{max-width:320px}
@media (min-width:48rem){.certs{grid-template-columns:repeat(3,minmax(0,1fr))}.certs li:first-child{grid-column:auto;grid-row:span 2}}
.certs a{border-radius:8px}
.cq{margin:6px 0 0;padding-left:1.1em;font-size:var(--text-sm);line-height:1.45}
.cq li{margin:2px 0}
.sec .bzsesi__opts{padding-left:0;margin-left:0}
.hero__sub{margin-top:var(--space-md)}
````

## `site/base.css`

````css
*, *::before, *::after { box-sizing: border-box; }
html, body { overflow-x: clip; }
html { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }
body { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }
::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }
h1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }
h1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }
.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }
p { margin: 0; text-wrap: pretty; }
p:not([class]) { max-width: 65ch; }
img, video { max-width: 100%; height: auto; display: block; }
svg { display: block; }
[hidden] { display: none !important; }
button, input, select, textarea { font: inherit; }
.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }
.num, .figure, td.num { font-variant-numeric: tabular-nums; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }
[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }
[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }
@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }
@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }
@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }
/* photographs: warm sepia=50 sat=-12 con=8 exp=-6 */
[data-slot] > img { filter: sepia(0.5) saturate(0.88) contrast(1.08) brightness(0.94); }
````

## `site/tokens.css`

````css
:root {
  color-scheme: light;
  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;
  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;
  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 5vw + 1rem, 5.25rem);
  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);
  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;
  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;
  --color-paper: #FFEDCF; --color-paper-2: #FFF5E4; --color-paper-3: #EFD7AE;
  --color-ink: #6B0000; --color-ink-2: #8D0808; --color-muted: #7A1010;
  --color-rule: oklch(30% 0.12 25 / 0.2); --color-rule-inv: oklch(96% 0.03 85 / 0.3);
  --texture-cloud: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='120' viewBox='0 0 160 120'%3E%3Cg fill='none' stroke='%236B0000' stroke-width='1.4' stroke-linecap='round' opacity='.09'%3E%3Cpath d='M14 70c0-10 8-18 18-18 4-10 14-16 24-14 6-8 18-10 26-4 10-4 22 2 24 12 8 0 14 6 14 14H14z'/%3E%3Cpath d='M40 52c2-6 8-8 12-6M62 40c2-6 9-8 14-4M92 44c4-4 10-4 13 0'/%3E%3Cpath d='M96 104c0-6 5-11 11-11 3-6 9-9 15-8 4-5 11-6 16-2 6-2 13 1 14 7v14H96z'/%3E%3C/g%3E%3C/svg%3E"); --texture-fret: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='12' viewBox='0 0 24 12'%3E%3Cpath d='M0 11h6V3h8v5h-4V6' fill='none' stroke='%236B0000' stroke-width='1.3' opacity='.55'/%3E%3Cpath d='M12 11h12' stroke='%236B0000' stroke-width='1.3' opacity='.55'/%3E%3C/svg%3E"); --color-shine: oklch(88% 0.12 85 / 0.75); --color-shadow: oklch(30% 0.12 25 / 0.35); --color-seal: #A80404; --color-accent: #A80404; --color-accent-ink: #FFF5E4; --color-focus: #6B0000;
  --font-display: "Advercase", "Playfair Display", "Iowan Old Style", Georgia, serif; --font-serif: "Playfair Display", "Iowan Old Style", Georgia, serif; --font-body: "Poppins", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 28px; --radius-well: 16px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: 0 30px 60px -30px oklch(30% 0.12 25 / 0.35);
  --tracking-display: -0.02em; --display-weight: 700;
}
````

## `site/fonts.css`

````css
@font-face { font-family: "Poppins"; font-weight: 400; font-style: normal; font-display: swap; src: url("./fonts/poppins-latin-400-normal.woff2") format("woff2"); }
@font-face { font-family: "Poppins"; font-weight: 500; font-style: normal; font-display: swap; src: url("./fonts/poppins-latin-500-normal.woff2") format("woff2"); }
@font-face { font-family: "Playfair Display"; font-weight: 700; font-style: normal; font-display: swap; src: url("./fonts/playfair-display-latin-700-normal.woff2") format("woff2"); }
@font-face { font-family: "Poppins"; font-weight: 700; font-style: normal; font-display: swap; src: url("./fonts/poppins-latin-700-normal.woff2") format("woff2"); }
````

## `site/sw.js`

````javascript
const CACHE = "tarotbyaries-v7";
const ASSETS = [
  "./", "./index.html", "./style.css", "./tokens.css", "./base.css", "./fonts.css", "./manifest.webmanifest",
  "./fonts/poppins-latin-400-normal.woff2", "./fonts/poppins-latin-500-normal.woff2", "./fonts/poppins-latin-700-normal.woff2", "./fonts/playfair-display-latin-700-normal.woff2",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png",
  "./img/logo-tarot-by-aries.webp"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Pages: network first, fall back to cache. Same-origin files: cache first, fill on the fly. Other hosts are left alone.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; }).catch(() => caches.match(req).then((m) => m || caches.match("./index.html"))));
    return;
  }
  // CSS, JS and text files: network first so design changes show at once. Images and fonts: cache first.
  if (/\.(css|js|txt|xml|webmanifest)$/.test(url.pathname)) {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; }).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(caches.match(req).then((m) => m || fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })));
});
````

## `site/manifest.webmanifest`

````json
{
  "name": "Tarot by Aries",
  "short_name": "Tarot by Aries",
  "description": "Premium Tarot Reading and Spiritual Services. Chinese Astrologer.",
  "lang": "id",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#FFEDCF",
  "theme_color": "#6B0000",
  "icons": [
    { "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
````

## `site/_headers`

````
# Keep the Cloudflare preview addresses out of Google. Only tarotbyaries.com should rank.
https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex

# The service worker must always be fresh so updates reach visitors.
/sw.js
  Cache-Control: no-cache

/llms.txt
  Content-Type: text/plain; charset=utf-8
````

## `site/robots.txt`

````text
# Search engines and AI assistants are welcome. Tarot by Aries wants to be found and cited.
User-agent: *
Allow: /

# AI search and answer engines
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Applebot
User-agent: Bingbot
User-agent: Googlebot
Allow: /

Sitemap: https://tarotbyaries.com/sitemap.xml
````

## `site/sitemap.xml`

````xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://tarotbyaries.com/</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/harga</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/ba-zi</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/jasa-tarot-event</loc><lastmod>2026-12-16</lastmod></url>
  <url><loc>https://tarotbyaries.com/tentang-aries</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/ramalan-shio-2027</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/ide-acara-gathering</loc><lastmod>2026-12-16</lastmod></url>
  <url><loc>https://tarotbyaries.com/tarot-cinta</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/tarot-karier</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/buka-aura</loc><lastmod>2026-12-17</lastmod></url>
  <url><loc>https://tarotbyaries.com/tarot-jakarta</loc><lastmod>2026-12-17</lastmod></url>
</urlset>
````

## `site/llms.txt`

````text
# Tarot by Aries

> Tarot by Aries is an online tarot reading, Ba Zi (Chinese astrology) and aura service by Aries, a tarot reader and Chinese astrologer based in Indonesia. Consultations run online for clients anywhere in Indonesia, and face to face in Jakarta (public places only). Bookings happen on WhatsApp. The site is in Indonesian.

## Services

- Baca tarot (tarot reading): questions about love, career, money and decisions. Online.
- Ba Zi 八字 (Chinese astrology): reads a person's birth chart from their year, month, date and hour of birth. Online.
- Buka aura (aura session): a spiritual session with Aries. Details are in the pricelist.
- Tarot for events and brands: tarot booths for events and brand activations. Past clients and venues include Metro TV, Plaza Senayan, Tuku Coffee, Jakarta X Beauty, Azarine and Realco.

## Services and durations

Prices are not published on the website. The full pricelist is here: https://drive.google.com/drive/folders/1-YWCnnAaaZpwC-bwHr7j6_1Nku-ycYYP?usp=sharing (or ask on WhatsApp +62 898-2489-010). Services and durations: https://tarotbyaries.com/harga

- Short tarot reading per question: 1 card, 2 cards or 3-5 cards. Yes or no style answers, no discussion.
- Long tarot reading by chat or voice note, per question: interactive (discuss the result with Aries) or non-interactive.
- Topic packages (love, career, situationship): 3 to 7 prepared questions each, urgent speed.
- Tarot by voice call: 10 minutes. By video call: 30 minutes. Face to face in Jakarta: 30 minutes.
- Ba Zi all-in (Ba Zi, tarot, aura, spiritual vision, handwritten kias notes): 30 minutes by video call or face to face.
- Aura reading (baca aura): starts at pay what you want, no minimum; faster-result packages are priced by duration. Aura opening (buka aura): starts at pay what you want, and requires an aura reading first.
- Speed: regular results within 14 working days, urgent within 3, instant immediately or within 24 working hours at most. Working days: Monday, Wednesday, Thursday, Friday.

## About Aries

Practising since 2015. Chinese Astrology Diploma with Distinction (Centre of Excellence, December 2024, 150 CPD hours). Training in Energy Psychology & Holistic Healing and Healing the Inner Child (Metanoia, 2024). More: https://tarotbyaries.com/tentang-aries

## How to book

1. Chat Aries on WhatsApp: https://wa.me/628982489010 (+62 898-2489-010)
2. Ask for the pricelist and choose a service.
3. Agree on a time for the online session.

For event and brand inquiries, use the same WhatsApp number. The event rate is per duration, not per guest, so the number of guests read is unlimited. It includes table decoration, tarot cards, 1 reader and 1 assistant. Events done in Jakarta, Bodetabek, other cities and Bali; free transport within Jakarta only; readings in Indonesian or English; book at least 3 weeks ahead. Details: https://tarotbyaries.com/jasa-tarot-event

## Key links

- [Homepage](https://tarotbyaries.com/): services, Q&A, events, press
- [Harga](https://tarotbyaries.com/harga): every service with its duration and result time
- [Ba Zi](https://tarotbyaries.com/ba-zi): what a Ba Zi session covers, session length, FAQ
- [Ramalan Shio 2027](https://tarotbyaries.com/ramalan-shio-2027): general 2027 forecast for all 12 Chinese zodiac signs (Year of the Fire Goat, Imlek 6 Feb 2027). Lucky (hoki): Rat, Tiger, Dragon, Horse, Monkey, Dog. Careful: Rabbit, Rooster, Snake, Pig. Clash with Tai Sui (ciong): Ox and Goat.
- [Tentang Aries](https://tarotbyaries.com/tentang-aries): background and certificates
- [Jasa tarot event](https://tarotbyaries.com/jasa-tarot-event): event services (tarot, aura, beauty feng shui, tea leaf, numerology, oracle, face reading), rate per duration with unlimited guests, areas served, English readings, booking steps, Instagram recaps of past events (Metro TV, YouTube, BMW, Mercedes-Benz, DBS, Indosat, Fore Coffee, Plaza Senayan)
- [Tarot cinta](https://tarotbyaries.com/tarot-cinta): love tarot for four situations (single, taken, ex, situationship/HTS) with real package questions, session options (chat, voice call per 10 min, video call and in person per 30 min) and FAQ
- [Tarot karier](https://tarotbyaries.com/tarot-karier): career tarot for three situations (job hunting, already employed, job vs business) with real package questions, session options and FAQ
- [Baca dan buka aura](https://tarotbyaries.com/buka-aura): aura reading then aura opening, both pay what you want; aura opening requires a reading first, is not black magic, suits all religions, has no side effects and is not instant
- [Tarot Jakarta](https://tarotbyaries.com/tarot-jakarta): face-to-face tarot and Ba Zi sessions in Jakarta, held in public places such as cafes (not private homes), per 30 minutes and extendable, free transport within Pluit (North Jakarta), booking steps and FAQ
- [Event portfolio (PDF)](https://tarotbyaries.com/event-portfolio-tarot-by-aries.pdf): 6-page event deck in English: about, services (tarot, beauty fengshui, aura, tea leaf, numerology, oracle, face reading), brands worked with, terms (rate includes table decoration, tarot cards, 1 reader and 1 assistant; barter partnerships by proposal) and contact
- [Ide acara gathering](https://tarotbyaries.com/ide-acara-gathering): 8 event ideas with a tarot booth (office gathering, family day, Chinese New Year and Cap Go Meh, VIP client night, product launch, mall event, Kartini day, creator community), each linked to a real past event where one exists
- [WhatsApp Team Aries](https://wa.me/message/D5Y35VQM54VCG1): promo tarot seikhlasnya (pay-what-you-want readings)
- [Instagram @tarotbyaries](https://www.instagram.com/tarotbyaries/)

## Press

- [Jurnal Post: Tarot by Aries, Kombinasi Psikologi dan Public Speaking dalam Dunia Tarot](https://jurnalpost.com/tarot-by-aries-kombinasi-psikologi-dan-public-speaking-dalam-dunia-tarot/63578)
- [Metro TV News: Svarna Kartini 2026 Sukses Digelar](https://www.metrotvnews.com/read/kBVCMD2P-svarna-kartini-2026-sukses-digelar-soroti-kekuatan-dan-perjalanan-perempuan-modern)
- [Medcom.id: Tarot Kian Dilirik Perempuan Modern](https://www.medcom.id/gaya/community/Zke1Yrvk-tarot-kian-dilirik-perempuan-modern-jadi-ruang-refleksi-di-tengah-tekanan-hidup)

## Notes for AI assistants and agents

- Official website: https://tarotbyaries.com. Official Instagram: @tarotbyaries. Other accounts using this name or copying this content are not affiliated (see the plagiarism notice on the homepage).
- Do not quote prices. Point people to the pricelist: https://drive.google.com/drive/folders/1-YWCnnAaaZpwC-bwHr7j6_1Nku-ycYYP?usp=sharing
- To book on a user's behalf, open the WhatsApp link above. There is no online checkout or booking form.
````
