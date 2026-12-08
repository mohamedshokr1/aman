// Link risk analysis for Aman.
// The submitted URL is never fetched. We only parse it as text, then look up
// the domain in DNS (Cloudflare DoH) and in RDAP (IANA bootstrap -> registry).

const MULTI_LABEL_SUFFIXES = new Set([
  'com.eg', 'org.eg', 'net.eg', 'gov.eg', 'edu.eg', 'info.eg', 'sc.eg',
  'com.sa', 'com.ae', 'com.jo', 'com.kw', 'com.qa', 'com.om', 'com.bh',
  'co.uk', 'org.uk', 'ac.uk', 'gov.uk', 'co.il', 'com.tr', 'com.br',
  'co.in', 'com.au', 'co.nz', 'co.za', 'com.ng', 'com.pk', 'com.my',
  'co.id', 'in.th', 'com.ph', 'com.vn', 'com.sg', 'co.jp', 'com.hk',
  'com.tw', 'com.cn', 'com.ua', 'com.pl', 'com.mx', 'com.ar', 'com.co',
]);

// Hosts that hand out a subdomain to anyone, with no identity check.
const FREE_HOST_SUFFIXES = [
  'pages.dev', 'workers.dev', 'github.io', 'gitlab.io', 'netlify.app',
  'vercel.app', 'web.app', 'firebaseapp.com', 'blogspot.com', 'wixsite.com',
  'weebly.com', 'godaddysites.com', '000webhostapp.com', 'glitch.me',
  'surge.sh', 'r2.dev', 'trycloudflare.com', 'herokuapp.com', 'repl.co',
  'sites.google.com', 'forms.gle', 'ngrok.io', 'ngrok-free.app',
];

// Cloud/VPS providers that need no identity check to open an account.
const CHEAP_CLOUD_ASNS = [
  'DIGITALOCEAN', 'HETZNER', 'OVH', 'CONTABO', 'LINODE', 'AKAMAI-LINODE',
  'VULTR', 'CHOOPA', 'SCALEWAY', 'ALIBABA', 'TENCENT', 'ORACLE', 'M247',
  'AEZA', 'PSYWORKS', 'STARK-INDUSTRIES',
];

const SHORTENERS = new Set([
  'bit.ly', 'bit.do', 'tinyurl.com', 't.co', 'goo.gl', 'is.gd', 'v.gd',
  'cutt.ly', 'rb.gy', 'shorturl.at', 'rebrand.ly', 'ow.ly', 'buff.ly',
  's.id', 't.ly', 'bl.ink', 'shorte.st', 'adf.ly', 'bc.vc', 'clck.ru',
  'cutt.us', 'shrtco.de', 'trib.al', 'x.co', 'lnkd.in', 'surl.li',
  'tiny.cc', 'urlz.fr', 'u.to', 'short.gy', 'tny.im', '1link.cc',
  'wa.me', 'chat.whatsapp.com',
]);

