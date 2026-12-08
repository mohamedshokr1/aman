<p align="center">
  <a href="https://aman.fkdc60.workers.dev/"><img src="docs/desktop.png" alt="Aman on desktop" width="640"></a>
  &nbsp;&nbsp;
  <a href="https://aman.fkdc60.workers.dev/"><img src="docs/mobile.png" alt="Aman on mobile" width="188"></a>
</p>

<img src="assets/header.svg" alt="Aman — scam link detector" width="100%">

# Aman (أمان)

Paste a link you got on WhatsApp. Aman tells you whether it shows signs of a scam, gives you a
score out of 100, and explains every point in plain Arabic.

**Live:** https://aman.fkdc60.workers.dev

<p align="center">
  <img src="design/refs/07-live-result-mobile.png" alt="Aman result on mobile" width="320">
</p>

## The problem

Fake delivery notices, fake bank pages, fake prize links: they arrive as forwarded messages every
day, and the only thing standing between the person and the link is a quick glance at the domain.
Aman does that glance properly, in about a second, without ever opening the link.

## What it checks

Five signals, each with a weight. The score is their sum, capped at 100.

| Signal | Weight | What it actually reads |
| --- | --- | --- |
| Domain age | 30 | The registration date from the registry's own RDAP service, found through the IANA RDAP bootstrap. Under 30 days scores 26, under 90 scores 18, under 180 scores 12, under a year scores 6. |
| Brand similarity | 30 | The registrable domain against 30 brands that show up in Egyptian scam traffic (banks, wallets, telecoms, marketplaces, delivery). Exact name on another TLD, brand name inside the domain, brand in a subdomain, or 1-2 character edits after homoglyph folding (`0`→`o`, `1`→`l`, `rn`→`m`). |
| Hosting | 15 | The A record, then the ASN holder from RIPE NCC's prefix overview. 12 points for free-subdomain hosts (pages.dev, workers.dev, blogspot, wixsite...), 6 for cheap cloud/VPS where nobody verifies who you are. |
| Link shorteners | 18 | A fixed list of shorteners (bit.ly, t.co, cutt.ly, tinyurl...). The destination is hidden, and Aman will not open it to find out. |
| Link shape | 25 | Path words used in scams (`login`, `verify`, `otp`, `free`, `prize`, `customs`), executable and archive files, bare IP hosts, punycode, `@` in the URL, odd ports, deep subdomains, doubled hyphens, `http`, long URLs, cheap TLDs. |

Verdict bands: `0-14` no suspicious signs, `15-37` be careful, `38-69` suspicious, `70-100` high risk.
One strong signal (28 points or more) lifts the score to at least 55 on its own, so a clear
impersonation is never called "no suspicious signs" just because everything else was quiet.

## What it will not do

- **It never opens the link.** The submitted URL is parsed as text; only its domain is looked up in
  DNS and RDAP. No HTTP request is ever made to the address you paste.
- **It never says a link is safe.** The lowest band is "no suspicious signs", and the page says
  plainly that this is not a guarantee. If someone asks you for money or a transfer code, the answer
  is no regardless of the score.
- **It has no blocklist.** It does not know whether a domain has been reported before. It judges the
  domain itself.

## Data sources

- RDAP bootstrap: `https://data.iana.org/rdap/dns.json`, then the registry's own RDAP endpoint for the TLD.
- DNS over HTTPS: `https://cloudflare-dns.com/dns-query`.
- IP to network: `https://stat.ripe.net/data/prefix-overview/data.json` (RIPE NCC, public, no key).

No API keys, no accounts, no database.

## Known gaps

- **`.eg` has no RDAP service.** For Egyptian domains the registration date is unavailable, so the
  age signal reports "could not verify" instead of guessing, and the result is marked less precise.
- **The brand list is fixed** (30 names, in `worker/scan.js`). A scam imitating a brand that is not
  on the list is caught only by the other four signals.
- **No report data.** No phishing feeds are used.
- **Public services have limits.** RDAP registries and the RIPE API can rate-limit heavy use.

## Stack

A single Cloudflare Worker, no dependencies, no build step: `worker/index.js` (router),
`worker/scan.js` (analysis), `worker/pages.js` (HTML/CSS/client JS as template strings).
The analysis engine takes its three lookups as injectable dependencies, so the whole scoring path is
tested offline with the Node test runner.

```bash
npm install
npm test          # 18 tests
npm run dev       # wrangler dev
npm run deploy    # wrangler deploy
```

```
worker/index.js     routes, security headers, /api/scan
worker/scan.js      signals, weights, verdicts, RDAP + DNS + ASN lookups
worker/pages.js     landing page and tool page (Arabic, RTL)
test/               scan engine tests
design/             style.json, notes, reference screenshots
assets/header.svg   README header
```

## Privacy

No analytics, no cookies, no storage. The scanned URL is not logged; it exists only in the request
and in the page's own address bar so a result can be reopened.

