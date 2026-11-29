// Softgenie static build: pulls content from Supabase and writes a fast, SEO-ready site to ./public
// Run:  node build.mjs          (needs internet; reads assets/js/config.js for the public key)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'public');
const SITE = (fs.readFileSync(path.join(ROOT, 'assets/js/config.js'), 'utf8').match(/site:\s*'([^']+)'/) || [])[1] || 'https://softgenie.sancharitrips.com';
const R = await import(pathToFileURL(path.join(ROOT, 'assets/js/render.js')).href);
const DZ = await import(pathToFileURL(path.join(ROOT, 'assets/js/design.js')).href);
const { esc } = R;

// ---- config ----
const cfgTxt = fs.readFileSync(path.join(ROOT, 'assets/js/config.js'), 'utf8');
const URL_ = cfgTxt.match(/url:\s*'([^']+)'/)[1];
const ANON = cfgTxt.match(/anon:\s*'([^']+)'/)[1];
const H = { apikey: ANON, Authorization: 'Bearer ' + ANON, 'Content-Type': 'application/json' };
// retry network hiccups (3 tries) so a flaky connection never ships a half build
const retry = async (fn, label) => { let e; for (let i = 0; i < 3; i++) { try { return await fn(); } catch (x) { e = x; await new Promise((r) => setTimeout(r, 1500 * (i + 1))); } } throw new Error(label + ': ' + (e && e.message)); };
const rest = (p) => retry(async () => { const r = await fetch(`${URL_}/rest/v1/${p}`, { headers: H }); if (!r.ok) throw new Error(p + ' ' + r.status); return r.json(); }, p);
const rpc = (f, b = {}) => retry(async () => { const r = await fetch(`${URL_}/rest/v1/rpc/${f}`, { method: 'POST', headers: H, body: JSON.stringify(b) }); if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); }, f);

// ---- data ----
const B = await rpc('site_bundle');
const services = await rest('services?select=*&order=sort');
const posts = (await rest('posts?select=*,categories(name,slug)&order=published_at.desc')).map((p) => ({ ...p, category: p.categories?.name, category_slug: p.categories?.slug }));
const pages = await rest('pages?select=*&order=sort');
const S = B.settings || {};

// ---- fresh output ----
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f !== '.vercel') fs.rmSync(path.join(OUT, f), { recursive: true, force: true }); // keep the Vercel project link
const write = (rel, txt) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); };
const copyDir = (src, dst) => fs.cpSync(path.join(ROOT, src), path.join(OUT, dst), { recursive: true });
copyDir('assets', 'assets');
if (fs.existsSync(path.join(ROOT, 'admin'))) copyDir('admin', 'admin');

// cache-busting hashes
const hash = (rel) => crypto.createHash('md5').update(fs.readFileSync(path.join(ROOT, rel))).digest('hex').slice(0, 8);
const V = { css: hash('assets/css/site.css'), js: hash('assets/js/site.js') + hash('assets/js/render.js'), cfg: hash('assets/js/config.js') };

// ---- layout ----
const sprite = R.sprite();
function head({ title, desc, url, image, type = 'website', ld = '', v = '' }) {
  const abs = (u) => (u && u.startsWith('/') ? SITE + u : u);
  const img = abs(image && !R.isVideo(image) ? image : '') || abs(S.og_image) || `${SITE}/assets/img/og-card.jpg`;
  return `<!doctype html>
<html lang="en-IN" data-theme="${esc(R.THEMES[S.theme] ? S.theme : 'genie')}"${v ? ` data-v="${v}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#1546d9">
<link rel="canonical" href="${SITE}${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Softgenie">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}${url}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="${URL_}" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&display=swap">
<link rel="preload" href="/assets/fonts/inter-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/inter-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${V.css}">
<style id="designCss">${DZ.designCss(S.design).replace(/<\//g, '<\\/')}</style>
<link rel="modulepreload" href="/assets/js/render.js?v=${V.js}">
<script type="speculationrules">{"prefetch":[{"source":"document","where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/admin*"}}]},"eagerness":"moderate"}]}</script>
${ld ? `<script type="application/ld+json">${ld}</script>` : ''}
</head>`;
}
const navHtml = `<nav class="nav" id="nav" aria-label="Main">
  <a href="/services">Services</a>
  <a href="/#packages">Packages</a>
  <a href="/#work">Live Demos</a>
  <a href="/blog">Blog</a>
  <a href="/#process">How We Work</a>
  <a class="btn btn-blue" href="#contact">Start Your Project</a>
