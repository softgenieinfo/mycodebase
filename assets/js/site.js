import * as R from '/assets/js/render.js';

const C = window.SG_CONFIG || {};
const d = document, root = d.documentElement;
const page = d.body.dataset.page || 'home';
const H = { apikey: C.anon, Authorization: 'Bearer ' + C.anon, 'Content-Type': 'application/json' };
const $ = (s, el = d) => el.querySelector(s);
const $$ = (s, el = d) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
root.classList.add('js');

export async function rpc(fn, body = {}) {
  const r = await fetch(`${C.url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: H, body: JSON.stringify(body) });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error((j && (j.message || j.hint)) || 'Request failed');
  return j;
}
export async function rest(path) {
  const r = await fetch(`${C.url}/rest/v1/${path}`, { headers: H });
  if (!r.ok) throw new Error('Request failed');
  return r.json();
}
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

/* ---------- toast ---------- */
let toastEl;
function toast(msg) {
  toastEl = toastEl || d.body.appendChild(Object.assign(d.createElement('div'), { className: 'toast', role: 'status' }));
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- reveal + card glow ---------- */
const io = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' }) : null;
function reveal(scope = d) {
  $$('.rv:not(.in)', scope).forEach((el, i) => { if (io && !still) { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); } else el.classList.add('in'); });
}
d.addEventListener('pointermove', (e) => {
  const c = e.target.closest && e.target.closest('.card-fx');
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px');
  c.style.setProperty('--my', e.clientY - r.top + 'px');
}, { passive: true });

/* ---------- header ---------- */
const hdr = $('.hdr');
addEventListener('scroll', () => hdr && hdr.classList.toggle('stuck', scrollY > 8), { passive: true });
const burger = $('#burger');
const menu = (o) => { d.body.classList.toggle('menu-open', o); burger && burger.setAttribute('aria-expanded', o); };
burger && burger.addEventListener('click', () => menu(!d.body.classList.contains('menu-open')));
$$('.nav a').forEach((a) => { a.addEventListener('click', () => menu(false)); if (a.pathname !== '/' && location.pathname.startsWith(a.pathname) && !a.hash) a.classList.add('on'); });
const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

/* ---------- click helpers ---------- */
d.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-pick]');
  if (pick) { const sel = $('#service'); if (sel) { const v = pick.dataset.pick; const o = [...sel.options].find((x) => x.text === v); if (o) sel.value = o.value; else { sel.add(new Option(v, v, true, true)); } } }
  const tab = e.target.closest('.tab');
  if (tab) { $$('.tab', tab.parentElement).forEach((x) => { const on = x === tab; x.setAttribute('aria-selected', on); const p = d.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); }
  const cp = e.target.closest('[data-copy]');
  if (cp) { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy).then(() => toast('Link copied')); }
});

/* ---------- shared chrome (topbar, footer, whatsapp, contacts) ---------- */
let B = null;
function applyChrome(b) {
  const s = b.settings || {};
  const tb = $('#topbar');
  if (tb) {
    const items = R.headerContacts(b), ann = s.announcement ? `<span class="ann">${R.esc(s.announcement)}</span>` : '';
    tb.innerHTML = items || ann ? `<div class="wrap"><div class="tb-l">${items}</div>${ann}</div>` : '';
  }
  const fc = $('#ftrCols'); if (fc) fc.innerHTML = R.footerCols(b);
  const bio = $('#ftrBio'); if (bio && s.footer_bio) bio.textContent = s.footer_bio;
  const wa = R.waNumber(b);
  const waMsg = s.whatsapp_message || 'Hi Softgenie, I would like to discuss a project.';
  $$('[data-wa]').forEach((a) => { if (wa) { a.href = `https://wa.me/${wa}?text=${encodeURIComponent(waMsg)}`; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false; } else a.hidden = true; });
  const cl = $('#ctList'); if (cl) cl.innerHTML = R.contactList(b);
  const sel = $('#service'); if (sel) { const cur = sel.value; sel.innerHTML = R.serviceOptions(b); if (cur) sel.value = cur; }
  if (s.ga4_id && !window.gtag && /^G-[A-Z0-9]+$/.test(s.ga4_id)) loadGA(s.ga4_id);
}
function loadGA(id) {
  const sc = d.createElement('script'); sc.async = true; sc.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; d.head.appendChild(sc);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', id);
}

/* ---------- home ---------- */
function renderHome(b) {
  const s = b.settings || {};
  const set = (id, html, hideEmpty) => { const el = d.getElementById(id); if (!el) return; el.innerHTML = html; const sec = el.closest('[data-sec]'); if (sec && hideEmpty) sec.hidden = !html.trim(); };
  set('heroText', R.heroText(s));
  set('indList', R.industries(b.industries));
  const strip = $('#indStrip');
  if (strip) {
    strip.hidden = s.show_industries === false || !(b.industries || []).length;
    strip.style.setProperty('--spd', (Number(s.industries_speed) || 45) + 's');
    const t = $('#indTitle'); if (t) t.textContent = s.industries_title || 'Built for growing businesses';
  }
  set('svcList', R.serviceCards(b.services));
  set('pkgList', R.packages(b.packages, s), true);
  set('workList', R.projects(b.projects), true);
  set('whyList', R.reasons(b.reasons));
  set('stepList', R.steps(b.steps));
  set('tstList', R.testimonials(b.testimonials), true);
  set('faqList', R.faqs(b.faqs), true);
  set('blogList', R.postCards(b.posts), true);
  const toggle = (id, on) => { const el = d.getElementById(id); if (el) el.hidden = !on; };
  toggle('packages', s.show_prices !== false && (b.packages || []).length);
  toggle('work', s.show_demos !== false && (b.projects || []).length);
  toggle('testimonials', s.show_testimonials !== false && (b.testimonials || []).length);
  toggle('blog', s.show_blog !== false && (b.posts || []).length);
  if (s.cta_title) { const t = $('#ctaTitle'); if (t) t.textContent = s.cta_title; }
  if (s.cta_text) { const t = $('#ctaText'); if (t) t.textContent = s.cta_text; }
  reveal();
}

function heroAnimations() {
  const steps = $$('#build .step'), bar = $('#buildBar'), txt = $('#buildTxt');
  if (steps.length) {
    let n = 0;
    const tick = () => { if (n < steps.length) { steps[n].classList.add('on', 'done'); steps[n].querySelector('i').textContent = '✓'; n++; bar.style.width = (n / steps.length) * 100 + '%'; if (n === steps.length) { txt.textContent = 'Live! 🚀'; setTimeout(reset, 3200); } else setTimeout(tick, 700); } };
    const reset = () => { n = 0; steps.forEach((s, i) => { s.classList.remove('on', 'done'); s.querySelector('i').textContent = i + 1; }); bar.style.width = '0'; txt.textContent = 'Building your product…'; setTimeout(tick, 600); };
    if (still) { steps.forEach((s) => s.classList.add('on', 'done')); bar.style.width = '100%'; txt.textContent = 'Live! 🚀'; } else setTimeout(tick, 500);
  }
  const chat = $('#chat');
  if (chat) {
    const msgs = $$('.msg', chat), typ = $('.typing', chat);
    const play = () => { let i = 0; (function next() {
      if (i >= msgs.length) { setTimeout(() => { msgs.forEach((m) => m.classList.remove('show')); i = 0; setTimeout(next, 700); }, 5000); return; }
      const m = msgs[i];
      if (m.classList.contains('b')) { chat.insertBefore(typ, m); typ.classList.add('show'); setTimeout(() => { typ.classList.remove('show'); m.classList.add('show'); i++; setTimeout(next, 900); }, 1000); }
      else { m.classList.add('show'); i++; setTimeout(next, 900); }
    })(); };
    if (still || !io) msgs.forEach((m) => m.classList.add('show'));
    else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: 0.35 }).observe(chat);
  }
}

