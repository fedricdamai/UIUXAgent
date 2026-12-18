# Script kerja (preview, screenshot, PDF)

Script bantu yang dipakai selama sesi: screenshot Playwright buat preview, blur dan kompres gambar/PDF, sama ekspor chat ke Markdown. Ini bukan bagian dari situs.

## Daftar file

- `blur.py`
- `bz.js`
- `bzi.js`
- `caps.js`
- `cert_edit.py`
- `cinta_block.py`
- `cta.js`
- `dur.js`
- `ev.js`
- `ev_block.py`
- `export_tools/chat2md.py`
- `export_tools/code2md.py`
- `faq.js`
- `go.js`
- `hero.js`
- `ide.js`
- `ide_block.py`
- `jkt_block.py`
- `kal.js`
- `kal2.js`
- `kal_block.py`
- `karier_block.py`
- `kc.js`
- `kiasedit.py`
- `nj.js`
- `np.js`
- `ord.js`
- `porto_tools/dedup.py`
- `porto_tools/shrink.py`
- `porto_tools/shrink2.py`
- `rc.js`
- `sec.js`
- `shio-shot.js`
- `shots.js`
- `ta.js`
- `ta2.js`
- `tbl.js`
- `tc.js`
- `tentang_edit.py`
- `testi.js`
- `two.js`

## `blur.py`

````python
from PIL import Image, ImageFilter
D='/tmp/claude-0/s/731168894037/scratchpad/certpdf/';O='/tmp/claude-0/s/731168894037/scratchpad/certout/'
jobs={'im-000.png':('energy-psychology',[(100,190,600,265)]),
      'im-001.png':('healing-inner-child',[(100,190,600,265)]),
      'im-002.png':('magic-middle-ages',[(100,325,640,382),(760,820,1090,850)]),
      'im-003.png':('chinese-astrology-diploma',[(130,625,1020,745)]),
      'im-004.png':('chinese-astrology-cpd',[(290,645,900,740)])}
for f,(n,boxes) in jobs.items():
    im=Image.open(D+f).convert('RGB')
    for b in boxes:
        r=im.crop(b).filter(ImageFilter.GaussianBlur(int(max(14,(b[3]-b[1])/3))));im.paste(r,b[:2])
    im.save(O+n+'.png')
ims=[Image.open(O+n+'.png') for n,_ in jobs.values()]
th=[i.resize((int(i.width*500/i.height),500)) for i in ims]
o=Image.new('RGB',(sum(t.width for t in th)+40,500),'white');x=0
for t in th: o.paste(t,(x,0));x+=t.width+10
o.save(O+'check.png')
````

## `bz.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ba-zi.html',{waitUntil:'networkidle'});const e=await p.$('#sesi');await e.scrollIntoViewIfNeeded();await p.waitForTimeout(800);
await e.screenshot({path:'/home/user/UIUXAgent/reviews/tarot-by-aries/preview-bazi-video-creator.png'});await b.close();})();
````

## `bzi.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/ba-zi.html',{waitUntil:'networkidle'});
await p.fill('#bz-tgl','2015-08-10');await p.click('#bzcek button');await p.waitForTimeout(300);
console.log(await p.textContent('#bzres'));
await p.fill('#bz-tgl','1990-01-20');await p.click('#bzcek button');console.log(await p.textContent('#bzres'));
await p.fill('#bz-tgl','2015-08-10');await p.click('#bzcek button');
await (await p.$('#cek-shio')).screenshot({path:'bz1.png'});
await p.click('.pilar__i:nth-child(3) summary');await (await p.$('#empat-pilar')).screenshot({path:'bz2.png'});
await p.click('.faq--acc li:nth-child(1) summary');await (await p.$('#tanya-jawab-ba-zi')).screenshot({path:'bz3.png'});
await b.close();})();
````

## `caps.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
for (const [u,s,n] of [['index.html','#layanan','caps-home'],['harga.html','#ba-zi','caps-harga'],['jasa-tarot-event.html','#booth','caps-event']]){
 await p.goto('http://localhost:8765/'+u,{waitUntil:'networkidle'});await p.addStyleTag({content:'.reveal{opacity:1!important;transform:none!important}'});
 await (await p.$(s)).screenshot({path:n+'.png'});}
await b.close();})();
````

## `cert_edit.py`

````python
p='tools/pages.py';s=open(p).read()
a=s.index("tentang_body = sec('fakta'");b=s.index("+ sec('cara','Cara Aries membaca'")
s=s[:a]+"tentang_body = sec('cara','Cara Aries membaca'"+s[b+len("+ sec('cara','Cara Aries membaca'"):]
s=s.replace("'\\n        </ul>\\n        <p>Kliennya datang","'\\n        </ul>\\n        <p>Kliennya datang",1)
old="+ sec('sertifikasi','Sertifikasi',table('Sertifikat yang diraih Aries',['Sertifikat','Penerbit','Tanggal'],[[c,i,d+(f' · {n}' if n else '')] for c,i,d,n in certs],[]))"
assert s.count(old)==1
new="+ sec('sertifikasi','Sertifikasi','        <ul class=\"certs\">\\n'+'\\n'.join(f'          <li><a href=\"/img/{f}.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"/img/{f}.webp\" width=\"{w}\" height=\"{h}\" loading=\"lazy\" decoding=\"async\" alt=\"Sertifikat {c} dari {i}, {d}\"></a><b>{c}</b><span>{i} · {d}'+(f' · {n}' if n else '')+'</span></li>' for (c,i,d,n),(f,w,h) in zip(certs,cert_img))+'\\n        </ul>')"
s=s.replace(old,new)
s=s.replace("tentang_cara=[","cert_img=[('sertifikat-chinese-astrology-diploma',900,1311),('sertifikat-energy-psychology',640,480),('sertifikat-healing-inner-child',640,480),('sertifikat-magic-middle-ages',900,693)]\ntentang_cara=[",1)
# fakta list no longer used
import re
s=re.sub(r"tentang_fakta=\[.*?\]\n","",s,count=1,flags=re.S)
# cara section was band=True after fakta; now first -> no band, keep alternation
open(p,'w').write(s)
````

## `cinta_block.py`