</nav>`;
function header() {
  const items = R.headerContacts(B), ann = S.announcement ? `<span class="ann">${esc(S.announcement)}</span>` : '';
  return `${sprite}
<div class="topbar" id="topbar">${items || ann ? `<div class="wrap"><div class="tb-l">${items}</div>${ann}</div>` : ''}</div>
<header class="hdr" id="top">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Softgenie home">
      <picture><source srcset="/assets/img/emblem-96.webp" type="image/webp"><img class="em" src="/assets/img/emblem-96.png" width="34" height="37" alt=""></picture>
      <picture><source srcset="/assets/img/wordmark-noin-300.webp" type="image/webp"><img class="wm" src="/assets/img/wordmark-noin-300.png" width="135" height="32" alt="softgenie"></picture>
    </a>
    ${navHtml}
    <button class="burger" id="burger" aria-label="Open menu" aria-controls="nav" aria-expanded="false"><span></span></button>
  </div>
</header>`;
}
function contactSection() {
  return `<section class="cta" id="contact">
  <div class="wrap">
    <div class="cta-box">
      <div class="rv">
        <span class="eyebrow" style="color:#fff">Let's talk</span>
        <h2 id="ctaTitle">${esc(S.cta_title || 'Ready to build something that stands out?')}</h2>
        <p class="lead" id="ctaText">${esc(S.cta_text || '')}</p>
        <ul class="next">
          <li><b>1</b><span>Free 20-minute discovery call<small>Goals, timeline &amp; budget</small></span></li>
          <li><b>2</b><span>Fixed quote &amp; wireframes<small>Approved before we build</small></span></li>
          <li><b>3</b><span>Weekly live previews<small>Until launch day</small></span></li>
        </ul>
        <div class="ct-list" id="ctList">${R.contactList(B)}</div>
      </div>
      <form class="form rv" id="lead" novalidate>
        <h3>Book a Free Discovery Call</h3>
        <div class="row2">
          <label>Your name<input name="name" required autocomplete="name" placeholder="Full name"></label>
          <label>Phone / WhatsApp<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91"></label>
        </div>
        <div class="row2">
          <label>Email (optional)<input name="email" type="email" autocomplete="email" placeholder="you@company.com"></label>
          <label>Budget<select name="budget"><option value="">Not sure</option><option>Under ₹15,000</option><option>₹15,000 – ₹35,000</option><option>₹35,000 – ₹75,000</option><option>₹75,000 – ₹2,00,000</option><option>Above ₹2,00,000</option></select></label>
        </div>
        <label>What do you need?<select name="service" id="service">${R.serviceOptions(B)}</select></label>
        <label>Tell us about your project<textarea name="message" placeholder="Business name, what you want to build, timeline…"></textarea></label>
        <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="form-msg" id="formMsg" role="status"></div>
        <button class="btn btn-amber" type="submit">Send my request ${R.icon('arrow')}</button>
        <p class="fine">We reply within one working day. We never share your details.</p>
      </form>
    </div>
  </div>