/* ---------- services list ---------- */
function renderServices(b) { const el = $('#svcAll'); if (el) { el.innerHTML = R.serviceCards(b.services); reveal(); } }

/* ---------- service detail ---------- */
async function loadService() {
  const slug = decodeURIComponent(location.pathname.split('/').filter(Boolean)[1] || '');
  const app = $('#app');
  try {
    const [s] = await rest(`services?slug=eq.${encodeURIComponent(slug)}&select=*`);
    if (!s) { notFound(app); return; }
    const b = B || (await bundleP.catch(() => null)) || { services: [], packages: [] };
    const key = s.updated_at + '|' + (b.v || '');
    if (app.dataset.updated !== s.updated_at && app.dataset.updated !== key) {
      app.innerHTML = R.serviceDetail(s, b);
      app.dataset.updated = s.updated_at;
    }
    d.title = (s.seo_title || s.title) + ' | Softgenie';
    setMeta('description', s.seo_desc || s.summary);
    const sel = $('#service');
    if (sel) { const o = [...sel.options].find((x) => x.text === s.title); if (o) sel.value = o.value; }
    reveal();
  } catch { if (!app.innerHTML.trim()) app.innerHTML = '<div class="wrap sec-sm"><p class="empty">Could not load this page. Please refresh.</p></div>'; }
}