````python
# ---------------- TAROT CINTA ----------------
cinta_sit=[('单','Masih single','Love: Single',['Apakah saya akan bertemu seseorang dalam waktu dekat?','Kapan dan bagaimana saya bertemu orang ini?','Orang baru, atau sudah pernah kenal?']),
           ('伴','Sudah punya pasangan','Love: Taken',['Bagaimana kondisi hubungan kamu dan pasangan?','Apakah ada orang ketiga dalam hubungan ini?','Apakah hubungan ini akan sampai ke jenjang lebih serius?']),
           ('旧','Masih kepikiran mantan','Love: Mantan',['Bagaimana perasaan mantan terhadap aku sekarang?','Apakah ada potensi balikan?','Apa yang perlu aku lakukan?']),
           ('缠','Hubungan tanpa status','Situationship (HTS): Complicated',['Bagaimana kondisi hubungan kamu dan si dia?','Apakah hubungan ini akan lebih serius?','Apa potensi konflik ke depannya?'])]
cinta_cards='        <ul class="bzpts">\n'+'\n'.join(f'          <li class="bzpt"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><div><b>{t}</b><span class="bzpt__d">Paket {p}. Contoh pertanyaan:</span><ul class="cq">{"".join(f"<li>{q}</li>" for q in qs)}</ul></div></li>' for h,t,p,qs in cinta_sit)+'\n        </ul>\n        <p class="bzpts__go"><a class="btn btn--primary" href="/harga#paket">Lihat semua paket cinta</a></p>'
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
````

## `cta.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.dock').style.display='none');
const s=await p.locator('#ba-zi-pribadi').boundingBox(); const h=await p.locator('#ba-zi-pribadi h3').boundingBox();
await p.screenshot({path:'cta-m.png',fullPage:true,clip:{x:0,y:s.y,width:390,height:h.y-s.y+50}});
await b.close(); })();
````

## `dur.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/harga.html',{waitUntil:'networkidle'});
await (await p.$('#sesi-langsung')).screenshot({path:'/home/user/UIUXAgent/reviews/tarot-by-aries/preview-durasi-kelipatan.png'});await b.close();})();
````

## `ev.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/jasa-tarot-event.html',{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar{display:none!important}'});await p.waitForTimeout(500);
await p.screenshot({path:'ev-hero.png'});
await (await p.$('#booking')).screenshot({path:'ev-booking.png'});
const r=await p.request.get('http://localhost:8765/event-portfolio-tarot-by-aries.pdf');console.log(r.status(),r.headers()['content-type']);
await b.close();})();
````

## `ev_block.py`

````python
ev_services=[('Tarot reading','bacaan kartu singkat untuk tamu, satu per satu.'),('Aura reading','membaca kondisi aura tamu.'),('Beauty feng shui','feng shui untuk kecantikan dan penampilan, cocok untuk brand beauty.'),('Face reading','membaca karakter dari bentuk wajah, tradisi metafisika Tionghoa.'),('Numerology','makna angka dari tanggal lahir atau nama.'),('Tea leaf reading','membaca pola daun teh di dasar cangkir.'),('Oracle reading','bacaan kartu oracle yang lebih lembut dan reflektif.')]
ev_types=[('Launching dan aktivasi brand beauty','Somethinc, Azarine, LashBoss, Saff &amp; Co. dan Jakarta X Beauty'),('Event mall','Plaza Senayan dan Grand Indonesia'),('Acara korporat dan otomotif','BMW, Mercedes-Benz, DBS, Indosat dan Bisnis Indonesia'),('Media','Metro TV dan YouTube'),('F&amp;B, hotel dan properti','Tuku Coffee, Haidilao, Hotel Mulia Senayan dan Realco')]
ev_recap=[('https://www.instagram.com/reel/DbCzYVSTpld/','recap-metro-tv.webp','Tarot by Aries di Metro TV','Liputan Metro TV tentang Festival Svarna Kartini, tempat Tarot by Aries hadir'),
          ('https://www.instagram.com/reel/Dg9NAfdTMuY/','recap-youtube.webp','The Tarot Room untuk YouTube Creator&#8217;s Collective','Tamu tertawa saat dibaca di booth Tarot by Aries, acara YouTube Creator&#8217;s Collective'),
          ('https://www.instagram.com/reel/DcaiGVFzbn7/','recap-indosat.webp','Tarot booth untuk Indosat x JKTGO','Aries menunjukkan kartu tarot ke tamu di booth Indosat x JKTGO'),
          ('https://www.instagram.com/reel/DV1AricEwcB/','recap-dbs.webp','Face reading untuk DBS Spring Festival','Aries memberi sesi face reading untuk klien DBS di DBS Spring Festival'),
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
svc_li='\n'.join(f'          <li><b>{n}:</b> {d}</li>' for n,d in ev_services)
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
 '          <li><b>Terima rate card</b> dan pilih layanan untuk booth.</li>\n'
 '          <li><b>Kunci tanggal.</b> Booking paling lambat 3 minggu sebelum acara.</li>\n        </ol>',band=True) \
+ sec('tanya-jawab-event','Tanya jawab jasa tarot event','        <ul class="svc faq">\n'+'\n'.join(f'          <li><h3>{q}</h3>{paras(a)}</li>' for q,a in ev_faq)+'\n        </ul>')
AREA=[{"@type":"City","name":"Jakarta"},{"@type":"AdministrativeArea","name":"Bodetabek"},{"@type":"AdministrativeArea","name":"Bali"}]
ev_graph=[{"@type":"Service","name":"Jasa Tarot untuk Event","serviceType":"Tarot booth dan pengisi acara tarot","provider":{"@id":SITE+"/#org"},"areaServed":AREA,"availableLanguage":["id","en"],"url":SITE+"/jasa-tarot-event","hasOfferCatalog":{"@type":"OfferCatalog","name":"Layanan booth event","itemListElement":[{"@type":"Offer","itemOffered":{"@type":"Service","name":n}} for n,d in ev_services]}},
          {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in ev_faq]},
          {"@type":"ItemList","name":"Recap event Tarot by Aries","itemListElement":[{"@type":"ListItem","position":i+1,"url":u,"name":t.replace('&#8217;','’')} for i,(u,im,t,alt) in enumerate(ev_recap)]}]
ev_hero=('\n    <p class="lead lead--2">Pernah hadir untuk <b>Metro TV, YouTube, Indosat, BMW, Mercedes-Benz, DBS, Plaza Senayan dan Tuku Coffee.</b></p>'
 '\n    <div class="actions"><a class="btn btn--primary" href="'+wa(EVWA)+'">Minta rate card event</a><a class="btn btn--ghost" href="#foto">Lihat recap event</a></div>')