</section>`;
}
function footer() {
  return `<footer class="ftr">
  <div class="wrap">
    <div class="news">
      <div><h3>Get practical tips for growing online</h3><p>One short email a month. No spam.</p></div>
      <form id="news" novalidate><input name="email" type="email" required placeholder="Your email address" aria-label="Email address"><button class="btn btn-blue" type="submit">Subscribe</button><div class="form-msg" id="newsMsg" role="status"></div></form>
    </div>
    <div class="ftr-grid">
      <div class="ftr-brand">
        <a class="ftr-lock" href="/" aria-label="Softgenie home">
          <picture><source srcset="/assets/img/mark-192.webp" type="image/webp"><img class="ftr-mark" src="/assets/img/mark-192.png" width="52" height="52" alt="" loading="lazy" decoding="async"></picture>
          <picture><source srcset="/assets/img/wordmark-noin-300.webp" type="image/webp"><img class="ftr-word" src="/assets/img/wordmark-noin-300.png" width="152" height="36" alt="softgenie" loading="lazy" decoding="async"></picture>
        </a>
        <p class="ftr-tag" id="ftrTag">${esc(S.tagline || 'Rise Beyond Code. Invent the Next.')}</p>
        <p class="ftr-bio" id="ftrBio">${esc(R.footerBio(S.footer_bio, S.tagline))}</p>
      </div>
      <div id="ftrCols" style="display:contents">${R.footerCols(B)}</div>
    </div>
    <div class="ftr-bot"><span>© <span id="yr">${new Date().getFullYear()}</span> Softgenie. All rights reserved.</span><span class="credit">Designed &amp; Developed by <a class="gn" href="/" aria-label="Softgenie — see the genie">Soft<span class="gn-word" aria-hidden="true"><span style="--i:0">g</span><span style="--i:1">e</span><span style="--i:2">n</span><span style="--i:3">i</span><span style="--i:4">e</span></span><span class="gn-fig gn-vid"><video muted loop playsinline preload="none" poster="/assets/media/genie-poster.webp" aria-label="A genie of light rises from a laptop" data-src-mp4="/assets/media/genie.mp4" data-src-webm="/assets/media/genie.webm"></video></span></a></span></div>
  </div>
</footer>
<a class="wa" href="#contact" data-wa aria-label="Chat on WhatsApp"${R.waNumber(B) ? '' : ' hidden'}><svg><use href="#i-wa"/></svg></a>
<script src="/assets/js/config.js?v=${V.cfg}"></script>
<script type="module" src="/assets/js/site.js?v=${V.js}"></script>
</body>
</html>`;
}
// make module imports carry the version too (assets are cached for a year)
const stamp = (rel, from, to) => { const f = path.join(OUT, rel); if (fs.existsSync(f)) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').split(from).join(to)); };
stamp('assets/js/site.js', "'/assets/js/render.js'", `'/assets/js/render.js?v=${V.js}'`);
const VA = hash('admin/admin.js') + hash('admin/admin.css') + V.cfg + V.js;
stamp('admin/admin.js', "'/assets/js/render.js'", `'/assets/js/render.js?v=${V.js}'`);
stamp('admin/index.html', '__V__', VA);

const orgLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Softgenie', url: SITE + '/', logo: SITE + '/assets/img/logo-noin-640.png', slogan: S.tagline, description: S.seo_description, areaServed: 'IN',
  telephone: (B.contacts || []).find((c) => c.kind === 'phone')?.value, email: (B.contacts || []).find((c) => c.kind === 'email')?.value,
  sameAs: (B.contacts || []).filter((c) => c.kind === 'social').map((c) => c.value) });
const faqLd = (B.faqs || []).length ? JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: B.faqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }) : '';

// ---- home ----
const show = (k, list) => S[k] !== false && (list || []).length;
write('index.html', `${head({ title: S.seo_title || 'Softgenie', desc: S.seo_description || '', url: '/', ld: orgLd, v: String(B.v) })}
<body data-page="home">
${header()}
<main>
<section class="hero-slider${S.hero_film === false ? '' : ' has-film film-on'}" id="heroSlider" aria-roledescription="carousel" aria-label="Highlights" data-sec="${Number(S.slide_seconds) || 6}"><div class="hs-split" aria-hidden="true"></div>${S.hero_film === false ? '' : `<div class="hero-film" id="heroFilm"><video muted playsinline autoplay preload="auto" poster="/assets/media/softgenie-film-start.webp" src="${esc(S.film_url || '/assets/media/softgenie-film.mp4')}" aria-hidden="true"></video><div class="hf-ctl"><button type="button" class="hf-btn" data-hf="sound" aria-label="Turn sound on">Sound on</button><button type="button" class="hf-btn" data-hf="skip">Skip intro</button></div></div>`}${R.heroSlides(B.slides, S)}</section>

<section class="stats-wrap" id="statsSec"${S.show_stats === false || !(B.stats || []).length ? ' hidden' : ''}><div class="wrap"><div class="stats" id="statList">${R.statCards(B.stats)}</div></div></section>