/* ---------- blog list ---------- */
const PER = 9;
async function loadBlog() {
  const qs = new URLSearchParams(location.search);
  let cat = qs.get('cat') || '', q = qs.get('q') || '', pg = Math.max(1, +qs.get('page') || 1);
  const list = $('#postList'), feat = $('#featured'), cats = $('#cats'), inp = $('#q'), pager = $('#pager');
  if (inp) inp.value = q;
  let categories = [];
  try { categories = await rest('categories?select=slug,name&order=sort'); } catch {}
  cats.innerHTML = `<button class="cat${cat ? '' : ' on'}" data-cat="">All</button>` + categories.map((c) => `<button class="cat${c.slug === cat ? ' on' : ''}" data-cat="${R.esc(c.slug)}">${R.esc(c.name)}</button>`).join('');

  let first = true;
  async function run() {
    if (!first || !list.children.length) list.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div>';
    first = false;
    let path = `posts?select=slug,title,excerpt,cover_url,published_at,read_min,featured,tags,categories(name,slug)&order=featured.desc,published_at.desc`;
    if (cat) path = path.replace('categories(', 'categories!inner(') + `&categories.slug=eq.${encodeURIComponent(cat)}`;
    if (q) { const t = q.replace(/[(),*%]/g, ' ').trim(); path += `&or=(title.ilike.*${encodeURIComponent(t)}*,excerpt.ilike.*${encodeURIComponent(t)}*,tags.cs.{${encodeURIComponent(t.toLowerCase())}})`; }
    const from = (pg - 1) * PER;
    try {
      const r = await fetch(`${C.url}/rest/v1/${path}`, { headers: { ...H, Range: `${from}-${from + PER}`, Prefer: 'count=exact' } });
      const rows = (await r.json()).map((p) => ({ ...p, category: p.categories && p.categories.name, category_slug: p.categories && p.categories.slug }));
      const total = +((r.headers.get('content-range') || '').split('/')[1] || rows.length);
      let items = rows.slice(0, PER);
      if (!cat && !q && pg === 1 && items.length && feat) {
        const f = items[0]; items = items.slice(1);
        feat.innerHTML = R.postCards([f]).replace('class="post-card card-fx rv"', 'class="featured card-fx rv"');
        feat.hidden = false;
      } else if (feat) feat.hidden = true;
      list.innerHTML = items.length ? R.postCards(items) : (feat && !feat.hidden ? '' : `<p class="empty">No articles found${q ? ` for “${R.esc(q)}”` : ''}.</p>`);
      const pages = Math.ceil(total / PER);
      pager.innerHTML = pages > 1 ? Array.from({ length: pages }, (_, i) => `<button class="cat${i + 1 === pg ? ' on' : ''}" data-pg="${i + 1}">${i + 1}</button>`).join('') : '';
      reveal();
    } catch { list.innerHTML = '<p class="empty">Could not load articles. Please refresh.</p>'; }
  }
  const sync = () => { const p = new URLSearchParams(); if (cat) p.set('cat', cat); if (q) p.set('q', q); if (pg > 1) p.set('page', pg); history.replaceState(null, '', '/blog' + (p.toString() ? '?' + p : '')); };
  cats.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; pg = 1; $$('.cat', cats).forEach((x) => x.classList.toggle('on', x === b)); sync(); run(); });
  pager.addEventListener('click', (e) => { const b = e.target.closest('[data-pg]'); if (!b) return; pg = +b.dataset.pg; sync(); run(); scrollTo({ top: list.offsetTop - 140 }); });
  let t; inp && inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = inp.value.trim(); pg = 1; sync(); run(); }, 300); });
  run();
}

