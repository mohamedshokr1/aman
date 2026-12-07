// Page templates for Aman. Arabic UI, RTL, mobile first.
// Copy is deliberately short: the number and the verdict carry the screen.

const FONT_HREF = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&display=swap';

const MARK = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M12 2.6 4.4 5.5v6.1c0 4.7 3.2 8.3 7.6 9.8 4.4-1.5 7.6-5.1 7.6-9.8V5.5L12 2.6Z" stroke="#E9EBEF" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="m8.9 11.9 2.2 2.2 4-4.4" stroke="#5ECFA4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

const CSS = String.raw`
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:#0A0B0D;color:#E9EBEF;font-family:"IBM Plex Sans Arabic",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
a{color:inherit;text-decoration:none}
::selection{background:rgba(123,140,255,.28)}
.wrap{width:100%;max-width:760px;margin:0 auto;padding:0 20px}
.site{display:flex;align-items:center;justify-content:space-between;padding:22px 0}
.brand{display:flex;align-items:center;gap:10px;font-weight:600;font-size:17px}
.brand span{transform:translateY(1px)}
.link-quiet{color:#9BA1AC;font-size:14px;transition:color .18s cubic-bezier(.2,.7,.3,1)}
.link-quiet:hover{color:#E9EBEF}
.hero{padding:44px 0 0}
h1{font-size:clamp(30px,6.6vw,52px);font-weight:600;line-height:1.24;margin:0;max-width:24ch}
.lead{color:#9BA1AC;font-size:16px;margin:20px 0 0;max-width:56ch}
.cta{margin-top:34px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 20px;border-radius:10px;border:1px solid transparent;font:inherit;font-size:15px;font-weight:500;cursor:pointer;transition:opacity .18s cubic-bezier(.2,.7,.3,1),transform .18s cubic-bezier(.2,.7,.3,1)}
.btn:active{transform:translateY(1px)}
.btn-primary{background:#E9EBEF;color:#0A0B0D}
.btn-primary:hover{opacity:.9}
.btn-primary:disabled{opacity:.5;cursor:default}
.btn-ghost{background:transparent;color:#9BA1AC;border-color:rgba(255,255,255,.14)}
.btn-ghost:hover{color:#E9EBEF;border-color:rgba(255,255,255,.24)}
.checks{margin:64px 0 0;border-top:1px solid rgba(255,255,255,.08)}
.check{padding:18px 0;border-bottom:1px solid rgba(255,255,255,.08)}
.check h2{font-size:15px;font-weight:500;margin:0}
.check p{margin:6px 0 0;color:#9BA1AC;font-size:14px;max-width:62ch}
.small-note{margin:40px 0 0;color:#6C7280;font-size:13px;max-width:60ch}
footer{padding:56px 0 44px;color:#6C7280;font-size:13px;border-top:1px solid rgba(255,255,255,.08);margin-top:64px}
footer p{margin:0}
footer p + p{margin-top:6px}
/* scan page */
.scan-head{padding:32px 0 0}
.scan-head h1{font-size:clamp(26px,5.2vw,34px);max-width:none}
.form{margin-top:26px;display:flex;gap:8px;align-items:stretch}
.field{flex:1;min-width:0;display:flex;align-items:center;background:#101216;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding-inline:14px 6px;transition:border-color .18s cubic-bezier(.2,.7,.3,1)}
.field:focus-within{border-color:rgba(255,255,255,.22)}
.field input{flex:1;min-width:0;background:transparent;border:0;outline:none;color:#E9EBEF;font:inherit;font-size:14px;height:52px;direction:ltr;text-align:left;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
.field input::placeholder{color:#5A606B}
.paste{flex:none;background:transparent;border:0;color:#9BA1AC;font:inherit;font-size:13px;padding:8px 10px;border-radius:8px;cursor:pointer}
.paste:hover{color:#E9EBEF;background:rgba(255,255,255,.05)}
.hint{margin:12px 0 0;color:#6C7280;font-size:13px;max-width:58ch}
.msg{margin:18px 0 0;font-size:14px;color:#E7C464;display:none}
.msg.show{display:block}
.result{margin-top:44px;display:none}
.result.show{display:block}
.scanned{color:#6C7280;font-size:13px;margin:0 0 14px;direction:ltr;text-align:right;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;overflow-wrap:anywhere}
.score-line{display:flex;align-items:flex-end;gap:10px}
.score{font-size:clamp(56px,15vw,84px);font-weight:600;line-height:1;font-variant-numeric:tabular-nums;direction:ltr;color:var(--v,#8A8F98)}
.of{color:#6C7280;font-size:14px;padding-bottom:10px}
.verdict{display:flex;align-items:center;gap:8px;margin-top:18px;font-size:16px;font-weight:500}
.dot{width:8px;height:8px;border-radius:50%;background:var(--v,#8A8F98);flex:none}
.verdict-note{margin:8px 0 0;color:#9BA1AC;font-size:14px;max-width:58ch}
.bar{margin-top:24px;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:2px;background:var(--v,#8A8F98);transition:width .6s cubic-bezier(.2,.7,.3,1)}
.sec{margin:44px 0 0;display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.sec h2{font-size:13px;font-weight:400;color:#6C7280;margin:0}
.sec span{font-size:13px;color:#4A505C}
.sig{border-top:1px solid rgba(255,255,255,.08)}
.sig:last-of-type{border-bottom:1px solid rgba(255,255,255,.08)}
.sig-row{list-style:none;cursor:pointer;padding:15px 0;display:grid;grid-template-columns:8px 1fr auto 14px;gap:12px;align-items:start}
.sig-row::-webkit-details-marker{display:none}
.sig-row:focus-visible{outline:2px solid rgba(123,140,255,.6);outline-offset:4px;border-radius:6px}
.sig-row .dot{margin-top:7px}
.sig-main{display:flex;flex-direction:column;gap:2px;min-width:0}
.sig-name{font-size:15px;font-weight:500;line-height:1.45}
.sig-head{color:#8B929E;font-size:13.5px;line-height:1.5}
.sig-points{font-size:13px;color:#8B929E;font-variant-numeric:tabular-nums;padding-top:2px}
.sig-points.zero{color:transparent}
.chev{color:#4A505C;font-size:16px;line-height:1;text-align:center;padding-top:2px}
.chev::after{content:"+"}
details[open] .chev::after{content:"−"}
.sig-body{padding:0 20px 18px 20px;margin:0}
.sig-body ul{margin:0;padding:0;list-style:none}
.sig-body li{color:#8B929E;font-size:13.5px;padding:2px 0}
.result-foot{margin:28px 0 0;color:#6C7280;font-size:13px;max-width:58ch}
.v-clear{--v:#5ECFA4}
.v-caution{--v:#E7C464}
.v-suspicious{--v:#F0995C}
.v-danger{--v:#F0655C}
.fade{animation:fade .34s cubic-bezier(.2,.7,.3,1) both}
@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@media (min-width:720px){
  .hero{padding:88px 0 0}
  .checks{margin-top:88px}
  .check{display:grid;grid-template-columns:210px 1fr;gap:24px;align-items:baseline;padding:20px 0}
  .check p{margin:0}
  .scan-head{padding:56px 0 0}
}
@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important}
}
`;