<div class="ribbon" aria-hidden="true"><div class="ribbon-track">${(() => { const t = (B.services || []).map((s) => `<span>${esc(s.title)}</span><i>◆</i>`).join(''); return `<div>${t}</div><div>${t}</div>`; })()}</div></div>
<section class="film" id="film"${S.show_film === false ? ' hidden' : ''}><div class="wrap"><div class="film-head"><h2 id="filmTitle">${esc(S.film_title || 'Your idea, granted.')}</h2><p id="filmText">${esc(S.film_text || 'Watch a Softgenie idea come to life — from a closed laptop to a finished product in your hands.')}</p></div><div class="film-box"><video id="filmVid" playsinline muted loop preload="none" poster="${esc(S.film_poster || '/assets/media/softgenie-film-poster.webp')}" data-src="${esc(S.film_url || '/assets/media/softgenie-film.mp4')}" aria-label="Softgenie film"></video><button type="button" class="btn btn-accent film-snd" id="filmSnd"><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>Play with sound</button></div></div></section>

<div class="strip" id="indStrip" aria-label="Who we build for"${S.show_industries === false || !(B.industries || []).length ? ' hidden' : ''} style="--spd:${Number(S.industries_speed) || 45}s">
  <p id="indTitle">${esc(S.industries_title || 'Built for growing businesses')}</p>
  <span class="strip-hint">Tap your industry to see how software helps it grow</span>
  <div class="strip-mask" id="indList">${R.industries(B.industries)}</div>
</div>

<section class="sec-sm" id="offers"${S.show_offers !== false && (B.offers || []).some((o) => o.placement === 'home') ? '' : ' hidden'}>
  <div class="wrap">
    <div class="sec-head rv" style="margin-bottom:24px"><div><span class="eyebrow">Offers</span><h2 id="offersTitle" style="margin-bottom:0">${esc(S.offers_title || 'Offers running now')}</h2></div></div>
    <div class="offer-grid" id="offerList">${(B.offers || []).filter((o) => o.placement === 'home').map(R.offerCard).join('')}</div>
  </div>
</section>

<section class="sec band" id="services">
  <div class="wrap">
    <div class="sec-head rv">
      <div><span class="eyebrow">What we do</span><h2>Services built for business outcomes.</h2></div>
      <div><p class="lead">From a 3-page portfolio to a full SaaS platform — designed, built, launched and supported by one team.</p><a class="btn btn-amber" href="/services" style="margin-top:18px">All services ${R.icon('arrow')}</a></div>
    </div>
    <div class="svc-grid" id="svcList">${R.serviceCards(B.services)}</div>
  </div>
</section>

<div class="wrap offer-banners" id="offerBanners"${S.show_offers !== false && (B.offers || []).some((o) => o.placement === 'banner') ? '' : ' hidden'}>${(B.offers || []).filter((o) => o.placement === 'banner').map(R.offerBanner).join('')}</div>

<section class="sec sec-lazy" id="ai">
  <div class="wrap ai-grid">
    <div class="rv">
      <span class="eyebrow">AI Solutions</span>
      <h2>AI that works while you sleep.</h2>
      <p class="lead">An AI assistant on WhatsApp or your website answers enquiries, qualifies leads, books calls and updates your CRM — in seconds, every hour of the day.</p>
      <div class="chips">
        <div class="chip">${R.icon('chat')}WhatsApp &amp; web chatbots</div>
        <div class="chip">${R.icon('filter')}Lead qualification</div>
        <div class="chip">${R.icon('doc')}Document &amp; invoice AI</div>
        <div class="chip">${R.icon('sync')}CRM sync &amp; alerts</div>
      </div>
      <div class="cta-row" style="margin-top:30px"><a class="btn btn-blue" href="/services/ai-solutions">Explore AI solutions ${R.icon('arrow')}</a></div>
    </div>
    <div class="chat rv" aria-label="Example AI assistant conversation">
      <div class="chat-top"><span class="av">S</span><div><b>Clinic Assistant</b><small>Online · AI</small></div></div>
      <div class="chat-body" id="chat">
        <div class="msg u">Hi, I want to book a consultation for my father this week.</div>
        <div class="msg b">Happy to help! Which day suits you — Thursday or Friday? Slots open at 10:30 AM and 5:00 PM.</div>
        <div class="msg u">Friday 5 PM please.</div>
        <div class="msg b">Done ✅ Booked for Friday, 5:00 PM. A reminder will reach you on WhatsApp 2 hours before.</div>
        <div class="msg sys">Lead captured → Appointment booked → CRM updated</div>
        <div class="typing" aria-hidden="true"><i></i><i></i><i></i></div>
      </div>
    </div>
  </div>