/* ---------- post ---------- */
async function loadPost() {
  const slug = decodeURIComponent(location.pathname.split('/').filter(Boolean)[1] || '');
  const app = $('#app');
  try {
    const [p] = await rest(`posts?slug=eq.${encodeURIComponent(slug)}&select=*,categories(name,slug)`);
    if (!p) { notFound(app); return; }
    p.category = p.categories && p.categories.name; p.category_slug = p.categories && p.categories.slug;
    if (app.dataset.updated !== p.updated_at) {
      let related = [];
      try {
        related = (await rest(`posts?select=slug,title,excerpt,cover_url,published_at,read_min,category_id,categories(name,slug)&slug=neq.${encodeURIComponent(slug)}&order=published_at.desc&limit=6`))
          .sort((a, b) => (b.category_id === p.category_id) - (a.category_id === p.category_id)).slice(0, 3)
          .map((x) => ({ ...x, category: x.categories && x.categories.name, category_slug: x.categories && x.categories.slug }));
      } catch {}
      app.innerHTML = R.postBody(p, related);
      app.dataset.updated = p.updated_at;
    }
    d.title = (p.seo_title || p.title) + ' | Softgenie Blog';
    setMeta('description', p.seo_desc || p.excerpt);
    reveal(); readBar();
  } catch { if (!app.innerHTML.trim()) app.innerHTML = '<div class="wrap sec-sm"><p class="empty">Could not load this article. Please refresh.</p></div>'; }
  readBar();
}
function readBar() {
  const bar = $('#readBar'), body = $('#postBody'); if (!bar || !body || readBar.on) return; readBar.on = true;
  const f = () => { const r = body.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight + 200))); bar.style.width = p * 100 + '%'; };
  addEventListener('scroll', f, { passive: true }); f();
}

/* ---------- cms page ---------- */
async function loadPage() {
  const slug = decodeURIComponent(location.pathname.split('/').filter(Boolean)[1] || '');
  const app = $('#app');
  try {
    const [p] = await rest(`pages?slug=eq.${encodeURIComponent(slug)}&select=*`);
    if (!p) { notFound(app); return; }
    if (app.dataset.updated !== p.updated_at) {
      app.innerHTML = `<section class="page-hero"><div class="wrap narrow"><nav class="crumbs"><a href="/">Home</a><span>/</span><b>${R.esc(p.title)}</b></nav><h1>${R.esc(p.title)}</h1><p class="lead">Last updated ${R.fmtDate(p.updated_at)}</p></div></section><section class="sec-sm" style="padding-top:0"><div class="wrap narrow"><div class="prose">${p.body}</div></div></section>`;
      app.dataset.updated = p.updated_at;
    }
    d.title = p.title + ' | Softgenie';
    setMeta('description', p.seo_desc);
  } catch {}
}

function notFound(app) {
  d.title = 'Page not found | Softgenie';
  app.innerHTML = `<section class="page-hero"><div class="wrap narrow" style="text-align:center"><h1>Page not found</h1><p class="lead" style="margin:0 auto 28px">This page may have moved. Try our services or blog.</p><div class="cta-row" style="justify-content:center"><a class="btn btn-blue" href="/">Go home</a><a class="btn btn-line" href="/blog">Read the blog</a></div></div></section>`;
}
function setMeta(name, v) { if (!v) return; let m = d.querySelector(`meta[name="${name}"]`); if (!m) { m = d.createElement('meta'); m.name = name; d.head.appendChild(m); } m.content = v; }