open(OUT+'/jasa-tarot-event.html','w',encoding='utf-8').write(shell('jasa-tarot-event','Jasa Tarot Event Jakarta: Tarot Booth &amp; Pengisi Acara',
 'Tarot booth dan pengisi acara tarot untuk event brand, mall dan korporat di Jakarta, Bodetabek dan Bali. Rate per durasi, tamu tidak dibatasi.',
 'EVENT','Jasa Tarot Event','Jasa Tarot untuk Event di Jakarta','Tarot booth dan pengisi acara tarot untuk event brand, mall dan korporat.',
 ev_body,ev_graph,EVWA,dock_a=('Recap event','#foto'),extra_hero=ev_hero))
````

## `export_tools/chat2md.py`

````python
import json,re,sys
src,dst=sys.argv[1],sys.argv[2]
EMAIL=re.compile(r'[\w.+-]+@gmail\.com')
def clean(t):
    t=re.sub(r'<system-reminder>.*?</system-reminder>','',t,flags=re.S)
    t=re.sub(r'<(command-[a-z-]+|local-command-[a-z-]+)>.*?</\1>','',t,flags=re.S)
    t=EMAIL.sub('[email]',t)
    return t.strip()
out=[];n_user=n_asst=0;seen=set();last_role=None
def add(role,text,ts):
    global last_role
    if not text: return
    if role!=last_role:
        out.append(f'\n### {"Kamu" if role=="user" else "Claude"}'+(f' · {ts[:16].replace("T"," ")} UTC' if ts else '')+'\n')
        last_role=role
    out.append(text+'\n')
for l in open(src):
    try:d=json.loads(l)
    except: continue
    if d.get('uuid') in seen: continue
    seen.add(d.get('uuid'))
    ts=d.get('timestamp','')
    if d.get('isCompactSummary') or d.get('isMeta'): continue
    t=d.get('type')
    if t=='attachment':
        a=d.get('attachment') or {}
        if a.get('type')=='queued_command':
            pr=a.get('prompt')
            if isinstance(pr,str): add('user',clean(pr),ts); n_user+=1
            elif isinstance(pr,list):
                parts=[clean(b.get('text','')) if b.get('type')=='text' else '*[gambar dilampirkan]*' for b in pr]
                add('user','\n\n'.join(p for p in parts if p),ts); n_user+=1
        continue
    m=d.get('message') or {}
    c=m.get('content')
    if t=='user':
        if isinstance(c,str): s=clean(c)
        else:
            parts=[]
            for b in c or []:
                if b.get('type')=='text': parts.append(clean(b['text']))
                elif b.get('type')=='image': parts.append('*[gambar dilampirkan]*')
            s='\n\n'.join(p for p in parts if p)
        if s and not s.startswith('This session is being continued'):
            add('user',s,ts); n_user+=1
    elif t=='assistant':
        for b in c or []:
            if b.get('type')=='text':
                s=clean(b['text'])
                if s: add('assistant',s,ts); n_asst+=1
            elif b.get('type')=='tool_use':
                inp=b.get('input') or {}
                desc=inp.get('description') or inp.get('file_path') or inp.get('query') or inp.get('fileId') or ''
                desc=EMAIL.sub('[email]',str(desc))[:140]
                add('assistant',f'> 🔧 `{b.get("name")}`'+(f': {desc}' if desc else ''),ts)
hdr='# Chat log: Tarot by Aries website (sesi Claude Code)\n\nPesan kamu dan jawaban Claude, urut waktu. Isi system, hasil tool dan gambar tidak disertakan. Baris 🔧 menandai tool yang dipakai.\n'
open(dst,'w').write(hdr+'\n'.join(out))
print(n_user,n_asst)
````

## `export_tools/code2md.py`

````python
import sys,os,re
title,intro,dst=sys.argv[1],sys.argv[2],sys.argv[3]; files=sys.argv[4:]
L={'.py':'python','.js':'javascript','.html':'html','.css':'css','.xml':'xml','.yml':'yaml','.json':'json','.md':'markdown','.txt':'text','.webmanifest':'json'}
EMAIL=re.compile(r'[\w.+-]+@gmail\.com')
out=[f'# {title}\n',intro+'\n','## Daftar file\n']
items=[]
for f in files:
    label,path=f.split('=',1) if '=' in f else (f,f)
    items.append((label,path)); out.append(f'- `{label}`')
for label,path in items:
    t=EMAIL.sub('[email]',open(path,encoding='utf-8',errors='replace').read())
    ext=os.path.splitext(path)[1] or ('.'+path.rsplit('_',1)[-1])
    out.append(f'\n## `{label}`\n\n````{L.get(ext,"")}\n{t.rstrip()}\n````')
open(dst,'w').write('\n'.join(out)+'\n')
````

## `faq.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.dock').style.display='none');
await p.locator('#tanya-jawab-shio').screenshot({path:'faq-m.png'});
const s=await p.locator('#ba-zi-pribadi p').first().boundingBox(); const h=await p.locator('#ba-zi-pribadi h3').boundingBox();
await p.screenshot({path:'cta-m.png',fullPage:true,clip:{x:0,y:s.y-140,width:390,height:h.y-s.y+190}});
await b.close(); })();
````

## `go.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ba-zi.html',{waitUntil:'networkidle'});
const e=await p.$('#dibahas');await e.screenshot({path:'go.png'});
await p.click('.bzpts__go a');await p.waitForTimeout(800);
console.log(await p.evaluate(()=>location.hash+' '+Math.round(document.querySelector('#harga').getBoundingClientRect().top)));
await b.close();})();
````

## `hero.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/index.html',{waitUntil:'networkidle'});await p.waitForTimeout(600);
await (await p.$('#p-read')).screenshot({path:'/home/user/UIUXAgent/reviews/tarot-by-aries/preview-hero-pricelist.png'});await b.close();})();
````