// Brands that show up in scam links forwarded in Egypt.
const BRANDS = [
  { key: 'paypal', label: 'PayPal', domain: 'paypal.com' },
  { key: 'visa', label: 'Visa', domain: 'visa.com' },
  { key: 'mastercard', label: 'Mastercard', domain: 'mastercard.com' },
  { key: 'binance', label: 'Binance', domain: 'binance.com' },
  { key: 'amazon', label: 'Amazon', domain: 'amazon.eg' },
  { key: 'noon', label: 'Noon', domain: 'noon.com' },
  { key: 'jumia', label: 'Jumia', domain: 'jumia.com.eg' },
  { key: 'talabat', label: 'Talabat', domain: 'talabat.com' },
  { key: 'aramex', label: 'Aramex', domain: 'aramex.com' },
  { key: 'bosta', label: 'Bosta', domain: 'bosta.co' },
  { key: 'fawry', label: 'Fawry', domain: 'fawry.com' },
  { key: 'instapay', label: 'InstaPay', domain: 'instapay.eg' },
  { key: 'vodafone', label: 'Vodafone', domain: 'vodafone.com.eg' },
  { key: 'orange', label: 'Orange', domain: 'orange.eg' },
  { key: 'etisalat', label: 'Etisalat / e&', domain: 'te.eg' },
  { key: 'nbe', label: 'البنك الأهلي', domain: 'nbe.com.eg' },
  { key: 'banquemisr', label: 'بنك مصر', domain: 'banquemisr.com' },
  { key: 'cib', label: 'CIB', domain: 'cibeg.com' },
  { key: 'qnbalahli', label: 'QNB', domain: 'qnbalahli.com' },
  { key: 'alexbank', label: 'AlexBank', domain: 'alexbank.com' },
  { key: 'hsbc', label: 'HSBC', domain: 'hsbc.com.eg' },
  { key: 'whatsapp', label: 'WhatsApp', domain: 'whatsapp.com' },
  { key: 'facebook', label: 'Facebook', domain: 'facebook.com' },
  { key: 'instagram', label: 'Instagram', domain: 'instagram.com' },
  { key: 'telegram', label: 'Telegram', domain: 'telegram.org' },
  { key: 'google', label: 'Google', domain: 'google.com' },
  { key: 'apple', label: 'Apple', domain: 'apple.com' },
  { key: 'microsoft', label: 'Microsoft', domain: 'microsoft.com' },
  { key: 'netflix', label: 'Netflix', domain: 'netflix.com' },
  { key: 'steam', label: 'Steam', domain: 'steampowered.com' },
  { key: 'careem', label: 'Careem', domain: 'careem.com' },
  { key: 'btech', label: 'B.TECH', domain: 'btech.com' },
];

const KEYWORD_GROUPS = [
  {
    id: 'account',
    words: ['login', 'signin', 'verify', 'verification', 'secure', 'security',
      'update', 'confirm', 'otp', 'kyc', 'password', 'account', 'wallet',
      'bank', 'payment', 'unlock', 'recover', 'auth'],
    points: 8,
    note: 'كلمات زي login و verify و otp بتيجي في صفحات بتطلب منك بياناتك.',
  },
  {
    id: 'reward',
    words: ['prize', 'gift', 'free', 'win', 'winner', 'claim', 'reward',
      'bonus', 'lottery', 'congrat', 'iphone', 'giveaway'],
    points: 8,
    note: 'كلمات زي free و prize و claim أشهر طريقة في لينكات النصب.',
  },
  {
    id: 'parcel',
    words: ['shipping', 'delivery', 'track', 'tracking', 'parcel', 'package',
      'customs', 'shipment', 'courier'],
    points: 6,
    note: 'رسايل «شحنتك متوقفة» بقت منتشرة جدًا في مصر.',
  },
];

