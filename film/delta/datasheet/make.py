import json, html
M='file:///home/user/imtiyas-os/showcase/media/'
F='file:///home/user/diwan-mobile/fonts/'
T={
'en':dict(dir='ltr', title='Diwan Delta', sub='Door panel · Datasheet', kicker='DOOR PANEL HARDWARE',
 h1='The panel outside every meeting room.',
 intro='Diwan Delta is a 10.1-inch touch panel that mounts beside each meeting room door. It runs the Diwan door panel and talks only to your Diwan server, inside your network. One PoE cable powers it and connects it.',
 facts=[('10.1"','IPS touch screen'),('1 cable','Power and network over PoE+'),('NFC + RFID','Check in with a staff card'),('AR / EN','Language set panel by panel')],
 led_h='Light ring', led=[('#0A786B','Free','walk in and book'),('#D0B26C','Starting soon','short stays only'),('#187373','Check in','the meeting is due'),('#560F12','In use','extend or end early')],
 sw_h='Runs Diwan', sw=[('Book at the door','Take a free room for the time left before the next meeting.'),('Check in, or lose it','Tap or scan the QR code. Unclaimed bookings are released after ten minutes.'),('Extend or end early','Add time when the room is free, or hand it back.'),('Private stays private','A private meeting shows only “Private meeting”.'),('Honest when offline','The panel dims and keeps the last known state, with its time.'),('Report a problem','Faults go straight to the admin console as issues.')],
 spec_h='Specification',
 spec=[('Display','10.1-inch IPS, 1280 × 800, 280 cd/m², contrast 1500:1, 85° viewing all round'),('Touch','10-point capacitive'),('Processor','Rockchip RK3568, quad-core Cortex-A55'),('Memory','2 GB RAM (4 GB option); 32 GB storage (64 GB option)'),('Operating system','Android 11, locked to the Diwan door panel app'),('Network','Gigabit Ethernet; Wi-Fi 6; Bluetooth 5.4; 4G optional'),('Power','PoE+ (IEEE 802.3at, up to 30 W) or 12 V DC adapter'),('Light ring','RGB light ring around the full edge'),('Card readers','NFC 13.56 MHz (ISO 14443 A/B, 15693, MIFARE); RFID 125 kHz (EM4100)'),('Camera and audio','5 MP camera, microphone, 2 × 2 W speakers; off unless enabled'),('Ports','RJ45, USB 3.0, USB with RS-232, micro USB OTG, 3.5 mm audio, SD card, DC in'),('Size and mounting','259.4 × 178.4 × 26 mm; VESA 75 × 75'),('Environment','Operating 0 to 40 °C, 20 to 80% humidity'),('Compliance','CCC, CE, FCC from the manufacturer; Oman TRA type approval before deployment')],
 fin_h='In use', fin=[('delta2-front.webp','Arabic first','Every screen right to left, English one tap away.'),('delta2-installed.webp','Beside the door','Maroon ring: the room is in use.')],
 box_h='In the box', box=['Diwan Delta panel','12 V power adapter','Quick start guide','Wall plate, fitted by our installers'],
 note='Figures from the manufacturer\'s datasheet. Images are product renderings.',
 url='imtiyasos.netlify.app/hardware.html'),
'ar':dict(dir='rtl', title='ديوان دلتا', sub='شاشة الباب · ورقة المواصفات', kicker='جهاز شاشة الباب',
 h1='الشاشة عند باب كل قاعة اجتماعات.',
 intro='ديوان دلتا شاشة لمس بقياس ١٠٫١ بوصات تُركّب بجانب باب كل قاعة اجتماعات. تعمل بشاشة باب ديوان، ولا تتصل إلا بخادم ديوان داخل شبكتكم. كابل PoE واحد يمدّها بالطاقة والاتصال.',
 facts=[('١٠٫١"','شاشة لمس IPS'),('كابل واحد','الطاقة والشبكة عبر PoE+'),('NFC وRFID','تسجيل الحضور ببطاقة الموظف'),('عربي / إنجليزي','لغة لكل شاشة')],
 led_h='حلقة الضوء', led=[('#0A786B','متاحة','ادخل واحجز'),('#D0B26C','اجتماع قريب','لاستخدام قصير'),('#187373','تسجيل الحضور','حان موعد الاجتماع'),('#560F12','مشغولة','مدّد أو أنهِ مبكرًا')],
 sw_h='تعمل بديوان', sw=[('احجز عند الباب','احجز القاعة المتاحة للوقت المتبقي قبل الاجتماع التالي.'),('سجّل الحضور أو تخسر الحجز','المس أو امسح رمز QR. الحجز غير المؤكد يُلغى بعد عشر دقائق.'),('مدّد أو أنهِ مبكرًا','أضف وقتًا إن كانت القاعة متاحة، أو أعدها.'),('الخاص يبقى خاصًا','الاجتماع الخاص يظهر «اجتماع خاص» فقط.'),('صادقة عند انقطاع الاتصال','تخفت الشاشة وتبقى على آخر حالة مع وقتها.'),('أبلغ عن مشكلة','الأعطال تصل مباشرة إلى لوحة الإدارة.')],
 spec_h='المواصفات',
 spec=[('الشاشة','IPS ‏١٠٫١ بوصات، ١٢٨٠ × ٨٠٠، ٢٨٠ شمعة/م²، تباين ١٥٠٠:١'),('اللمس','سعوي بعشر نقاط'),('المعالج','Rockchip RK3568 رباعي النواة'),('الذاكرة','٢ جيجابايت (٤ اختياري)؛ تخزين ٣٢ جيجابايت (٦٤ اختياري)'),('نظام التشغيل','أندرويد ١١، مقفل على تطبيق شاشة باب ديوان'),('الشبكة','إيثرنت جيجابت؛ واي فاي ٦؛ بلوتوث ٥٫٤؛ 4G اختياري'),('الطاقة','PoE+ ‏(802.3at حتى ٣٠ واط) أو ١٢ فولت'),('حلقة الضوء','حلقة ضوء RGB حول الحافة كلها'),('قارئا البطاقات','NFC ‏١٣٫٥٦ ميغاهرتز؛ RFID ‏١٢٥ كيلوهرتز'),('الكاميرا والصوت','كاميرا ٥ ميغابكسل، ميكروفون، سماعتان؛ مطفأة ما لم تُفعّل'),('المنافذ','RJ45، USB 3.0، USB مع RS-232، micro USB، صوت ٣٫٥ ملم، بطاقة SD، مدخل طاقة'),('الأبعاد والتثبيت','٢٥٩٫٤ × ١٧٨٫٤ × ٢٦ ملم؛ VESA ‏٧٥ × ٧٥'),('بيئة العمل','التشغيل من ٠ إلى ٤٠ درجة، رطوبة ٢٠ إلى ٨٠٪'),('المطابقة','CCC وCE وFCC من المصنّع؛ واعتماد هيئة تنظيم الاتصالات قبل التركيب')],
 fin_h='أثناء الاستخدام', fin=[('delta2-front.webp','العربية أولًا','كل شاشة من اليمين إلى اليسار، والإنجليزية بلمسة.'),('delta2-installed.webp','بجانب الباب','الحلقة العنابية: القاعة مشغولة.')],
 box_h='في العلبة', box=['شاشة ديوان دلتا','محوّل طاقة ١٢ فولت','دليل البدء السريع','لوح التثبيت، يركّبه فريقنا'],
 note='القيم من ورقة مواصفات المصنّع. والصور توضيحية للمنتج.',
 url='imtiyasos.netlify.app/hardware.html')}