## `ide.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [w,n] of [[390,'m'],[1280,'d']]){
 const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:w==390?2:1});
 await p.goto('http://localhost:8765/ide-acara-gathering.html',{waitUntil:'networkidle'});
 for(let y=0;y<16000;y+=600){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(80)}
 await p.waitForTimeout(1500);
 await p.screenshot({path:`ide-${n}.png`,fullPage:true});
 if(w==390){await p.goto('http://localhost:8765/jasa-tarot-event.html');const e=await p.$('#booth');await e.screenshot({path:'ev-booth.png'});}
}
await b.close();})();
````

## `ide_block.py`

````python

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
def ide_sec(slug,h,ps,img):
    fig=''
    if img:
        u,im,t=IG[img]
        fig=f'\n        <a class="ide__fig" href="{u}" target="_blank" rel="noopener"><img src="/img/{im}" width="640" height="800" alt="{t}" loading="lazy" decoding="async"><span>{t}. Tonton di Instagram</span></a>'
    return sec(slug,h,'\n'.join(f'        <p>{p}</p>' for p in ps)+fig)
ide_faq=[("Apa hiburan unik untuk gathering kantor?","Tarot booth. Karyawan dibaca bergantian di sela acara, dan rate dihitung per durasi, jadi semua bisa ikut tanpa biaya per orang."),
 ("Apa ide acara Imlek untuk kantor atau showroom?","Fortune reading dengan tarot, face reading atau tea reading. Tarot by Aries sudah mengisi acara Imlek DBS, BMW Tunas, Mercedes-Benz Bintaro dan Plaza Senayan."),
 ("Apakah tarot booth bisa dalam bahasa Inggris?","Bisa. Cocok untuk acara perusahaan asing dan tamu ekspat."),
 ("Bagaimana cara booking tarot booth untuk acara?","Chat WhatsApp dengan tanggal, lokasi, durasi dan perkiraan jumlah tamu. Booking paling lambat 3 minggu sebelum acara.")]
IDWA='Halo kak, aku dari website (halaman ide acara). Mau tanya tarot booth untuk acara. Tanggal: , lokasi: , durasi: , jumlah tamu: '
ide_body=sec('daftar','8 ide acara dengan tarot booth','        <ol class="steps">\n'+'\n'.join(f'          <li><a href="#{s}">{h.split(":")[0]}</a></li>' for s,h,p,i in ide)+'\n        </ol>') \
 + ''.join(ide_sec(*x) for x in ide) \
 + sec('kenapa','Kenapa tarot booth cocok untuk acara','''        <ul class="evlist">
          <li><b>Rate per durasi.</b> Jumlah tamu yang dibaca tidak dibatasi.</li>
          <li><b>Sudah termasuk</b> dekorasi meja, kartu tarot, 1 tarot reader dan 1 asisten.</li>
          <li><b>Bahasa Indonesia atau Inggris.</b></li>
          <li><b>Jakarta, Bodetabek, luar kota dan Bali.</b> Gratis transport untuk area Jakarta.</li>
        </ul>
        <p>Detail layanan, recap event dan logo brand ada di halaman <a href="/jasa-tarot-event">jasa tarot event</a>.</p>''',band=True) \
 + sec('tanya-jawab-ide','Tanya jawab ide acara','        <ul class="svc faq">\n'+'\n'.join(f'          <li><h3>{q}</h3>{paras(a)}</li>' for q,a in ide_faq)+'\n        </ul>')
ide_graph=[{"@type":"Article","headline":"Ide Acara Gathering Kantor dan Event Brand yang Beda","inLanguage":"id-ID","datePublished":"2026-12-16","dateModified":"2026-12-16","author":{"@id":SITE+"/#org"},"publisher":{"@id":SITE+"/#org"},"mainEntityOfPage":{"@id":SITE+"/ide-acara-gathering#webpage"}},
           {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in ide_faq]}]
ide_hero='\n    <p class="lead lead--2">Semua ide di bawah memakai <b>tarot booth</b>, dan sebagian besar sudah dijalankan Tarot by Aries untuk brand seperti DBS, BMW, Mercedes-Benz, Fore Coffee dan Plaza Senayan.</p>'
open(OUT+'/ide-acara-gathering.html','w',encoding='utf-8').write(shell('ide-acara-gathering','Ide Acara Gathering Kantor dan Event Brand yang Beda',
 'Ide acara gathering kantor, family day, Imlek, launching produk dan event mall dengan tarot booth. Lengkap dengan contoh dari DBS, BMW dan Fore Coffee.',
 'EVENT','Ide Acara Gathering','Ide Acara Gathering Kantor dan Event Brand yang Beda',
 'Cari hiburan yang membuat tamu antre? Ini 8 ide acara, dari gathering kantor sampai launching produk.',
 ide_body,ide_graph,IDWA,dock_a=('Jasa event','/jasa-tarot-event'),extra_hero=ide_hero))
print('ide ok')
````

## `jkt_block.py`

````python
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
````

## `kal.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [w,n] of [[390,'m'],[1280,'d']]){
const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:w==390?2:1});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html',{waitUntil:'networkidle'});await p.waitForTimeout(500);
console.log(await p.textContent('.kal__today'));
await p.screenshot({path:`kal-${n}-closed.png`});
await p.click('.kal__today');await p.waitForTimeout(200);
await (await p.$('#kal')).screenshot({path:`kal-${n}-open.png`});}
await b.close();})();
````

## `kal2.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for (const [w,n] of [[390,'m'],[1280,'d']]){
const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:2});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/index.html',{waitUntil:'networkidle'});await p.waitForTimeout(500);
console.log(await p.textContent('#kal'));
await p.screenshot({path:`kal2-${n}.png`,clip:{x:0,y:0,width:w,height:w==390?620:560}});}
await b.close();})();
````

## `kal_block.py`

````python
# ---------------- KALENDER CINA 2027 ----------------
import datetime as _dt
KD=json.load(open(sys.argv[0].rsplit('/',1)[0]+'/kalender-2027.json',encoding='utf-8'))
_S='甲乙丙丁戊己庚辛壬癸';_B='子丑寅卯辰巳午未申酉戌亥'
_SH=['Tikus','Kerbau','Macan','Kelinci','Naga','Ular','Kuda','Kambing','Monyet','Ayam','Anjing','Babi']
_MN=['','正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月']
_HARI=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu']
_BLN=['','Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']
def _dn(d):
    if d==10: return '初十'
    if d==20: return '二十'
    if d==30: return '三十'
    return ('初' if d<11 else '十' if d<20 else '廿' if d<30 else '三')+'一二三四五六七八九十'[(d-1)%10]