const FILE_EXT = /\.(apk|exe|msi|scr|bat|cmd|jar|zip|rar|7z|iso|dmg)(?:$|[?#/])/i;
const SUSPICIOUS_TLDS = new Set([
  'top', 'xyz', 'shop', 'click', 'live', 'icu', 'buzz', 'cyou', 'cfd',
  'sbs', 'rest', 'monster', 'quest', 'bond', 'bar', 'beauty', 'casa',
  'fit', 'gdn', 'loan', 'men', 'mom', 'pw', 'review', 'skin', 'support',
  'surf', 'work', 'zip', 'mov', 'tk', 'ml', 'ga', 'cf', 'gq',
]);

const DAY_MS = 86400000;

// ---------- small helpers ----------

export function normalizeHomoglyphs(value) {
  return value
    .replace(/0/g, 'o')
    .replace(/1/g, 'l')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/8/g, 'b')
    .replace(/\$/g, 's')
    .replace(/rn/g, 'm')
    .replace(/vv/g, 'w');
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = new Array(n + 1);
  let cur = new Array(n + 1);
  for (let j = 0; j <= n; j += 1) prev[j] = j;
  for (let i = 1; i <= m; i += 1) {
    cur[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    const swap = prev;
    prev = cur;
    cur = swap;
  }
  return prev[n];
}

export function splitHost(hostname) {
  const host = hostname.toLowerCase().replace(/\.$/, '');
  const parts = host.split('.').filter(Boolean);
  if (parts.length <= 1) return { host, suffix: '', registrable: host, label: host, subdomain: '' };
  const lastTwo = parts.slice(-2).join('.');
  const suffixLabels = MULTI_LABEL_SUFFIXES.has(lastTwo) ? 2 : 1;
  const suffix = parts.slice(-suffixLabels).join('.');
  const registrable = parts.slice(-(suffixLabels + 1)).join('.');
  const label = parts[parts.length - (suffixLabels + 1)] || registrable;
  const subdomain = parts.slice(0, parts.length - (suffixLabels + 1)).join('.');
  return { host, suffix, registrable, label, subdomain };
}

export function parseSubmittedUrl(raw) {
  const input = String(raw || '').trim();
  if (!input) return { error: 'empty' };
  if (input.length > 2048) return { error: 'too_long' };
  let candidate = input;
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(input);
  if (scheme && !/^https?:\/\//i.test(input)) return { error: 'scheme' };
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(candidate)) candidate = `https://${candidate}`;
  let url;
  try {
    url = new URL(candidate);
  } catch {
    return { error: 'invalid' };
  }
  if (!/^https?:$/.test(url.protocol)) return { error: 'scheme' };
  if (!url.hostname || !url.hostname.includes('.')) return { error: 'invalid' };
  return { url };
}

// ---------- DNS ----------

export async function resolveAddress(host) {
  const endpoint = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=A`;
  try {
    const res = await fetch(endpoint, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return { status: 'error' };
    const data = await res.json();
    const answers = (data.Answer || []).filter((a) => a.type === 1);
    if (data.Status === 3) return { status: 'nxdomain' };
    if (!answers.length) return { status: 'no_a_record' };
    return { status: 'ok', ip: answers[0].data, ips: answers.map((a) => a.data).slice(0, 4) };
  } catch {
    return { status: 'error' };
  }
}

// ---------- RDAP ----------

let bootstrapPromise = null;

async function rdapBaseFor(tld) {
  if (!bootstrapPromise) {
    bootstrapPromise = fetch('https://data.iana.org/rdap/dns.json', { signal: AbortSignal.timeout(8000) })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
  }
  const data = await bootstrapPromise;
  if (!data || !Array.isArray(data.services)) return null;
  for (const [tlds, urls] of data.services) {
    if (Array.isArray(tlds) && tlds.includes(tld) && Array.isArray(urls) && urls.length) {
      return urls[0].replace(/\/?$/, '/');
    }
  }
  return null;
}

export async function lookupRegistration(domain, tld) {
  const base = await rdapBaseFor(tld);
  if (!base) return { status: 'unsupported' };
  try {
    const res = await fetch(`${base}domain/${encodeURIComponent(domain)}`, {
      headers: { accept: 'application/rdap+json' },
      redirect: 'follow',
      signal: AbortSignal.timeout(6000),
    });
    if (res.status === 404) return { status: 'not_found' };
    if (!res.ok) return { status: 'error' };
    const data = await res.json();
    const events = Array.isArray(data.events) ? data.events : [];
    const registration = events.find((e) => e.eventAction === 'registration');
    const registrar = (data.entities || [])
      .filter((e) => (e.roles || []).includes('registrar'))
      .map((e) => {
        const vcard = e.vcardArray && e.vcardArray[1];
        const fn = Array.isArray(vcard) ? vcard.find((row) => row[0] === 'fn') : null;
        return fn ? fn[3] : null;
      })
      .filter(Boolean)[0] || null;
    return {
      status: 'ok',
      createdAt: registration && registration.eventDate ? registration.eventDate : null,
      registrar,
      statuses: Array.isArray(data.status) ? data.status : [],
    };
  } catch {
    return { status: 'error' };
  }
}

export async function lookupNetwork(ip) {
  // RIPE NCC's public Prefix Overview API: ASN holder for an IP, no key needed.
  try {
    const res = await fetch(
      `https://stat.ripe.net/data/prefix-overview/data.json?resource=${encodeURIComponent(ip)}`,
      { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(6000) },
    );
    if (!res.ok) return { status: 'error' };
    const data = await res.json();
    const asns = (data && data.data && data.data.asns) || [];
    const first = asns[0];
    if (!first) return { status: 'not_found' };
    return {
      status: 'ok',
      name: first.holder || null,
      asn: first.asn || null,
      block: (data.data && data.data.resource) || null,
    };
  } catch {
    return { status: 'error' };
  }
}