CSS=f"""
@font-face{{font-family:Satoshi;src:url({F}satoshi-500.woff2);font-weight:400 500}}
@font-face{{font-family:Satoshi;src:url({F}satoshi-700.woff2);font-weight:600 700}}
@font-face{{font-family:Satoshi;src:url({F}satoshi-900.woff2);font-weight:800 900}}
@font-face{{font-family:'Noto Sans Arabic';src:url({F}noto-sans-arabic-500.woff2);font-weight:400 500}}
@font-face{{font-family:'Noto Sans Arabic';src:url({F}noto-sans-arabic-700.woff2);font-weight:600 900}}
@page{{size:A4;margin:0}}
*{{box-sizing:border-box}} html,body{{margin:0}}
body{{font-family:Satoshi,'Noto Sans Arabic',sans-serif;color:#13211F;background:#EEF1F0;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
[dir=rtl] body, body.rtl{{font-family:'Noto Sans Arabic',Satoshi,sans-serif}}
.page{{width:210mm;height:297mm;position:relative;overflow:hidden;background:#EEF1F0;page-break-after:always}}
.band{{position:relative;height:66mm;background:linear-gradient(180deg,#0A786B,#187373);color:#fff;padding:12mm 14mm 0}}
.band::before{{content:"";position:absolute;inset:0;background:url({M}v2-pattern.svg) 0 0/28px 34px;-webkit-mask-image:linear-gradient(180deg,#000,rgba(0,0,0,.35) 70%,transparent)}}
.band > *{{position:relative}}
.border{{position:absolute;left:0;right:0;bottom:0;height:10px;background:url({M}v2-border.svg) 0 0/17px 10px repeat-x}}
.brand{{display:flex;align-items:center;gap:8px;font-weight:900;letter-spacing:.14em;font-size:12pt}}
.brand .ar{{font-family:'Noto Sans Arabic';color:#D0B26C;letter-spacing:0;font-weight:700}}
.brand .sep{{width:1px;height:14px;background:#D0B26C}}
.brand .doc{{margin-inline-start:auto;font-weight:500;letter-spacing:.06em;font-size:9pt;opacity:.85}}
.kicker{{font-weight:800;font-size:8pt;letter-spacing:.22em;color:#D0B26C;margin:9mm 0 2mm}}
[dir=rtl] .kicker{{letter-spacing:0;font-size:10pt}}
h1{{margin:0;font-weight:900;font-size:30pt;letter-spacing:-.02em;line-height:1.05}}
[dir=rtl] h1{{letter-spacing:0;font-weight:700;font-size:28pt;line-height:1.3}}
.h1sub{{font-size:12pt;color:#D0B26C;font-weight:700;margin-top:1.5mm}}
.body{{padding:8mm 14mm}}
.hero{{width:100%;height:76mm;object-fit:cover;object-position:75% 50%;border-radius:5mm;display:block}}
h2{{font-weight:900;font-size:16pt;color:#187373;margin:0 0 3mm;letter-spacing:-.01em}}
[dir=rtl] h2{{font-weight:700;letter-spacing:0}}
p.intro{{font-size:10.5pt;line-height:1.55;color:#3d4c49;margin:5mm 0 4mm}}
[dir=rtl] p.intro{{line-height:1.75;font-size:10pt}} [dir=rtl] .sw span{{line-height:1.5;font-size:8pt}} [dir=rtl] .sw b{{font-size:9pt}} [dir=rtl] table{{font-size:8.5pt}} [dir=rtl] h1{{font-size:26pt}} [dir=rtl] .hero{{height:64mm}} [dir=rtl] th,[dir=rtl] td{{padding:1.5mm 4mm}} [dir=rtl] .fin img{{height:28mm}} [dir=rtl] .row2 img{{height:28mm}} [dir=rtl] ul.box{{line-height:1.55;font-size:8.5pt}} [dir=rtl] .led div{{margin-bottom:2mm}} [dir=rtl] .facts{{margin-bottom:4mm}} [dir=rtl] .h1sub{{font-size:11pt}}
.facts{{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm;margin-bottom:5mm}}
.facts div{{border-top:1.2pt solid #D0B26C;padding-top:2.5mm}}
.facts b{{display:block;font-weight:900;font-size:15pt;color:#187373}}
.facts span{{font-size:8.5pt;color:#5a6866}}
.two{{display:grid;grid-template-columns:1fr 1.4fr;gap:8mm}}
.led div{{display:flex;align-items:center;gap:3mm;margin:0 0 2.6mm;font-size:9.5pt}}
.led i{{width:9mm;height:2.6mm;border-radius:2mm;flex:none}}
.led span{{color:#5a6866}}
.sw{{display:grid;grid-template-columns:1fr 1fr;gap:2.4mm 6mm}}
.sw b{{display:block;font-size:9.5pt}} .sw span{{font-size:8.5pt;color:#5a6866;line-height:1.45}}
table{{width:100%;border-collapse:collapse;background:#fff;border-radius:4mm;overflow:hidden;font-size:9pt}}
th,td{{text-align:start;padding:2.1mm 4mm;border-bottom:.5pt solid #D5DEDB;vertical-align:top}}
th{{width:30%;color:#187373;font-weight:700}}
tr:last-child th,tr:last-child td{{border-bottom:0}}
.fin{{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:6mm}}
.fin img{{width:100%;height:34mm;object-fit:cover;border-radius:3.5mm;display:block}}
.fin b{{display:block;margin-top:2mm;color:#187373;font-size:10pt}} .fin span{{font-size:8.5pt;color:#5a6866}}
.row2{{display:grid;grid-template-columns:1.2fr 1fr;gap:6mm;margin-top:5mm;align-items:start}}
.row2 img{{width:100%;height:32mm;object-fit:cover;border-radius:3.5mm}}
ul.box{{margin:0;padding-inline-start:4.5mm;font-size:9pt;line-height:1.7;color:#3d4c49}}
.foot{{position:absolute;left:14mm;right:14mm;bottom:9mm;display:flex;justify-content:space-between;align-items:flex-end;gap:10mm;font-size:7.5pt;color:#5a6866}}
.foot .u{{color:#0A786B;font-weight:700;white-space:nowrap;direction:ltr}}
"""
ARCH='<svg width="16" height="16" viewBox="2 0 52 52" fill="none" stroke="#D0B26C" stroke-width="4" stroke-linecap="round"><path d="M10 46V24c0-10 8-16 18-16s18 6 18 16v22"/><path d="M19 46V27c0-5 4-9 9-9s9 4 9 9v19"/><path d="M6 46h44"/></svg>'
for lang,t in T.items():
    e=html.escape
    band=f'''<div class="band"><div class="brand">{ARCH}<span>DIWAN</span><span class="sep"></span><span class="ar">ديوان</span><span class="doc">{e(t["sub"])}</span></div>
<div class="kicker">{e(t["kicker"])}</div><h1>{e(t["title"])}</h1><div class="h1sub">{e(t["h1"])}</div><div class="border"></div></div>'''
    p1=f'''<div class="page">{band}<div class="body">
<img class="hero" src="{M}delta2-hero.webp">
<p class="intro">{e(t["intro"])}</p>
<div class="facts">{''.join(f"<div><b>{e(a)}</b><span>{e(b)}</span></div>" for a,b in t["facts"])}</div>
<div class="two"><div><h2>{e(t["led_h"])}</h2><div class="led">{''.join(f'<div><i style="background:{c}"></i><b>{e(a)}</b>&nbsp;<span>{e(b)}</span></div>' for c,a,b in t["led"])}</div></div>
<div><h2>{e(t["sw_h"])}</h2><div class="sw">{''.join(f"<div><b>{e(a)}</b><span>{e(b)}</span></div>" for a,b in t["sw"])}</div></div></div>
</div><div class="foot"><span>{e(t["note"])}</span><span class="u">{t["url"]}</span></div></div>'''
    p2=f'''<div class="page"><div class="body" style="padding-top:12mm">
<div class="brand" style="color:#0A786B">{ARCH}<span>DIWAN</span><span class="sep"></span><span class="ar">ديوان</span><span class="doc" style="color:#5a6866">{e(t["title"])} · {e(t["sub"])}</span></div>
<h2 style="margin-top:6mm">{e(t["spec_h"])}</h2>
<table>{''.join(f"<tr><th>{e(a)}</th><td>{e(b)}</td></tr>" for a,b in t["spec"])}</table>
<h2 style="margin-top:5mm">{e(t["fin_h"])}</h2>
<div class="fin" style="margin-top:0">{''.join(f'<div><img src="{M}{i}"><b>{e(a)}</b><span>{e(b)}</span></div>' for i,a,b in t["fin"])}</div>
<div class="row2"><img src="{M}delta2-ports.webp"><div><h2>{e(t["box_h"])}</h2><ul class="box">{''.join(f"<li>{e(x)}</li>" for x in t["box"])}</ul></div></div>
</div><div class="foot"><span>{e(t["note"])}</span><span class="u">{t["url"]}</span></div></div>'''
    open(f'ds-{lang}.html','w').write(f'<!doctype html><html lang="{lang}" dir="{t["dir"]}"><head><meta charset="utf-8"><style>{CSS}</style></head><body class="{"rtl" if lang=="ar" else ""}">{p1}{p2}</body></html>')
print('ok')