def _tgl(iso):
    d=_dt.date.fromisoformat(iso); return f'{_HARI[d.weekday()]}, {d.day} {_BLN[d.month]} {d.year}'
DAY={r[0]:r for r in KD['days']}
SPECIAL={**KD['fest'],**KD['terms']}
def _month(m):
    rows=[r for r in KD['days'] if int(r[0][5:7])==m]
    off=_dt.date(2027,m,1).weekday(); cells=['<td></td>']*off
    for iso,lm,ld,leap,gz in rows:
        d=int(iso[8:]); sp=SPECIAL.get(iso)
        lab=((('闰' if leap else '')+_MN[lm]) if ld==1 else _dn(ld))
        cls=' class="is-fest"' if sp else ''
        cells.append(f'<td{cls}><span class="kc__d">{d}</span><span class="kc__c" lang="zh">{lab}</span>'+(f'<span class="kc__f">{sp}</span>' if sp else '')+'</td>')
    while len(cells)%7: cells.append('<td></td>')
    body=''.join('<tr>'+''.join(cells[i:i+7])+'</tr>' for i in range(0,len(cells),7))
    lms=[]
    for r in rows:
        n=('闰' if r[3] else '')+_MN[r[1]]
        if n not in lms: lms.append(n)
    op=' open' if m in (1,2) else ''
    return f'''        <details class="kc"{op}><summary><span class="kc__m">{_BLN[m]} 2027</span><span class="kc__lm" lang="zh">{' '.join(lms)}</span></summary>
          <table class="kc__grid"><caption class="sr-only">Kalender Cina {_BLN[m]} 2027 dengan tanggal Imlek</caption><thead><tr><th scope="col">Sen</th><th scope="col">Sel</th><th scope="col">Rab</th><th scope="col">Kam</th><th scope="col">Jum</th><th scope="col">Sab</th><th scope="col">Min</th></tr></thead><tbody>{body}</tbody></table>
        </details>'''
_fest=[('2027-02-04','Li Chun','立春','Awal tahun dalam Ba Zi. Pilar tahun berganti ke 丁未 Kambing Api di hari ini, bukan saat Imlek.'),
 ('2027-02-06','Imlek','正月初一','Tahun Baru Imlek 2578. Tahun Kambing Api (丁未) dimulai.'),
 ('2027-02-20','Cap Go Meh','正月十五','Malam ke-15, penutup rangkaian Imlek.'),
 ('2027-04-05','Ceng Beng','清明','Hari ziarah dan membersihkan makam leluhur.'),
 ('2027-06-09','Peh Cun','五月初五','Festival perahu naga dan bakcang.'),
 ('2027-08-16','Cioko','七月十五','Sembahyang rebutan di bulan tujuh Imlek.'),
 ('2027-09-15','Kue Bulan','八月十五','Festival pertengahan musim gugur (Tiong Ciu).'),
 ('2027-12-22','Dong Zhi','冬至','Festival musim dingin, makan onde (ronde).')]
_lm=lambda iso:(_MN[DAY[iso][1]]+_dn(DAY[iso][2])) if iso in DAY else ''
fest_rows='\n'.join(f'          <tr><th scope="row">{n} <span lang="zh">{h}</span></th><td>{_tgl(d)}</td><td>{x}</td></tr>' for d,n,h,x in _fest)
KAL_CARD='''        <div class="kal kal--page" id="kal" hidden>
          <span class="kal__seal" lang="zh" aria-hidden="true" id="kal-seal"></span><span class="kal__txt"><span class="kal__l1" id="kal-l1"></span><span class="kal__l2" id="kal-l2"></span></span>
        </div>
        <noscript><p>Aktifkan JavaScript untuk melihat tanggal Imlek hari ini.</p></noscript>
<script>
(function(){try{var k=document.getElementById("kal"),p=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()).split("-");
var Y=+p[0],M=+p[1],D=+p[2],t=new Date(Date.UTC(Y,M-1,D,12)),o={};new Intl.DateTimeFormat("en-u-ca-chinese",{timeZone:"UTC",month:"numeric",day:"numeric"}).formatToParts(t).forEach(function(x){o[x.type]=x.value});
var lm=parseInt(o.month,10),ld=+o.day,lp=/bis/i.test(o.month||"");if(!lm||!ld)return;
var MN=["","正月","二月","三月","四月","五月","六月","七月","八月","九月","十月","冬月","腊月"],N="一二三四五六七八九十",dn=ld===10?"初十":ld===20?"二十":ld===30?"三十":(ld<11?"初":ld<20?"十":ld<30?"廿":"三")+N[(ld-1)%10];
var S="甲乙丙丁戊己庚辛壬癸",B="子丑寅卯辰巳午未申酉戌亥",SH=["Tikus","Kerbau","Macan","Kelinci","Naga","Ular","Kuda","Kambing","Monyet","Ayam","Anjing","Babi"],EL=["Kayu","Kayu","Api","Api","Tanah","Tanah","Logam","Logam","Air","Air"],H=["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"],BL=["","Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
var di=((Math.round((t-Date.UTC(2000,0,1,12))/864e5)+54)%60+60)%60,ds=di%10,db=di%12;
document.getElementById("kal-seal").textContent=B[db];document.getElementById("kal-l1").textContent=H[t.getUTCDay()]+", "+D+" "+BL[M]+" "+Y+" \\u00b7 BE "+(Y+543);
document.getElementById("kal-l2").innerHTML="<span lang=\\"zh\\">"+(lp?"闰":"")+MN[lm]+dn+" "+S[ds]+B[db]+"\\u65e5</span>, hari "+SH[db]+" "+EL[ds]+"<br>Ciong hari ini: Shio <b>"+SH[(db+6)%12]+"</b>";k.hidden=false;}catch(e){}})();
</script>'''
kc_faq=[("Imlek 2027 tanggal berapa?","Imlek 2027 jatuh pada Sabtu, 6 Februari 2027, awal tahun Kambing Api (丁未)."),
 ("Cap Go Meh 2027 tanggal berapa?","Cap Go Meh 2027 jatuh pada Sabtu, 20 Februari 2027, tanggal 15 bulan pertama Imlek."),
 ("Imlek 2028 tanggal berapa?",f"Imlek 2028 jatuh pada {_tgl('2028-01-26')}, awal tahun Monyet Tanah (戊申)."),
 ("Apa itu ciong harian?","Setiap hari punya shio sendiri dari cabang harinya. Shio yang berlawanan dengan shio hari itu disebut ciong hari itu. Contohnya hari Kerbau ciong dengan Shio Kambing. Dalam kalender Tong Shu, hari ciong biasanya tidak dipilih untuk acara penting."),
 ("Kenapa tahun Ba Zi dimulai 4 Februari, bukan saat Imlek?","Imlek mengikuti bulan. Ba Zi mengikuti matahari, dan tahunnya berganti di Li Chun (立春), sekitar 4 Februari. Di 2027, Li Chun jatuh pada Kamis, 4 Februari."),
 ("Cara membaca kalender ini?","Angka besar adalah tanggal Masehi. Huruf kecil di bawahnya adalah tanggal Imlek: 初一 berarti tanggal 1, 十五 tanggal 15. Di tanggal 1, yang tertulis adalah nama bulannya, misalnya 正月 untuk bulan pertama.")]