## License

MIT — see [LICENSE](LICENSE).

---

<div dir="rtl">

# أمان — كاشف روابط النصب

الصق اللينك اللي جالك على واتساب، وأمان يقولك فيه علامات نصب ولا لأ، ويديك نتيجة من ١٠٠، ويشرح كل نقطة بالعربي.

**الموقع:** https://aman.fkdc60.workers.dev

## المشكلة

رسايل «شحنتك متوقفة»، وصفحات بنوك مزيفة، ولينكات جايزة. كلها بتيجي محوّلة على واتساب كل يوم، وكل اللي بيقف بين الناس وبينها نظرة سريعة على اسم الدومين. أمان بيعمل النظرة دي بجد، في حوالي ثانية، ومن غير ما يفتح اللينك.

## بيقيس إيه

خمس علامات، كل واحدة ليها وزن، والنتيجة مجموعهم بسقف ١٠٠.

| العلامة | الوزن | بيقرأ إيه فعليًا |
| --- | --- | --- |
| عمر الدومين | ٣٠ | تاريخ التسجيل من سجل النطاقات الرسمي، عن طريق دليل IANA. أقل من ٣٠ يوم = ٢٦، أقل من ٩٠ = ١٨، أقل من ١٨٠ = ١٢، أقل من سنة = ٦. |
| التشابه مع مواقع معروفة | ٣٠ | مقارنة اسم الدومين بـ٣٠ اسم مشهور في مصر (بنوك، محافظ، اتصالات، متاجر، شحن). نفس الاسم بامتداد تاني، أو الاسم جوه الدومين، أو الاسم في جزء فرعي، أو فرق حرف أو اتنين بعد توحيد الحروف المتشابهة. |
| الاستضافة | ١٥ | عنوان IP، وبعده اسم الشركة المالكة للسيرفر. ١٢ نقطة لاستضافة مجانية بتدي أي حد موقع من غير تحقق، و٦ لسيرفرات سحابية رخيصة. |
| اختصار اللينك | ١٨ | قائمة مختصرات معروفة (bit.ly وأمثالها). الوجهة مخفية، وأمان مش هيفتحها عشان يعرفها. |
| شكل اللينك | ٢٥ | كلمات مستخدمة في النصب (login، verify، otp، free، prize)، ملفات تنفيذية، عنوان IP بدل اسم، حروف مش إنجليزية، بورت غريب، شرطات زيادة، http، امتدادات رخيصة. |

حدود الحكم: ٠–١٤ مفيش علامات مشبوهة، ١٥–٣٧ خلي بالك، ٣٨–٦٩ مشبوه، ٧٠–١٠٠ خطر عالي. وأي علامة قوية لوحدها (٢٨ نقطة أو أكتر) بترفع النتيجة لـ٥٥ على الأقل، عشان تقليد واضح مايتسماش «مفيش علامات» لمجرد إن الباقي كان هادي.

## مش بيعمله إيه

- **مش بيفتح اللينك.** اللينك بيتقرأ كنص، وبنسأل عن الدومين بس في السجلات. مفيش أي طلب بيتعمل على العنوان اللي بتلزقه.
- **مش بيقول إن اللينك آمن.** أقل حكم هو «مفيش علامات مشبوهة»، والصفحة بتقول صريح إن ده مش ضمان. ولو حد طلب منك فلوس أو كود تحويل، الرد لا مهما كانت النتيجة.
- **مفيش قوائم بلاغات.** مش بيعرف إذا كان الدومين اتبلّغ عنه قبل كده. بيحكم على الدومين نفسه.

## مصادر البيانات

- دليل RDAP من IANA، وبعده سجل النطاقات الرسمي للامتداد.
- DNS over HTTPS من Cloudflare.
- بيانات الشبكة من RIPE NCC (خدمة عامة، من غير مفتاح).

## حدود معروفة

- **امتداد .eg مفيهوش خدمة RDAP**، فبالنسبة للدومينات المصرية عمر الدومين مش متاح، والأداة بتقول «مقدرناش نتحقق» بدل ما تخمّن، وبتعلّم النتيجة إنها أقل دقة.
- **قائمة الأسماء ثابتة** (٣٠ اسم في `worker/scan.js`). أي نصب بيقلد اسم مش موجود فيها هيتصاد بالعلامات التانية بس.
- **مفيش بيانات بلاغات** ولا قوائم تصيد.
- الخدمات العامة دي ليها حدود استخدام.

## التقنية

Cloudflare Worker واحد، من غير مكتبات ولا خطوة بناء. محرك التحليل بياخد الاستعلامات التلاتة كمدخلات، فكل حساب النتيجة متغطي باختبارات بتشتغل أوفلاين.

```bash
npm install
npm test
npm run deploy
```

## الخصوصية

مفيش تحليلات ولا كوكيز ولا تخزين. اللينك اللي بتفحصه مش بيتسجل.

</div>