function shell({ title, description, body, script = '' }) {
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0A0B0D">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.6 4.4 5.5v6.1c0 4.7 3.2 8.3 7.6 9.8 4.4-1.5 7.6-5.1 7.6-9.8V5.5L12 2.6Z' fill='none' stroke='%23E9EBEF' stroke-width='1.6'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONT_HREF}">
<style>${CSS}</style>
</head>
<body>
${body}
${script ? `<script>${script}</script>` : ''}
</body>
</html>`;
}

export function landingPage() {
  const body = `
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">${MARK}<span>أمان</span></a>
    <a class="link-quiet" href="/check">افحص لينك</a>
  </header>

  <main class="hero">
    <h1>لينك جالك على واتساب؟ افحصه قبل ما تدوس.</h1>
    <p class="lead">الصق اللينك، وأمان يقولك فيه علامات نصب ولا لأ — وليه. بنبص على الدومين في سجلات النطاقات المفتوحة، واللينك نفسه مش بيتفتح.</p>
    <div class="cta">
      <a class="btn btn-primary" href="/check">افحص لينك</a>
      <a class="btn btn-ghost" href="#how">إزاي بنحكم؟</a>
    </div>
  </main>

  <section class="checks" id="how">
    <div class="check">
      <h2>عمر الدومين</h2>
      <p>الدومين اللي عمره أيام قليلة هو أول علامة على حملة نصب. بنسأل سجل النطاقات الرسمي.</p>
    </div>
    <div class="check">
      <h2>التشابه مع مواقع معروفة</h2>
      <p>بنقارن اسم الدومين بأسماء بنوك وشركات ومحافظ إلكترونية، ونقيس الفرق حرف بحرف.</p>
    </div>
    <div class="check">
      <h2>الاستضافة والاختصارات</h2>
      <p>استضافة مجانية من غير تحقق من الهوية، أو لينك مختصر بيخفي الوجهة الحقيقية.</p>
    </div>
    <div class="check">
      <h2>شكل اللينك</h2>
      <p>كلمات زي login و free و otp، ملفات بتتنزّل، وعناوين بدل أسماء مواقع.</p>
    </div>
  </section>

  <p class="small-note">النتيجة من ١٠٠، وكل علامة ليها وزن. لو مفيش علامات، أمان بيقول كده صريح: مفيش علامات مشبوهة. وده مش ضمان.</p>

  <footer>
    <p>أمان بيفحص الدومين بس. مش بيفتح اللينك، ومش بيطلب منك أي بيانات.</p>
    <p>لو حد طلب منك فلوس أو كود تحويل، متبعتش — حتى لو اللينك طلع نضيف.</p>
  </footer>
</div>`;
  return shell({
    title: 'أمان — افحص اللينك قبل ما تدوس',
    description: 'الصق أي لينك وأمان يقولك فيه علامات نصب ولا لأ، بنتيجة من ١٠٠ وأسباب مفهومة. من غير ما يفتح اللينك.',
    body,
  });
}

const SCAN_SCRIPT = String.raw`
(function () {
  var form = document.getElementById('form');
  var input = document.getElementById('url');
  var button = document.getElementById('go');
  var msg = document.getElementById('msg');
  var result = document.getElementById('result');
  var hint = document.getElementById('hint');
  var defaultHint = hint.textContent;
  var paste = document.getElementById('paste');

  function showMsg(text) {
    msg.textContent = text;
    msg.className = 'msg show';
  }
  function clearMsg() {
    msg.className = 'msg';
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderSignal(signal, index) {
    var hasLines = signal.lines && signal.lines.length > 0;
    var row = document.createElement(hasLines ? 'details' : 'div');
    row.className = 'sig fade';
    row.style.animationDelay = (index * 40) + 'ms';
    var summary = document.createElement(hasLines ? 'summary' : 'div');
    summary.className = 'sig-row';
    var dot = el('span', 'dot');
    dot.style.background = signal.points >= 12 ? 'var(--v)' : signal.points > 0 ? '#8B929E' : '#3A3F49';
    summary.appendChild(dot);
    var main = el('span', 'sig-main');
    main.appendChild(el('span', 'sig-name', signal.label));
    main.appendChild(el('span', 'sig-head', signal.headline));
    summary.appendChild(main);
    summary.appendChild(el('span', 'sig-points' + (signal.points ? '' : ' zero'), signal.points ? '+' + signal.points : '0'));
    if (hasLines) summary.appendChild(el('span', 'chev'));
    row.appendChild(summary);
    if (hasLines) {
      var body = el('div', 'sig-body');
      var ul = el('ul');
      signal.lines.forEach(function (line) { ul.appendChild(el('li', null, line)); });
      body.appendChild(ul);
      row.appendChild(body);
    }
    return row;
  }

  function countUp(node, target) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { node.textContent = String(target); return; }
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / 520);
      var eased = 1 - Math.pow(1 - p, 3);
      node.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function render(data) {
    result.className = 'result show v-' + data.verdict.key;
    document.getElementById('scanned').textContent = data.host;
    countUp(document.getElementById('score'), data.score);
    document.getElementById('verdict').textContent = data.verdict.label;
    document.getElementById('vnote').textContent = data.verdict.note;
    document.getElementById('barfill').style.width = Math.max(2, data.score) + '%';
    var list = document.getElementById('signals');
    list.textContent = '';
    data.signals.forEach(function (s, i) { list.appendChild(renderSignal(s, i)); });
    var flagged = data.signals.filter(function (s) { return s.points > 0; }).length;
    document.getElementById('sigcount').textContent = flagged + ' من ' + data.signals.length;
    var foot = document.getElementById('rfoot');
    if (data.confidence && data.confidence.partial) {
      foot.textContent = 'مقدرناش نتحقق من: ' + data.confidence.missing.join('، ') + '. النتيجة دي أقل دقة، وده مش معناه إن اللينك آمن.';
    } else {
      foot.textContent = 'النتيجة دي مش ضمان. لو حد طلب منك فلوس أو كود تحويل، متبعتش.';
    }
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function scan(raw) {
    clearMsg();
    button.disabled = true;
    button.textContent = 'بيفحص...';
    hint.textContent = 'بندور على الدومين في السجلات المفتوحة...';
    try {
      var res = await fetch('/api/scan?url=' + encodeURIComponent(raw), { headers: { accept: 'application/json' } });
      var data = await res.json();
      if (!data.ok) {
        if (data.error === 'empty') showMsg('مفيش لينك. الصق لينك الأول.');
        else if (data.error === 'scheme') showMsg('اللينك لازم يبدأ بـ http أو https.');
        else showMsg('مش عارف أقرأ اللينك ده. اتأكد إنه لينك كامل زي https://example.com');
        return;
      }
      var u = new URL(location.href);
      u.searchParams.set('u', raw);
      history.replaceState(null, '', u);
      render(data);
    } catch (err) {
      showMsg('حصلت مشكلة في الفحص. جرّب تاني بعد شوية.');
    } finally {
      button.disabled = false;
      button.textContent = 'افحص';
      hint.textContent = defaultHint;
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var raw = input.value.trim();
    if (!raw) { showMsg('مفيش لينك. الصق لينك الأول.'); input.focus(); return; }
    scan(raw);
  });

  if (paste) {
    paste.addEventListener('click', async function () {
      try {
        var text = await navigator.clipboard.readText();
        if (text) { input.value = text.trim(); clearMsg(); input.focus(); }
      } catch (err) {
        input.focus();
      }
    });
  }

  var preset = new URL(location.href).searchParams.get('u');
  if (preset) { input.value = preset; scan(preset); }
})();
`;

export function toolPage() {
  const body = `
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">${MARK}<span>أمان</span></a>
    <a class="link-quiet" href="/">رجوع</a>
  </header>

  <main class="scan-head">
    <h1>افحص لينك</h1>
    <form class="form" id="form" autocomplete="off">
      <label class="field">
        <input id="url" name="url" type="text" inputmode="url" spellcheck="false"
               placeholder="https://example.com/..." aria-label="اللينك اللي عايز تفحصه">
        <button class="paste" type="button" id="paste">الصق</button>
      </label>
      <button class="btn btn-primary" type="submit" id="go">افحص</button>
    </form>
    <p class="hint" id="hint">بنسأل سجلات النطاقات المفتوحة عن الدومين. اللينك نفسه مش بيتفتح.</p>
    <p class="msg" id="msg" role="status"></p>
  </main>

  <section class="result" id="result" aria-live="polite">
    <p class="scanned" id="scanned"></p>
    <div class="score-line">
      <span class="score" id="score">0</span>
      <span class="of">/ 100</span>
    </div>
    <div class="verdict"><span class="dot"></span><span id="verdict"></span></div>
    <p class="verdict-note" id="vnote"></p>
    <div class="bar"><i id="barfill"></i></div>

    <div class="sec"><h2>العلامات</h2><span id="sigcount"></span></div>
    <div id="signals"></div>
    <p class="result-foot" id="rfoot"></p>
  </section>

  <footer>
    <p>أمان بيفحص الدومين بس: السجلات الرسمية للنطاقات، والـ DNS، والاستضافة. مش بيفتح اللينك.</p>
  </footer>
</div>`;
  return shell({
    title: 'افحص لينك — أمان',
    description: 'الصق اللينك وشوف النتيجة من ١٠٠ مع أسباب مفهومة: عمر الدومين، التشابه مع مواقع معروفة، الاستضافة، وشكل اللينك.',
    body,
    script: SCAN_SCRIPT,
  });
}

export function notFoundPage() {
  const body = `
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">${MARK}<span>أمان</span></a>
  </header>
  <main class="hero">
    <h1>الصفحة دي مش موجودة</h1>
    <p class="lead">يمكن اللينك قديم أو فيه غلطة.</p>
    <div class="cta"><a class="btn btn-primary" href="/check">افحص لينك</a></div>
  </main>
</div>`;
  return shell({ title: 'مش موجود — أمان', description: 'الصفحة مش موجودة.', body });
}