kc_body = sec('hari-ini','Kalender Cina hari ini',KAL_CARD+'\n        <p>Tanggal Imlek, hari 干支 dan ciong di atas berganti otomatis setiap hari, mengikuti waktu Jakarta.</p>') \
+ sec('tanggal-penting','Tanggal penting kalender Cina 2027','        <div class="tablewrap"><table class="price kc__fest">\n          <caption>Hari raya Tionghoa dan Li Chun 2027</caption>\n          <thead><tr><th scope="col">Hari</th><th scope="col">Tanggal</th><th scope="col">Keterangan</th></tr></thead>\n          <tbody>\n'+fest_rows+'\n          </tbody>\n        </table></div>',band=True) \
+ sec('kalender-2027','Kalender Cina 2027 lengkap per bulan','        <p>Angka besar adalah tanggal Masehi, huruf kecil di bawahnya tanggal Imlek. Tanggal yang ditandai adalah hari raya atau Li Chun.</p>\n        <div class="kcs">\n'+'\n'.join(_month(m) for m in range(1,13))+'\n        </div>') \
+ sec('tanya-jawab-kalender','Tanya jawab kalender Cina','        <ul class="svc faq faq--acc">\n'+'\n'.join(f'          <li><details><summary><h3>{q}</h3></summary><p>{a}</p></details></li>' for q,a in kc_faq)+'\n        </ul>',band=True) \
+ sec('chart-pribadi','Kalender umum, atau chart pribadimu?','        <p>Kalender ini sama untuk semua orang. Chart Ba Zi kamu dihitung dari tahun, bulan, hari dan jam lahirmu, termasuk arah hoki dan hari yang perlu kamu waspadai.</p>\n        <p><a href="/ba-zi">Lihat sesi Ba Zi dengan Aries</a> atau <a href="/ramalan-shio-2027">baca ramalan shio 2027</a>.</p>')
kc_graph=[{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in kc_faq]}]
open(OUT+'/kalender-cina.html','w',encoding='utf-8').write(shell('kalender-cina','Kalender Cina 2027: Tanggal Imlek, Shio dan Ciong Harian',
 'Kalender Cina 2027 lengkap: tanggal Imlek tiap hari, hari raya Tionghoa, Li Chun dan ciong harian. Imlek 2027 jatuh pada Sabtu, 6 Februari.',
 '','Kalender Cina','Kalender Cina 2027','Imlek 2027 jatuh pada <b>Sabtu, 6 Februari</b>. Cek tanggal Imlek setiap hari, hari raya Tionghoa dan shio yang ciong hari ini.',
 kc_body,kc_graph,'Halo kak, aku dari website tarotbyaries.com (halaman kalender cina). Mau booking Ba Zi.',dock_a=('Ba Zi','/ba-zi')))
print('kalender ok')
````

## `karier_block.py`

````python
# ---------------- TAROT KARIER ----------------
def sit_cards(items,btn):
    return '        <ul class="bzpts">\n'+'\n'.join(f'          <li class="bzpt"><span class="bzpt__han" lang="zh" aria-hidden="true">{h}</span><div><b>{t}</b><span class="bzpt__d">Paket {p}. Contoh pertanyaan:</span><ul class="cq">{"".join(f"<li>{q}</li>" for q in qs)}</ul></div></li>' for h,t,p,qs in items)+'\n        </ul>\n        <p class="bzpts__go"><a class="btn btn--primary" href="/harga#paket">'+btn+'</a></p>'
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
````

## `kc.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/harga.html',{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar{display:none!important}'});
await (await p.$('#kecepatan')).screenshot({path:'harga-kecepatan.png'});await b.close();})();
````

## `kiasedit.py`

````python
p='tools/pages.py';s=open(p).read()
old='        <p class="note">Video call: kamu mendapat hasil scan catatan tulisan tangan. Tatap muka: kertas catatan aslinya bisa dibawa pulang. Isi catatan berbeda untuk setiap orang.</p>'
new='''        <figure class="kias__fig"><img src="/img/contoh-catatan-kias.webp" width="583" height="992" loading="lazy" decoding="async" alt="Contoh catatan kias Ba Zi tulisan tangan Aries: daftar donasi dengan frekuensi per hari, bulan dan tahun, kias untuk bisnis dan nama pendukung. Detail sengaja diburamkan."><figcaption>Contoh catatan kias. Detail sengaja diburamkan, isi catatan berbeda untuk setiap orang.</figcaption></figure>
        <p class="note">Video call: kamu mendapat hasil scan catatan tulisan tangan. Tatap muka: kertas catatan aslinya bisa dibawa pulang.</p>'''
assert s.count(old)==1;s=s.replace(old,new);open(p,'w').write(s)
````

## `nj.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/tarot-jakarta.html',{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar{display:none!important}'});await p.waitForTimeout(600);
await p.screenshot({path:'np-tarot-jakarta.png',fullPage:true});await b.close();})();
````