</section>

<section class="sec sec-lazy" id="packages" style="padding-top:0"${show('show_prices', B.packages) ? '' : ' hidden'}>
  <div class="wrap">
    <div class="sec-head rv">
      <div><span class="eyebrow">Packages &amp; pricing</span><h2>Clear prices. <span class="soft">No surprises.</span></h2></div>
      <p class="lead">Indicative starting rates for Indian MSMEs and professionals. Every quote is fixed after a free discovery call.</p>
    </div>
    <div id="pkgList">${R.packages(B.packages, S)}</div>
  </div>
</section>

<section class="sec sec-lazy" id="work" style="padding-top:0"${show('show_demos', B.projects) ? '' : ' hidden'}>
  <div class="wrap">
    <div class="sec-head rv">
      <div><span class="eyebrow">Live demos</span><h2>Real products, live today.</h2></div>
      <p class="lead">Open them on your phone — check the speed yourself.</p>
    </div>
    <div class="demo-grid" id="workList">${R.projects(B.projects)}</div>
  </div>
</section>

<section class="sec sec-lazy" id="process" style="padding-top:0">
  <div class="wrap">
    <div class="rv"><span class="eyebrow">Why Softgenie</span><h2>We don't just write code.</h2></div>
    <div class="why-grid" id="whyList" style="margin-top:36px">${R.reasons(B.reasons)}</div>
    <div class="rv"><span class="eyebrow">How we work</span><h2>From idea to launch in four steps.</h2></div>
    <div class="steps" id="stepList" style="margin-top:44px">${R.steps(B.steps)}</div>
  </div>
</section>

<section class="sec sec-lazy" id="testimonials" style="padding-top:0"${show('show_testimonials', B.testimonials) ? '' : ' hidden'}>
  <div class="wrap">
    <div class="rv"><span class="eyebrow">Client stories</span><h2>What our clients say.</h2></div>
    <div class="tst-grid" id="tstList" style="margin-top:36px">${R.testimonials(B.testimonials)}</div>
  </div>
</section>

<section class="sec sec-lazy" id="blog" style="padding-top:0"${show('show_blog', B.posts) ? '' : ' hidden'}>
  <div class="wrap">
    <div class="sec-head rv">
      <div><span class="eyebrow">From the blog</span><h2>Ideas to grow your business online.</h2></div>
      <a class="btn btn-line" href="/blog">All articles ${R.icon('arrow')}</a>
    </div>
    <div class="post-grid3" id="blogList">${R.postCards(B.posts)}</div>
  </div>
</section>

<section class="sec sec-lazy" id="faq" style="padding-top:0">
  <div class="wrap faq-grid">
    <div class="rv"><span class="eyebrow">FAQ</span><h2>Questions, answered.</h2><p class="lead">Anything else? Message us — we reply fast.</p></div>
    <div class="rv" id="faqList">${R.faqs(B.faqs)}</div>
  </div>
</section>
${faqLd ? `<script type="application/ld+json">${faqLd}</script>` : ''}
${contactSection()}
</main>
${footer()}`);

// ---- services list ----
write('services/index.html', `${head({ title: 'Services | Softgenie', desc: 'Websites, mobile apps, custom software, AI solutions and digital portfolios for growing Indian businesses.', url: '/services' })}
<body data-page="services">
${header()}
<main>
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>Services</b></nav>
  <h1>Everything you need to grow online.</h1>
  <p class="lead">Pick a service to see what's included, timelines and prices.</p>
  <div id="pageBanner" data-key="services_banner" data-u="${esc(S.services_banner || '')}">${R.banner(S.services_banner, 'Softgenie services')}</div>