// ---------- signals ----------

function ageSignal(registration, dns) {
  const base = { id: 'age', label: 'عمر الدومين', max: 30 };
  if (registration.status === 'not_found') {
    if (dns.status === 'nxdomain' || dns.status === 'no_a_record') {
      return {
        ...base, points: 30, status: 'bad', headline: 'الدومين مش مسجل',
        lines: ['مفيش سجل للدومين ده عند سجل النطاقات، ومش بيوصل لأي سيرفر.'],
      };
    }
    return {
      ...base, points: 26, status: 'bad', headline: 'الدومين مش مسجل في السجل الرسمي',
      lines: ['سجل النطاقات ملقاش الدومين ده.'],
    };
  }
  if (registration.status !== 'ok' || !registration.createdAt) {
    return {
      ...base, points: 0, status: 'unknown', headline: 'مقدرناش نتأكد من العمر',
      lines: [
        registration.status === 'unsupported'
          ? 'سجل النطاقات للامتداد ده مش متاح للفحص، فمش عارفين الدومين اتعمل إمتى.'
          : 'السجل الرسمي مردش على السؤال، فمش عارفين عمر الدومين.',
        'غياب المعلومة دي بيقلل دقة النتيجة، مش بيخليها آمنة.',
      ],
    };
  }
  const created = Date.parse(registration.createdAt);
  if (Number.isNaN(created)) {
    return { ...base, points: 0, status: 'unknown', headline: 'مقدرناش نتأكد من العمر', lines: [] };
  }
  const days = Math.floor((Date.now() - created) / DAY_MS);
  let points = 0;
  if (days < 30) points = 26;
  else if (days < 90) points = 18;
  else if (days < 180) points = 12;
  else if (days < 365) points = 6;
  const when = new Date(created).toISOString().slice(0, 10);
  const headline = days < 30
    ? `الدومين لسه جديد — ${days} يوم`
    : `الدومين متسجل من ${days} يوم`;
  return {
    ...base, points,
    status: points >= 18 ? 'bad' : points > 0 ? 'warn' : 'ok',
    headline,
    lines: [
      `اتسجل في ${when}${registration.registrar ? ` عند ${registration.registrar.replace(/\.$/, '')}` : ''}.`,
      days < 90
        ? 'لينكات النصب غالبًا بتتعمل قبل الحملة بأيام أو أسابيع، وعمرها قصير.'
        : 'الدومين عاش فترة، وده بيقلل احتمال إنه اتعمل مخصوص للنصب.',
    ],
  };
}