## `np.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
for(const n of ['tarot-karier','buka-aura']){await p.goto(`http://localhost:8765/${n}.html`,{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar{display:none!important}'});await p.waitForTimeout(600);await p.screenshot({path:`np-${n}.png`,fullPage:true});}
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await (await p.$('#shio-kambing')).screenshot({path:'np-kambing.png'});await b.close();})();
````

## `ord.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:1});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8765/ba-zi.html',{waitUntil:'networkidle'});
await p.fill('#bz-tgl','2015-08-10');await p.click('#bzcek button');console.log((await p.textContent('#bzres')).slice(0,40));
for(let y=0;y<12000;y+=700){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(60)}
await p.screenshot({path:'/home/user/UIUXAgent/reviews/tarot-by-aries/preview-bazi-urutan.png',fullPage:true});await b.close();})();
````

## `porto_tools/dedup.py`

````python
import pikepdf, hashlib, sys
pdf=pikepdf.open(sys.argv[1]); first={}; rep=0
def key(o): return hashlib.md5(o.read_raw_bytes()+repr(sorted((str(k),str(v)) for k,v in o.items() if k not in ('/SMask','/Length'))).encode()).hexdigest()
canon={}
for o in pdf.objects:
    if isinstance(o,pikepdf.Stream) and o.get('/Subtype')=='/Image':
        k=key(o)
        if '/SMask' in o: k+=key(o.SMask)
        canon.setdefault(k,o); 
def walk(d,seen):
    global rep
    if d.objgen!=(0,0):
        if d.objgen in seen: return
        seen.add(d.objgen)
    if '/XObject' in d.get('/Resources',{}) if isinstance(d,(pikepdf.Dictionary,pikepdf.Stream)) else False:
        xo=d.Resources.XObject
        for n,v in list(xo.items()):
            if v.get('/Subtype')=='/Image':
                k=key(v)+(key(v.SMask) if '/SMask' in v else '')
                c=canon[k]
                if c.objgen!=v.objgen: xo[n]=c; rep+=1
            elif v.get('/Subtype')=='/Form': walk(v,seen)
seen=set()
for pg in pdf.pages: walk(pg.obj,seen)
pdf.remove_unreferenced_resources()
pdf.save(sys.argv[2],compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate); print('replaced',rep)
````

## `porto_tools/shrink.py`

````python
import pikepdf, io, hashlib, sys
from pikepdf import PdfImage, Name
from PIL import Image
src,dst=sys.argv[1],sys.argv[2]
pdf=pikepdf.open(src)
seen={}
for page in pdf.pages:
    res=page.Resources
    if '/XObject' not in res: continue
    for k,xo in list(res.XObject.items()):
        if xo.get('/Subtype')!='/Image': continue
        raw=xo.read_raw_bytes(); h=hashlib.md5(raw).hexdigest()
        if h in seen: res.XObject[k]=seen[h]; continue
        seen[h]=xo
        try:
            if xo.get('/Filter')=='/DCTDecode': continue
            if int(xo.Width)*int(xo.Height)<300000: continue
            im=PdfImage(xo).as_pil_image().convert('RGB')
            if im.width>1200: im=im.resize((1200,round(im.height*1200/im.width)),Image.LANCZOS)
            b=io.BytesIO(); im.save(b,'JPEG',quality=72,optimize=True)
            xo.write(b.getvalue(),filter=Name.DCTDecode)
            xo.Width,xo.Height=im.width,im.height
            xo.ColorSpace=Name.DeviceRGB; xo.BitsPerComponent=8
            if '/DecodeParms' in xo: del xo['/DecodeParms']
            if '/SMask' in xo:
                sm=xo.SMask; m=PdfImage(sm).as_pil_image().convert('L').resize(im.size,Image.LANCZOS)
                sm.write(__import__('zlib').compress(m.tobytes(),9),filter=Name.FlateDecode); sm.Width,sm.Height=im.size
                if '/DecodeParms' in sm: del sm['/DecodeParms']
        except Exception as e: print('skip',k,e)
pdf.remove_unreferenced_resources()
pdf.save(dst,compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate)
````

## `porto_tools/shrink2.py`

````python
import pikepdf, io, zlib, sys
from pikepdf import PdfImage, Name
from PIL import Image
pdf=pikepdf.open(sys.argv[1]); n=0
smasks=set()
for o in pdf.objects:
    if isinstance(o,pikepdf.Stream) and o.get('/Subtype')=='/Image' and '/SMask' in o: smasks.add(o.SMask.objgen)
for o in pdf.objects:
    if not isinstance(o,pikepdf.Stream) or o.get('/Subtype')!='/Image' or o.objgen in smasks: continue
    if o.get('/Filter')=='/DCTDecode' or int(o.Width)*int(o.Height)<200000: continue
    try:
        im=PdfImage(o).as_pil_image().convert('RGB')
        W=1100 if im.width>1100 else im.width
        im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS)
        b=io.BytesIO(); im.save(b,'JPEG',quality=72,optimize=True)
        o.write(b.getvalue(),filter=Name.DCTDecode); o.Width,o.Height=im.size
        o.ColorSpace=Name.DeviceRGB; o.BitsPerComponent=8
        for k in ('/DecodeParms','/Decode'):
            if k in o: del o[k]
        if '/SMask' in o:
            sm=o.SMask; m=PdfImage(sm).as_pil_image().convert('L').resize(im.size,Image.LANCZOS)
            sm.write(zlib.compress(m.tobytes(),9),filter=Name.FlateDecode); sm.Width,sm.Height=im.size
            if '/DecodeParms' in sm: del sm['/DecodeParms']
        n+=1
    except Exception as e: print('skip',o.objgen,e)
pdf.remove_unreferenced_resources()
pdf.save(sys.argv[2],compress_streams=True,object_stream_mode=pikepdf.ObjectStreamMode.generate); print('recompressed',n)
````

## `rc.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:390,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/jasa-tarot-event.html',{waitUntil:'networkidle'});
await p.evaluate(()=>{document.querySelector('.dock').style.display='none';document.querySelectorAll('img').forEach(i=>i.loading='eager')});
await p.locator('#foto .ig').scrollIntoViewIfNeeded(); await p.waitForFunction(()=>[...document.querySelectorAll('#foto .ig img')].every(i=>i.complete&&i.naturalWidth));
await p.waitForTimeout(1200); await p.locator('#foto .ig').screenshot({path:'/home/user/UIUXAgent/reviews/tarot-by-aries/preview-recap-event.png'});
await b.close(); })();
````