</div></section>
<section class="sec band" style="padding-top:64px"><div class="wrap"><div class="svc-grid" id="svcAll">${R.serviceCards(B.services)}</div></div></section>
<div style="height:96px"></div>
${contactSection()}
</main>
${footer()}`);

// ---- service pages ----
const svcShell = (s) => `${head({ title: s ? (s.seo_title || s.title) + ' | Softgenie' : 'Service | Softgenie', desc: s ? (s.seo_desc || s.summary) : '', url: s ? '/services/' + s.slug : '/services', image: s?.cover_url,
  ld: s ? JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.summary, provider: { '@type': 'Organization', name: 'Softgenie', url: SITE }, areaServed: 'IN', offers: { '@type': 'Offer', priceCurrency: 'INR', description: 'Starting from ' + s.price_from } }) : '' })}
<body data-page="service"${s ? ` data-pv="${services.filter((x) => x.visible).indexOf(s) % 6}"` : ''}>
${header()}
<main><div id="app"${s ? ` data-updated="${esc(s.updated_at + '|' + B.v)}"` : ''}>${s ? R.serviceDetail(s, B) : '<div class="wrap sec-sm"><div class="skel"></div></div>'}</div>
${contactSection()}
</main>
${footer()}`;
for (const s of services.filter((x) => x.visible)) write(`services/${s.slug}/index.html`, svcShell(s));
write('services/_shell.html', svcShell(null));

// ---- blog list ----
write('blog/index.html', `${head({ title: 'Blog | Softgenie', desc: 'Practical guides on websites, apps, AI and automation for growing businesses in India.', url: '/blog' })}
<body data-page="blog">
${header()}
<main>
<section class="page-hero" style="padding-bottom:0"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><b>Blog</b></nav>
  <h1>The Softgenie Blog</h1>
  <p class="lead">Practical guides on websites, apps, AI and automation for growing businesses.</p>
  <div id="pageBanner" data-key="blog_banner" data-u="${esc(S.blog_banner || '')}">${R.banner(S.blog_banner, 'Softgenie blog')}</div>
  <div class="blog-tools"><div class="cats" id="cats"></div><label class="search">${R.icon('search')}<input id="q" type="search" placeholder="Search articles" aria-label="Search articles"></label></div>
</div></section>
<section class="sec-sm" style="padding-top:0"><div class="wrap">
  <div id="featured" hidden></div>
  <div class="post-grid3" id="postList">${R.postCards(posts.filter((p) => p.status !== 'draft' && new Date(p.published_at) <= new Date()))}</div>
  <div class="pager" id="pager"></div>
</div></section>
${contactSection()}
</main>
${footer()}`);

// ---- posts ----
const postShell = (p) => {
  const live = posts.filter((x) => x.status !== 'draft' && new Date(x.published_at) <= new Date());
  const related = p ? live.filter((x) => x.slug !== p.slug).sort((a, b) => (b.category_id === p.category_id) - (a.category_id === p.category_id)).slice(0, 3) : [];
  return `${head({ title: p ? (p.seo_title || p.title) + ' | Softgenie Blog' : 'Blog | Softgenie', desc: p ? (p.seo_desc || p.excerpt) : '', url: p ? '/blog/' + p.slug : '/blog', image: p?.cover_url, type: 'article',
    ld: p ? JSON.stringify({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.published_at, dateModified: p.updated_at, author: { '@type': 'Organization', name: p.author_name }, publisher: { '@type': 'Organization', name: 'Softgenie', logo: { '@type': 'ImageObject', url: SITE + '/assets/img/logo-noin-640.png' } }, image: p.cover_url || SITE + '/assets/img/og-card.jpg', mainEntityOfPage: SITE + '/blog/' + p.slug }) : '' })}