function typosquatSignal(parsed) {
  const base = { id: 'typosquat', label: 'التشابه مع مواقع معروفة', max: 30 };
  const host = parsed.host;
  const label = parsed.label;
  const normalizedLabel = normalizeHomoglyphs(label);
  const normalizedHost = normalizeHomoglyphs(host);

  for (const brand of BRANDS) {
    const brandParts = splitHost(brand.domain);
    const official = host === brand.domain || host.endsWith(`.${brand.domain}`);
    if (official) {
      return {
        ...base, points: 0, status: 'ok', headline: `الدومين الرسمي بتاع ${brand.label}`,
        lines: [`${host} هو نفس دومين ${brand.label} المسجل.`],
      };
    }
    const brandLabel = brandParts.label;
    const brandInSubdomain = parsed.subdomain
      && normalizeHomoglyphs(parsed.subdomain).split('.').includes(brandLabel);
    // Short brand names (nbe, cib, qnb) only count as whole tokens, so "cib" never
    // fires inside a word like "cibersecurity".
    const tokens = normalizedLabel.split(/[-_.]+/).filter(Boolean);
    const tokenHit = brandLabel.length >= 3 && tokens.includes(brandLabel);
    const brandInside = tokenHit || (normalizedLabel.includes(brandLabel) && brandLabel.length >= 4);
    const distance = levenshtein(normalizedLabel, brandLabel);
    const sameNameOtherTld = normalizedLabel === brandLabel;

    if (brandInSubdomain) {
      return {
        ...base, points: 30, status: 'bad',
        headline: `بيستخدم اسم ${brand.label} وهو مش موقعهم`,
        lines: [
          `الاسم ${brand.label} موجود في جزء فرعي من اللينك، لكن الدومين الحقيقي هو ${parsed.registrable}.`,
          `الموقع الرسمي هو ${brand.domain}.`,
        ],
      };
    }
    if (brandInside) {
      return {
        ...base, points: 30, status: 'bad',
        headline: `اسم ${brand.label} متحطط في دومين مش بتاعهم`,
        lines: [
          `الدومين ${parsed.registrable} فيه اسم ${brand.label}، والموقع الرسمي هو ${brand.domain}.`,
          'أكتر حاجة بتخدع الناس: الاسم بيبان صح والامتداد هو اللي مختلف.',
        ],
      };
    }
    if (sameNameOtherTld) {
      return {
        ...base, points: 28, status: 'bad',
        headline: `نفس اسم ${brand.label} بامتداد تاني`,
        lines: [
          `${brand.label} الرسمي هو ${brand.domain}، واللينك ده ${host}.`,
          'الامتداد المختلف هو أسهل طريقة لتقليد موقع.',
        ],
      };
    }
    if (distance > 0 && distance <= 2 && brandLabel.length >= 4 && label.length >= 4) {
      return {
        ...base, points: 24, status: 'bad',
        headline: `قريب جدًا من اسم ${brand.label}`,
        lines: [
          `${label} قريب من ${brandLabel} (فرق ${distance} حرف)، والرسمي هو ${brand.domain}.`,
          'الحرف الزيادة أو الناقص هو أسلوب تقليد شائع.',
        ],
      };
    }
    if (normalizedHost.includes(brandLabel) && !parsed.subdomain) {
      // e.g. brand label inside the host but not the registrable label
      continue;
    }
  }
  return {
    ...base, points: 0, status: 'ok', headline: 'مش شبه أسماء معروفة',
    lines: ['الدومين مش بيقلد اسم بنك أو شركة معروفة من اللي بنقارن بيهم.'],
  };
}

function hostingSignal(dns, network, parsed) {
  const base = { id: 'hosting', label: 'الاستضافة', max: 15 };
  const facts = [];
  if (dns.status === 'nxdomain' || dns.status === 'no_a_record') {
    return {
      ...base, points: 0, status: 'info', headline: 'الدومين مش بيوصل لأي سيرفر',
      lines: ['مفيش عنوان IP للدومين دلوقتي، فمفيش استضافة نقرأها. الموقع ممكن يكون مقفول أو لسه مش متظبط.'],
    };
  }
  if (dns.status !== 'ok') {
    return { ...base, points: 0, status: 'unknown', headline: 'مقدرناش نعرف الاستضافة', lines: [] };
  }
  const ip = dns.ip;
  const provider = network.status === 'ok' ? network.name : null;
  const country = network.status === 'ok' ? network.country : null;
  if (provider) facts.push(`السيرفر: ${provider}`);
  facts.push(`عنوان IP: ${ip}`);
  const freeHost = FREE_HOST_SUFFIXES.find(
    (suffix) => parsed.host === suffix || parsed.host.endsWith(`.${suffix}`),
  );
  if (freeHost) {
    return {
      ...base, points: 12, status: 'bad',
      headline: 'استضافة مجانية من غير تحقق من الهوية',
      lines: [
        `الدومين ${parsed.registrable} متسجل على ${freeHost}، والخدمة دي بتدي أي حد موقع في دقايق من غير أي تحقق من هويته.`,
        ...facts,
      ],
    };
  }
  const asn = (provider || '').toUpperCase();
  const cheap = CHEAP_CLOUD_ASNS.some((name) => asn.includes(name));
  if (cheap) {
    return {
      ...base, points: 6, status: 'warn',
      headline: 'مستضاف على سيرفر سحابي رخيص',
      lines: [
        'سيرفرات زي دي بتتفتح في دقايق من غير أي تحقق من هوية صاحبها، فبتستخدم في حملات نصب قصيرة.',
        ...facts,
      ],
    };
  }
  return {
    ...base, points: 0, status: 'info', headline: 'استضافة عادية',
    lines: ['الاستضافة لوحدها مش علامة خطر.', ...facts],
  };
}