/* ---------- forms ---------- */
function utm() {
  const qs = new URLSearchParams(location.search), o = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'gclid', 'fbclid'].forEach((k) => qs.get(k) && (o[k] = qs.get(k)));
  const saved = store.get('sg_utm'); if (Object.keys(o).length) { store.set('sg_utm', o); return o; } return saved || {};
}
utm();
function bindLead() {
  const f = $('#lead'); if (!f) return;
  const msg = $('#formMsg', f);
  const show = (t, err) => { msg.textContent = t; msg.className = 'form-msg show' + (err ? ' err' : ''); };
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    if (!data.name || data.name.trim().length < 2) { show('Please add your name.', true); f.name.focus(); return; }
    if ((data.phone || '').replace(/\D/g, '').length < 8 && !/\S+@\S+\.\S+/.test(data.email || '')) { show('Please add a phone number or email so we can reach you.', true); f.phone.focus(); return; }
    const btn = $('button[type=submit]', f); btn.disabled = true; const old = btn.innerHTML; btn.textContent = 'Sending…';
    try {
      await rpc('submit_lead', { p: { ...data, source_page: location.pathname, utm: store.get('sg_utm') || {} } });
      show(`Thank you, ${data.name.split(' ')[0]}! We received your request and will contact you shortly.`);
      if (window.gtag) gtag('event', 'generate_lead', { service: data.service });
      const wa = B && R.waNumber(B);
      if (wa && f.dataset.wa !== 'off') {
        const t = `Hi Softgenie! I am ${data.name} (${data.phone || data.email}).\nService: ${data.service}${data.message ? '\nProject: ' + data.message : ''}`;
        const link = d.createElement('a'); link.className = 'btn btn-line'; link.style.marginTop = '8px'; link.target = '_blank'; link.rel = 'noopener';
        link.href = `https://wa.me/${wa}?text=${encodeURIComponent(t)}`; link.textContent = 'Also message us on WhatsApp';
        msg.appendChild(d.createElement('br')); msg.appendChild(link);
      }
      f.reset();
    } catch (err) { show(err.message || 'Could not send. Please try again.', true); }
    btn.disabled = false; btn.innerHTML = old;
  });
}
function bindNews() {
  const f = $('#news'); if (!f) return;
  const msg = $('#newsMsg');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    try { await rpc('subscribe', { p_email: f.email.value }); msg.textContent = 'Subscribed! Thank you.'; msg.className = 'form-msg show'; f.reset(); }
    catch (err) { msg.textContent = err.message; msg.className = 'form-msg show err'; }
  });
}

/* ---------- tracking (no cookies; random ids in storage) ---------- */
function track() {
  if (/bot|crawl|spider|lighthouse/i.test(navigator.userAgent)) return;
  if (store.get('sg_admin')) return; // admins' own visits are not counted
  let vid = store.get('sg_vid'); if (!vid) { vid = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('sg_vid', vid); }
  let sid; try { sid = sessionStorage.getItem('sg_sid'); if (!sid) { sid = Math.random().toString(36).slice(2); sessionStorage.setItem('sg_sid', sid); } } catch { sid = ''; }
  let ref = ''; try { const u = new URL(d.referrer); if (u.host !== location.host) ref = u.host.replace(/^www\./, ''); } catch {}
  const u = store.get('sg_utm'); if (!ref && u && u.utm_source) ref = u.utm_source;
  const w = innerWidth, device = w < 768 ? 'mobile' : w < 1100 ? 'tablet' : 'desktop';
  rpc('track', { p_path: location.pathname, p_ref: ref, p_device: device, p_vid: vid, p_sid: sid, p_lang: navigator.language || '' }).catch(() => {});
}

/* ---------- boot ---------- */
const bundleP = rpc('site_bundle');
async function boot() {
  reveal();
  if (page === 'home') heroAnimations();
  bindLead(); bindNews();
  const cached = store.get('sg_bundle');
  const bakedV = root.dataset.v;
  if (cached) { B = cached; applyChrome(B); if (page === 'home' && String(cached.v) !== bakedV) renderHome(B); if (page === 'services') renderServices(B); }
  if (page === 'service') loadService();
  if (page === 'blog') loadBlog();
  if (page === 'post') loadPost();
  if (page === 'page') loadPage();
  try {
    const fresh = await bundleP;
    store.set('sg_bundle', fresh);
    const changed = !B || B.v !== fresh.v;
    B = fresh;
    if (changed || !cached) applyChrome(B);
    if (page === 'home' && String(fresh.v) !== bakedV && (changed || !cached)) renderHome(B);
    if (page === 'services' && changed) renderServices(B);
  } catch {}
  track();
}
boot();