<body data-page="post"${p ? ` data-pv="${R.pv(p.slug, 8)}"` : ''}>
${header()}
<main><div id="app"${p ? ` data-updated="${esc(p.updated_at)}"` : ''}>${p ? R.postBody(p, related) : '<div class="wrap narrow sec-sm"><div class="skel"></div></div>'}</div>
${contactSection()}
</main>
${footer()}`;
};
const livePosts = posts.filter((p) => p.status !== 'draft' && new Date(p.published_at) <= new Date());
for (const p of livePosts) write(`blog/${p.slug}/index.html`, postShell(p));
write('blog/_shell.html', postShell(null));

// ---- cms pages ----
const pageShell = (p) => `${head({ title: p ? p.title + ' | Softgenie' : 'Softgenie', desc: p?.seo_desc || '', url: p ? '/page/' + p.slug : '/' })}
<body data-page="page"${p ? ` data-pv="${pages.indexOf(p) % 8}"` : ''}>
${header()}
<main><div id="app"${p ? ` data-updated="${esc(p.updated_at)}"` : ''}>${p ? `<section class="page-hero"><div class="wrap narrow"><nav class="crumbs"><a href="/">Home</a><span>/</span><b>${esc(p.title)}</b></nav><h1>${esc(p.title)}</h1><p class="lead">Last updated ${R.fmtDate(p.updated_at)}</p></div></section><section class="sec-sm" style="padding-top:0"><div class="wrap narrow"><div class="prose">${p.body}</div></div></section>` : ''}</div>
</main>
${footer()}`;
for (const p of pages.filter((x) => x.visible)) write(`page/${p.slug}/index.html`, pageShell(p));
write('page/_shell.html', pageShell(null));

// ---- 404 ----
write('404.html', `${head({ title: 'Page not found | Softgenie', desc: 'This page could not be found.', url: '/404' })}
<body data-page="404">
${header()}
<main><section class="page-hero"><div class="wrap narrow" style="text-align:center;padding:60px 0"><h1>Page not found</h1><p class="lead" style="margin:0 auto 28px">This page may have moved. Try our services or blog.</p><div class="cta-row" style="justify-content:center"><a class="btn btn-blue" href="/">Go home</a><a class="btn btn-line" href="/blog">Read the blog</a></div></div></section></main>
${footer()}`);

// ---- sitemap + robots ----
const urls = [['/', 1], ['/services', .9], ['/blog', .8], ...services.filter((s) => s.visible).map((s) => ['/services/' + s.slug, .8, s.updated_at]), ...livePosts.map((p) => ['/blog/' + p.slug, .7, p.updated_at]), ...pages.filter((p) => p.visible).map((p) => ['/page/' + p.slug, .3, p.updated_at])];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr, lm]) => `  <url><loc>${SITE}${u}</loc>${lm ? `<lastmod>${new Date(lm).toISOString().slice(0, 10)}</lastmod>` : ''}<priority>${pr}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${SITE}/sitemap.xml\n`);

// ---- Apache (Hostinger) rules ----
write('.htaccess', `Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteCond %{HTTP_HOST} !^localhost [NC]
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
RewriteCond %{HTTP_HOST} ^www\\.(.+)$ [NC]
RewriteRule ^ https://%1%{REQUEST_URI} [L,R=301]
# new services / posts / pages added after the last build still open (filled in by JavaScript)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^services/([a-z0-9-]+)/?$ /services/_shell.html [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^blog/([a-z0-9-]+)/?$ /blog/_shell.html [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^page/([a-z0-9-]+)/?$ /page/_shell.html [L]
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript application/json image/svg+xml text/xml
</IfModule>
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/html "access plus 0 seconds"
ExpiresByType text/css "access plus 1 year"
ExpiresByType application/javascript "access plus 1 year"
ExpiresByType text/javascript "access plus 1 year"
ExpiresByType image/webp "access plus 1 year"
ExpiresByType image/png "access plus 1 year"
ExpiresByType image/jpeg "access plus 1 year"
ExpiresByType font/woff2 "access plus 1 year"
</IfModule>
<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set X-Frame-Options "SAMEORIGIN"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
<FilesMatch "\\.(html)$">
Header set Cache-Control "no-cache"
</FilesMatch>
</IfModule>
`);

// ---- Vercel rules (same behaviour as .htaccess) ----
write('vercel.json', JSON.stringify({
  cleanUrls: false,
  trailingSlash: false,
  rewrites: [
    { source: '/services/:slug([a-z0-9-]+)', destination: '/services/_shell.html' },
    { source: '/blog/:slug([a-z0-9-]+)', destination: '/blog/_shell.html' },
    { source: '/page/:slug([a-z0-9-]+)', destination: '/page/_shell.html' },
  ],
  headers: [
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/admin/(.*)', headers: [{ key: 'Cache-Control', value: 'no-cache' }, { key: 'X-Robots-Tag', value: 'noindex' }] },
    { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }, { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }] },
  ],
}, null, 2));

console.log(`built: ${services.length} services, ${livePosts.length} posts, ${pages.length} pages → ${OUT}`);