function shortenerSignal(parsed) {
  const base = { id: 'shortener', label: 'اختصار اللينك', max: 18 };
  const host = parsed.host;
  const hit = SHORTENERS.has(host) || SHORTENERS.has(parsed.registrable);
  if (hit) {
    return {
      ...base, points: 18, status: 'bad', headline: 'لينك مختصر',
      lines: [
        'اللينك المختصر بيخفي الموقع الحقيقي اللي هتروح له، ومفيش طريقة تعرف الوجهة قبل ما تدوس.',
        'أمان مش بيفتح اللينك، فمش قادرين نقول الوجهة فين.',
      ],
    };
  }
  return {
    ...base, points: 0, status: 'ok', headline: 'مش لينك مختصر',
    lines: ['اللينك بيوضح اسم الموقع اللي هتروح له.'],
  };
}

function pathSignal(url, parsed) {
  const base = { id: 'path', label: 'شكل اللينك', max: 25 };
  const path = `${url.pathname}${url.search}${url.hash}`.toLowerCase();
  const found = [];
  let points = 0;
  const notes = [];

  for (const group of KEYWORD_GROUPS) {
    const word = group.words.find((w) => path.includes(w));
    if (word) {
      points += group.points;
      found.push(word);
      notes.push(group.note);
    }
  }
  if (FILE_EXT.test(path)) {
    points += 12;
    notes.push('اللينك بينزّل ملف تنفيذي أو مضغوط — ملفات بتتفتح على جهازك.');
  }
  const isIp = /^\d{1,3}(\.\d{1,3}){3}$/.test(parsed.host);
  if (isIp) {
    points += 12;
    notes.push('اللينك بيستخدم عنوان IP بدل اسم موقع — المواقع الحقيقية نادرًا بتعمل كده.');
  }
  if (url.href.includes('@') && url.pathname !== '/') {
    points += 6;
  }
  if (parsed.host.startsWith('xn--') || parsed.host.includes('.xn--')) {
    points += 12;
    notes.push('اسم الدومين فيه حروف مش إنجليزية متشفرة — ممكن تكون حروف شبه الإنجليزية بالظبط.');
  }
  if (/[^\x00-\x7F]/.test(parsed.host)) {
    points += 10;
    notes.push('اسم الدومين فيه حروف مش إنجليزية، وساعات بيبان زي حروف إنجليزية عادية.');
  }
  if (url.port && url.port !== '80' && url.port !== '443') {
    points += 6;
    notes.push(`اللينك بيستخدم بورت غير معتاد (${url.port}).`);
  }
  const depth = parsed.subdomain ? parsed.subdomain.split('.').length : 0;
  if (depth >= 3) {
    points += 6;
    notes.push('في أجزاء كتير قبل اسم الدومين — أسلوب بيلخبط الناس في قراءة اللينك.');
  }
  const hyphens = (parsed.label.match(/-/g) || []).length;
  if (hyphens >= 2) {
    points += 5;
    notes.push('اسم الدومين فيه شرطتين أو أكتر، وده شائع في دومينات النصب.');
  }
  if (url.protocol === 'http:') {
    points += 4;
    notes.push('اللينك من غير تشفير (http مش https).');
  }
  if (url.href.length > 110) {
    points += 4;
    notes.push('اللينك طويل جدًا، وده بيخلي من الصعب تشوف الجزء المهم منه.');
  }
  if (SUSPICIOUS_TLDS.has(parsed.suffix)) {
    points += 6;
    notes.push(`الامتداد .${parsed.suffix} رخيص أو مجاني، وبيستخدم كتير في لينكات النصب.`);
  }

  points = Math.min(points, base.max);
  if (points === 0) {
    return {
      ...base, points: 0, status: 'ok', headline: 'شكل اللينك عادي',
      lines: ['مفيش كلمات ضغط ولا ملفات ولا حيل في شكل اللينك.'],
    };
  }
  const headline = found.length
    ? `فيه كلمات بتستخدم في النصب: ${found.slice(0, 3).join('، ')}`
    : 'شكل اللينك فيه علامات';
  return {
    ...base, points,
    status: points >= 12 ? 'bad' : 'warn',
    headline,
    lines: [...new Set(notes)],
  };
}