## `sec.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.dock').style.display='none');
const a=await p.locator('#h-ramalan').boundingBox(); const k=await p.locator('#shio-tikus').boundingBox();
await p.screenshot({path:'/tmp/claude-0/s/731168894037/scratchpad/shio-sec-m.png',fullPage:true,clip:{x:0,y:a.y-30,width:390,height:k.y+k.height-a.y+50}});
await b.close(); })();
````

## `shio-shot.js`

````javascript
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const out = '/tmp/claude-0/s/731168894037/scratchpad/';
  for (const [w,h,tag] of [[390,844,'m'],[1280,900,'d']]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:2 });
    await p.goto('http://localhost:8765/ramalan-shio-2027.html', {waitUntil:'networkidle'});
    await p.evaluate(()=>document.querySelector('.dock')&&(document.querySelector('.dock').style.display='none'));
    const r = await p.locator('#shio-tikus').boundingBox();
    await p.screenshot({path: out+`shio-card-${tag}.png`, fullPage:true, clip:{x:0,y:r.y-20,width:w,height:Math.min(r.height+40, 1400)}});
    await p.screenshot({path: out+`shio-top-${tag}.png`});
    const ov = await p.evaluate(()=>[document.documentElement.scrollWidth, innerWidth, document.querySelectorAll('.navlinks a').length, document.querySelector('.navlinks').scrollWidth, document.querySelector('.navlinks').clientWidth]);
    console.log(tag, ov);
    const q = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:2 });
    await q.goto('http://localhost:8765/index.html', {waitUntil:'networkidle'});
    const k = await q.locator('.kabar').boundingBox();
    await q.screenshot({path: out+`home-kabar-${tag}.png`, fullPage:true, clip:{x:0,y:Math.max(0,k.y-260),width:w,height:360}});
  }
  await b.close();
})();
````

## `shots.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ba-zi.html',{waitUntil:'networkidle'});
for(const id of ['dibahas','harga','kias']){const e=await p.$('#'+id);await e.scrollIntoViewIfNeeded();await p.waitForTimeout(300);await e.screenshot({path:`bz-${id}.png`});}
await b.close();})();
````

## `ta.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/tentang-aries.html',{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar,[class*="sticky"]{display:none!important}'});
await p.screenshot({path:'ta-full.png',fullPage:true});await b.close();})();
````

## `ta2.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/tentang-aries.html',{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar,[class*="sticky"]{display:none!important}'});
await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));const s=await p.$('#sertifikasi');await s.scrollIntoViewIfNeeded();await p.waitForFunction(()=>[...document.querySelectorAll('.certs img')].every(i=>i.complete&&i.naturalWidth>0));await p.waitForTimeout(1500);console.log(await p.evaluate(()=>getComputedStyle(document.querySelector('.certs img')).opacity));
await (await p.$('#sertifikasi')).screenshot({path:'ta-cert.png'});
await p.goto('http://localhost:8765/ba-zi.html',{waitUntil:'networkidle'});
const a=await p.$('.bzpts__go');await a.screenshot({path:'bz-btn.png'});
await b.close();})();
````

## `tbl.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.dock').style.display='none');
await p.locator('#ringkasan').screenshot({path:'/tmp/claude-0/s/731168894037/scratchpad/shio-table-m.png'});
const k=await p.locator('#shio-kambing').boundingBox();
await p.screenshot({path:'/tmp/claude-0/s/731168894037/scratchpad/shio-kambing-m.png',fullPage:true,clip:{x:0,y:k.y-20,width:390,height:k.height+40}});
await b.close(); })();
````

## `tc.js`

````javascript
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/tarot-cinta.html',{waitUntil:'networkidle'});
await p.addStyleTag({content:'.dock,.mbar,[class*="sticky"]{display:none!important}'});
await p.waitForTimeout(800);
await p.screenshot({path:'tc-full.png',fullPage:true});await b.close();})();
````

## `tentang_edit.py`

````python
p='tools/pages.py';s=open(p).read()
a=s.index("tentang_body = sec('cara'");b=s.index("person={\"@type\":\"Person\"")
new=open('/tmp/claude-0/s/731168894037/scratchpad/tentang_block.txt').read()
s=s[:a]+new+s[b:]
s=s.replace("""'Aries adalah tarot reader dan Chinese astrologer bersertifikat, praktik sejak 2015. Diploma Chinese Astrology with Distinction, diliput Metro TV News dan Medcom.',""","""'Aries, Certified Chinese Astrologer dan Tarot Reader sejak 2015. Diploma Chinese Astrology with Distinction, diliput Metro TV News dan Medcom.',""")
s=s.replace("""'Tarot reader dan Chinese astrologer bersertifikat, praktik sejak 2015. Menggabungkan metafisika Tionghoa dengan pendekatan konsultasi psikologis.',""","""'Certified Chinese Astrologer dan Tarot Reader sejak 2015. Aries membaca Tarot dan Ba Zi untuk mahasiswa, influencer sampai pebisnis, lalu memberi langkah yang bisa langsung dijalankan.',""")
s=s.replace(" tentang_body,[person],"," tentang_body,[person,{\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":q,\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":a}} for q,a in tentang_faq]}],")
open(p,'w').write(s)
````

## `testi.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
for (const [w,t] of [[390,'m'],[1280,'d']]) { const p = await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await p.evaluate(async()=>{document.querySelector('.dock').style.display='none';for(const i of document.images){i.loading='eager'};window.scrollTo(0,document.body.scrollHeight)});
await p.locator('#ba-zi-pribadi').scrollIntoViewIfNeeded(); await p.waitForFunction(()=>[...document.querySelectorAll('.testi img')].every(i=>i.complete&&i.naturalWidth)); await p.waitForTimeout(300);
await p.locator('#ba-zi-pribadi').screenshot({path:`/tmp/claude-0/s/731168894037/scratchpad/testi-${t}.png`});
console.log(t, await p.evaluate(()=>[...document.querySelectorAll('.testi img')].map(i=>i.naturalWidth)));}
await b.close(); })();
````

## `two.js`

````javascript
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('http://localhost:8765/ramalan-shio-2027.html',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.dock').style.display='none');
for (const id of ['kerbau','ayam']) { const k=await p.locator('#shio-'+id).boundingBox();
await p.screenshot({path:`/tmp/claude-0/s/731168894037/scratchpad/shio-${id}-m.png`,fullPage:true,clip:{x:0,y:k.y-20,width:390,height:k.height+40}}); }
await b.close(); })();
````