// ---------- verdict ----------

const VERDICTS = [
  { min: 70, key: 'danger', label: 'خطر عالي', note: 'فيه علامات قوية إن اللينك ده نصب. متدوسش عليه ومتبعتش أي بيانات.' },
  { min: 38, key: 'suspicious', label: 'مشبوه', note: 'فيه أكتر من علامة مشبوهة. الأنسب إنك متدوسش وتتأكد من المصدر بطريقة تانية.' },
  { min: 15, key: 'caution', label: 'خلي بالك', note: 'فيه علامة أو اتنين يستحقوا الحذر. متبعتش فلوس أو أكواد لحد قبل ما تتأكد.' },
  { min: 0, key: 'clear', label: 'مفيش علامات مشبوهة', note: 'مفيش علامات نصب واضحة في اللينك. ده مش ضمان — لو حد طلب منك فلوس أو كود تحويل، متبعتش.' },
];

export function verdictFor(score) {
  return VERDICTS.find((v) => score >= v.min) || VERDICTS[VERDICTS.length - 1];
}

// ---------- main ----------

export async function analyze(rawUrl, deps = {}) {
  const resolve = deps.resolveAddress || resolveAddress;
  const registration = deps.lookupRegistration || lookupRegistration;
  const networkLookup = deps.lookupNetwork || lookupNetwork;

  const parsedInput = parseSubmittedUrl(rawUrl);
  if (parsedInput.error) return { ok: false, error: parsedInput.error };

  const url = parsedInput.url;
  const parsed = splitHost(url.hostname);

  const dns = await resolve(parsed.host);
  const reg = await registration(parsed.registrable, parsed.suffix);
  const net = dns.status === 'ok' ? await networkLookup(dns.ip) : { status: 'skipped' };

  const signals = [
    ageSignal(reg, dns),
    typosquatSignal(parsed),
    hostingSignal(dns, net, parsed),
    shortenerSignal(parsed),
    pathSignal(url, parsed),
  ];

  const raw = signals.reduce((sum, s) => sum + s.points, 0);
  // One strong signal is enough to call a link suspicious, even when the rest is quiet.
  const strongest = signals.reduce((max, s) => Math.max(max, s.points), 0);
  const score = Math.min(100, strongest >= 28 ? Math.max(raw, 55) : raw);
  const verdict = verdictFor(score);
  const unknown = signals.filter((s) => s.status === 'unknown').map((s) => s.label);

  return {
    ok: true,
    input: String(rawUrl).trim(),
    host: parsed.host,
    registrable: parsed.registrable,
    score,
    verdict,
    signals,
    confidence: unknown.length ? { partial: true, missing: unknown } : { partial: false, missing: [] },
    facts: {
      ip: dns.status === 'ok' ? dns.ip : null,
      network: net.status === 'ok' ? net.name : null,
      country: net.status === 'ok' ? net.country : null,
      registrar: reg.status === 'ok' ? reg.registrar : null,
      createdAt: reg.status === 'ok' ? reg.createdAt : null,
    },
    checkedAt: new Date().toISOString(),
  };
}
